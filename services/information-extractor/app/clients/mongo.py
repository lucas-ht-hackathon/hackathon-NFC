from __future__ import annotations

import os
from typing import TYPE_CHECKING

from pymongo import MongoClient


if TYPE_CHECKING:
    from fastapi import FastAPI
    from pymongo.database import Database

_mongo_client: MongoClient | None = None
_mongo_db: Database | None = None


def init_mongo(app: FastAPI) -> None:
    global _mongo_client, _mongo_db
    uri = f"mongodb://{os.environ.get("MONGO_ADMIN_USERNAME")}:{os.environ.get("MONGO_ADMIN_PASSWORD")}@mongo:27017/"

    _mongo_client = MongoClient(uri)
    _mongo_db = _mongo_client["enterprises"]
    app.state._mongo_client = _mongo_client
    app.state.db = _mongo_db


def close_mongo(app: FastAPI) -> None:
    global _mongo_client, _mongo_db
    if _mongo_client:
        _mongo_client.close()
    _mongo_client = None
    _mongo_db = None


def get_mongo_db() -> Database:
    if _mongo_db is None:
        raise RuntimeError("MongoDB not initialized. Call init_mongo first.")
    return _mongo_db
