"""Client modules for calling external microservices."""

import logging

import httpx

from ..config import settings

logger = logging.getLogger(__name__)


class LegalInfoClient:
    """Client for legal-information-retrieval service."""

    def __init__(self) -> None:
        self.base_url = settings.legal_info_service_url

    async def get_company_info(self, siren: str) -> dict:
        """
        Retrieve company information by SIREN.

        Args:
            siren: 9-digit SIREN number

        Returns:
            Dictionary with raison_sociale, address, siren

        Raises:
            httpx.HTTPError: If the request fails
        """
        url = f"{self.base_url}/api/v1/company/{siren}"

        async with httpx.AsyncClient() as client:
            logger.info(f"Calling legal-info service: {url}")
            response = await client.get(url, timeout=30.0)
            response.raise_for_status()
            data = response.json()
            logger.info(f"Legal info received: {data}")
            return data


class ExtractionClient:
    """Client for information-extractor service."""

    def __init__(self) -> None:
        self.base_url = settings.extraction_service_url

    async def extract_documents(self, directory: str = "") -> dict:
        """
        Extract information from documents.

        Args:
            directory: Directory path in MinIO bucket

        Returns:
            Dictionary with extraction data

        Raises:
            httpx.HTTPError: If the request fails
        """
        url = f"{self.base_url}/extract"

        async with httpx.AsyncClient() as client:
            logger.info(f"Calling extraction service: {url} with directory: {directory}")
            response = await client.post(
                url, json={"directory": directory}, timeout=120.0  # Longer timeout for extraction
            )
            response.raise_for_status()
            data = response.json()
            logger.info(f"Extraction data received: {data}")
            return data


class DocumentFillerClient:
    """Client for document-filler service."""

    def __init__(self) -> None:
        self.base_url = settings.document_filler_service_url

    async def fill_document(self, form_data: dict) -> dict:
        """
        Fill PDF form with provided data.

        Args:
            form_data: Dictionary with field mappings (a1, a2, a3, etc.)

        Returns:
            Dictionary with filled document information

        Raises:
            httpx.HTTPError: If the request fails
        """
        url = f"{self.base_url}/fill"

        async with httpx.AsyncClient() as client:
            logger.info(f"Calling document-filler service: {url}")
            logger.info(f"Form data: {form_data}")
            response = await client.post(
                url, json=form_data, timeout=60.0
            )
            response.raise_for_status()
            data = response.json()
            logger.info(f"Document filled successfully: {data}")
            return data
