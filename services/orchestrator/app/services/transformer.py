"""Data transformation service."""

import logging

from ..models.schemas import TransformedData

logger = logging.getLogger(__name__)


def transform_data(extraction_data: dict) -> TransformedData:
    """
    Transform data from extraction service into the final format.

    The extraction_data follows the DocumentExtraction model structure with:
    - customer: CompanyInfo (name, siren, address)
    - supplier: CompanyInfo
    - invoice: InvoiceDetails (optional)
    - end_of_year_concerned: str
    - pdl_number: str
    - total_consumption: float
    - monthly_consumptions: list[MonthlyConsumption]
    - accises: list[float]
    - valeur_ajoutee: float
    - electro_intensite: float

    Args:
        extraction_data: Dictionary from information-extractor service

    Returns:
        TransformedData with renamed fields for PDF form
    """
    logger.info("Transforming data from extraction service")
    extraction = extraction_data.get("data", {})

    # Extract customer information (the company receiving the invoice)
    # This is nested in the 'customer' CompanyInfo object
    customer = extraction.get("customer", {})
    raison_sociale = customer.get("name", "")
    siren = customer.get("siren", "")
    address = customer.get("address", "")

    # Extract direct fields from extraction data
    end_of_year = extraction.get("end_of_year_concerned")
    pdl_number = extraction.get("pdl_number")
    total_consumption = extraction.get("total_consumption")
    valeur_ajoutee = extraction.get("valeur_ajoutee")
    electro_intensite = extraction.get("electro_intensite")

    # Extract accises array and split into individual fields
    accises = extraction.get("accises", [])
    accise_0 = accises[0] if len(accises) > 0 else None
    accise_1 = accises[1] if len(accises) > 1 else None
    accise_2 = accises[2] if len(accises) > 2 else None

    # Log extracted values for debugging
    logger.info(f"Extracted customer: name={raison_sociale}, siren={siren}")
    logger.info(f"Extracted values: pdl={pdl_number}, consumption={total_consumption}")
    logger.info(f"Extracted accises: {accises}")

    # Create transformed data with renamed fields
    transformed = TransformedData(
        a1=siren,  # siren
        a2=raison_sociale,  # raison_sociale
        a3=address,  # address
        a4=end_of_year,  # end_of_year_concerned
        a5=pdl_number,  # pdl_number
        a8=total_consumption,  # total_consumption
        a10=accise_0,  # accises[0]
        a11=accise_1,  # accises[1]
        a12=accise_2,  # accises[2]
        a16=valeur_ajoutee,  # valeur_ajoutee
        a17=total_consumption,  # total_consumption (duplicate)
        a18=electro_intensite,  # electro_intensite
        cac1="/Yes",  # Fixed value
        cac4="/1",  # Fixed value
        cac5="/1",  # Fixed value
        cac6="/1",  # Fixed value
    )

    logger.info(f"Data transformed successfully: {transformed.model_dump()}")
    return transformed
