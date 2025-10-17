from __future__ import annotations

from pydantic import BaseModel, Field


class CompanyInfo(BaseModel):
    """Structured company information - works for both supplier and customer"""
    
    name: str | None = Field(
        None, 
        description="Company legal name (raison sociale in French). Examples: 'EDF', 'ENGIE', 'SARL Martin'"
    )
    
    siren: str | None = Field(
        None,
        description="French SIREN number (9 digits). Look for 'SIREN' in French documents"
    )
    
    address: str | None = Field(
        None,
        description="Full postal address. May be labeled as 'Adresse', 'Adresse de facturation', 'Siège social'"
    )
    
    contact_name: str | None = Field(
        None,
        description="Contact person name. May appear as 'Contact', 'Nom du contact', 'Interlocuteur'"
    )
    
    phone: str | None = Field(
        None,
        description="Phone number. Look for 'Téléphone', 'Tél.', 'Tel', 'Phone'"
    )
    
    email: str | None = Field(
        None,
        description="Email address. Look for 'Email', 'E-mail', 'Courriel', 'Adresse électronique'"
    )
    
    vat_number: str | None = Field(
        None,
        description="VAT/TVA number. Look for 'TVA', 'N° TVA', 'TVA intracommunautaire', 'VAT number'"
    )


class MonthlyConsumption(BaseModel):
    """Monthly energy consumption data"""

    month: str | None = Field(
        None,
        description="Month identifier (e.g., '2024-01', 'Janvier 2024')"
    )

    consumption_kwh: float | None = Field(
        None,
        description="Energy consumption for this month in kWh or MWh"
    )


class TaxFormData(BaseModel):
    """Tax form specific data from 2040-TIC forms"""

    accises: list[float] = Field(
        default_factory=list,
        description="Values from rows AD, AE, and AF of 2040-TIC-ERA-E-SD file (accise amounts)"
    )

    valeur_ajoutee: float | None = Field(
        None,
        description="'Valeur ajoutée' value from row J of 2040-TIC-VA-E-SD file"
    )

    electro_intensite: float | None = Field(
        None,
        description="'Électro-intensité' value from row L of 2040-TIC-VA-E-SD file"
    )


class InvoiceDetails(BaseModel):
    """Invoice-specific information for energy bills"""

    invoice_number: str | None = Field(
        None,
        description="Invoice/bill number. Look for 'Facture N°', 'N° de facture', 'Invoice number', 'Référence'"
    )

    invoice_date: str | None = Field(
        None,
        description="Invoice date. Look for 'Date de facture', 'Date d\\'émission', 'Invoice date', 'Émise le'"
    )

    due_date: str | None = Field(
        None,
        description="Payment due date. Look for 'Date d\\'échéance', 'À payer avant le', 'Due date'"
    )

    period_start: str | None = Field(
        None,
        description="Billing period start. Look for 'Période du', 'Début période', 'Du' (followed by date)"
    )

    period_end: str | None = Field(
        None,
        description="Billing period end. Look for 'au', 'Fin période', 'Until'"
    )

    total_amount_ht: float | None = Field(
        None,
        description="Total amount excluding VAT (Hors Taxes). Look for 'Total HT', 'Montant HT', 'Sous-total'"
    )

    total_amount_ttc: float | None = Field(
        None,
        description="Total amount including VAT (Toutes Taxes Comprises). Look for 'Total TTC', 'Montant TTC', 'Total à payer'"
    )

    vat_amount: float | None = Field(
        None,
        description="VAT amount. Look for 'Montant TVA', 'TVA', 'Tax amount'"
    )

    consumption_kwh: float | None = Field(
        None,
        description="Energy consumption in kWh or MWh. Look for 'Consommation', 'kWh', 'MWh', 'Énergie consommée'"
    )

    meter_number: str | None = Field(
        None,
        description="Electricity meter number (PDL - Point De Livraison). Look for 'N° PDL', 'Compteur', 'Point de livraison', 'Meter number'"
    )

    contract_number: str | None = Field(
        None,
        description="Contract reference. Look for 'N° de contrat', 'Référence contrat', 'Contract number'"
    )


class DocumentExtraction(BaseModel):
    """Complete extraction from energy invoices/documents"""

    supplier: CompanyInfo = Field(
        ...,
        description="Energy supplier information (fournisseur d'énergie). Usually EDF, Engie, TotalEnergies, etc."
    )

    customer: CompanyInfo = Field(
        ...,
        description="Customer/client information (client). The company receiving the invoice."
    )

    invoice: InvoiceDetails | None = Field(
        None,
        description="Invoice-specific details if this is an invoice/bill"
    )

    # New required fields
    end_of_year_concerned: str | None = Field(
        None,
        description="End of year date in format '31/12/YYYY' where YYYY is the year from the most recent invoice"
    )

    pdl_number: str | None = Field(
        None,
        description="PDL/Compteur number found in invoices (Point De Livraison / Meter number)"
    )

    total_consumption: float | None = Field(
        None,
        description="Total sum of all monthly consumption values in kWh or MWh (sum of all monthly_consumptions)"
    )

    monthly_consumptions: list[MonthlyConsumption] = Field(
        default_factory=list,
        description="Detailed monthly consumption data with month identifiers and values"
    )

    accises: list[float] = Field(
        default_factory=list,
        description="Total of rows AD, AE and AF from 2040-TIC-ERA-E-SD file"
    )

    valeur_ajoutee: float | None = Field(
        None,
        description="'Valeur ajoutée' located at row J of 2040-TIC-VA-E-SD file"
    )

    electro_intensite: float | None = Field(
        None,
        description="'Électro-intensité' located at row L of 2040-TIC-VA-E-SD file"
    )

class DocumentExtractionResult(BaseModel):
    success: bool = Field(..., description="Whether the extraction was successful")
    message: str | None = Field(None, description="Error message if extraction failed")
    extraction_id: str | None = Field(
        None, description="ID of the saved extraction document in the database"
    )
    extraction: DocumentExtraction | None = Field(
        None, description="Extracted document information"
    )
