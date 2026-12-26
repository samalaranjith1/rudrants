import logging
import re
from datetime import UTC, datetime, timedelta
from typing import Annotated, Literal

from bson import ObjectId
from fastapi import APIRouter, Depends, HTTPException, Request, status
from pydantic import BaseModel, Field
from pymongo.asynchronous.database import AsyncDatabase
from pymongo.errors import DuplicateKeyError, PyMongoError

from app.core.config import get_settings
from app.core.security import (
    create_access_token,
    hash_access_token,
    hash_password,
    verify_password,
)
from app.dependencies.auth import get_current_user
from app.dependencies.database import get_database

router = APIRouter(prefix="/auth", tags=["Authentication"])
logger = logging.getLogger(__name__)
EmailPattern = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
Portal = Literal["client", "employee", "jobseeker", "investor", "hr", "company"]


class LoginRequest(BaseModel):
    portal: Portal
    identifier: str = Field(min_length=1, max_length=254)
    password: str = Field(min_length=1, max_length=256)


class RegistrationRequest(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: str = Field(min_length=3, max_length=254)
    password: str = Field(min_length=8, max_length=256)


def success(message: str, data: dict) -> dict:
    return {"success": True, "message": message, "data": data, "meta": None}


def frontend_role(user: dict) -> str:
    portal = user["portal"]
    role = user["role"]
    if portal == "company":
        return "company-admin"
    if portal == "employee":
        return {"MANAGER": "manager", "OPERATIONS_MANAGER": "manager", "COMPANY_ADMIN": "admin"}.get(
            role, "employee"
        )
    return "portal-user"


def public_session(user: dict, token: str, issued_at: datetime) -> dict:
    return {
        "portal": user["portal"],
        "userId": str(user["_id"]),
        "email": user["email"],
        "displayName": user["name"],
        "role": frontend_role(user),
        "accessToken": token,
        "issuedAt": issued_at.isoformat(),
    }


async def issue_session(database: AsyncDatabase, user: dict) -> dict:
    now = datetime.now(UTC)
    token = create_access_token()
    await database["user_sessions"].insert_one(
        {
            "user_id": user["_id"],
            "token_hash": hash_access_token(token),
            "portal": user["portal"],
            "organization_id": user["organization_id"],
            "created_at": now,
            "expires_at": now + timedelta(minutes=get_settings().access_token_expire_minutes),
            "revoked_at": None,
        }
    )
    return public_session(user, token, now)


@router.post("/login", summary="Sign in to a portal")
async def login(payload: LoginRequest, database: Annotated[AsyncDatabase, Depends(get_database)]) -> dict:
    identifier = payload.identifier.strip().lower()
    user = await database["users"].find_one(
        {
            "portal": payload.portal,
            "$or": [
                {"email_normalized": identifier},
                {"login_identifier_normalized": identifier},
            ],
        }
    )
    if not verify_password(payload.password, user.get("password_hash") if user else None):
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials for this portal.",
            headers={"X-Error-Code": "INVALID_CREDENTIALS"},
        )
    if user.get("status") != "active":
        raise HTTPException(
            status_code=403,
            detail="This account is not active.",
            headers={"X-Error-Code": "ACCOUNT_INACTIVE"},
        )
    await database["users"].update_one({"_id": user["_id"]}, {"$set": {"last_login_at": datetime.now(UTC)}})
    return success("Signed in successfully.", await issue_session(database, user))


@router.post("/register", status_code=status.HTTP_201_CREATED, summary="Register a job seeker")
async def register(
    payload: RegistrationRequest,
    request: Request,
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict:
    email = payload.email.strip().lower()
    if not EmailPattern.fullmatch(email):
        raise HTTPException(
            status_code=422,
            detail="Enter a valid email address.",
            headers={"X-Error-Code": "VALIDATION_ERROR"},
        )

    now = datetime.now(UTC)
    user_id = ObjectId()
    user = {
        "_id": user_id,
        "id": str(user_id),
        "name": payload.name.strip(),
        "email": email,
        "email_normalized": email,
        "login_identifier_normalized": email,
        "password_hash": hash_password(payload.password),
        "portal": "jobseeker",
        "role": "JOB_SEEKER",
        "organization_id": "demo",
        "status": "active",
        "created_at": now,
        "updated_at": now,
    }
    if not user["name"]:
        raise HTTPException(
            status_code=422,
            detail="Name cannot be blank.",
            headers={"X-Error-Code": "VALIDATION_ERROR"},
        )

    try:
        await database["users"].insert_one(user)
        await database["job_seekers"].insert_one(
            {
                "_id": user_id,
                "id": str(user_id),
                "user_id": str(user_id),
                "name": user["name"],
                "email": email,
                "email_normalized": email,
                "organization_id": user["organization_id"],
                "status": "active",
                "created_at": now,
                "updated_at": now,
            }
        )
        session = await issue_session(database, user)
    except DuplicateKeyError as error:
        await database["job_seekers"].delete_one({"_id": user_id})
        await database["users"].delete_one({"_id": user_id})
        raise HTTPException(
            status_code=409,
            detail="An account already exists for this email address.",
            headers={"X-Error-Code": "ACCOUNT_EXISTS"},
        ) from error
    except PyMongoError as error:
        await database["job_seekers"].delete_one({"_id": user_id})
        await database["users"].delete_one({"_id": user_id})
        logger.exception("Job seeker registration failed.")
        raise HTTPException(
            status_code=503,
            detail="The account could not be created. Please retry.",
            headers={"X-Error-Code": "SERVICE_UNAVAILABLE"},
        ) from error

    return success("Account created successfully.", session)


@router.get("/session", summary="Get the signed-in account")
async def read_session(user: Annotated[dict, Depends(get_current_user)]) -> dict:
    return success(
        "Session is active.",
        {
            "userId": str(user["_id"]),
            "portal": user["portal"],
            "email": user["email"],
            "displayName": user["name"],
            "role": frontend_role(user),
        },
    )


@router.post("/logout", summary="Revoke the current session")
async def logout(
    user: Annotated[dict, Depends(get_current_user)],
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict:
    now = datetime.now(UTC)
    await database["user_sessions"].update_one(
        {"token_hash": user["_session_token_hash"], "revoked_at": None},
        {"$set": {"revoked_at": now}},
    )
    return success("Signed out.", {"signedOut": True})
