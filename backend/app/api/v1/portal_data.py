import json
from datetime import UTC, datetime
from typing import Annotated, Any

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from pymongo import ReturnDocument
from pymongo.asynchronous.database import AsyncDatabase

from app.core.responses import success
from app.dependencies.auth import get_current_user, require_portal
from app.dependencies.database import get_database

router = APIRouter(prefix="/portal-data", tags=["Portal data"])
MAX_RECORDS = 500
MAX_RECORD_BYTES = 1_000_000


class RecordsPayload(BaseModel):
    records: list[Any] = Field(max_length=MAX_RECORDS)


class ValuePayload(BaseModel):
    value: Any


def _validate_size(value: Any) -> None:
    if len(json.dumps(value, ensure_ascii=True, separators=(",", ":")).encode("utf-8")) > MAX_RECORD_BYTES:
        raise HTTPException(
            status_code=413,
            detail="This demo record set is too large.",
            headers={"X-Error-Code": "PAYLOAD_TOO_LARGE"},
        )


def _key(user: dict, portal: str, collection_name: str, record_key: str | None = None) -> dict:
    return {
        "organization_id": user["organization_id"],
        "portal": portal,
        "owner_id": str(user["_id"]),
        "collection_name": collection_name,
        "record_key": record_key or "",
    }


def _validate_key(value: str) -> str:
    if not value or len(value) > 100 or not all(char.isalnum() or char in "-_." for char in value):
        raise HTTPException(
            status_code=422,
            detail="The requested data key is invalid.",
            headers={"X-Error-Code": "VALIDATION_ERROR"},
        )
    return value


@router.post("/{portal}/{collection_name}/initialize", summary="Initialize portal demo records")
async def initialize_records(
    portal: str,
    collection_name: str,
    payload: RecordsPayload,
    user: Annotated[dict, Depends(get_current_user)],
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict:
    await require_portal(portal)(user)
    collection_name = _validate_key(collection_name)
    _validate_size(payload.records)
    now = datetime.now(UTC)
    record = await database["portal_records"].find_one_and_update(
        _key(user, portal, collection_name),
        {
            "$setOnInsert": {
                **_key(user, portal, collection_name),
                "value": payload.records,
                "revision": 1,
                "created_at": now,
                "created_by": str(user["_id"]),
            },
            "$set": {"updated_at": now, "updated_by": str(user["_id"])},
        },
        upsert=True,
        return_document=ReturnDocument.AFTER,
    )
    return success("Portal records are ready.", record["value"])


@router.get("/{portal}/{collection_name}", summary="List saved portal records")
async def list_records(
    portal: str,
    collection_name: str,
    user: Annotated[dict, Depends(get_current_user)],
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict:
    await require_portal(portal)(user)
    collection_name = _validate_key(collection_name)
    record = await database["portal_records"].find_one(_key(user, portal, collection_name))
    return success("Portal records retrieved.", record["value"] if record else [])


@router.put("/{portal}/{collection_name}", summary="Save portal records")
async def save_records(
    portal: str,
    collection_name: str,
    payload: RecordsPayload,
    user: Annotated[dict, Depends(get_current_user)],
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict:
    await require_portal(portal)(user)
    collection_name = _validate_key(collection_name)
    _validate_size(payload.records)
    now = datetime.now(UTC)
    record = await database["portal_records"].find_one_and_update(
        _key(user, portal, collection_name),
        {
            "$set": {
                "value": payload.records,
                "updated_at": now,
                "updated_by": str(user["_id"]),
            },
            "$setOnInsert": {
                **_key(user, portal, collection_name),
                "created_at": now,
                "created_by": str(user["_id"]),
            },
            "$inc": {"revision": 1},
        },
        upsert=True,
        return_document=ReturnDocument.AFTER,
    )
    return success("Portal records saved.", record["value"])


@router.get("/{portal}/records/{record_key}", summary="Get a saved portal record")
async def get_record(
    portal: str,
    record_key: str,
    user: Annotated[dict, Depends(get_current_user)],
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict:
    await require_portal(portal)(user)
    record_key = _validate_key(record_key)
    record = await database["portal_records"].find_one(_key(user, portal, "__records__", record_key))
    return success("Portal record retrieved.", record["value"] if record else None)


@router.put("/{portal}/records/{record_key}", summary="Save a portal record")
async def save_record(
    portal: str,
    record_key: str,
    payload: ValuePayload,
    user: Annotated[dict, Depends(get_current_user)],
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict:
    await require_portal(portal)(user)
    record_key = _validate_key(record_key)
    _validate_size(payload.value)
    now = datetime.now(UTC)
    record = await database["portal_records"].find_one_and_update(
        _key(user, portal, "__records__", record_key),
        {
            "$set": {"value": payload.value, "updated_at": now, "updated_by": str(user["_id"])},
            "$setOnInsert": {
                **_key(user, portal, "__records__", record_key),
                "created_at": now,
                "created_by": str(user["_id"]),
            },
            "$inc": {"revision": 1},
        },
        upsert=True,
        return_document=ReturnDocument.AFTER,
    )
    return success("Portal record saved.", record["value"])
