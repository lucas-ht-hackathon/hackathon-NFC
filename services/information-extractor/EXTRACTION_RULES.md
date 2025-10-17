# 📋 Règles d'extraction pour documents français

## 🎯 Objectif
Ce document liste les règles et améliorations pour l'extraction d'informations depuis des factures d'électricité françaises.

---

## 🔑 Terminologie française → anglaise

### Informations entreprise
| Terme français | Équivalent anglais | Description | Règles d'extraction |
|----------------|-------------------|-------------|---------------------|
| **Raison sociale** | Legal company name | Nom légal de l'entreprise | Chercher près de "Raison sociale:", "Dénomination:", "Société:" |
| **SIRET** | Company ID (14 digits) | Identifiant unique 14 chiffres | Format: XXX XXX XXX XXXXX ou 14 chiffres sans espaces |
| **SIREN** | Company ID (9 digits) | Identifiant unique 9 chiffres | Format: XXX XXX XXX ou 9 chiffres sans espaces |
| **TVA intracommunautaire** | Intra-EU VAT number | N° TVA européen | Format: FR + 11 chiffres (ex: FR12345678901) |
| **Siège social** | Headquarters address | Adresse du siège | Adresse complète avec code postal |
| **Adresse de facturation** | Billing address | Adresse pour facturation | Peut différer du siège social |

### Informations facture
| Terme français | Équivalent anglais | Description | Règles d'extraction |
|----------------|-------------------|-------------|---------------------|
| **Facture N°** | Invoice number | Numéro de facture | Format variable: FACT-2024-001, 123456789, etc. |
| **Date de facture** | Invoice date | Date d'émission | Formats: DD/MM/YYYY, DD-MM-YYYY, "le DD mois YYYY" |
| **Émise le** | Issued on | Date d'émission (alt.) | Même format que ci-dessus |
| **Date d'échéance** | Due date | Date limite paiement | Chercher "À payer avant le", "Échéance", "Due date" |
| **Période du ... au ...** | Period from ... to ... | Période de facturation | Extraire 2 dates (début et fin) |
| **Total HT** | Total excl. VAT | Montant hors taxes | Nombre décimal (peut avoir € ou EUR) |
| **Total TTC** | Total incl. VAT | Montant toutes taxes comprises | C'est le montant à payer |
| **Montant TVA** | VAT amount | Montant de la TVA | Calculable: TTC - HT |
| **Taux TVA** | VAT rate | Taux de TVA en % | Généralement 20% pour électricité |

### Informations énergie
| Terme français | Équivalent anglais | Description | Règles d'extraction |
|----------------|-------------------|-------------|---------------------|
| **Consommation** | Energy consumption | Quantité d'énergie | Chercher nombre + "kWh" ou "MWh" |
| **kWh** | kilowatt-hour | Unité d'énergie | 1 MWh = 1000 kWh |
| **MWh** | megawatt-hour | Unité d'énergie (grandes conso) | Convertir si nécessaire |
| **N° PDL** | Delivery point number | Point De Livraison | Format: 14 chiffres (différent du SIRET!) |
| **Point de livraison** | Delivery point | Adresse de livraison | Peut être différente de facturation |
| **N° compteur** | Meter number | Numéro du compteur | Format variable selon fournisseur |
| **Puissance souscrite** | Subscribed power | Puissance en kVA | Ex: "36 kVA", "250 kVA" |
| **Tarif** | Tariff/Rate | Type de tarif | Ex: "Bleu", "Jaune", "Vert", "Heures creuses/pleines" |

---

## ✅ Règles d'extraction avancées

### 1. Identification du fournisseur vs client

**Règle** : Le fournisseur apparaît généralement en haut de la facture avec son logo.

**Fournisseurs d'électricité français courants** :
- EDF (Électricité de France)
- Engie (ex-GDF Suez)
- TotalEnergies (ex-Total Direct Énergie)
- Eni
- Vattenfall
- Alpiq
- Sélia
- Alterna
- Planète OUI
- Urban Solar Energy

**Indices fournisseur** :
- Apparaît avant le client dans le document
- Possède un SIRET commençant souvent par 552 (EDF), 542 (Engie)
- Adresse dans une grande ville (Paris, Lyon, etc.)
- Mention "Fournisseur", "Émetteur", "Votre fournisseur d'énergie"

**Indices client** :
- Apparaît après "Destinataire:", "Client:", "Facturé à:"
- Section distincte de l'en-tête
- SIRET différent du fournisseur

### 2. Extraction des montants

**Règles** :
```
1. Total HT < Total TTC toujours (sauf erreur)
2. TVA = Total TTC - Total HT
3. Chercher des lignes comme:
   - "Sous-total HT : 1 234,56 €"
   - "TVA (20%) : 246,91 €"
   - "TOTAL TTC : 1 481,47 €"
4. Formats numériques français: "1 234,56" ou "1.234,56" (virgule décimale)
5. Symboles: "€", "EUR", "euros"
```

