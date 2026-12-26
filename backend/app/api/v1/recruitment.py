import hashlib
from datetime import UTC, datetime
from typing import Annotated, Literal
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from pymongo.asynchronous.database import AsyncDatabase
from pymongo.errors import DuplicateKeyError

from app.core.responses import success
from app.dependencies.auth import get_current_user, require_portal
from app.dependencies.database import get_database

router = APIRouter(tags=["Recruitment"])
ApplicationStatus = Literal[
    "Submitted",
    "Under Review",
    "Shortlisted",
    "Interview Scheduled",
    "Offer",
    "Rejected",
]
transitions: dict[str, set[str]] = {
    "Submitted": {"Under Review", "Shortlisted", "Interview Scheduled", "Rejected"},
    "Under Review": {"Shortlisted", "Interview Scheduled", "Rejected"},
    "Shortlisted": {"Interview Scheduled", "Offer", "Rejected"},
    "Interview Scheduled": {"Offer", "Rejected"},
    "Offer": set(),
    "Rejected": set(),
}


class ApplicationInput(BaseModel):
    jobTitle: str = Field(min_length=1, max_length=180)
    company: str = Field(min_length=1, max_length=180)


class ApplicationUpdate(BaseModel):
    status: ApplicationStatus
    interviewAt: str | None = Field(default=None, max_length=80)


def application_response(record: dict) -> dict:
    return {
        "id": record["id"],
        "userId": record["candidate_id"],
        "candidateName": record["candidate_name"],
        "email": record["candidate_email"],
        "jobTitle": record["job_title"],
        "company": record["company"],
        "status": record["status"],
        "appliedAt": record["applied_at"].isoformat(),
        **({"interviewAt": record["interview_at"]} if record.get("interview_at") else {}),
    }


@router.get("/job-seeker/applications", summary="List the signed-in candidate's applications")
async def list_my_applications(
    user: Annotated[dict, Depends(get_current_user)],
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict:
    await require_portal("jobseeker")(user)
    records = await database["job_applications"].find(
        {
            "organization_id": user["organization_id"],
            "candidate_id": str(user["_id"]),
        }
    ).sort("applied_at", -1).limit(500).to_list(length=500)
    return success("Applications retrieved.", [application_response(item) for item in records])


@router.post("/job-seeker/applications", status_code=201, summary="Submit a job application")
async def submit_application(
    payload: ApplicationInput,
    user: Annotated[dict, Depends(get_current_user)],
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict:
    await require_portal("jobseeker")(user)
    job_title = payload.jobTitle.strip()
    company = payload.company.strip()
    if not job_title or not company:
        raise HTTPException(status_code=422, detail="A job title and company are required.")

    job_id = hashlib.sha256(f"{company.casefold()}|{job_title.casefold()}".encode()).hexdigest()
    candidate_id = str(user["_id"])
    existing = await database["job_applications"].find_one(
        {"job_id": job_id, "candidate_id": candidate_id, "organization_id": user["organization_id"]}
    )
    if existing:
        raise HTTPException(
            status_code=409,
            detail="You have already applied to this position.",
            headers={"X-Error-Code": "DUPLICATE_APPLICATION"},
        )

    now = datetime.now(UTC)
    record = {
        "id": str(uuid4()),
        "organization_id": user["organization_id"],
        "job_id": job_id,
        "candidate_id": candidate_id,
        "candidate_name": user["name"],
        "candidate_email": user["email"],
        "job_title": job_title,
        "company": company,
        "status": "Submitted",
        "applied_at": now,
        "status_history": [{"status": "Submitted", "changed_by": candidate_id, "changed_at": now}],
        "created_at": now,
        "updated_at": now,
    }
    try:
        await database["job_applications"].insert_one(record)
    except DuplicateKeyError as error:
        raise HTTPException(
            status_code=409,
            detail="You have already applied to this position.",
            headers={"X-Error-Code": "DUPLICATE_APPLICATION"},
        ) from error
    return success("Application submitted.", application_response(record))


@router.get("/hr/candidates", summary="List organization job applications")
async def list_applications_for_hr(
    user: Annotated[dict, Depends(get_current_user)],
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict:
    await require_portal("hr")(user)
    records = await database["job_applications"].find(
        {"organization_id": user["organization_id"]}
    ).sort("applied_at", -1).limit(500).to_list(length=500)
    return success("Candidate applications retrieved.", [application_response(item) for item in records])


@router.patch("/hr/candidates/{application_id}", summary="Update an application status")
async def update_application_status(
    application_id: str,
    payload: ApplicationUpdate,
    user: Annotated[dict, Depends(get_current_user)],
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict:
    await require_portal("hr")(user)
    record = await database["job_applications"].find_one(
        {"id": application_id, "organization_id": user["organization_id"]}
    )
    if record is None:
        raise HTTPException(
            status_code=404,
            detail="The candidate application was not found.",
            headers={"X-Error-Code": "APPLICATION_NOT_FOUND"},
        )
    if payload.status != record["status"] and payload.status not in transitions[record["status"]]:
        raise HTTPException(
            status_code=409,
            detail=f"Cannot move an application from {record['status']} to {payload.status}.",
            headers={"X-Error-Code": "INVALID_STATUS_TRANSITION"},
        )

    now = datetime.now(UTC)
    interview_at = payload.interviewAt
    if interview_at:
        try:
            datetime.fromisoformat(interview_at)
        except ValueError as error:
            raise HTTPException(status_code=422, detail="Interview time must be a valid ISO date.") from error
    result = await database["job_applications"].update_one(
        {
            "_id": record["_id"],
            "organization_id": user["organization_id"],
            "status": record["status"],
        },
        {
            "$set": {
                "status": payload.status,
                "updated_at": now,
                **({"interview_at": interview_at} if interview_at else {}),
            },
            "$push": {
                "status_history": {
                    "$each": [{"status": payload.status, "changed_by": str(user["_id"]), "changed_at": now}],
                    "$slice": -50,
                }
            },
        },
    )
    if result.matched_count != 1:
        raise HTTPException(
            status_code=409,
            detail="The application changed before this update was saved. Refresh and retry.",
            headers={"X-Error-Code": "CONCURRENT_UPDATE"},
        )
    updated = await database["job_applications"].find_one({"_id": record["_id"]})
    await database["notifications"].insert_one(
        {
            "id": str(uuid4()),
            "organization_id": user["organization_id"],
            "user_id": record["candidate_id"],
            "title": "Application status updated",
            "body": f"Your application for {record['job_title']} is now {payload.status}.",
            "read_at": None,
            "created_at": now,
            "updated_at": now,
        }
    )
    return success("Candidate application updated.", application_response(updated))
