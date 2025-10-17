import Link from "next/link";

export default function GuideCerfa() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/calculator"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4"
          >
            ← Retour au calculateur
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            📄 Guide CERFA 3310 TICSD
          </h1>
          <p className="text-xl text-gray-600">
            Taxe Intérieure de Consommation sur les produits énergétiques - Déclaration TICFE (électricité)
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-lg p-8 space-y-8">
          
          {/* Section 1: Téléchargement */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">📥 Où télécharger le formulaire ?</h2>
            <div className="space-y-3">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">🌐 En ligne</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li><strong>Site officiel :</strong> <a href="https://www.douane.gouv.fr" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">douane.gouv.fr</a></li>
                  <li><strong>Recherche :</strong> Tapez "CERFA 3310 TICSD" ou "formulaire 3310"</li>
                  <li><strong>Impots.gouv.fr :</strong> <a href="https://www.impots.gouv.fr" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Espace professionnel</a></li>
                  <li><a href="https://www.service-public.fr/professionnels-entreprises" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">service-public.fr/professionnels-entreprises</a></li>
                </ul>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">📞 Par téléphone</h3>
                <p className="text-gray-700"><strong>0 800 94 40 40</strong> (gratuit)</p>
                <p className="text-sm text-gray-600">Lundi au vendredi, 8h30-18h00</p>
              </div>
            </div>
          </section>

          {/* Section 2: Documents obligatoires */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">📋 Documents à joindre obligatoirement</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 border-2 border-blue-200 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">✅ 1. Formulaire CERFA 3310 TICSD</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Complété et signé</li>
                  <li>• Cachet de l'entreprise</li>
                  <li>• Toutes les sections remplies</li>
                  <li>• Déclaration mensuelle ou trimestrielle</li>
                </ul>
              </div>

              <div className="p-4 border-2 border-blue-200 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">✅ 2. Attestation comptable</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Expert-comptable ou CAC</li>
                  <li>• Certifiant la VA</li>
                  <li>• Validant le ratio</li>
                </ul>
              </div>

              <div className="p-4 border-2 border-blue-200 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">✅ 3. Bilan comptable</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Exercice concerné</li>
                  <li>• Actif et passif</li>
                  <li>• Compte de résultat</li>
                </ul>
              </div>

              <div className="p-4 border-2 border-blue-200 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">✅ 4. Justificatifs électricité</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Factures annuelles</li>
                  <li>• Relevés de compteur</li>
                  <li>• Synthèse fournisseur</li>
                </ul>
              </div>

              <div className="p-4 border-2 border-blue-200 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">✅ 5. Calcul détaillé</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Valeur ajoutée</li>
                  <li>• Coût électricité</li>
                  <li>• Ratio TICFE/VA</li>
                </ul>
              </div>

              <div className="p-4 border-2 border-blue-200 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">✅ 6. Infos administratives</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• SIRET/SIREN</li>
                  <li>• Extrait Kbis récent</li>
                  <li>• RIB (si remboursement)</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section 3: Calendrier */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">📅 Calendrier et délais</h2>
            
            <div className="mb-6 p-4 bg-blue-50 border-2 border-blue-300 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">📋 Déclaration mensuelle ou trimestrielle</h3>
              <p className="text-gray-700">Le formulaire 3310 TICSD doit être déposé :</p>
              <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                <li><strong>Mensuellement</strong> : avant le 25 du mois suivant</li>
                <li><strong>Trimestriellement</strong> : avant le 25 du mois suivant la fin du trimestre (si éligible)</li>
              </ul>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 px-4 py-2 text-left">Période</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Action</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Date limite</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-semibold">Janvier</td>
                    <td className="border border-gray-300 px-4 py-2">Déclaration consommation janvier</td>
                    <td className="border border-gray-300 px-4 py-2 font-semibold text-red-700">25 février</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 px-4 py-2 font-semibold">Trimestre 1</td>
                    <td className="border border-gray-300 px-4 py-2">Déclaration Q1 (janv-fév-mars)</td>
                    <td className="border border-gray-300 px-4 py-2 font-semibold text-red-700">25 avril</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-semibold">Année N-2</td>
                    <td className="border border-gray-300 px-4 py-2">Clôture exercice comptable</td>
                    <td className="border border-gray-300 px-4 py-2">31 décembre N-2</td>
                  </tr>
                  <tr className="bg-red-50">
                    <td className="border border-gray-300 px-4 py-2 font-semibold">Mars N+1</td>
                    <td className="border border-gray-300 px-4 py-2 font-semibold text-red-700">Demande taux réduit (année N-2)</td>
                    <td className="border border-gray-300 px-4 py-2 font-semibold text-red-700">⚠️ 31 mars N+1</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-4 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
              <p className="font-semibold text-gray-900">⏱️ Important</p>
              <p className="text-gray-700">La demande de taux réduit se fait sur la base de la <strong>valeur ajoutée de l'année N-2</strong> pour bénéficier du tarif en année N.</p>
            </div>
          </section>

          {/* Section 4: Comment remplir */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">📝 Sections principales du CERFA 3310</h2>
            <div className="space-y-4">
              <details className="p-4 bg-gray-50 rounded-lg">
                <summary className="font-semibold text-gray-900 cursor-pointer">Section A : Identification du redevable</summary>
                <div className="mt-3 text-gray-700 space-y-2">
                  <p>• <strong>Raison sociale</strong> : Nom légal (voir Kbis)</p>
                  <p>• <strong>SIRET</strong> : 14 chiffres</p>
                  <p>• <strong>Adresse</strong> : Siège social complet</p>
                  <p>• <strong>Code NAF/APE</strong> : Activité principale</p>
                  <p>• <strong>N° d'accise</strong> : Si déjà attribué</p>
                  <p>• <strong>Contact</strong> : Nom, téléphone, email</p>
                </div>
              </details>

              <details className="p-4 bg-gray-50 rounded-lg">
                <summary className="font-semibold text-gray-900 cursor-pointer">Section B : Volumes d'électricité consommés</summary>
                <div className="mt-3 text-gray-700 space-y-2">
                  <p>• <strong>Consommation totale</strong> : En MWh (voir factures)</p>
                  <p>• <strong>Période</strong> : Mois ou trimestre concerné</p>
                  <p>• <strong>Profil tarifaire</strong> : Bleu/Jaune/Vert</p>
                  <p>• <strong>Fournisseur(s)</strong> : Nom du/des fournisseurs</p>
                  <p>• <strong>N° de compteur(s)</strong> : Points de livraison</p>
                  <p className="text-sm text-blue-600">💡 Demandez une synthèse mensuelle à votre fournisseur</p>
                </div>
              </details>

              <details className="p-4 bg-gray-50 rounded-lg">
                <summary className="font-semibold text-gray-900 cursor-pointer">Section C : Demande de taux réduit</summary>
                <div className="mt-3 text-gray-700 space-y-2">
                  <p>• <strong>Case à cocher</strong> : Demande de taux réduit</p>
                  <p>• <strong>Justificatifs</strong> : Ratio TICFE/VA ≥ 0,5%</p>
                  <div className="p-3 bg-blue-50 rounded font-mono text-sm">
                    Valeur Ajoutée = CA HT - Achats HT
                    <br />
                    <span className="text-xs">(hors immobilisations)</span>
                  </div>
                  <p><strong>Exemple :</strong></p>
                  <p>• CA HT : 2 500 000 €</p>
                  <p>• Achats HT : 1 000 000 €</p>
                  <p>• <strong>VA = 1 500 000 €</strong></p>
                </div>
              </details>

              <details className="p-4 bg-gray-50 rounded-lg">
                <summary className="font-semibold text-gray-900 cursor-pointer">Section D : Calcul de la TICFE et du ratio</summary>
                <div className="mt-3 text-gray-700 space-y-2">
                  <div className="p-3 bg-green-50 rounded font-mono text-sm">
                    Ratio = (Coût TICFE / VA) × 100
                  </div>
                  <p><strong>Exemple :</strong></p>
                  <p>• Consommation : 150 MWh</p>
                  <p>• Tarif plein : 20,5 €/MWh (Jaune/Vert)</p>
                  <p>• Coût TICFE : 150 × 20,5 = 3 075 €</p>
                  <p>• VA annuelle : 1 500 000 €</p>
                  <p>• <strong>Ratio = 0,205%</strong></p>
                  <div className="p-3 bg-green-100 rounded mt-2">
                    <p className="font-semibold">✅ Critère d'éligibilité : Ratio ≥ 0,5%</p>
                  </div>
                  <p className="text-sm text-amber-600">⚠️ La valeur ajoutée doit être celle de l'année N-2</p>
                </div>
              </details>
            </div>
          </section>

          {/* Section 5: Tarifs applicables */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">💰 Tarifs applicables (depuis le 1er février 2024)</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-blue-100">
                    <th className="border border-gray-300 px-4 py-2 text-left">Profil</th>
                    <th className="border border-gray-300 px-4 py-2 text-right">Tarif plein</th>
                    <th className="border border-gray-300 px-4 py-2 text-right">Tarif réduit</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Pour qui ?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-semibold">Tarif Bleu</td>
                    <td className="border border-gray-300 px-4 py-2 text-right">21 €/MWh</td>
                    <td className="border border-gray-300 px-4 py-2 text-right text-green-700 font-semibold">0,5 €/MWh</td>
                    <td className="border border-gray-300 px-4 py-2">TPE (&lt; 36 kVA)</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 px-4 py-2 font-semibold">Tarif Jaune/Vert</td>
                    <td className="border border-gray-300 px-4 py-2 text-right">20,5 €/MWh</td>
                    <td className="border border-gray-300 px-4 py-2 text-right text-green-700 font-semibold">0,5 €/MWh</td>
                    <td className="border border-gray-300 px-4 py-2">PME/Industrie (&gt; 36 kVA)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 6: Checklist */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">✅ Checklist avant envoi</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-3">Documents</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>☐ CERFA 3310 TICSD signé</li>
                  <li>☐ Attestation comptable</li>
                  <li>☐ Bilan certifié (N-2)</li>
                  <li>☐ Factures électricité période</li>
                  <li>☐ Calcul du ratio</li>
                  <li>☐ SIRET/Kbis</li>
                  <li>☐ Relevés compteurs</li>
                </ul>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-3">Vérifications</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>☐ Toutes sections remplies</li>
                  <li>☐ Cachet apposé</li>
                  <li>☐ Dates cohérentes</li>
                  <li>☐ Calculs vérifiés</li>
                  <li>☐ Ratio ≥ 0,5%</li>
                  <li>☐ Signature conforme</li>
                </ul>
              </div>

              <div className="p-4 bg-yellow-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-3">Envoi</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>☐ Copie conservée</li>
                  <li>☐ Télétransmission ou courrier</li>
                  <li>☐ Avant le 25 du mois suivant</li>
                  <li>☐ N° déclaration noté</li>
                  <li>☐ Accusé réception conservé</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section 7: Contact */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">📞 Besoin d'aide ?</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Infos Douane Service</h3>
                <p className="text-lg font-bold text-blue-600">0 800 94 40 40</p>
                <p className="text-sm text-gray-600">(gratuit)</p>
                <p className="text-sm text-gray-600">Lundi-vendredi, 8h30-18h00</p>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Par écrit</h3>
                <p className="text-gray-700">Via le formulaire sur <a href="https://www.douane.gouv.fr" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">douane.gouv.fr</a></p>
                <p className="text-sm text-gray-600">Réponse sous 5 jours ouvrés</p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center p-6 bg-gradient-to-r from-blue-500 to-green-500 rounded-xl text-white">
            <h2 className="text-2xl font-bold mb-3">🚀 Prêt à calculer votre éligibilité ?</h2>
            <p className="mb-4">Notre calculateur vous aide à préparer les données pour le formulaire 3310 TICSD</p>
            <Link
              href="/calculator"
              className="inline-block px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition"
            >
              Accéder au calculateur →
            </Link>
          </section>
          
          {/* Note importante */}
          <section className="mt-6 p-4 bg-amber-50 border-2 border-amber-300 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-2">📌 Note importante</h3>
            <p className="text-gray-700 text-sm">
              Le formulaire <strong>3310 TICSD</strong> (Taxe Intérieure de Consommation sur les produits énergétiques - électricité) 
              remplace l'ancien formulaire CERFA 15649. Il s'agit d'une déclaration périodique (mensuelle ou trimestrielle) 
              qui permet de déclarer les volumes d'électricité consommés et de demander l'application du taux réduit de TICFE 
              si votre entreprise est éligible.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
