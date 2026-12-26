import asyncio
from datetime import UTC, datetime
from typing import Any

from pymongo.asynchronous.database import AsyncDatabase

from app.core.config import get_settings
from app.database.collections import COLLECTIONS
from app.database.connection import connect_database
from app.database.sample_data import SAMPLE_RECORDS


def build_sample_document(collection_name: str, values: dict[str, Any], now: datetime) -> dict[str, Any]:
    record_id = values.get("id")
    if not isinstance(record_id, str) or not record_id:
        raise ValueError(f"Sample record for '{collection_name}' requires a non-empty string id.")

    return {
        **values,
        "seed_key": f"rudrants-demo:{collection_name}:{record_id}",
        "organization_id": "demo",
        "is_demo": True,
        "created_at": now,
        "updated_at": now,
    }


async def seed_collections(database: AsyncDatabase) -> dict[str, int]:
    now = datetime.now(UTC)
    inserted_by_collection: dict[str, int] = {}

    for collection_name in COLLECTIONS:
        inserted = 0
        collection = database[collection_name]
        for values in SAMPLE_RECORDS[collection_name]:
            document = build_sample_document(collection_name, values, now)
            result = await collection.update_one(
                {"seed_key": document["seed_key"]},
                {"$setOnInsert": document},
                upsert=True,
            )
            inserted += int(result.upserted_id is not None)
        inserted_by_collection[collection_name] = inserted

    return inserted_by_collection


async def main() -> None:
    client, database = await connect_database(get_settings())
    try:
        inserted = await seed_collections(database)
        empty_collections = [
            name for name in COLLECTIONS if await database[name].count_documents({}) == 0
        ]
        if empty_collections:
            raise RuntimeError(f"Collections are still empty after seeding: {', '.join(empty_collections)}.")

        print(
            f"Seeded {sum(inserted.values())} new synthetic records across "
            f"{len(COLLECTIONS)} collections in '{database.name}'."
        )
        already_present = [name for name, count in inserted.items() if count == 0]
        if already_present:
            print(f"Existing sample records were kept in: {', '.join(already_present)}.")
        print("All collections now contain at least one document.")
    finally:
        await client.close()


if __name__ == "__main__":
    asyncio.run(main())
