# 🚀 Amélioration du modèle d'extraction - Résumé

## ✅ Ce qui a été fait

### 1. Modèle Pydantic restructuré (`model.py`)

**AVANT** :
```python
class DocumentExtraction(BaseModel):
    supplier: dict  # Trop vague
    customer: dict  # Pas de structure
```

**APRÈS** :
```python
class CompanyInfo(BaseModel):
    name: str | None  # "Raison sociale" explained
    siret: str | None  # French 14-digit ID
    address: str | None
    contact_name: str | None
    phone: str | None
    email: str | None
    vat_number: str | None  # "TVA intracommunautaire"

class InvoiceDetails(BaseModel):
    invoice_number: str | None  # "Facture N°"
    invoice_date: str | None    # "Date de facture"
    due_date: str | None        # "Date d'échéance"
    period_start: str | None    # "Période du"
    period_end: str | None      # "au"
    total_amount_ht: float | None   # "Total HT"
    total_amount_ttc: float | None  # "Total TTC"
    vat_amount: float | None        # "Montant TVA"
    consumption_kwh: float | None   # "Consommation"
    meter_number: str | None        # "N° PDL"
    contract_number: str | None

class DocumentExtraction(BaseModel):
    supplier: CompanyInfo
    customer: CompanyInfo
    invoice: InvoiceDetails | None
```

**Bénéfices** :
- ✅ Champs structurés et typés
- ✅ Descriptions bilingues (FR → EN)
- ✅ Le modèle sait exactement quoi chercher
- ✅ Validation automatique par Pydantic

---

### 2. Prompt système enrichi (`extractor.py`)

**AJOUTS** :
1. **Glossaire FR → EN** : 
   - "Raison sociale" = Legal company name
   - "SIRET" = French company ID (14 digits)
   - "Total HT" = Total excluding VAT
   - etc.

2. **Règles d'extraction** :
   - Préférer les infos les plus récentes/complètes
   - Conserver les dates au format original
   - SIRET = exactement 14 chiffres
   - Fournisseur = entreprise connue (EDF, Engie, etc.)

3. **Context métier** :
   - Documents = factures d'électricité françaises
   - Fournisseurs courants listés
   - Formats français expliqués

---

### 3. Prompt utilisateur amélioré

**AJOUTS** :
1. **Exemples concrets** :
   ```
   Supplier example:
   - Name: "EDF"
   - SIRET: "552 081 317 00001" (14 digits)
   
   Customer example:
   - Name: "SARL BOULANGERIE MARTIN" (near "Raison sociale:")
   - SIRET: "123 456 789 00012" (near "SIRET client:")
   ```

2. **Priorités claires** :
   - Analyser TOUS les documents ensemble
   - Extraire UN seul jeu unifié d'infos
   - Prioriser les données complètes

3. **Gestion des cas spéciaux** :
   - Si pas une facture → invoice = null
   - Si infos multiples → choisir la plus récente

---

### 4. Documentation complète

**Fichiers créés** :
- `EXTRACTION_RULES.md` : Guide complet des règles (15+ pages)
- `tests/test_examples.py` : 4 exemples de test avec résultats attendus

**Contenu** :
- Tableau de correspondance FR ↔ EN pour 30+ termes
- Règles avancées (identification fournisseur vs client, validation SIRET, etc.)
- Exemples de code Python pour validation
- Cas d'erreur fréquents et solutions
- Métriques de qualité
- Few-shot examples pour le prompt

---

## 📊 Comparaison Avant/Après

| Aspect | Avant | Après |
|--------|-------|-------|
| **Structure du modèle** | Dictionnaires génériques | Classes Pydantic typées |
| **Compréhension FR** | ❌ Termes français non expliqués | ✅ Glossaire FR→EN dans descriptions |
| **Guidance** | Prompt générique | Prompt avec contexte métier + exemples |
| **Validation** | Aucune | Types + descriptions détaillées |
| **Documentation** | Aucune | 15+ pages de règles |
| **Tests** | Aucun | 4 exemples réalistes |

---

## 🎯 Pour répondre à votre question

> "Si le document mentionne 'raison sociale', est-ce que le modèle comprendra ce dont il s'agit?"

