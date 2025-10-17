"""
Test examples for French invoice extraction
"""

# Example 1: Typical EDF invoice
EXAMPLE_EDF_INVOICE = """
╔══════════════════════════════════════════════════════════════╗
║                  EDF - Électricité de France                 ║
║                 SIRET: 552 081 317 00001                     ║
║            22-30 Avenue de Wagram, 75008 Paris               ║
║                   Tél: 09 69 32 15 15                        ║
╚══════════════════════════════════════════════════════════════╝

FACTURE N°: FACT-2024-003456
Date d'émission: 15/03/2024
Date d'échéance: 15/04/2024

───────────────────────────────────────────────────────────────
DESTINATAIRE:

SARL BOULANGERIE MARTIN
Raison sociale: BOULANGERIE MARTIN
SIRET client: 123 456 789 00012
Adresse de facturation: 
  15 Rue de la République
  69001 Lyon
Contact: M. Jean Martin
Tél: 04 78 12 34 56
Email: contact@boulangerie-martin.fr
───────────────────────────────────────────────────────────────

PÉRIODE DE FACTURATION: Du 01/02/2024 au 29/02/2024

POINT DE LIVRAISON:
  Adresse: 15 Rue de la République, 69001 Lyon
  N° PDL: 01234567890123
  N° Compteur: A1B2C3D4E5
  Puissance souscrite: 36 kVA
  Tarif: Bleu (Heures Pleines / Heures Creuses)

───────────────────────────────────────────────────────────────
DÉTAIL DE LA CONSOMMATION:

  Énergie consommée:
    - Heures Pleines:  823 kWh × 0,1845 €/kWh = 151,84 €
    - Heures Creuses:  412 kWh × 0,1456 €/kWh =  59,99 €
  
  Total énergie:       1 235 kWh
  
  Abonnement mensuel:                           42,50 €
  Contribution tarifaire acheminement (CTA):    12,30 €
  
  ─────────────────────────────────────────────────────────────
  TOTAL HT:                                    266,63 €
  TVA 20%:                                      53,33 €
  ─────────────────────────────────────────────────────────────
  TOTAL TTC (à payer):                         319,96 €
───────────────────────────────────────────────────────────────

INFORMATIONS COMPLÉMENTAIRES:
  - TVA intracommunautaire EDF: FR03552081317
  - Mode de paiement: Prélèvement automatique
  - Échéance: 15/04/2024
  
Pour toute question: service-client@edf.fr
"""

EXPECTED_EXTRACTION_1 = {
    "supplier": {
        "name": "EDF",
        "siret": "55208131700001",
        "address": "22-30 Avenue de Wagram, 75008 Paris",
        "phone": "09 69 32 15 15",
        "email": "service-client@edf.fr",
        "vat_number": "FR03552081317"
    },
    "customer": {
        "name": "BOULANGERIE MARTIN",
        "siret": "12345678900012",
        "address": "15 Rue de la République, 69001 Lyon",
        "contact_name": "M. Jean Martin",
        "phone": "04 78 12 34 56",
        "email": "contact@boulangerie-martin.fr"
    },
    "invoice": {
        "invoice_number": "FACT-2024-003456",
        "invoice_date": "15/03/2024",
        "due_date": "15/04/2024",
        "period_start": "01/02/2024",
        "period_end": "29/02/2024",
        "total_amount_ht": 266.63,
        "vat_amount": 53.33,
        "total_amount_ttc": 319.96,
        "consumption_kwh": 1235.0,
        "meter_number": "01234567890123",
        "contract_number": None
    }
}


