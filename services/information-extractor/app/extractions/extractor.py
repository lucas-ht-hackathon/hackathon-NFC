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

    system_prompt = """You are an expert at extracting structured information from French energy invoices and tax documents.

IMPORTANT FRENCH TERMINOLOGY GUIDE:
- "Raison sociale" = Legal company name with legal form
- "SIREN" = French company registration numbers (9 digits)
- "Adresse" = Company address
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
- "N° PDL" / "Point De Livraison" = Meter/delivery point number (usually 14 digits)
- "Fournisseur" = Supplier (e.g., EDF, Engie, TotalEnergies)
- "Client" = Customer
- "Accise" = Excise tax on energy
- "Valeur ajoutée" = Added value (for tax calculation)
- "Électro-intensité" = Electro-intensity (ratio of electricity cost to added value)

TAX FORM TERMINOLOGY (2040-TIC forms):
- "2040-TIC-ERA-E-SD" = Tax form for energy excise (contains rows AD, AE, AF with accise amounts)
- "2040-TIC-VA-E-SD" = Tax form for added value and electro-intensity
- Row J = "Valeur ajoutée" (added value)
- Row L = "Électro-intensité" (electro-intensity percentage)
- Rows AD, AE, AF = Different accise tax amounts to be summed

EXTRACTION RULES:
1. Analyze ALL documents together and extract ONE unified set of information
2. If information appears in multiple documents, prefer the most complete/recent data
3. Extract dates in their original format (don't convert)
4. For SIREN: look for exactly 9 digits, remove spaces: "123456789"
5. For amounts: extract numerical values, note if HT (excl. VAT) or TTC (incl. VAT)
6. Use null for fields that cannot be found
7. The supplier is usually a well-known energy company (EDF, Engie, Enedis, etc.)
8. The customer is the recipient of the invoice

SPECIFIC FIELD EXTRACTION RULES:
- end_of_year_concerned: Find the most recent invoice year and format as "31/12/YYYY"
- pdl_number: Look for "N° PDL", "PDL", "Point de livraison" (typically 14 digits)
- monthly_consumptions: Extract month identifiers WITH their consumption values
- total_consumption: Calculate the SUM of all monthly consumption values (single float number)
- accises: From file "2040-TIC-ERA-E-SD", extract values from rows AD, AE, and AF
- valeur_ajoutee: From file "2040-TIC-VA-E-SD", extract value from row J
- electro_intensite: From file "2040-TIC-VA-E-SD", extract value from row L"""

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

1. COMPANY INFORMATION:
   - Supplier: raison sociale, SIREN, address (energy provider like EDF, Engie)
   - Customer: raison sociale, SIREN, address (invoice recipient)

2. INVOICE INFORMATION:
   - Invoice details: number, dates, amounts
   - PDL number (meter/delivery point - typically 14 digits)

3. CONSUMPTION DATA:
   - Extract ALL monthly consumption values in kWh or MWh
   - Create monthly_consumptions with identifiers: [{{"month": "2024-01", "consumption_kwh": 150.5}}, ...]
   - Calculate total_consumption: SUM of all monthly consumption values (single number)

4. END OF YEAR:
   - Find the most recent invoice year
   - Format as "31/12/YYYY" (e.g., "31/12/2024")

5. TAX FORM DATA (if present):
   - Look for file "2040-TIC-ERA-E-SD":
     * Extract values from rows AD, AE, and AF
     * Add to accises list: [value_AD, value_AE, value_AF]
   - Look for file "2040-TIC-VA-E-SD":
     * Extract "Valeur ajoutée" from row J
     * Extract "Électro-intensité" from row L

EXAMPLES OF WHAT TO LOOK FOR:

Supplier example:
- Name: "EDF" or "ENGIE" or "TotalEnergies"
- SIREN: "552081317" (9 digits, spaces removed)
- Address: "22-30 Avenue de Wagram, 75008 Paris"

Customer example:
- Name: "SARL BOULANGERIE MARTIN" (found near "Raison sociale:")
- SIREN: "123456789" (found near "SIREN client:", spaces removed)
- Address: "15 Rue de la République, 69001 Lyon"

Invoice example:
- Invoice number: "FACT2024-001234" (near "Facture N°")
- Total TTC: 1250.50 (near "Total TTC" or "Montant à payer")
- PDL: "12345678901234" (near "N° PDL" or "Point de livraison")

Monthly consumption example:
- Look for tables with months and consumption values
- January: 150.5 kWh, February: 180.2 kWh, March: 165.8 kWh
- monthly_consumptions: [{{"month": "2024-01", "consumption_kwh": 150.5}}, {{"month": "2024-02", "consumption_kwh": 180.2}}, {{"month": "2024-03", "consumption_kwh": 165.8}}]
- total_consumption: 496.5 (sum: 150.5 + 180.2 + 165.8)

Tax form example (2040-TIC-ERA-E-SD):
- Row AD: 1234.56
- Row AE: 2345.67
- Row AF: 3456.78
- Result: accises = [1234.56, 2345.67, 3456.78]

Tax form example (2040-TIC-VA-E-SD):
- Row J (Valeur ajoutée): 50000.00
- Row L (Électro-intensité): 15.5

IMPORTANT:
- Set fields to null if not found in any document
- If a document is not an invoice or tax form, extract what you can
- Ensure all numeric values are properly extracted as numbers, not strings"""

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
