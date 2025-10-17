from __future__ import annotations

import logging
from typing import Any

from app.clients.minio import get_minio_client
from app.extractions.files import compute_file_hash, extract_text_content


logger = logging.getLogger(__name__)


def _download_file(
    object_name: str,
) -> dict[str, Any]:
    minio_client = get_minio_client()

    response = minio_client.get_object("documents", object_name)
    file_bytes = response.read()
    response.close()
    response.release_conn()

    file_extension = "." + object_name.split(".")[-1] if "." in object_name else ""
    text_content = extract_text_content(file_bytes, file_extension)
    file_hash = compute_file_hash(file_bytes)

    return {
        "text_content": text_content,
        "filename": object_name,
        "file_hash": file_hash,
    }


def download_files(
    directory: str,
) -> list[dict[str, Any]]:
    minio_client = get_minio_client()

    objects = []
    try:
        objects.extend(minio_client.list_objects("documents", prefix=directory, recursive=True))
    except Exception as e:
        logger.error(f"Error listing objects from MinIO: {e}")
        raise

    documents = []
    for obj in objects:
        try:
            document = _download_file(obj.object_name)
            documents.append(document)
        except Exception as e:
            logger.error(f"Failed to download/extract {obj.object_name}: {e}")

    return documents
