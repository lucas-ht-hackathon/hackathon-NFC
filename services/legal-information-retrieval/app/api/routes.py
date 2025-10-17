from fastapi import APIRouter, HTTPException, status

from ..models.schemas import CompanyIdentifier, CompanyInfo, ErrorResponse
from ..services.insee_client import InseeApiError, InseeClient


router = APIRouter(prefix="/api/v1", tags=["companies"])


@router.post(
    "/company",
    response_model=CompanyInfo,
    responses={
        404: {"model": ErrorResponse, "description": "Company not found"},
        500: {"model": ErrorResponse, "description": "Internal server error"},
    },
    summary="Get company information",
    description="Retrieve company information using SIRET (14 digits) or SIREN (9 digits)",
)
async def get_company_info(identifier: CompanyIdentifier) -> CompanyInfo:
    """
    Retrieve company information from INSEE API.

    - **identifier**: SIRET (14 digits) or SIREN (9 digits)
    """
    insee_client = InseeClient()

    try:
        # Determine if SIREN or SIRET based on length
        if len(identifier.identifier) == 9:
            company = await insee_client.get_company_by_siren(identifier.identifier)
        else:  # 14 digits
            company = await insee_client.get_company_by_siret(identifier.identifier)

        return company

    except InseeApiError as e:
        if "not found" in str(e).lower():
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=str(e),
            ) from e
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e),
        ) from e
    except Exception as e:
        import traceback

        error_details = f"Unexpected error: {e!s}\n\nTraceback: {traceback.format_exc()}"
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=error_details,
        ) from e


@router.get(
    "/company/{identifier}",
    response_model=CompanyInfo,
    responses={
        404: {"model": ErrorResponse, "description": "Company not found"},
        500: {"model": ErrorResponse, "description": "Internal server error"},
    },
    summary="Get company information (GET)",
    description="Retrieve company information using SIRET (14 digits) or SIREN (9 digits) via GET",
)
async def get_company_info_by_id(identifier: str) -> CompanyInfo:
    """
    Retrieve company information from INSEE API using GET method.

    - **identifier**: SIRET (14 digits) or SIREN (9 digits) in URL path
    """
    # Validate and reuse the POST endpoint logic
    company_id = CompanyIdentifier(identifier=identifier)
    return await get_company_info(company_id)


@router.get(
    "/health",
    summary="Health check",
    description="Check if the service is running",
)
async def health_check() -> dict[str, str]:
    """Health check endpoint."""
    return {"status": "healthy", "service": "legal-info-retriever"}
