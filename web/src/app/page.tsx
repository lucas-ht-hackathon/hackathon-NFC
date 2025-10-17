import Link from "next/link";
import { UploadForm } from "@/components/upload-form";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-green-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <header className="mb-8 text-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
              📁 Portail de gestion — Documents & Déclarations
            </h1>
            <p className="text-sm text-gray-600 mt-2">
              Téléversez vos factures et bilans, préparez vos déclarations et accédez aux outils (calculateur TICFE).
            </p>
            <div className="mt-4 flex justify-center gap-3">
              <Link
                href="/calculator"
                className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold hover:bg-blue-700"
              >
                🧮 Ouvrir le calculateur
              </Link>
              <Link
                href="/guide-cerfa"
                className="px-4 py-2 bg-white text-blue-600 rounded-md text-sm font-semibold border-2 border-blue-200 hover:bg-gray-50"
              >
                📄 Guide 3310 TICSD
              </Link>
            </div>
          </header>

          {/* Main upload area (primary product) */}
          <main>
            <section className="bg-white rounded-xl shadow p-6">
              <h2 className="text-lg font-semibold mb-2">Téléversement de documents</h2>
              <p className="text-sm text-gray-600 mb-4">Ajoutez factures, bilans et relevés pour centraliser vos justificatifs.</p>
              <UploadForm />
            </section>

            {/* Optional quick links or status widgets */}
            <section className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-white rounded shadow">
                <h3 className="font-semibold">Déclarations</h3>
                <p className="text-sm text-gray-600">Gérez vos déclarations fiscales et suivez les échéances.</p>
              </div>
              <div className="p-4 bg-white rounded shadow">
                <h3 className="font-semibold">Historique</h3>
                <p className="text-sm text-gray-600">Consultez les téléversements et les réponses administratives.</p>
              </div>
              <div className="p-4 bg-white rounded shadow">
                <h3 className="font-semibold">Outils</h3>
                <p className="text-sm text-gray-600">Accès rapide au calculateur TICFE et aux guides.</p>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
