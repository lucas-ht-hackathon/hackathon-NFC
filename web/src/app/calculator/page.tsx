"use client";

import { useState, useEffect } from "react";

interface CalculationResult {
  secteur: string;
  consoMWh: number;
  prixTICFEPlein: number;
  prixTICFEReduit: number;
  valeurAjoutee: number;
  ticfePlein: number;
  ticfeReduit: number;
  economie: number;
  ratioTICFESurVA: number;
  tempsAdmin: number;
  coutAdminEstime: number;
  gainNet: number;
  eligible: boolean;
  rentable: boolean;
}

export default function TICFECalculator() {
  // États du formulaire
  const [secteur, setSecteur] = useState("");
  const [consoMWh, setConsoMWh] = useState<number>(0);
  const [valeurAjoutee, setValeurAjoutee] = useState<number>(0);
  const [tauxHoraireAdmin, setTauxHoraireAdmin] = useState<number>(50);
  const [profilTarif, setProfilTarif] = useState<string>("jaune-vert"); // Type de profil tarifaire
  
  // Paramètres réglables
  const [seuilEligibilite, setSeuilEligibilite] = useState<number>(0.5);
  const [seuilGainNet, setSeuilGainNet] = useState<number>(500);
  
  // Tarifs TICFE (€/MWh) - Depuis le 1er février 2024
  const TARIFS_TICFE = {
    "jaune-vert": 20.5,  // Tarif Jaune et Tarif Vert
    "bleu": 21,          // TPE Tarif Bleu
  };
  const PRIX_TICFE_REDUIT = 0.5;
  
  // Résultat du calcul
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  // Secteurs prédéfinis avec des valeurs types
  const secteursPredefined = [
    { nom: "Boulangerie (petit)", conso: 10, va: 100000 },
    { nom: "Boulangerie (moyen)", conso: 30, va: 250000 },
    { nom: "PME industrielle", conso: 150, va: 1500000 },
    { nom: "Grande industrie", conso: 1000, va: 10000000 },
    { nom: "Métallurgie", conso: 500, va: 3000000 },
    { nom: "Agroalimentaire", conso: 300, va: 2000000 },
    { nom: "Data center", conso: 2000, va: 5000000 },
    { nom: "Personnalisé", conso: 0, va: 0 },
  ];

  // Calculer le résultat
  const calculer = () => {
    if (!secteur || consoMWh <= 0 || valeurAjoutee <= 0) {
      alert("Veuillez remplir tous les champs avec des valeurs valides");
      return;
    }

    const prixTICFEPlein = TARIFS_TICFE[profilTarif as keyof typeof TARIFS_TICFE];
    const ticfePlein = consoMWh * prixTICFEPlein;
    const ticfeReduit = consoMWh * PRIX_TICFE_REDUIT;
    const economie = ticfePlein - ticfeReduit;
    const ratioTICFESurVA = (ticfePlein / valeurAjoutee) * 100;
    
    // Estimation temps administratif (basé sur la taille)
    let tempsAdmin = 3;
    if (consoMWh > 50) tempsAdmin = 6;
    if (consoMWh > 200) tempsAdmin = 15;
    if (consoMWh > 800) tempsAdmin = 30;
    
    const coutAdminEstime = tempsAdmin * tauxHoraireAdmin;
    const gainNet = economie - coutAdminEstime;
    
    const eligible = ratioTICFESurVA >= seuilEligibilite;
    const rentable = gainNet >= seuilGainNet;

    const calculationResult: CalculationResult = {
      secteur,
      consoMWh,
      prixTICFEPlein: prixTICFEPlein,
      prixTICFEReduit: PRIX_TICFE_REDUIT,
      valeurAjoutee,
      ticfePlein,
      ticfeReduit,
      economie,
      ratioTICFESurVA,
      tempsAdmin,
      coutAdminEstime,
      gainNet,
      eligible,
      rentable,
    };

    setResult(calculationResult);
    setShowResult(true);
  };

  // Réinitialiser le formulaire
  const reinitialiser = () => {
    setSecteur("");
    setConsoMWh(0);
    setValeurAjoutee(0);
    setResult(null);
    setShowResult(false);
  };

  // Gérer la sélection d'un secteur prédéfini
  const handleSecteurChange = (nomSecteur: string) => {
    setSecteur(nomSecteur);
    const secteurData = secteursPredefined.find((s) => s.nom === nomSecteur);
    if (secteurData && nomSecteur !== "Personnalisé") {
      setConsoMWh(secteurData.conso);
      setValeurAjoutee(secteurData.va);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        {/* En-tête */}
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            ⚡ Calculateur TICFE
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Estimez votre éligibilité au taux réduit de la Taxe Intérieure sur la Consommation Finale d&apos;Électricité
          </p>
          
          {/* Liens utiles */}
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <a
              href="/guide-cerfa"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-blue-300 text-blue-700 font-semibold rounded-lg hover:bg-blue-50 transition shadow-sm"
            >
              📄 Guide CERFA 3310 TICSD
            </a>
            <a
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition shadow-sm"
            >
              🏠 Accueil
            </a>
          </div>
        </header>

        {/* Zone de paramètres globaux */}
        <div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-6 mb-8 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            ⚙️ Paramètres de seuil
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Seuil d&apos;éligibilité (Ratio TICFE/VA)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="0.1"
                  value={seuilEligibilite}
                  onChange={(e) => setSeuilEligibilite(parseFloat(e.target.value))}
                  className="flex-1 px-4 py-2 border-2 border-yellow-400 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                />
                <span className="font-bold text-gray-700">%</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Par défaut : 0,5%</p>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Seuil gain net minimum
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="100"
                  value={seuilGainNet}
                  onChange={(e) => setSeuilGainNet(parseFloat(e.target.value))}
                  className="flex-1 px-4 py-2 border-2 border-yellow-400 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                />
                <span className="font-bold text-gray-700">€</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Par défaut : 500 €</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Formulaire */}
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              📊 Vos informations
            </h2>

            <div className="space-y-6">
              {/* Profil tarifaire */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Profil tarifaire électrique
                </label>
                <select
                  value={profilTarif}
                  onChange={(e) => setProfilTarif(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                >
                  <option value="jaune-vert">Tarif Jaune/Vert (PME/Industrie) - 20,5 €/MWh</option>
                  <option value="bleu">Tarif Bleu (TPE) - 21 €/MWh</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">
                  ℹ️ Tarifs en vigueur depuis le 1er février 2024
                </p>
              </div>

              {/* Secteur d'activité */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Secteur d&apos;activité
                </label>
                <select
                  value={secteur}
                  onChange={(e) => handleSecteurChange(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                >
                  <option value="">Sélectionnez un secteur</option>
                  {secteursPredefined.map((s) => (
                    <option key={s.nom} value={s.nom}>
                      {s.nom}
                    </option>
                  ))}
                </select>
              </div>

              {/* Consommation électrique */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Consommation électrique annuelle (MWh)
                </label>
                <input
                  type="number"
                  step="1"
                  value={consoMWh || ""}
                  onChange={(e) => setConsoMWh(parseFloat(e.target.value) || 0)}
                  placeholder="Ex: 150"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Trouvez cette info sur votre facture d&apos;électricité
                </p>
              </div>

              {/* Valeur ajoutée */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Valeur ajoutée annuelle (€)
                </label>
                <input
                  type="number"
                  step="1000"
                  value={valeurAjoutee || ""}
                  onChange={(e) => setValeurAjoutee(parseFloat(e.target.value) || 0)}
                  placeholder="Ex: 1500000"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Valeur ajoutée = CA HT - Achats HT (hors immobilisations)
                </p>
              </div>

              {/* Taux horaire admin */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Coût horaire administratif (€/h)
                </label>
                <input
                  type="number"
                  step="5"
                  value={tauxHoraireAdmin}
                  onChange={(e) => setTauxHoraireAdmin(parseFloat(e.target.value))}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Coût estimé de votre temps ou celui de votre comptable
                </p>
              </div>

              {/* Boutons */}
              <div className="flex gap-4">
                <button
                  onClick={calculer}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-blue-800 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  🔍 Calculer
                </button>
                <button
                  onClick={reinitialiser}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition"
                >
                  🔄
                </button>
              </div>
            </div>
          </div>

          {/* Résultats */}
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
            {!showResult ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-gray-400">
                <div className="text-6xl mb-4">📈</div>
                <p className="text-lg font-medium">
                  Remplissez le formulaire pour voir les résultats
                </p>
              </div>
            ) : result ? (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  📊 Résultats
                </h2>

                {/* Statut d'éligibilité */}
                <div
                  className={`p-6 rounded-xl border-2 ${
                    result.eligible && result.rentable
                      ? "bg-green-50 border-green-400"
                      : "bg-red-50 border-red-400"
                  }`}
                >
                  <div className="text-center">
                    <div className="text-5xl mb-3">
                      {result.eligible && result.rentable ? "✅" : "❌"}
                    </div>
                    <h3 className="text-xl font-bold mb-2">
                      {result.eligible && result.rentable
                        ? "ÉLIGIBLE ET RENTABLE !"
                        : result.eligible
                        ? "ÉLIGIBLE mais peu rentable"
                        : "NON ÉLIGIBLE"}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {result.eligible && result.rentable
                        ? "Vous pouvez bénéficier du taux réduit"
                        : result.eligible
                        ? "Éligible mais les coûts admin dépassent les gains"
                        : "Votre ratio TICFE/VA est insuffisant"}
                    </p>
                  </div>
                </div>

                {/* Détails */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-700">
                      Ratio TICFE / Valeur Ajoutée
                    </span>
                    <span
                      className={`font-bold text-lg ${
                        result.ratioTICFESurVA >= seuilEligibilite
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {result.ratioTICFESurVA.toFixed(3)}%
                    </span>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-700">
                      TICFE taux plein
                    </span>
                    <span className="font-bold text-lg text-gray-900">
                      {result.ticfePlein.toLocaleString("fr-FR")} €
                    </span>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-700">
                      TICFE taux réduit
                    </span>
                    <span className="font-bold text-lg text-gray-900">
                      {result.ticfeReduit.toLocaleString("fr-FR")} €
                    </span>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg border-2 border-blue-300">
                    <span className="font-bold text-gray-900">
                      💰 Économie potentielle
                    </span>
                    <span className="font-bold text-xl text-blue-600">
                      {result.economie.toLocaleString("fr-FR")} €
                    </span>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-700">
                      Temps administratif estimé
                    </span>
                    <span className="font-bold text-lg text-gray-900">
                      {result.tempsAdmin}h
                    </span>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-700">
                      Coût administratif estimé
                    </span>
                    <span className="font-bold text-lg text-gray-900">
                      {result.coutAdminEstime.toLocaleString("fr-FR")} €
                    </span>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg border-2 border-green-300">
                    <span className="font-bold text-gray-900">
                      🎯 Gain net estimé
                    </span>
                    <span
                      className={`font-bold text-xl ${
                        result.gainNet >= seuilGainNet
                          ? "text-green-600"
                          : "text-orange-600"
                      }`}
                    >
                      {result.gainNet.toLocaleString("fr-FR")} €
                    </span>
                  </div>
                </div>

                {/* Prochaines étapes */}
                {result.eligible && result.rentable && (
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg border-2 border-blue-300">
                    <h4 className="font-bold text-gray-900 mb-2">
                      🚀 Prochaines étapes
                    </h4>
                    <ol className="list-decimal list-inside space-y-1 text-sm text-gray-700">
                      <li>Rassemblez vos documents comptables</li>
                      <li>Contactez les douanes (0 800 94 40 40)</li>
                      <li>Déposez votre demande de taux réduit</li>
                      <li>Attendez la validation (délai moyen : 2-3 mois)</li>
                    </ol>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>

        {/* Informations complémentaires */}
        <div className="mt-8 bg-white rounded-2xl shadow-xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            ℹ️ Informations sur la TICFE
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-700">
            <div>
              <h3 className="font-bold text-gray-900 mb-2">
                Qu&apos;est-ce que la TICFE ?
              </h3>
              <p>
                La Taxe Intérieure sur la Consommation Finale d&apos;Électricité est
                une taxe prélevée sur l&apos;électricité consommée en France. Depuis le 
                1er février 2024, les taux sont de <strong>20,5 €/MWh</strong> (Tarif Jaune/Vert) 
                et <strong>21 €/MWh</strong> (Tarif Bleu TPE).
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">
                Qui peut bénéficier du taux réduit ?
              </h3>
              <p>
                Les entreprises électro-intensives dont le coût de
                l&apos;électricité représente au moins <strong>0,5%</strong> de leur
                valeur ajoutée. Le taux réduit est de <strong>0,5 €/MWh</strong>.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">
                Profils tarifaires
              </h3>
              <p>
                <strong>Tarif Bleu</strong> : TPE, petites entreprises (puissance &lt; 36 kVA)<br />
                <strong>Tarif Jaune/Vert</strong> : PME et industries (puissance &gt; 36 kVA)
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">
                Comment calculer la valeur ajoutée ?
              </h3>
              <p>
                Valeur ajoutée = Chiffre d&apos;affaires HT - Achats de biens et
                services HT (hors immobilisations). Cette information se trouve
                dans votre bilan comptable.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Contact</h3>
              <p>
                Pour toute question, contactez la DGDDI :<br />
                📞 <strong>0 800 94 40 40</strong> (gratuit)<br />
                🌐 <a href="https://www.douane.gouv.fr" className="text-blue-600 hover:underline">www.douane.gouv.fr</a>
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-sm text-gray-500">
          <p>
            ⚡ Calculateur TICFE - Outil d&apos;estimation à titre indicatif
          </p>
          <p className="mt-1">
            Pour une demande officielle, contactez les douanes ou votre
            expert-comptable
          </p>
        </footer>
      </div>
    </div>
  );
}