# Example 2: ENGIE invoice with different format
EXAMPLE_ENGIE_INVOICE = """
╔══════════════════════════════════════════════════════════════╗
║                         ENGIE                                ║
║                 Votre fournisseur d'énergie                  ║
╚══════════════════════════════════════════════════════════════╝

ENGIE S.A.
SIREN: 542 107 651
Siège social: 1 Place Samuel de Champlain, 92400 Courbevoie
Service client: 09 69 39 99 93

───────────────────────────────────────────────────────────────
                    FACTURE ÉLECTRICITÉ
───────────────────────────────────────────────────────────────

Référence facture: ENG-2024-789012
Émise le: 10 mars 2024
À payer avant le: 10 avril 2024

Client:
  PME INDUSTRIE LECLERCQ SAS
  N° SIRET: 987 654 321 00045
  35 Avenue des Champs, 59000 Lille
  
  Contact: Mme Sophie Leclercq
  Téléphone: 03 20 45 67 89
  Courriel: comptabilite@leclercq-industrie.fr
  N° TVA intracommunautaire: FR89987654321

Site de consommation:
  35 Avenue des Champs, 59000 Lille
  Point de Livraison (PDL): 98765432109876
  Puissance: 250 kVA (Tarif Jaune)

───────────────────────────────────────────────────────────────
PÉRIODE: Janvier 2024 (01/01/2024 - 31/01/2024)

CONSOMMATION:
  Énergie active: 15 234 kWh (15,234 MWh)
  
DÉTAIL DES MONTANTS:
  Fourniture d'énergie:              2 845,34 € HT
  Acheminement (TURPE):              1 234,56 € HT
  Taxes et contributions:
    - CSPE:                            156,78 € HT
    - TCFE:                             89,45 € HT
    - CTA:                              45,23 € HT
  ─────────────────────────────────────────────
  Sous-total HT:                     4 371,36 €
  TVA à 20%:                           874,27 €
  ─────────────────────────────────────────────
  MONTANT TOTAL TTC:                 5 245,63 €
───────────────────────────────────────────────────────────────

Votre contrat: ENG-CONT-2023-12345
Mode de règlement: Virement bancaire
Référence à rappeler: ENG-2024-789012
"""

EXPECTED_EXTRACTION_2 = {
    "supplier": {
        "name": "ENGIE",
        "siret": "54210765100001",  # SIREN + établissement principal
        "address": "1 Place Samuel de Champlain, 92400 Courbevoie",
        "phone": "09 69 39 99 93",
        "email": None,
        "vat_number": None
    },
    "customer": {
        "name": "PME INDUSTRIE LECLERCQ SAS",
        "siret": "98765432100045",
        "address": "35 Avenue des Champs, 59000 Lille",
        "contact_name": "Mme Sophie Leclercq",
        "phone": "03 20 45 67 89",
        "email": "comptabilite@leclercq-industrie.fr",
        "vat_number": "FR89987654321"
    },
    "invoice": {
        "invoice_number": "ENG-2024-789012",
        "invoice_date": "10/03/2024",
        "due_date": "10/04/2024",
        "period_start": "01/01/2024",
        "period_end": "31/01/2024",
        "total_amount_ht": 4371.36,
        "vat_amount": 874.27,
        "total_amount_ttc": 5245.63,
        "consumption_kwh": 15234.0,
        "meter_number": "98765432109876",
        "contract_number": "ENG-CONT-2023-12345"
    }
}


# Example 3: Contract (not an invoice)
EXAMPLE_CONTRACT = """
╔══════════════════════════════════════════════════════════════╗
║              TOTALENERGIES - Contrat de Fourniture           ║
╚══════════════════════════════════════════════════════════════╝

TOTALENERGIES ÉLECTRICITÉ ET GAZ FRANCE
SIRET: 433 734 431 00112
Siège: 163 Esplanade du Général de Gaulle, 92400 Courbevoie
Contact: 09 70 80 69 69

───────────────────────────────────────────────────────────────
              CONTRAT DE FOURNITURE D'ÉLECTRICITÉ
───────────────────────────────────────────────────────────────

N° Contrat: TE-2024-CONT-567890
Date de signature: 15 janvier 2024
Date de prise d'effet: 01 février 2024
Durée: 24 mois (jusqu'au 31 janvier 2026)

CLIENT:
  Entreprise: GARAGE AUTOMOBILE DUPONT SARL
  SIRET: 456 789 123 00078
  Adresse: 78 Route de Paris, 33000 Bordeaux
  
  Représentant légal: M. Pierre Dupont
  Téléphone: 05 56 78 90 12
  Email: contact@garage-dupont.fr

SITE DE LIVRAISON:
  78 Route de Paris, 33000 Bordeaux
  N° PDL: 12345678901234
  Puissance souscrite: 36 kVA
  
CONDITIONS TARIFAIRES:
  - Offre: "Heures Super Creuses"
  - Prix abonnement: 15,50 € HT/mois
  - Prix énergie HP: 0,1952 € HT/kWh
  - Prix énergie HC: 0,1587 € HT/kWh
  - Prix énergie HSC: 0,1245 € HT/kWh
  
  TVA applicable: 20%

Estimations annuelles:
  - Consommation estimée: 18 000 kWh/an
  - Coût estimé: 3 200 € TTC/an

Mode de paiement: Prélèvement automatique mensuel
"""

