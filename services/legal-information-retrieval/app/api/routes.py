from fastapi import APIRouter, HTTPException, status

from ..models.schemas import (
    CompanyIdentifier,
    CompanyInfo,
    ErrorResponse,
    SimplifiedCompanyResponse,
)
from ..services.insee_client import InseeApiError, InseeClient


router = APIRouter(prefix="/api/v1", tags=["companies"])


def _format_company_response(company: CompanyInfo) -> SimplifiedCompanyResponse:
    """Transform full CompanyInfo into simplified response format."""
    # Combine legal_name and legal_form into raison_sociale
    raison_sociale = company.legal_name
    if company.legal_form:
        raison_sociale = f"{company.legal_name} {company.legal_form}"

    # Format address as a single string
    address_parts = []
    if company.address:
        if company.address.street:
            address_parts.append(company.address.street)
        if company.address.postal_code:
            address_parts.append(company.address.postal_code)
        if company.address.city:
            address_parts.append(company.address.city)
        if company.address.country and company.address.country != "France":
            address_parts.append(company.address.country)

    address = ", ".join(address_parts) if address_parts else "Address not available"

    return SimplifiedCompanyResponse(
        raison_sociale=raison_sociale, address=address, siren=company.siren
    )


@router.post(
    "/company",
    response_model=SimplifiedCompanyResponse,
    responses={
        404: {"model": ErrorResponse, "description": "Company not found"},
        500: {"model": ErrorResponse, "description": "Internal server error"},
    },
    summary="Get company information",
    description="Retrieve simplified company information using SIRET (14 digits) or SIREN (9 digits)",
)
async def get_company_info(identifier: CompanyIdentifier) -> SimplifiedCompanyResponse:
    """
    Retrieve company information from INSEE API.

    - **identifier**: SIRET (14 digits) or SIREN (9 digits)

    Returns simplified response with: raison_sociale, address, siren
    """
    insee_client = InseeClient()

    try:
        # Determine if SIREN or SIRET based on length
        if len(identifier.identifier) == 9:
            company = await insee_client.get_company_by_siren(identifier.identifier)
        else:  # 14 digits
            company = await insee_client.get_company_by_siret(identifier.identifier)

        return _format_company_response(company)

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
    response_model=SimplifiedCompanyResponse,
    responses={
        404: {"model": ErrorResponse, "description": "Company not found"},
        500: {"model": ErrorResponse, "description": "Internal server error"},
    },
    summary="Get company information (GET)",
    description="Retrieve simplified company information using SIRET (14 digits) or SIREN (9 digits) via GET",
)
async def get_company_info_by_id(identifier: str) -> SimplifiedCompanyResponse:
    """
    Retrieve company information from INSEE API using GET method.

    - **identifier**: SIRET (14 digits) or SIREN (9 digits) in URL path

    Returns simplified response with: raison_sociale, address, siren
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