**Cas spéciaux** :
- Avoir (crédit) : montant négatif
- Acompte : à déduire du total
- Report solde antérieur : ajouter au total

### 3. Extraction du SIRET

**Format officiel** : 14 chiffres exactement

**Variations rencontrées** :
```
- 123 456 789 00012 (avec espaces)
- 12345678900012 (sans espaces)
- 123.456.789.00012 (avec points - rare)
- SIRET: 123456789 00012 (avec étiquette)
```

**Règle de validation** :
```python
def is_valid_siret(siret: str) -> bool:
    digits = ''.join(c for c in siret if c.isdigit())
    return len(digits) == 14
```

**Erreurs courantes** :
- ❌ Confondre avec le N° PDL (aussi 14 chiffres)
- ❌ Prendre les 14 premiers chiffres d'un autre numéro
- ✅ Vérifier que c'est bien étiqueté "SIRET"

### 4. Extraction du N° PDL (Point De Livraison)

**Format** : 14 chiffres commençant généralement par 0, 1, 2 ou 3

**Différence avec SIRET** :
- PDL = identifiant du compteur électrique
- SIRET = identifiant de l'entreprise

**Indices** :
```
- "N° PDL:", "PDL:", "Point de livraison:"
- "N° PRM:" (pour Linky, nouveau format)
- Près de "Adresse de livraison", "Site de consommation"
```

### 5. Extraction des dates

**Formats français courants** :
```
- DD/MM/YYYY (ex: 15/03/2024)
- DD-MM-YYYY (ex: 15-03-2024)
- DD.MM.YYYY (ex: 15.03.2024)
- "le 15 mars 2024"
- "15 mars 2024"
```

**Règle** : Conserver le format original, ne pas convertir

**Contextes** :
- Date de facture : "Émise le", "Facture du", "Date:"
- Date d'échéance : "À payer avant le", "Échéance:", "Due date:"
- Période : "Du 01/01/2024 au 31/01/2024"

### 6. Extraction de la consommation

**Unités** :
- kWh (kilowatt-heure) : TPE, PME
- MWh (mégawatt-heure) : Industries (1 MWh = 1000 kWh)

**Formats** :
```
- "Consommation : 1 234 kWh"
- "Énergie consommée : 1,234 MWh"
- "Total énergie : 1234 kWh"
```

**Règle** : Extraire le nombre et l'unité séparément

### 7. Cas des documents non-factures

**Types de documents possibles** :
- Contrat de fourniture
- Attestation
- Relevé de compteur
- Avis d'échéance
- Courrier administratif

**Règle** :
```
SI document n'est PAS une facture :
  - Extraire supplier et customer si trouvés
  - Mettre invoice = null
  - Extraire ce qui est pertinent (dates contrat, puissance souscrite, etc.)
```

---

## 🧪 Exemples de prompts améliorés

### Exemple 1 : Avec contexte métier
```
You are extracting data from French electricity invoices for TICFE tax calculation purposes.

TICFE (Taxe Intérieure de Consommation Finale d'Électricité) requires:
- Precise consumption figures (kWh or MWh)
- VAT number (N° TVA intracommunautaire)
- SIRET for company identification
- Invoice amounts (HT and TTC)
- Billing period dates

Focus on extracting these fields accurately.
```

### Exemple 2 : Avec validation
```
After extracting data, validate:
1. SIRET must be exactly 14 digits
2. Total TTC should be greater than Total HT
3. VAT typically 20% for electricity (so TVA ≈ 0.20 × HT)
4. Consumption should be positive number
5. Dates should be in DD/MM/YYYY format

Flag any inconsistencies in the extraction.
```

### Exemple 3 : Avec priorités
```
EXTRACTION PRIORITY ORDER:
1. HIGH PRIORITY:
   - Company names (raison sociale)
   - SIRET numbers (both supplier and customer)
   - Total amounts (TTC, HT)
   - Consumption (kWh/MWh)
   - Invoice number and date

2. MEDIUM PRIORITY:
   - Addresses
   - Contact details (phone, email)
   - Period dates
   - Meter number (PDL)

3. LOW PRIORITY:
   - Contract number
   - Tariff details
   - Payment methods

If time/tokens limited, focus on high priority fields.
```

---

## 🔧 Code : Validation post-extraction

### Validation SIRET
```python
import re

def validate_siret(siret: str | None) -> tuple[bool, str]:
    """Validate SIRET format and return (is_valid, cleaned_siret)"""
    if not siret:
        return False, ""
    
    # Extract only digits
    digits = ''.join(c for c in siret if c.isdigit())
    
    if len(digits) != 14:
        return False, digits
    
    # Optional: Luhn algorithm validation for SIRET
    # (SIRET uses Luhn algorithm, SIREN doesn't)
    
    return True, digits
```

