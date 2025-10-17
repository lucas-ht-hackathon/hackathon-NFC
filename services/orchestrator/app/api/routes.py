"""API routes for orchestrator service."""

import logging

from fastapi import APIRouter, HTTPException, status

from ..clients.service_clients import DocumentFillerClient, ExtractionClient, LegalInfoClient
from ..models.schemas import ProcessRequest, ProcessResponse
from ..services.transformer import transform_data

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/v1", tags=["orchestration"])


@router.post("/process", response_model=ProcessResponse)
async def process_data(request: ProcessRequest) -> ProcessResponse:
    """
    Process data by orchestrating calls to legal-info and extraction services.

    Steps:
    1. Call legal-information-retrieval service with SIREN
    2. Call information-extractor service with directory
    3. Transform and combine data into final format

    Args:
        request: ProcessRequest with siren and directory

    Returns:
        ProcessResponse with transformed data
    """
    logger.info(f"Processing request for SIREN: {request.siren}, directory: {request.directory}")

    try:
        # Step 1: Get legal information
        legal_client = LegalInfoClient()
        legal_info = await legal_client.get_company_info(request.siren)

        # Step 2: Extract document information
        extraction_client = ExtractionClient()
        extraction_data = await extraction_client.extract_documents(request.directory)

        # Check if extraction was successful
        if not extraction_data.get("success", False):
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Document extraction failed: {extraction_data.get('message', 'Unknown error')}",
            )

        # Step 3: Transform data
        transformed_data = transform_data(legal_info, extraction_data)

        # Step 4: Fill PDF document with transformed data
        document_filler_client = DocumentFillerClient()
        filled_document = await document_filler_client.fill_document(
            transformed_data.model_dump()
        )

        return ProcessResponse(
            success=True,
            message="Data processed and document filled successfully",
            data=transformed_data,
            filled_document=filled_document,
            raw_legal_info=legal_info,
            raw_extraction=extraction_data,
        )

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error processing data: {e}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error processing data: {e!s}",
        ) from e


@router.get("/health")
async def health_check() -> dict[str, str]:
    """Health check endpoint."""
    return {"status": "healthy", "service": "orchestrator"}
