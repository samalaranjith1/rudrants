import asyncio

from app.core.config import get_settings
from app.database.connection import connect_database


async def main() -> None:
    client, database = await connect_database(get_settings())
    try:
        names = await database.list_collection_names()
        print(f"Initialized MongoDB database '{database.name}' with {len(names)} collections.")
    finally:
        await client.close()


if __name__ == "__main__":
    asyncio.run(main())
