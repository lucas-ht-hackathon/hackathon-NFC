"use client";

import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  FileText,
  Download,
  Globe,
  Phone,
  CheckCircle,
  Calendar,
  Edit,
  DollarSign,
  ClipboardCheck,
  HelpCircle,
  Rocket,
  AlertTriangle,
  Clock,
  Building2,
  BarChart3,
  Calculator,
  ArrowLeft,
} from "lucide-react";

export default function GuideCerfa() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="h-10 w-10 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900">
              Guide CERFA 3310 TICSD
            </h1>
          </div>
          <p className="text-xl text-gray-600">
            Taxe Intérieure sur les Produits Énergétiques - Déclaration TICFE
            (Électricité)
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          {/* Section 1: Download */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5" />
                Où télécharger le formulaire ?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Globe className="h-4 w-4" />
                    En ligne
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>
                      <strong>Site officiel :</strong>{" "}
                      <a
                        href="https://www.douane.gouv.fr"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        douane.gouv.fr
                      </a>
                    </li>
                    <li>
                      <strong>Recherche :</strong> Tapez "CERFA 3310 TICSD" ou
                      "formulaire 3310"
                    </li>
                    <li>
                      <strong>Impots.gouv.fr :</strong>{" "}
                      <a
                        href="https://www.impots.gouv.fr"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        Espace professionnel
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.service-public.fr/professionnels-entreprises"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        service-public.fr/professionnels-entreprises
                      </a>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Par téléphone
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    <strong>0 800 94 40 40</strong> (gratuit)
                  </p>
                  <p className="text-sm text-gray-600">
                    Lundi au vendredi, 8h30 - 18h00
                  </p>
                </CardContent>
              </Card>
            </CardContent>
          </Card>

          {/* Section 2: Required Documents */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ClipboardCheck className="h-5 w-5" />
                Documents requis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <Card className="border-2 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      1. Formulaire CERFA 3310 TICSD
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Complété et signé</li>
                      <li>• Tampon de l'entreprise</li>
                      <li>• Toutes les sections remplies</li>
                      <li>• Déclaration mensuelle ou trimestrielle</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-2 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      2. Attestation comptable
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>
                        • Expert-comptable ou commissaire aux comptes certifié
                      </li>
                      <li>• Certifiant la valeur ajoutée</li>
                      <li>• Validant le ratio</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-2 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      3. États financiers
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Exercice fiscal concerné</li>
                      <li>• Bilan actif et passif</li>
                      <li>• Compte de résultat</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-2 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      4. Factures d'électricité
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Factures annuelles</li>
                      <li>• Relevés de compteurs</li>
                      <li>• Récapitulatif fournisseur</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-2 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      5. Calcul détaillé
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Valeur ajoutée</li>
                      <li>• Coût de l'électricité</li>
                      <li>• Ratio TICFE/VA</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-2 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      6. Informations administratives
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• SIRET/SIREN</li>
                      <li>• Extrait Kbis récent</li>
                      <li>• Coordonnées bancaires (si remboursement)</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Section 3: Calendar */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Calendrier et délais
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <Alert className="border-blue-300 bg-blue-50">
                <FileText className="h-4 w-4" />
                <AlertDescription>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Déclaration mensuelle ou trimestrielle
                  </h3>
                  <p className="text-gray-700">
                    Le formulaire 3310 TICSD doit être déposé :
                  </p>
                  <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                    <li>
                      <strong>Mensuellement</strong> : avant le 25 du mois
                      suivant
                    </li>
                    <li>
                      <strong>Trimestriellement</strong> : avant le 25 du mois
                      suivant la fin du trimestre (si éligible)
                    </li>
                  </ul>
                </AlertDescription>
              </Alert>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-2 text-left">
                        Période
                      </th>
                      <th className="border border-gray-300 px-4 py-2 text-left">
                        Action
                      </th>
                      <th className="border border-gray-300 px-4 py-2 text-left">
                        Date limite
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2 font-semibold">
                        Janvier
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        Déclaration consommation janvier
                      </td>
                      <td className="border border-gray-300 px-4 py-2 font-semibold text-red-700">
                        25 février
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2 font-semibold">
                        Trimestre 1
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        Déclaration T1 (Jan-Fév-Mar)
                      </td>
                      <td className="border border-gray-300 px-4 py-2 font-semibold text-red-700">
                        25 avril
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2 font-semibold">
                        Année N-2
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        Clôture de l'exercice fiscal
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        31 décembre, N-2
                      </td>
                    </tr>
                    <tr className="bg-red-50">
                      <td className="border border-gray-300 px-4 py-2 font-semibold">
                        Mars N+1
                      </td>
                      <td className="border border-gray-300 px-4 py-2 font-semibold text-red-700">
                        Demande de taux réduit (année N-2)
                      </td>
                      <td className="border border-gray-300 px-4 py-2 font-semibold text-red-700 flex items-center gap-1">
                        <AlertTriangle className="h-4 w-4" />
                        31 mars, N+1
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Alert className="border-yellow-400 bg-yellow-50">
                <Clock className="h-4 w-4" />
                <AlertDescription>
                  <p className="font-semibold text-gray-900">Important</p>
                  <p className="text-gray-700">
                    La demande de taux réduit est basée sur la{" "}
                    <strong>valeur ajoutée de l'année N-2</strong> pour
                    bénéficier du taux en année N.
                  </p>
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* Section 4: How to Fill */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Edit className="h-5 w-5" />
                Principales sections du CERFA 3310
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <details className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <summary className="font-semibold text-gray-900 cursor-pointer flex items-center gap-2">
                  <Building2 className="h-4 w-4" />
                  Section A : Identification du redevable
                </summary>
                <div className="mt-3 text-gray-700 space-y-2">
                  <p>
                    • <strong>Raison sociale</strong> : Nom légal (voir Kbis)
                  </p>
                  <p>
                    • <strong>SIRET</strong> : 14 chiffres
                  </p>
                  <p>
                    • <strong>Adresse</strong> : Siège social complet
                  </p>
                  <p>
                    • <strong>Code NAF/APE</strong> : Activité principale
                  </p>
                  <p>
                    • <strong>Numéro d'accises</strong> : Si déjà attribué
                  </p>
                  <p>
                    • <strong>Contact</strong> : Nom, téléphone, email
                  </p>
                </div>
              </details>

              <details className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <summary className="font-semibold text-gray-900 cursor-pointer flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Section B : Volumes de consommation d'électricité
                </summary>
                <div className="mt-3 text-gray-700 space-y-2">
                  <p>
                    • <strong>Consommation totale</strong> : En MWh (voir
                    factures)
                  </p>
                  <p>
                    • <strong>Période</strong> : Mois ou trimestre concerné
                  </p>
                  <p>
                    • <strong>Profil tarifaire</strong> : Bleu/Jaune/Vert
                  </p>
                  <p>
                    • <strong>Fournisseur(s)</strong> : Nom du/des
                    fournisseur(s)
                  </p>
                  <p>
                    • <strong>Numéro(s) de compteur</strong> : Points de
                    livraison
                  </p>
                  <Alert className="bg-blue-50 border-blue-200 mt-2">
                    <HelpCircle className="h-4 w-4" />
                    <AlertDescription className="text-sm">
                      Demandez un récapitulatif mensuel à votre fournisseur
                    </AlertDescription>
                  </Alert>
                </div>
              </details>

              <details className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <summary className="font-semibold text-gray-900 cursor-pointer flex items-center gap-2">
                  <DollarSign className="h-4 w-4" />
                  Section C : Demande de taux réduit
                </summary>
                <div className="mt-3 text-gray-700 space-y-2">
                  <p>
                    • <strong>Case à cocher</strong> : Demande de taux réduit
                  </p>
                  <p>
                    • <strong>Pièces justificatives</strong> : Ratio TICFE/VA ≥
                    0,5%
                  </p>
                  <div className="p-3 bg-blue-50 rounded font-mono text-sm">
                    Valeur Ajoutée = CA HT - Achats HT
                    <br />
                    <span className="text-xs">(hors immobilisations)</span>
                  </div>
                  <p>
                    <strong>Exemple :</strong>
                  </p>
                  <p>• CA HT : 2 500 000 €</p>
                  <p>• Achats HT : 1 000 000 €</p>
                  <p>
                    • <strong>VA = 1 500 000 €</strong>
                  </p>
                </div>
              </details>

              <details className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <summary className="font-semibold text-gray-900 cursor-pointer flex items-center gap-2">
                  <Calculator className="h-4 w-4" />
                  Section D : Calcul TICFE et ratio
                </summary>
                <div className="mt-3 text-gray-700 space-y-2">
                  <div className="p-3 bg-green-50 rounded font-mono text-sm">
                    Ratio = (Coût TICFE / VA) × 100
                  </div>
                  <p>
                    <strong>Exemple :</strong>
                  </p>
                  <p>• Consommation : 150 MWh</p>
                  <p>• Tarif plein : 20,5 €/MWh (Jaune/Vert)</p>
                  <p>• Coût TICFE : 150 × 20,5 = 3 075 €</p>
                  <p>• VA annuelle : 1 500 000 €</p>
                  <p>
                    • <strong>Ratio = 0,205%</strong>
                  </p>
                  <Alert className="bg-green-50 border-green-300 mt-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertDescription className="font-semibold">
                      Critère d'éligibilité : Ratio ≥ 0,5%
                    </AlertDescription>
                  </Alert>
                  <Alert className="bg-amber-50 border-amber-300">
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                    <AlertDescription className="text-sm text-amber-700">
                      La valeur ajoutée doit être celle de l'année N-2
                    </AlertDescription>
                  </Alert>
                </div>
              </details>
            </CardContent>
          </Card>

          {/* Section 5: Applicable Rates */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Tarifs applicables (depuis le 1er février 2024)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-blue-100">
                      <th className="border border-gray-300 px-4 py-2 text-left">
                        Profil
                      </th>
                      <th className="border border-gray-300 px-4 py-2 text-right">
                        Tarif plein
                      </th>
                      <th className="border border-gray-300 px-4 py-2 text-right">
                        Tarif réduit
                      </th>
                      <th className="border border-gray-300 px-4 py-2 text-left">
                        Pour qui ?
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2 font-semibold">
                        Tarif Bleu
                      </td>
                      <td className="border border-gray-300 px-4 py-2 text-right">
                        21 €/MWh
                      </td>
                      <td className="border border-gray-300 px-4 py-2 text-right text-green-700 font-semibold">
                        0,5 €/MWh
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        Petite entreprise (&lt; 36 kVA)
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2 font-semibold">
                        Tarif Jaune/Vert
                      </td>
                      <td className="border border-gray-300 px-4 py-2 text-right">
                        20,5 €/MWh
                      </td>
                      <td className="border border-gray-300 px-4 py-2 text-right text-green-700 font-semibold">
                        0,5 €/MWh
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        PME/Industrie (&gt; 36 kVA)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Section 6: Checklist */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ClipboardCheck className="h-5 w-5" />
                Liste de vérification avant soumission
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <Card className="bg-blue-50 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      Documents
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>☐ CERFA 3310 TICSD signé</li>
                      <li>☐ Attestation comptable</li>
                      <li>☐ États certifiés (N-2)</li>
                      <li>☐ Factures d'électricité de la période</li>
                      <li>☐ Calcul du ratio</li>
                      <li>☐ SIRET/Kbis</li>
                      <li>☐ Relevés de compteurs</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-green-50 border-green-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle className="h-4 w-4" />
                      Vérifications
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>☐ Toutes les sections remplies</li>
                      <li>☐ Tampon apposé</li>
                      <li>☐ Dates cohérentes</li>
                      <li>☐ Calculs vérifiés</li>
                      <li>☐ Ratio ≥ 0,5%</li>
                      <li>☐ Signature valide</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-yellow-50 border-yellow-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      Soumission
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>☐ Copie conservée</li>
                      <li>☐ Soumission électronique ou courrier</li>
                      <li>☐ Avant le 25 du mois suivant</li>
                      <li>☐ Numéro de déclaration noté</li>
                      <li>☐ Accusé de réception conservé</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Section 7: Help */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HelpCircle className="h-5 w-5" />
                Besoin d'aide ?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <Card className="bg-blue-50 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      Service d'information douanière
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg font-bold text-blue-600">
                      0 800 94 40 40
                    </p>
                    <p className="text-sm text-gray-600">(gratuit)</p>
                    <p className="text-sm text-gray-600">
                      Lundi-vendredi, 8h30 - 18h00
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-green-50 border-green-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Globe className="h-4 w-4" />
                      Par écrit
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">
                      Via le formulaire sur{" "}
                      <a
                        href="https://www.douane.gouv.fr"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        douane.gouv.fr
                      </a>
                    </p>
                    <p className="text-sm text-gray-600">
                      Réponse sous 5 jours ouvrés
                    </p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Important Note */}
          <Alert className="border-amber-300 bg-amber-50">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <AlertDescription>
              <h3 className="font-semibold text-gray-900 mb-2">
                Note importante
              </h3>
              <p className="text-gray-700 text-sm">
                Le formulaire <strong>3310 TICSD</strong> (Taxe Intérieure sur
                les Produits Énergétiques - électricité) remplace l'ancien
                formulaire CERFA 15649. C'est une déclaration périodique
                (mensuelle ou trimestrielle) qui permet de déclarer les volumes
                d'électricité consommés et de demander l'application du taux
                réduit de TICFE si votre entreprise est éligible.
              </p>
            </AlertDescription>
          </Alert>
        </div>
      </div>
    </div>
  );
}
