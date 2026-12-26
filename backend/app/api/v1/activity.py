from datetime import UTC, datetime
from typing import Annotated
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from pymongo.asynchronous.database import AsyncDatabase

from app.core.responses import success
from app.dependencies.auth import get_current_user
from app.dependencies.database import get_database

router = APIRouter(prefix="/portal", tags=["Portal activity"])


class ActivityPayload(BaseModel):
    action: str = Field(min_length=1, max_length=500)


@router.get("/activity", summary="List current-user activity")
async def list_activity(
    user: Annotated[dict, Depends(get_current_user)],
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict:
    records = await database["activity_logs"].find(
        {
            "organization_id": user["organization_id"],
            "actor_user_id": str(user["_id"]),
            "portal_activity": True,
        }
    ).sort("created_at", -1).limit(100).to_list(length=100)
    data = [
        {
            "id": item["id"],
            "portal": item["portal"],
            "action": item["action"],
            "createdAt": item["created_at"].isoformat(),
        }
        for item in records
    ]
    return success("Portal activity retrieved.", data)


@router.post("/activity", status_code=201, summary="Record current-user activity")
async def record_activity(
    payload: ActivityPayload,
    user: Annotated[dict, Depends(get_current_user)],
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict:
    action = payload.action.strip()
    if not action:
        raise HTTPException(status_code=422, detail="Activity description is required.")
    now = datetime.now(UTC)
    record = {
        "id": str(uuid4()),
        "organization_id": user["organization_id"],
        "actor_user_id": str(user["_id"]),
        "portal": user["portal"],
        "portal_activity": True,
        "action": action,
        "created_at": now,
        "updated_at": now,
    }
    await database["activity_logs"].insert_one(record)
    return success(
        "Activity saved.",
        {"id": record["id"], "portal": record["portal"], "action": action, "createdAt": now.isoformat()},
    )