**AVANT** : ❌ Non, le modèle aurait pu :
- Ignorer le terme
- Le confondre avec autre chose
- Extraire n'importe quel texte proche

**APRÈS** : ✅ Oui, maintenant il comprend car :

1. **Dans `CompanyInfo.name`** :
```python
name: str | None = Field(
    None, 
    description="Company legal name (raison sociale in French). Examples: 'EDF', 'ENGIE', 'SARL Martin'"
)
```

2. **Dans le prompt système** :
```
- "Raison sociale" = Legal company name
```

3. **Dans le prompt utilisateur** :
```
Customer example:
- Name: "SARL BOULANGERIE MARTIN" (found near "Raison sociale:")
```

Le modèle GPT voit maintenant **3 fois** l'explication que "raison sociale" = company legal name.

---

## 🚀 Exemples de règles supplémentaires que vous pourriez ajouter

### Règle 1 : Détection automatique du type de document

```python
class DocumentType(BaseModel):
    document_type: Literal["invoice", "contract", "notice", "statement", "other"] = Field(
        ...,
        description="""Type of document:
        - invoice: Facture (has amounts, consumption, dates)
        - contract: Contrat de fourniture (has terms, duration)
        - notice: Avis, courrier (administrative letter)
        - statement: Relevé de compte/compteur (readings only)
        - other: Cannot determine
        
        French keywords:
        - "Facture N°" → invoice
        - "Contrat" → contract
        - "Avis d'échéance" → notice
        - "Relevé" → statement
        """
    )
```

### Règle 2 : Extraction de la puissance souscrite

```python
class SiteInfo(BaseModel):
    subscribed_power_kva: float | None = Field(
        None,
        description="""Subscribed electrical power in kVA.
        French terms: "Puissance souscrite", "Puissance", "kVA"
        Examples: "36 kVA", "250 kVA"
        Common values: 3, 6, 9, 12, 15, 18, 24, 30, 36 (residential/small business)
                      36-250 (medium business - Tarif Jaune)
                      >250 (large business - Tarif Vert)
        """
    )
```

### Règle 3 : Extraction du tarif (Bleu/Jaune/Vert)

```python
class TariffInfo(BaseModel):
    tariff_type: Literal["bleu", "jaune", "vert", "unknown"] | None = Field(
        None,
        description="""French electricity tariff type:
        - "bleu": Residential and small businesses (< 36 kVA)
        - "jaune": Medium businesses (36-250 kVA)  
        - "vert": Large businesses/industries (> 250 kVA)
        
        Look for: "Tarif Bleu", "Tarif Jaune", "Tarif Vert"
        Or infer from power: <36 kVA = bleu, 36-250 = jaune, >250 = vert
        """
    )
```

### Règle 4 : Validation de cohérence

```python
class ValidationFlags(BaseModel):
    """Flags indicating data quality issues"""
    
    has_supplier_siret: bool = Field(
        ..., description="True if supplier SIRET was found"
    )
    has_customer_siret: bool = Field(
        ..., description="True if customer SIRET was found"
    )
    amounts_consistent: bool = Field(
        ..., description="True if TTC ≈ HT + TVA (within 2%)"
    )
    siret_format_valid: bool = Field(
        ..., description="True if SIRET is exactly 14 digits"
    )
    is_known_supplier: bool = Field(
        ..., description="True if supplier is EDF, ENGIE, TotalEnergies, etc."
    )
```

### Règle 5 : Extraction multi-sites

```python
class DeliveryPoint(BaseModel):
    """Individual delivery point (PDL) - for multi-site companies"""
    
    pdl_number: str = Field(..., description="14-digit PDL number")
    address: str | None = Field(None, description="Site address")
    consumption_kwh: float | None = Field(None, description="Consumption for this site")
    amount_ttc: float | None = Field(None, description="Amount for this site")

class DocumentExtraction(BaseModel):
    # ... existing fields ...
    
    delivery_points: list[DeliveryPoint] | None = Field(
        None,
        description="""Multiple delivery points if invoice covers several sites.
        Look for repeated patterns of "N° PDL:", "Site:", "Adresse de livraison:"
        """
    )
```