EXPECTED_EXTRACTION_3 = {
    "supplier": {
        "name": "TOTALENERGIES",
        "siret": "43373443100112",
        "address": "163 Esplanade du Général de Gaulle, 92400 Courbevoie",
        "phone": "09 70 80 69 69",
        "email": None,
        "vat_number": None
    },
    "customer": {
        "name": "GARAGE AUTOMOBILE DUPONT SARL",
        "siret": "45678912300078",
        "address": "78 Route de Paris, 33000 Bordeaux",
        "contact_name": "M. Pierre Dupont",
        "phone": "05 56 78 90 12",
        "email": "contact@garage-dupont.fr",
        "vat_number": None
    },
    "invoice": None  # This is a contract, not an invoice
}


# Example 4: Document with mixed/messy formatting
EXAMPLE_MESSY_INVOICE = """
EDF ENTREPRISES
552081317 00001
22 30 AV WAGRAM 75008 PARIS

FACTURE
N FACT2024001234

Date 20/02/2024  Echeance 20/03/2024

Client
RESTAURANT LE GOURMET
SARL LE GOURMET SARL
789012345 00067
12 RUE DU MARCHE
31000 TOULOUSE

PDL 56789012345678
Periode 01012024 au 31012024

Conso 2456 KWH

Montant HT 456.78 EUR
TVA 20 POURCENT 91.36 EUR
MONTANT TTC 548.14 EUR
"""

EXPECTED_EXTRACTION_4 = {
    "supplier": {
        "name": "EDF",
        "siret": "55208131700001",
        "address": "22-30 Avenue de Wagram, 75008 Paris",
        "phone": None,
        "email": None,
        "vat_number": None
    },
    "customer": {
        "name": "RESTAURANT LE GOURMET",
        "siret": "78901234500067",
        "address": "12 Rue du Marché, 31000 Toulouse",
        "contact_name": None,
        "phone": None,
        "email": None,
        "vat_number": None
    },
    "invoice": {
        "invoice_number": "FACT2024001234",
        "invoice_date": "20/02/2024",
        "due_date": "20/03/2024",
        "period_start": "01/01/2024",
        "period_end": "31/01/2024",
        "total_amount_ht": 456.78,
        "vat_amount": 91.36,
        "total_amount_ttc": 548.14,
        "consumption_kwh": 2456.0,
        "meter_number": "56789012345678",
        "contract_number": None
    }
}


# Test edge cases
EDGE_CASE_1_NO_SIRET = """
FACTURE EDF
N° FACT-2024-999

Fournisseur: EDF
Client: Monsieur Jean Martin (particulier)
15 Rue de la Paix, 75001 Paris

Consommation: 156 kWh
Total TTC: 45,67 €
"""

EDGE_CASE_2_AVOIR = """
EDF - AVOIR (REMBOURSEMENT)
SIRET: 552 081 317 00001

Client: SARL MARTIN
SIRET: 123456789 00012

N° Avoir: AV-2024-001
Date: 15/03/2024

Montant à rembourser: -125,50 € TTC
(Trop-perçu facture FACT-2024-001)
"""


def test_extraction(document_text: str, expected: dict):
    """
    Helper function to test extraction
    
    Usage:
    result = extract_documents([{
        "filename": "test.pdf",
        "text_content": document_text
    }], model_name="gpt-4o-mini")
    
    assert result.supplier.siret == expected["supplier"]["siret"]
    # etc.
    """
    pass


if __name__ == "__main__":
    print("📋 Test examples loaded")
    print(f"Example 1: EDF invoice - {len(EXAMPLE_EDF_INVOICE)} chars")
    print(f"Example 2: ENGIE invoice - {len(EXAMPLE_ENGIE_INVOICE)} chars")
    print(f"Example 3: Contract - {len(EXAMPLE_CONTRACT)} chars")
    print(f"Example 4: Messy format - {len(EXAMPLE_MESSY_INVOICE)} chars")
