from datetime import UTC, datetime
from typing import Annotated

from fastapi import Depends, HTTPException, Request
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pymongo.asynchronous.database import AsyncDatabase

from app.core.security import hash_access_token
from app.dependencies.database import get_database

bearer_scheme = HTTPBearer(auto_error=False)


async def get_current_user(
    request: Request,
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer_scheme)],
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict:
    if credentials is None or credentials.scheme.lower() != "bearer":
        raise HTTPException(
            status_code=401,
            detail="Sign in to continue.",
            headers={"X-Error-Code": "UNAUTHORIZED"},
        )

    token_hash = hash_access_token(credentials.credentials)
    session = await database["user_sessions"].find_one(
        {
            "token_hash": token_hash,
            "revoked_at": None,
            "expires_at": {"$gt": datetime.now(UTC)},
        }
    )
    if session is None:
        raise HTTPException(
            status_code=401,
            detail="Your session is invalid or has expired. Sign in again.",
            headers={"X-Error-Code": "SESSION_EXPIRED"},
        )

    user = await database["users"].find_one({"_id": session["user_id"]})
    if user is None or user.get("status") != "active":
        raise HTTPException(
            status_code=401,
            detail="This account is unavailable. Contact your administrator.",
            headers={"X-Error-Code": "ACCOUNT_UNAVAILABLE"},
        )

    user["_session_token_hash"] = token_hash
    user["_session_id"] = session["_id"]
    user["_request"] = request
    return user


def require_portal(portal: str):
    async def dependency(user: Annotated[dict, Depends(get_current_user)]) -> dict:
        if user.get("portal") != portal:
            raise HTTPException(
                status_code=403,
                detail="Your account cannot access this portal.",
                headers={"X-Error-Code": "PORTAL_ACCESS_DENIED"},
            )
        return user

    return dependency
