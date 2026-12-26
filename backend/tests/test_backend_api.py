import asyncio
from uuid import uuid4

import pytest
from fastapi.testclient import TestClient
from pymongo import AsyncMongoClient

from app.core.config import get_settings
from app.main import create_app


@pytest.fixture
def api_client():
    database_name = f"rudrants_test_{uuid4().hex}"
    settings = get_settings().model_copy(update={"mongodb_database": database_name})
    try:
        with TestClient(create_app(settings)) as client:
            yield client
    finally:
        async def drop_test_database():
            mongo = AsyncMongoClient(settings.mongodb_url, serverSelectionTimeoutMS=5000)
            try:
                await mongo.drop_database(database_name)
            finally:
                await mongo.close()

        asyncio.run(drop_test_database())


def register_job_seeker(client: TestClient, email: str) -> dict:
    response = client.post(
        "/api/v1/auth/register",
        json={"name": "Sample Candidate", "email": email, "password": "test-password-123"},
    )
    assert response.status_code == 201
    return response.json()["data"]


def test_authenticated_portal_data_documents_and_recruitment(api_client: TestClient) -> None:
    unauthorized = api_client.get("/api/v1/portal-data/jobseeker/profile")
    assert unauthorized.status_code == 401
    assert unauthorized.json()["error"]["code"] == "UNAUTHORIZED"

    account = register_job_seeker(api_client, f"{uuid4().hex}@sample.example")
    auth = {"Authorization": f"Bearer {account['accessToken']}"}

    session = api_client.get("/api/v1/auth/session", headers=auth)
    assert session.status_code == 200
    assert session.json()["data"]["userId"] == account["userId"]

    initialize = api_client.post(
        "/api/v1/portal-data/jobseeker/preferences/initialize",
        headers=auth,
        json={"records": [{"id": "sample-preference", "location": "Remote"}]},
    )
    assert initialize.status_code == 200
    assert initialize.json()["data"] == [{"id": "sample-preference", "location": "Remote"}]

    update = api_client.put(
        "/api/v1/portal-data/jobseeker/preferences",
        headers=auth,
        json={"records": [{"id": "sample-preference", "location": "Hybrid"}]},
    )
    assert update.status_code == 200
    assert api_client.get("/api/v1/portal-data/jobseeker/preferences", headers=auth).json()["data"][0]["location"] == "Hybrid"
    assert api_client.get("/api/v1/portal-data/company/preferences", headers=auth).status_code == 403

    application = api_client.post(
        "/api/v1/job-seeker/applications",
        headers=auth,
        json={"jobTitle": "Associate Engineer", "company": "SampleCo"},
    )
    assert application.status_code == 201
    assert application.json()["data"]["candidateName"] == "Sample Candidate"
    duplicate = api_client.post(
        "/api/v1/job-seeker/applications",
        headers=auth,
        json={"jobTitle": "Associate Engineer", "company": "SampleCo"},
    )
    assert duplicate.status_code == 409

    uploaded = api_client.post(
        "/api/v1/job-seeker/documents",
        headers=auth,
        data={"category": "Resume"},
        files={"file": ("sample.pdf", b"%PDF-1.4 synthetic sample", "application/pdf")},
    )
    assert uploaded.status_code == 201
    document = uploaded.json()["data"]
    downloaded = api_client.get(
        f"/api/v1/job-seeker/documents/{document['id']}/content",
        headers=auth,
    )
    assert downloaded.status_code == 200
    assert downloaded.content == b"%PDF-1.4 synthetic sample"
    assert "attachment" in downloaded.headers["content-disposition"]

    second_account = register_job_seeker(api_client, f"{uuid4().hex}@sample.example")
    other_user_download = api_client.get(
        f"/api/v1/job-seeker/documents/{document['id']}/content",
        headers={"Authorization": f"Bearer {second_account['accessToken']}"},
    )
    assert other_user_download.status_code == 404

    logout = api_client.post("/api/v1/auth/logout", headers=auth)
    assert logout.status_code == 200
    assert api_client.get("/api/v1/auth/session", headers=auth).status_code == 401


def test_public_enquiries_are_validated_and_persisted(api_client: TestClient) -> None:
    response = api_client.post(
        "/api/v1/contact-messages",
        json={
            "name": "Sam Example",
            "email": "sam@example.test",
            "phone": "",
            "company": "Example Studio",
            "subject": "Sample enquiry",
            "message": "Please contact me about software services.",
        },
    )
    assert response.status_code == 201
    assert response.json()["data"]["email"] == "sam@example.test"

    invalid = api_client.post(
        "/api/v1/contact-messages",
        json={
            "name": "Sam Example",
            "email": "not-an-email",
            "phone": "",
            "company": "Example Studio",
            "subject": "Sample enquiry",
            "message": "Please contact me about software services.",
        },
    )
    assert invalid.status_code == 422
    assert invalid.json()["error"]["code"] == "VALIDATION_ERROR"
