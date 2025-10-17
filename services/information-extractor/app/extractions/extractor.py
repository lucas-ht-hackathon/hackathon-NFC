from __future__ import annotations

import logging
from typing import Any

from app.clients.openai import get_openai_client, get_openai_model
from app.extractions.loading import download_files
from app.extractions.saving import save_extraction_to_db
from app.model import DocumentExtraction, DocumentExtractionResult


logger = logging.getLogger(__name__)


def extract_documents(
    documents: list[dict[str, Any]],
    model_name: str,
) -> DocumentExtraction:
    client = get_openai_client()

    system_prompt = """You are an expert at extracting structured information from energy invoices and documents.
Analyze ALL the provided documents together and extract a single unified set of information.
Look for supplier and customer information across all documents.
If a field cannot be found or determined, use null."""

    documents_text = []
    for i, doc in enumerate(documents, 1):
        documents_text.append(f"""--- DOCUMENT {i} ---
Filename: {doc["filename"]}
Content:
{doc["text_content"]}
""")

    user_prompt = f"""Extract information from these {len(documents)} documents combined:

{chr(10).join(documents_text)}

Please analyze all documents together and extract a single unified supplier and customer information.
If information appears in multiple documents, use the most complete or recent information."""

    try:
        completion = client.chat.completions.parse(
            model=model_name,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
            response_format=DocumentExtraction,
        )

        message = completion.choices[0].message
        if message.refusal:
            raise ValueError(f"OpenAI refused to complete: {message.refusal}")

        if not message.parsed:
            raise ValueError("OpenAI returned no parsed content")

        return message.parsed

    except Exception as e:
        logger.error(f"Error parsing documents: {e}")
        raise


def extract_from_directory(
    directory: str = "",
) -> DocumentExtractionResult:
    model_name = get_openai_model()
    documents = download_files(directory)

    if not documents:
        logger.error("No documents could be processed")
        return DocumentExtractionResult(
            success=False,
            message="No documents could be processed",
        )

    logger.info(f"Parsing {len(documents)} documents with OpenAI (combined extraction)...")
    try:
        parsed_result = extract_documents(documents, model_name)
    except Exception as e:
        logger.error(f"Error during parsing: {e}")
        return DocumentExtractionResult(
            success=False,
            message=f"Error during parsing: {e}",
        )

    try:
        extraction_id = save_extraction_to_db(parsed_result)
    except Exception as e:
        logger.error(f"Error saving to database: {e}")
        return DocumentExtractionResult(
            success=False,
            message=f"Error during saving: {e}",
        )

    logger.info(f"Batch processing completed successfully for {len(documents)} documents")
    return DocumentExtractionResult(
        success=True,
        extraction_id=extraction_id,
        extraction=parsed_result,
    )
