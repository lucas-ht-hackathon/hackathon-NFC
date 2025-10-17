from __future__ import annotations

from pydantic import BaseModel, Field


class CompanyInfo(BaseModel):
    """Structured company information - works for both supplier and customer"""
    
    name: str | None = Field(
        None, 
        description="Company legal name (raison sociale in French). Examples: 'EDF', 'ENGIE', 'SARL Martin'"
    )
    
    siret: str | None = Field(
        None,
        description="French SIRET number (14 digits). Look for 'SIRET', 'SIREN' or 'N° SIRET' in French documents"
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

class DocumentExtractionResult(BaseModel):
    success: bool = Field(..., description="Whether the extraction was successful")
    message: str | None = Field(None, description="Error message if extraction failed")
    document_id: str | None = Field(
        None, description="ID of the saved extraction document in the database"
    )
    extraction: DocumentExtraction | None = Field(
        None, description="Extracted document information"
    )
