import argparse
import asyncio
import json
from datetime import UTC, datetime
from pathlib import Path
from typing import Any

from pymongo.asynchronous.database import AsyncDatabase

from app.core.config import get_settings
from app.database.connection import connect_database

ALLOWED_FIXTURE_SOURCES = {
    "clientSeedData",
    "companySeedData",
    "companyWorkspaceSeedData",
    "employeeSeedData",
    "investorSeedData",
    "jobSeekerSeedData",
}


def load_fixtures(path: Path) -> list[dict[str, Any]]:
    try:
        fixtures = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as error:
        raise ValueError(f"Unable to read frontend fixtures from {path}.") from error

    if not isinstance(fixtures, list):
        raise TypeError("The frontend fixture export must be a JSON array.")

    sources: set[str] = set()
    for fixture in fixtures:
        if not isinstance(fixture, dict):
            raise TypeError("Each frontend fixture must be a JSON object.")
        source = fixture.get("source")
        if not isinstance(source, str):
            raise TypeError("Each frontend fixture must have a string source.")
        if source not in ALLOWED_FIXTURE_SOURCES or source in sources:
            raise ValueError("The frontend fixture source is unsupported or duplicated.")
        if not isinstance(fixture.get("data"), dict):
            raise TypeError(f"Frontend fixture '{source}' must contain an object in 'data'.")
        sources.add(source)

    if sources != ALLOWED_FIXTURE_SOURCES:
        missing = sorted(ALLOWED_FIXTURE_SOURCES - sources)
        raise ValueError(f"The frontend fixture export is incomplete: {', '.join(missing)}.")
    return fixtures


async def store_fixtures(database: AsyncDatabase, fixtures: list[dict[str, Any]]) -> int:
    now = datetime.now(UTC)
    collection = database["demo_fixtures"]
    for fixture in fixtures:
        await collection.update_one(
            {"source": fixture["source"]},
            {
                "$set": {
                    "organization_id": "demo",
                    "source": fixture["source"],
                    "data": fixture["data"],
                    "updated_at": now,
                },
                "$setOnInsert": {"created_at": now},
            },
            upsert=True,
        )
    return await collection.count_documents({"organization_id": "demo"})


async def seed(path: Path) -> None:
    fixtures = load_fixtures(path)
    client, database = await connect_database(get_settings())
    try:
        count = await store_fixtures(database, fixtures)
        print(
            f"Stored {len(fixtures)} mock-data modules in "
            f"'{database.name}.demo_fixtures' ({count} demo fixture documents total)."
        )
    finally:
        await client.close()


def main() -> None:
    parser = argparse.ArgumentParser(description="Import frontend demo fixtures into MongoDB.")
    parser.add_argument("fixture_file", type=Path)
    args = parser.parse_args()
    asyncio.run(seed(args.fixture_file))


if __name__ == "__main__":
    main()
