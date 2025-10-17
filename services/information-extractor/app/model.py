from __future__ import annotations

from pydantic import BaseModel, Field


class Supplier(BaseModel):
    name: str = Field(..., description="Supplier company name")
    siret: str | None = Field(
        None, description="Supplier SIRET number (French business identifier)"
    )


class Customer(BaseModel):
    name: str = Field(..., description="Customer company name")
    siret: str | None = Field(
        None, description="Customer SIRET number (French business identifier)"
    )


class DocumentExtraction(BaseModel):
    supplier: Supplier = Field(..., description="Information about the energy supplier")
    customer: Customer = Field(..., description="Information about the customer/client")


class DocumentExtractionResult(BaseModel):
    success: bool = Field(..., description="Whether the extraction was successful")
    message: str | None = Field(None, description="Error message if extraction failed")
    document_id: str | None = Field(
        None, description="ID of the saved extraction document in the database"
    )
    extraction: DocumentExtraction | None = Field(
        None, description="Extracted document information"
    )
