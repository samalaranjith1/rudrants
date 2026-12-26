from datetime import UTC, datetime

from app.database.collections import COLLECTIONS
from app.database.sample_data import SAMPLE_RECORDS
from app.database.seed_sample_data import build_sample_document


def test_sample_records_cover_every_collection() -> None:
    assert set(SAMPLE_RECORDS) == set(COLLECTIONS)
    assert all(SAMPLE_RECORDS[name] for name in COLLECTIONS)


def test_sample_documents_are_marked_and_repeatably_keyed() -> None:
    document = build_sample_document(
        "projects",
        {"id": "demo-project", "name": "Sample project"},
        now=datetime(2026, 12, 26, tzinfo=UTC),
    )

    assert document["seed_key"] == "rudrants-demo:projects:demo-project"
    assert document["organization_id"] == "demo"
    assert document["is_demo"] is True
    assert document["name"] == "Sample project"


def test_seeded_auth_records_do_not_contain_usable_credentials() -> None:
    assert all("password" not in user for user in SAMPLE_RECORDS["users"])
    assert all(user["email"].endswith(".example") for user in SAMPLE_RECORDS["users"])
    assert all(session["status"] == "revoked" for session in SAMPLE_RECORDS["user_sessions"])
