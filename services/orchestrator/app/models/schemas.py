"""Data models and schemas for orchestrator service."""

from pydantic import BaseModel, Field


class ProcessRequest(BaseModel):
    """Request model for processing."""

    siren: str = Field(..., description="SIREN number (9 digits)")
    directory: str = Field(default="", description="Directory path for document extraction")


class TransformedData(BaseModel):
    """Final transformed data model with renamed fields."""

    a1: str = Field(default="", description="SIREN number")
    a2: str = Field(default="", description="Raison sociale")
    a3: str = Field(default="", description="Address")
    a4: str | None = Field(None, description="End of year concerned (31/12/YYYY)")
    a5: str | None = Field(None, description="PDL number")
    a8: float | None = Field(None, description="Total consumption")
    a10: float | None = Field(None, description="Accise value 1 (from accises[0])")
    a11: float | None = Field(None, description="Accise value 2 (from accises[1])")
    a12: float | None = Field(None, description="Accise value 3 (from accises[2])")
    a16: float | None = Field(None, description="Valeur ajoutée")
    a17: float | None = Field(None, description="Total consumption (duplicate of a8)")
    a18: float | None = Field(None, description="Électro-intensité")

    cac1: str = Field(default="/Yes", description="Fixed value /Yes")
    cac4: str = Field(default="/1", description="Fixed value /1")
    cac5: str = Field(default="/1", description="Fixed value /1")
    cac6: str = Field(default="/1", description="Fixed value /1")


class ProcessResponse(BaseModel):
    """Response model for processing."""

    success: bool = Field(..., description="Whether the processing was successful")
    message: str | None = Field(None, description="Status or error message")
    data: TransformedData | None = Field(None, description="Transformed data")
    filled_document: dict | None = Field(None, description="Response from document-filler service")
    raw_legal_info: dict | None = Field(None, description="Raw data from legal-information-retrieval")
    raw_extraction: dict | None = Field(None, description="Raw data from information-extractor")
