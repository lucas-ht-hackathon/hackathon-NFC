"""Simple functions for calling external microservices."""

import logging

import httpx

from ..config import settings

logger = logging.getLogger(__name__)


async def get_company_info(siren: str) -> dict:
    """
    Retrieve company information by SIREN.

    Args:
        siren: 9-digit SIREN number

    Returns:
        Dictionary with raison_sociale, address, siren

    Raises:
        httpx.HTTPError: If the request fails
    """
    url = f"{settings.legal_info_service_url}/api/v1/company/{siren}"

    async with httpx.AsyncClient() as client:
        logger.info(f"Calling legal-info service: {url}")
        response = await client.get(url, timeout=30.0)
        response.raise_for_status()
        data = response.json()
        logger.info(f"Legal info received: {data}")
        return data


async def extract_documents(directory: str = "") -> dict:
    """
    Extract information from documents.

    Args:
        directory: Directory path in MinIO bucket

    Returns:
        Dictionary with extraction data

    Raises:
        httpx.HTTPError: If the request fails
    """
    url = f"{settings.extraction_service_url}/extract"

    async with httpx.AsyncClient() as client:
        logger.info(f"Calling extraction service: {url} with directory: {directory}")
        response = await client.post(
            url, json={"directory": directory}, timeout=900.0  # Longer timeout for extraction
        )
        response.raise_for_status()
        data = response.json()
        logger.info(f"Extraction data received: {data}")
        return data


def _convert_to_string_dict(data: dict) -> dict[str, str]:
    """
    Convert all values in a dictionary to strings, removing None and empty values.

    Args:
        data: Dictionary with mixed types

    Returns:
        Dictionary with all values converted to strings
    """
    result = {}
    for key, value in data.items():
        if value is not None and value != "":
            str_value = str(value)
            # Only include non-empty string values
            if str_value.strip():
                result[key] = str_value
    return result


async def fill_document(form_data: dict) -> dict:
    """
    Fill PDF form with provided data.

    Args:
        form_data: Dictionary with field mappings (a1, a2, a3, etc.)

    Returns:
        Dictionary with filled document information

    Raises:
        httpx.HTTPError: If the request fails
    """
    url = f"{settings.document_filler_service_url}/generate"

    # Convert all values to strings as required by PDF form filler
    string_data = _convert_to_string_dict(form_data)

    async with httpx.AsyncClient() as client:
        logger.info(f"Calling document-filler service: {url}")
        logger.info(f"Form data: {string_data}")
        response = await client.post(
            url, json={"values": string_data}, timeout=60.0
        )
        response.raise_for_status()
        data = response.json()
        logger.info(f"Document filled successfully: {data}")
        return data
