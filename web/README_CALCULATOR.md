# 📊 Calculateur TICFE - Application Web

Application web interactive pour calculer l'éligibilité au taux réduit de la TICFE (Taxe Intérieure sur la Consommation Finale d'Électricité).

## 🚀 Démarrage rapide

### Installation et lancement

```bash
cd /home/yom/Desktop/Hackathon_Belfort/repo/web
npm install  # (si ce n'est pas déjà fait)
npm run dev
```

L'application sera accessible sur **http://localhost:3000**

## 📁 Structure du projet

```
repo/web/
├── src/
│   └── app/
│       ├── page.tsx              # Page d'accueil (landing page)
│       ├── calculator/
│       │   └── page.tsx          # Calculateur TICFE interactif
│       ├── layout.tsx            # Layout global
│       └── globals.css           # Styles globaux
├── public/                       # Assets statiques
├── package.json                  # Dépendances
└── next.config.ts                # Configuration Next.js
```

## 🎯 Pages disponibles

### 1. Page d'accueil (`/`)
**URL**: http://localhost:3000

- **Hero section** avec présentation du service
- **Statistiques** clés (taux plein, taux réduit, économie)
- **Explication** du processus en 4 étapes
- **Secteurs concernés** avec icônes
- **FAQ** (questions fréquentes)
- **CTA** vers le calculateur

### 2. Calculateur (`/calculator`)
**URL**: http://localhost:3000/calculator

#### Fonctionnalités :

✅ **Paramètres réglables** :
- Seuil d'éligibilité (par défaut 0,5%)
- Seuil gain net minimum (par défaut 500 €)

✅ **Formulaire de calcul** :
- Sélection de secteur prédéfini ou personnalisé
- Consommation électrique (MWh/an)
- Valeur ajoutée (€)
- Coût horaire administratif

✅ **Résultats en temps réel** :
- Statut d'éligibilité (✅ ou ❌)
- Ratio TICFE/Valeur Ajoutée avec code couleur
- TICFE taux plein vs taux réduit
- Économie potentielle
- Temps et coût administratif estimé
- Gain net
- Prochaines étapes si éligible

✅ **Mise en forme dynamique** :
- Alertes visuelles (vert/rouge) selon les seuils
- Responsive design (mobile/tablet/desktop)
- Animations et transitions fluides

## 🛠️ Technologies utilisées

- **Framework**: Next.js 15.5.5 (App Router)
- **React**: 19.1.0
- **TypeScript**: Type-safety
- **Tailwind CSS**: Styling moderne et responsive
- **Turbopack**: Build ultra-rapide

## 📊 Logique de calcul

```typescript
// Calcul de la TICFE
ticfePlein = consoMWh × 22.5 €/MWh
ticfeReduit = consoMWh × 0.5 €/MWh
economie = ticfePlein - ticfeReduit

// Ratio d'électro-intensivité
ratioTICFESurVA = (ticfePlein / valeurAjoutee) × 100

// Éligibilité
eligible = ratioTICFESurVA >= seuilEligibilite (0.5%)

// Rentabilité
coutAdmin = tempsAdmin × tauxHoraireAdmin
gainNet = economie - coutAdmin
rentable = gainNet >= seuilGainNet (500 €)
```

## 🎨 Personnalisation

### Modifier les secteurs prédéfinis

Éditez `/src/app/calculator/page.tsx` :

```typescript
const secteursPredefined = [
  { nom: "Votre Secteur", conso: XXX, va: XXXXXX },
  // ...
];
```

### Modifier les seuils par défaut

```typescript
const [seuilEligibilite, setSeuilEligibilite] = useState<number>(0.5);
const [seuilGainNet, setSeuilGainNet] = useState<number>(500);
```

### Modifier les tarifs TICFE

```typescript
const PRIX_TICFE_PLEIN = 22.5;    // €/MWh
const PRIX_TICFE_REDUIT = 0.5;    // €/MWh
```

## 🚀 Déploiement

### Build de production

```bash
npm run build
npm start
```

### Déploiement sur Vercel (recommandé)

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel
```

### Déploiement sur un serveur

```bash
# Build
npm run build

# Le dossier .next/ contient l'application
# Servir avec PM2, nginx, etc.
```

## 📱 API / Backend (futur)

Pour une intégration complète, vous pouvez ajouter :

### Routes API Next.js

Créer `/src/app/api/calculate/route.ts` :

```typescript
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { consoMWh, valeurAjoutee } = await request.json();
  
  // Logique de calcul côté serveur
  const result = {
    eligible: true,
    economie: 3300,
    // ...
  };
  
  return NextResponse.json(result);
}
```

### Connexion à une base de données

Pour sauvegarder les calculs :

```bash
npm install prisma @prisma/client
npx prisma init
```

### Intégration avec l'API des Douanes

Si une API officielle existe :

```typescript
async function verifierEligibilite(siret: string) {
  const response = await fetch('https://douane.api.gouv.fr/ticfe/check', {
    method: 'POST',
    body: JSON.stringify({ siret }),
  });
  return response.json();
}
```

## 📧 Fonctionnalités futures

- [ ] Génération PDF du résultat
- [ ] Export Excel des calculs
- [ ] Historique des simulations (avec auth)
- [ ] Comparateur multi-entreprises
- [ ] Intégration API Douanes
- [ ] Notification email
- [ ] Chatbot d'aide
- [ ] Tableau de bord analytics

## 🐛 Debug

### Erreurs communes

**Port 3000 déjà utilisé** :
```bash
kill -9 $(lsof -t -i:3000)
npm run dev
```

**Erreur TypeScript** :
```bash
npm run build
# Corrigez les erreurs affichées
```

**Hot Reload ne fonctionne pas** :
```bash
# Redémarrez le serveur
# Ctrl+C puis npm run dev
```

## 📞 Contact & Support

Pour toute question :
- 📧 Email: votre-email@exemple.com
- 🌐 Site: https://votre-site.fr

## 📄 Licence

Projet Hackathon Belfort - Open Source

---

**Développé avec ❤️ pour simplifier l'accès au taux réduit TICFE**
