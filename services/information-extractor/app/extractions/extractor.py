from __future__ import annotations

import logging
from typing import Any

from app.clients.openai import get_openai_client, get_openai_model
from app.extractions.loading import download_files
from app.extractions.saving import save_extraction_to_db
from app.model import DocumentExtraction, DocumentExtractionResult


logger = logging.getLogger(__name__)


def extract_documents(
    documents: list[dict[str, Any]],
    model_name: str,
) -> DocumentExtraction:
    client = get_openai_client()

    system_prompt = """You are an expert at extracting structured information from French energy invoices and documents.

IMPORTANT FRENCH TERMINOLOGY GUIDE:
- "Raison sociale" = Legal company name
- "SIRET" / "SIREN" = French company registration numbers (14 or 9 digits)
- "Adresse" / "Adresse de facturation" = Address / Billing address
- "TVA intracommunautaire" / "N° TVA" = VAT number
- "Facture N°" = Invoice number
- "Date de facture" / "Émise le" = Invoice date
- "Date d'échéance" / "À payer avant le" = Due date
- "Période du ... au ..." = Billing period (from ... to ...)
- "Total HT" = Total excluding VAT (Hors Taxes)
- "Total TTC" = Total including VAT (Toutes Taxes Comprises)
- "Montant TVA" = VAT amount
- "Consommation" = Energy consumption
- "kWh" / "MWh" = kilowatt-hour / megawatt-hour
- "N° PDL" / "Point De Livraison" = Meter/delivery point number
- "Fournisseur" = Supplier (e.g., EDF, Engie, TotalEnergies)
- "Client" = Customer

EXTRACTION RULES:
1. Analyze ALL documents together and extract ONE unified set of information
2. If information appears in multiple documents, prefer the most complete/recent data
3. Extract dates in their original format (don't convert)
4. For SIRET: look for exactly 14 digits, may have spaces (e.g., "123 456 789 00012")
5. For amounts: extract numerical values, note if HT (excl. VAT) or TTC (incl. VAT)
6. Use null for fields that cannot be found
7. The supplier is usually a well-known energy company (EDF, Engie, etc.)
8. The customer is the recipient of the invoice"""

    documents_text = []
    for i, doc in enumerate(documents, 1):
        documents_text.append(f"""--- DOCUMENT {i} ---
Filename: {doc["filename"]}
Content:
{doc["text_content"]}
""")

    user_prompt = f"""Extract information from these {len(documents)} French energy documents:

{chr(10).join(documents_text)}

EXTRACTION TASK:
Analyze all {len(documents)} document(s) together and provide:
1. SUPPLIER (fournisseur) information - the energy company issuing the invoice
2. CUSTOMER (client) information - the company/person receiving the invoice  
3. INVOICE details - billing information, amounts, consumption, dates

EXAMPLES OF WHAT TO LOOK FOR:

Supplier example:
- Name: "EDF" or "ENGIE" or "TotalEnergies"
- SIRET: "552 081 317 00001" (14 digits)
- Address: "22-30 Avenue de Wagram, 75008 Paris"

Customer example:
- Name: "SARL BOULANGERIE MARTIN" (found near "Raison sociale:")
- SIRET: "123 456 789 00012" (found near "SIRET client:")
- Address: "15 Rue de la République, 69001 Lyon"

Invoice example:
- Invoice number: "FACT2024-001234" (near "Facture N°")
- Total TTC: 1250.50 (near "Total TTC" or "Montant à payer")
- Consumption: 150.5 (near "Consommation" with "kWh" or "MWh")

If a document is not an invoice (e.g., a contract, a notice), extract what you can and set invoice to null."""

    try:
        completion = client.chat.completions.parse(
            model=model_name,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
            response_format=DocumentExtraction,
        )

        message = completion.choices[0].message
        if message.refusal:
            raise ValueError(f"OpenAI refused to complete: {message.refusal}")

        if not message.parsed:
            raise ValueError("OpenAI returned no parsed content")

        return message.parsed

    except Exception as e:
        logger.error(f"Error parsing documents: {e}")
        raise


def extract_from_directory(
    directory: str = "",
) -> DocumentExtractionResult:
    model_name = get_openai_model()
    documents = download_files(directory)

    if not documents:
        logger.error("No documents could be processed")
        return DocumentExtractionResult(
            success=False,
            message="No documents could be processed",
        )

    logger.info(f"Parsing {len(documents)} documents with OpenAI (combined extraction)...")
    try:
        parsed_result = extract_documents(documents, model_name)
    except Exception as e:
        logger.error(f"Error during parsing: {e}")
        return DocumentExtractionResult(
            success=False,
            message=f"Error during parsing: {e}",
        )

    try:
        extraction_id = save_extraction_to_db(parsed_result)
    except Exception as e:
        logger.error(f"Error saving to database: {e}")
        return DocumentExtractionResult(
            success=False,
            message=f"Error during saving: {e}",
        )

    logger.info(f"Batch processing completed successfully for {len(documents)} documents")
    return DocumentExtractionResult(
        success=True,
        extraction_id=extraction_id,
        extraction=parsed_result,
    )
