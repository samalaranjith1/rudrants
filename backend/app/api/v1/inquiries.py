import re
from datetime import UTC, datetime
from typing import Annotated
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, ConfigDict, Field
from pymongo.asynchronous.database import AsyncDatabase

from app.core.responses import success
from app.dependencies.database import get_database

router = APIRouter(tags=["Public enquiries"])
email_pattern = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
def to_camel(value: str) -> str:
    return re.sub(r"_([a-z])", lambda match: match.group(1).upper(), value)


class ApiSchema(BaseModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True, extra="forbid")


class ClientInquiryInput(ApiSchema):
    company_name: str = Field(min_length=1, max_length=180)
    industry: str = Field(max_length=120)
    company_size: str = Field(max_length=80)
    website: str = Field(max_length=300)
    contact_name: str = Field(min_length=1, max_length=120)
    email: str = Field(min_length=3, max_length=254)
    phone: str = Field(max_length=60)
    job_title: str = Field(max_length=120)
    services_interested: list[str] = Field(max_length=30)
    project_description: str = Field(min_length=1, max_length=10_000)
    timeline: str = Field(max_length=120)
    budget: str = Field(max_length=120)
    current_challenges: str = Field(max_length=5_000)
    expectations: str = Field(max_length=5_000)
    additional_notes: str = Field(max_length=5_000)


class ContactMessageInput(ApiSchema):
    name: str = Field(min_length=1, max_length=120)
    email: str = Field(min_length=3, max_length=254)
    phone: str = Field(max_length=60)
    company: str = Field(max_length=180)
    subject: str = Field(min_length=1, max_length=180)
    message: str = Field(min_length=1, max_length=10_000)


def validate_email(email: str) -> str:
    normalized = email.strip().lower()
    if not email_pattern.fullmatch(normalized):
        raise HTTPException(
            status_code=422,
            detail="Enter a valid email address.",
            headers={"X-Error-Code": "VALIDATION_ERROR"},
        )
    return normalized


@router.post("/inquiries", status_code=status.HTTP_201_CREATED, summary="Submit a project enquiry")
async def submit_inquiry(
    payload: ClientInquiryInput,
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict:
    normalized_email = validate_email(payload.email)
    now = datetime.now(UTC)
    record = {
        **payload.model_dump(),
        "id": str(uuid4()),
        "email": normalized_email,
        "status": "New",
        "organization_id": "demo",
        "submitted_at": now,
        "created_at": now,
        "updated_at": now,
    }
    await database["client_requests"].insert_one(record)
    data = payload.model_dump(by_alias=True)
    data.update({"id": record["id"], "email": normalized_email, "status": "New", "submittedAt": now.isoformat()})
    return success("Project enquiry submitted.", data)


@router.post("/contact-messages", status_code=status.HTTP_201_CREATED, summary="Submit a contact message")
async def submit_contact_message(
    payload: ContactMessageInput,
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict:
    normalized_email = validate_email(payload.email)
    now = datetime.now(UTC)
    record = {
        **payload.model_dump(),
        "id": str(uuid4()),
        "email": normalized_email,
        "email_normalized": normalized_email,
        "status": "NEW",
        "organization_id": "demo",
        "submitted_at": now,
        "created_at": now,
        "updated_at": now,
    }
    await database["contact_messages"].insert_one(record)
    data = payload.model_dump(by_alias=True)
    data.update({"id": record["id"], "email": normalized_email, "submittedAt": now.isoformat()})
    return success("Contact message submitted.", data)
