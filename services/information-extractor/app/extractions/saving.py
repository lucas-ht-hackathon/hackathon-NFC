from __future__ import annotations

import logging
from typing import TYPE_CHECKING

from app.clients.mongo import get_mongo_db


if TYPE_CHECKING:
    from app.model import DocumentExtraction


logger = logging.getLogger(__name__)


def save_extraction_to_db(
    extraction: DocumentExtraction,
) -> str:
    db = get_mongo_db()
    collection = db["extractions"]

    try:
        document = extraction.model_dump()
        result = collection.insert_one(document)

        document_id = str(result.inserted_id)
        logger.info("Saved extraction documents to MongoDB")

        return document_id
    except Exception as e:
        logger.error(f"Failed to save extraction: {e}")
        raise

