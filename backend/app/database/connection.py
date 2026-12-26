from pymongo import AsyncMongoClient
from pymongo.asynchronous.database import AsyncDatabase
from pymongo.errors import PyMongoError

from app.core.config import Settings
from app.database.collections import COLLECTIONS
from app.database.indexes import INDEXES


async def initialize_database(database: AsyncDatabase) -> None:
    existing_collections = set(await database.list_collection_names())
    for collection_name in COLLECTIONS:
        if collection_name not in existing_collections:
            await database.create_collection(collection_name)

    for collection_name, indexes in INDEXES.items():
        await database[collection_name].create_indexes(indexes)


async def connect_database(settings: Settings) -> tuple[AsyncMongoClient, AsyncDatabase]:
    client = AsyncMongoClient(settings.mongodb_url, serverSelectionTimeoutMS=5000)
    try:
        await client.admin.command("ping")
        database = client[settings.mongodb_database]
        await initialize_database(database)
        return client, database
    except PyMongoError:
        await client.close()
        raise