### Validation montants
```python
def validate_amounts(ht: float | None, ttc: float | None, tva: float | None) -> bool:
    """Validate that TTC = HT + TVA (with small tolerance)"""
    if not all([ht, ttc]):
        return True  # Can't validate if missing
    
    tolerance = 0.02  # 2 centimes de tolérance
    
    if tva:
        expected_ttc = ht + tva
        return abs(expected_ttc - ttc) < tolerance
    else:
        # Typical VAT is 20%
        expected_tva = ht * 0.20
        expected_ttc = ht + expected_tva
        return abs(expected_ttc - ttc) < tolerance
```

### Normalisation des dates
```python
from datetime import datetime

def normalize_date(date_str: str | None) -> str | None:
    """Try to parse French date formats and normalize to ISO"""
    if not date_str:
        return None
    
    formats = [
        "%d/%m/%Y",
        "%d-%m-%Y",
        "%d.%m.%Y",
        "%d %B %Y",  # "15 mars 2024"
        "%d %b %Y",   # "15 mar 2024"
    ]
    
    for fmt in formats:
        try:
            dt = datetime.strptime(date_str, fmt)
            return dt.strftime("%Y-%m-%d")  # ISO format
        except ValueError:
            continue
    
    return date_str  # Return original if can't parse
```

---

## 📊 Métriques de qualité

### Champs critiques (must-have)
- ✅ supplier.name
- ✅ supplier.siret
- ✅ customer.name
- ✅ customer.siret
- ✅ invoice.invoice_number (si facture)
- ✅ invoice.total_amount_ttc (si facture)

### Score de qualité
```
Score = (Nombre de champs critiques remplis / 6) × 100
- 100% : Extraction parfaite
- 83% (5/6) : Très bonne extraction
- 66% (4/6) : Extraction acceptable
- < 66% : Extraction insuffisante
```

---

## 🚨 Cas d'erreur fréquents

### Erreur 1 : Confusion supplier ↔ customer
**Symptôme** : Les informations sont inversées

**Solution** :
```python
# Vérifier que le supplier est un fournisseur connu
KNOWN_SUPPLIERS = ["EDF", "ENGIE", "TOTALENERGIES", "ENI", "VATTENFALL"]

if supplier.name not in KNOWN_SUPPLIERS and customer.name in KNOWN_SUPPLIERS:
    # Swap!
    supplier, customer = customer, supplier
```

### Erreur 2 : PDL confondu avec SIRET
**Symptôme** : SIRET commence par 0 ou 3 (inhabituel)

**Solution** :
```python
# Si SIRET commence par 0-3 et PDL est vide, c'est probablement l'inverse
if siret and siret[0] in ['0', '1', '2', '3'] and not pdl:
    pdl = siret
    siret = None  # Rechercher le vrai SIRET
```

### Erreur 3 : Montants en milliers mal parsés
**Symptôme** : "1 234,56 €" devient "1" au lieu de "1234.56"

**Solution** :
```python
def parse_french_amount(amount_str: str) -> float:
    # Remove spaces and convert comma to dot
    cleaned = amount_str.replace(' ', '').replace(',', '.')
    # Remove currency symbols
    cleaned = cleaned.replace('€', '').replace('EUR', '').strip()
    return float(cleaned)
```

---

## 🎓 Formation du modèle

### Few-shot examples à ajouter au prompt

**Exemple complet** :
```
Example input:
"Facture N° FACT-2024-0123
EDF - Électricité de France
SIRET: 552 081 317 00001
22-30 Avenue de Wagram, 75008 Paris

Facturé à:
SARL BOULANGERIE MARTIN
SIRET: 123 456 789 00012
15 Rue de la République, 69001 Lyon

Période du 01/01/2024 au 31/01/2024
Consommation: 1 234 kWh
Total HT: 234,56 €
TVA (20%): 46,91 €
Total TTC: 281,47 €"

Expected output:
{
  "supplier": {
    "name": "EDF",
    "siret": "55208131700001",
    "address": "22-30 Avenue de Wagram, 75008 Paris"
  },
  "customer": {
    "name": "SARL BOULANGERIE MARTIN",
    "siret": "12345678900012",
    "address": "15 Rue de la République, 69001 Lyon"
  },
  "invoice": {
    "invoice_number": "FACT-2024-0123",
    "period_start": "01/01/2024",
    "period_end": "31/01/2024",
    "consumption_kwh": 1234,
    "total_amount_ht": 234.56,
    "vat_amount": 46.91,
    "total_amount_ttc": 281.47
  }
}
```

---

## 📚 Ressources

### Documentation officielle
- [Format SIRET/SIREN (INSEE)](https://www.insee.fr/fr/information/2015441)
- [TVA intracommunautaire](https://www.economie.gouv.fr/entreprises/numero-tva-intracommunautaire)
- [Factures électricité (CRE)](https://www.cre.fr/Electricite/facture-d-electricite)

### Outils de validation
- Validateur SIRET : https://avis-situation-sirene.insee.fr/
- Calcul TVA : https://www.service-public.fr/professionnels-entreprises/vosdroits/F23566

---

**Dernière mise à jour** : Octobre 2025  
**Auteur** : Équipe Information Extractor  
**Version** : 2.0
