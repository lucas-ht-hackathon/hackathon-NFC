import re

from pydantic import BaseModel, Field, field_validator


class CompanyIdentifier(BaseModel):
    """Request model for company lookup."""

    identifier: str = Field(..., description="SIRET (14 digits) or SIREN (9 digits)")

    @field_validator("identifier")
    @classmethod
    def validate_identifier(cls, v: str) -> str:
        """Validate SIRET or SIREN format."""
        v = v.strip().replace(" ", "")
        if not re.match(r"^\d{9}$|^\d{14}$", v):
            raise ValueError("Identifier must be 9 digits (SIREN) or 14 digits (SIRET)")
        return v


class Address(BaseModel):
    """Company address information."""

    street: str | None = None
    postal_code: str | None = None
    city: str | None = None
    country: str = "France"


class CompanyInfo(BaseModel):
    """Company information response - full internal model."""

    siren: str = Field(..., description="9-digit SIREN number")
    siret: str | None = Field(None, description="14-digit SIRET number")
    legal_name: str = Field(..., description="Legal name of the company")
    commercial_name: str | None = Field(None, description="Commercial name if different")
    legal_form: str | None = Field(None, description="Legal form (SARL, SAS, etc.)")
    address: Address | None = None
    creation_date: str | None = Field(None, description="Company creation date")
    naf_code: str | None = Field(None, description="NAF/APE code")
    activity_description: str | None = Field(None, description="Activity description")
    employee_count: str | None = Field(None, description="Number of employees")
    status: str = Field(..., description="Company status (active, closed, etc.)")


class SimplifiedCompanyResponse(BaseModel):
    """Simplified company information response - only essential fields."""

    raison_sociale: str = Field(
        ..., description="Combined legal name and legal form (e.g., 'ACME SARL')"
    )
    address: str = Field(..., description="Full formatted address")
    siren: str = Field(..., description="9-digit SIREN number")


class ErrorResponse(BaseModel):
    """Error response model."""

    error: str = Field(..., description="Error message")
    detail: str | None = Field(None, description="Additional error details")
