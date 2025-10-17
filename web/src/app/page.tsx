import Link from "next/link";
import { UploadForm } from "@/components/upload-form";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-16 sm:py-24">
        {/* Section TICFE Calculator */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-5xl sm:text-7xl font-bold text-gray-900 mb-6">
            ⚡ Optimisez votre <span className="text-blue-600">TICFE</span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 mb-12 leading-relaxed">
            Découvrez si votre entreprise peut bénéficier du taux réduit et économisez
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link
              href="/calculator"
              className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition shadow-lg"
            >
              🧮 Calculer mon éligibilité
            </Link>
            <Link
              href="/guide-cerfa"
              className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-gray-50 transition shadow-lg border-2 border-blue-200"
            >
              📄 Guide CERFA 3310 TICSD
            </Link>
          </div>
          
          {/* Info boxes */}
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="font-bold text-gray-900 mb-2">Calculateur rapide</h3>
              <p className="text-gray-600 text-sm">Vérifiez votre éligibilité en moins de 2 minutes</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-3xl mb-3">💰</div>
              <h3 className="font-bold text-gray-900 mb-2">Économies réelles</h3>
              <p className="text-gray-600 text-sm">Tarif réduit de 0,5 €/MWh au lieu de 20,5-21 €/MWh</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-3xl mb-3">📋</div>
              <h3 className="font-bold text-gray-900 mb-2">Guide complet</h3>
              <p className="text-gray-600 text-sm">Instructions détaillées pour remplir le formulaire 3310 TICSD</p>
            </div>
          </div>
        </div>

        {/* Section File Upload */}
        <div className="max-w-4xl mx-auto mt-16 pt-16 border-t-2 border-gray-200">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold tracking-tight mb-2 text-gray-900">
              📁 Upload de fichiers
            </h2>
            <p className="text-gray-600">Téléchargez vos documents (factures, bilans, etc.)</p>
          </div>
          <UploadForm />
        </div>
      </div>
    </div>
  );
}
