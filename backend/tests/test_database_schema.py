from app.database.collections import COLLECTIONS
from app.database.indexes import INDEXES


def test_database_schema_has_unique_collection_names() -> None:
    assert len(COLLECTIONS) == len(set(COLLECTIONS))


def test_every_collection_has_an_index_plan() -> None:
    assert set(COLLECTIONS) == set(INDEXES)
    assert all(INDEXES[name] for name in COLLECTIONS)


def test_identity_and_business_collections_are_declared() -> None:
    assert {"users", "companies", "clients", "projects", "invoices", "job_applications"} <= set(COLLECTIONS)