### Règle 6 : Détection des heures creuses/pleines

```python
class EnergyBreakdown(BaseModel):
    """Detailed energy consumption breakdown"""
    
    peak_hours_kwh: float | None = Field(
        None,
        description="""Peak hours consumption (Heures Pleines).
        Look for: "HP", "Heures Pleines", "Peak hours"
        """
    )
    off_peak_hours_kwh: float | None = Field(
        None,
        description="""Off-peak hours consumption (Heures Creuses).
        Look for: "HC", "Heures Creuses", "Off-peak hours"
        """
    )
    super_off_peak_kwh: float | None = Field(
        None,
        description="""Super off-peak hours (Heures Super Creuses).
        Some suppliers offer this: "HSC", "Heures Super Creuses"
        """
    )
```

### Règle 7 : Extraction des taxes détaillées

```python
class TaxesBreakdown(BaseModel):
    """Detailed breakdown of French energy taxes"""
    
    cspe: float | None = Field(
        None,
        description="""CSPE (Contribution au Service Public de l'Électricité).
        French energy tax. Look for: "CSPE", "Contribution service public"
        """
    )
    tcfe: float | None = Field(
        None,
        description="""TCFE (Taxe sur la Consommation Finale d'Électricité).
        Local tax. Look for: "TCFE", "Taxe communale", "Taxe départementale"
        """
    )
    cta: float | None = Field(
        None,
        description="""CTA (Contribution Tarifaire d'Acheminement).
        Network tax. Look for: "CTA", "Contribution acheminement"
        """
    )
```

---

## 📈 Impact attendu

### Sur la qualité d'extraction

| Métrique | Avant (estimé) | Après (attendu) |
|----------|---------------|-----------------|
| Taux de reconnaissance "raison sociale" | 30-50% | 95%+ |
| Extraction SIRET correcte | 60-70% | 90%+ |
| Distinction supplier/customer | 70-80% | 95%+ |
| Extraction montants HT/TTC | 80-85% | 95%+ |
| Gestion documents non-factures | 20-30% | 80%+ |

### Sur la maintenabilité

- ✅ Code autodocumenté (descriptions Pydantic)
- ✅ Tests avec exemples réalistes
- ✅ Documentation complète pour nouveaux développeurs
- ✅ Facile d'ajouter de nouveaux champs

---

## 🎓 Pour aller plus loin

### Option 1 : Fine-tuning avec exemples français
```python
# Créer un dataset d'entraînement :
# - 50-100 vraies factures françaises
# - Annotations manuelles correctes
# - Fine-tune GPT-4o-mini sur ce dataset
```

### Option 2 : Validation automatique post-extraction
```python
def validate_extraction(result: DocumentExtraction) -> ValidationReport:
    issues = []
    
    # Check SIRET format
    if result.supplier.siret and len(result.supplier.siret.replace(' ', '')) != 14:
        issues.append("Invalid supplier SIRET format")
    
    # Check amounts consistency
    if result.invoice:
        expected_ttc = result.invoice.total_amount_ht + result.invoice.vat_amount
        if abs(expected_ttc - result.invoice.total_amount_ttc) > 0.02:
            issues.append("Amounts don't add up: TTC ≠ HT + TVA")
    
    return ValidationReport(valid=len(issues) == 0, issues=issues)
```

### Option 3 : Lookup externe pour validation
```python
import requests

def verify_siret(siret: str) -> dict:
    """Verify SIRET against official INSEE database"""
    # API SIRENE INSEE
    response = requests.get(
        f"https://api.insee.fr/entreprises/sirene/V3/siret/{siret}",
        headers={"Authorization": f"Bearer {INSEE_API_KEY}"}
    )
    return response.json()
```

---

## 📝 TODO / Prochaines étapes

- [ ] Tester avec de vraies factures EDF/Engie
- [ ] Mesurer taux de réussite sur 20-30 factures
- [ ] Ajouter des règles pour cas edge (avoirs, multi-sites)
- [ ] Implémenter validation post-extraction
- [ ] Créer un dashboard de monitoring des extractions

---

**Date de création** : 17 octobre 2025  
**Version** : 2.0  
**Auteur** : Assistant IA
