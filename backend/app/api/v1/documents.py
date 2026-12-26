from datetime import UTC, datetime
from pathlib import Path
from typing import Annotated
from urllib.parse import quote

from bson import ObjectId
from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile
from fastapi.responses import StreamingResponse
from pymongo.asynchronous.database import AsyncDatabase

from app.core.responses import success
from app.dependencies.auth import get_current_user, require_portal
from app.dependencies.database import get_database

router = APIRouter(tags=["Documents"])
MAX_FILE_SIZE = 10 * 1024 * 1024
ALLOWED_TYPES = {
    ".csv": "text/csv",
    ".doc": "application/msword",
    ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ".jpeg": "image/jpeg",
    ".jpg": "image/jpeg",
    ".pdf": "application/pdf",
    ".png": "image/png",
    ".txt": "text/plain",
    ".webp": "image/webp",
    ".xls": "application/vnd.ms-excel",
    ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
}


def canonical_portal(portal: str) -> str:
    return "jobseeker" if portal == "job-seeker" else portal


def metadata(record: dict, portal: str, user: dict) -> dict:
    return {
        "id": record["id"],
        "portal": portal,
        "userId": str(user["_id"]),
        "name": record["file_name"],
        "mimeType": record["content_type"],
        "size": record["size_bytes"],
        "category": record["category"],
        "uploadedAt": record["uploaded_at"].isoformat(),
    }


def owned_document_query(document_id: str, portal: str, user: dict) -> dict:
    if not ObjectId.is_valid(document_id):
        raise HTTPException(status_code=404, detail="The requested document was not found.")
    return {
        "_id": ObjectId(document_id),
        "organization_id": user["organization_id"],
        "portal": portal,
        "owner_id": str(user["_id"]),
        "deleted_at": None,
    }


@router.get("/{portal}/documents", summary="List the current user's documents")
async def list_documents(
    portal: str,
    user: Annotated[dict, Depends(get_current_user)],
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict:
    portal_id = canonical_portal(portal)
    await require_portal(portal_id)(user)
    records = await database["documents"].find(
        {
            "organization_id": user["organization_id"],
            "portal": portal_id,
            "owner_id": str(user["_id"]),
            "deleted_at": None,
            "file_content": {"$exists": True},
        },
        {"file_content": 0},
    ).sort("uploaded_at", -1).limit(500).to_list(length=500)
    return success("Documents retrieved.", [metadata(item, portal_id, user) for item in records])


@router.post("/{portal}/documents", status_code=201, summary="Upload an authorized document")
async def upload_document(
    portal: str,
    file: Annotated[UploadFile, File()],
    category: Annotated[str, Form(min_length=1, max_length=80)],
    user: Annotated[dict, Depends(get_current_user)],
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict:
    portal_id = canonical_portal(portal)
    await require_portal(portal_id)(user)
    filename = Path(file.filename or "").name.strip()
    extension = Path(filename).suffix.lower()
    expected_content_type = ALLOWED_TYPES.get(extension)
    if not filename or len(filename) > 255 or expected_content_type is None:
        raise HTTPException(
            status_code=422,
            detail="Choose a supported document type (PDF, Office, CSV, text, or image).",
            headers={"X-Error-Code": "INVALID_FILE_TYPE"},
        )
    if file.content_type and file.content_type not in {expected_content_type, "application/octet-stream"}:
        raise HTTPException(
            status_code=422,
            detail="The file name and content type do not match.",
            headers={"X-Error-Code": "INVALID_FILE_TYPE"},
        )
    content = await file.read(MAX_FILE_SIZE + 1)
    if not content or len(content) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="Choose a non-empty file smaller than 10 MB.",
            headers={"X-Error-Code": "FILE_TOO_LARGE"},
        )

    now = datetime.now(UTC)
    document_id = ObjectId()
    record = {
        "_id": document_id,
        "id": str(document_id),
        "organization_id": user["organization_id"],
        "portal": portal_id,
        "owner_id": str(user["_id"]),
        "file_name": filename.replace("\r", "").replace("\n", ""),
        "content_type": expected_content_type,
        "size_bytes": len(content),
        "category": category.strip(),
        "file_content": content,
        "uploaded_at": now,
        "created_at": now,
        "updated_at": now,
        "created_by": str(user["_id"]),
        "updated_by": str(user["_id"]),
    }
    if not record["category"]:
        raise HTTPException(status_code=422, detail="Document category cannot be blank.")
    await database["documents"].insert_one(record)
    return success("Document uploaded.", metadata(record, portal_id, user))


@router.get("/{portal}/documents/{document_id}", summary="Get owned document metadata")
async def get_document_metadata(
    portal: str,
    document_id: str,
    user: Annotated[dict, Depends(get_current_user)],
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict:
    portal_id = canonical_portal(portal)
    await require_portal(portal_id)(user)
    record = await database["documents"].find_one(
        owned_document_query(document_id, portal_id, user),
        {"file_content": 0},
    )
    if record is None:
        raise HTTPException(status_code=404, detail="The requested document was not found.")
    return success("Document metadata retrieved.", metadata(record, portal_id, user))


@router.get("/{portal}/documents/{document_id}/content", summary="Download an owned document")
async def download_document(
    portal: str,
    document_id: str,
    user: Annotated[dict, Depends(get_current_user)],
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> StreamingResponse:
    portal_id = canonical_portal(portal)
    await require_portal(portal_id)(user)
    record = await database["documents"].find_one(
        owned_document_query(document_id, portal_id, user),
        {"file_content": 1, "file_name": 1, "content_type": 1},
    )
    if record is None:
        raise HTTPException(status_code=404, detail="The requested document was not found.")
    return StreamingResponse(
        iter([record["file_content"]]),
        media_type=record["content_type"],
        headers={
            "Content-Disposition": f"attachment; filename*=UTF-8''{quote(record['file_name'])}",
            "X-Content-Type-Options": "nosniff",
            "Cache-Control": "private, no-store",
        },
    )


@router.delete("/{portal}/documents/{document_id}", summary="Soft-delete an owned document")
async def delete_document(
    portal: str,
    document_id: str,
    user: Annotated[dict, Depends(get_current_user)],
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict:
    portal_id = canonical_portal(portal)
    await require_portal(portal_id)(user)
    now = datetime.now(UTC)
    result = await database["documents"].update_one(
        owned_document_query(document_id, portal_id, user),
        {"$set": {"deleted_at": now, "updated_at": now, "updated_by": str(user["_id"])}},
    )
    if result.matched_count != 1:
        raise HTTPException(status_code=404, detail="The requested document was not found.")
    return success("Document removed.", None)
