"""Main application module for orchestrator service."""

import logging
import os

from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from .api.routes import router
from .clients import service_clients
from .services.transformer import transform_data

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)


class GenerateRequest(BaseModel):
    """Request model for document generation."""

    siren: str = Field(..., description="SIREN number (9 digits)")
    directory: str = Field(default="", description="Directory path for document extraction")


class GenerateResponse(BaseModel):
    """Response model for document generation."""

    success: bool = Field(..., description="Whether the generation was successful")
    message: str = Field(..., description="Status message")
    data: dict | None = Field(None, description="Transformed data with renamed fields")
    filled_document: dict | None = Field(None, description="Document filler response")
    raw_legal_info: dict | None = Field(None, description="Raw legal information")
    raw_extraction: dict | None = Field(None, description="Raw extraction data")


app = FastAPI(
    title="Orchestrator API",
    description="Orchestrator service for managing microservices integration",
    version="0.1.0",
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(router)


@app.get("/")
def read_root() -> dict[str, str]:
    return {
        "service": "Orchestrator",
        "version": "0.1.0",
        "status": "running",
    }


@app.post("/generate", response_model=GenerateResponse)
async def generate_document(request: GenerateRequest) -> GenerateResponse:
    """
    Generate a filled document by orchestrating all microservices.

    This endpoint synchronously:
    1. Retrieves legal information from legal-information-retrieval service
    2. Extracts data from documents via information-extractor service
    3. Transforms and maps data to required fields (a1-a18, cac1, cac7)
    4. Fills the PDF form via document-filler service

    Args:
        request: GenerateRequest with siren and directory

    Returns:
        GenerateResponse with all processed data and filled document
    """
    logger.info(f"Starting document generation for SIREN: {request.siren}, directory: {request.directory}")

    try:
        # Step 1: Get legal information
        legal_info = await service_clients.get_company_info(request.siren)
        logger.info("Legal information retrieved successfully")

        # Step 2: Extract document information
        extraction_data = await service_clients.extract_documents(request.directory)
        logger.info("Document extraction completed")

        # Check if extraction was successful
        if not extraction_data.get("success", False):
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Document extraction failed: {extraction_data.get('message', 'Unknown error')}",
            )

        # Step 3: Transform data
        transformed_data = transform_data(legal_info, extraction_data)
        logger.info("Data transformation completed")

        # Step 4: Fill PDF document
        filled_document = await service_clients.fill_document(
            transformed_data.model_dump()
        )
        logger.info("Document filling completed successfully")

        return GenerateResponse(
            success=True,
            message="Document generated successfully",
            data=transformed_data.model_dump(),
            filled_document=filled_document,
            raw_legal_info=legal_info,
            raw_extraction=extraction_data,
        )

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error generating document: {e}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error generating document: {e!s}",
        ) from e


if __name__ == "__main__":
    import uvicorn

    port = int(os.environ.get("PORT", "8000"))
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=port,
        reload=True,
    )
