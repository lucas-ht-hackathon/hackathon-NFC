import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CheckCircle2,
  FileText,
  Calculator,
  Clock,
  Shield,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
              Simplifiez votre{" "}
              <span className="text-blue-600">Remboursement TICFE</span>
            </h1>
            <p className="mb-8 text-lg text-gray-600 sm:text-xl md:text-2xl">
              Services comptables pour les remboursements de taxes énergétiques.
              Automatisé, précis, et sans tracas.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/calculator">
                <Button
                  size="lg"
                  className="gap-2"
                >
                  Calculer votre remboursement
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/guide">
                <Button
                  size="lg"
                  variant="outline"
                >
                  En savoir plus
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Pourquoi choisir nos services ?
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Nous sommes spécialisés dans les remboursements TICFE, rendant le
              processus complexe simple pour votre entreprise.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-2 transition-shadow hover:shadow-lg">
              <CardHeader>
                <Calculator className="mb-2 h-10 w-10 text-blue-600" />
                <CardTitle>Calcul instantané</CardTitle>
                <CardDescription>
                  Obtenez une estimation immédiate de votre remboursement TICFE
                  avec notre calculateur avancé.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 transition-shadow hover:shadow-lg">
              <CardHeader>
                <FileText className="mb-2 h-10 w-10 text-blue-600" />
                <CardTitle>Formulaires automatisés</CardTitle>
                <CardDescription>
                  Formulaires CERFA 15652*04 générés automatiquement, remplis
                  avec précision avec vos données.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 transition-shadow hover:shadow-lg">
              <CardHeader>
                <Clock className="mb-2 h-10 w-10 text-blue-600" />
                <CardTitle>Gagnez du temps</CardTitle>
                <CardDescription>
                  Réduisez des heures de paperasse à quelques minutes.
                  Concentrez-vous sur votre cœur de métier.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 transition-shadow hover:shadow-lg">
              <CardHeader>
                <Shield className="mb-2 h-10 w-10 text-blue-600" />
                <CardTitle>Sécurisé et conforme</CardTitle>
                <CardDescription>
                  Conformité totale avec les réglementations fiscales françaises
                  et les normes de protection des données RGPD.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 transition-shadow hover:shadow-lg">
              <CardHeader>
                <TrendingUp className="mb-2 h-10 w-10 text-blue-600" />
                <CardTitle>Maximisez vos retours</CardTitle>
                <CardDescription>
                  Nos experts veillent à ce que vous réclamiez chaque euro
                  auquel vous avez droit.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 transition-shadow hover:shadow-lg">
              <CardHeader>
                <CheckCircle2 className="mb-2 h-10 w-10 text-blue-600" />
                <CardTitle>Suivez la progression</CardTitle>
                <CardDescription>
                  Surveillez l'état de votre remboursement en temps réel avec
                  notre système de gestion documentaire.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Processus simple en 3 étapes
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Obtenir votre remboursement TICFE n'a jamais été aussi facile
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <Card className="relative border-2 border-blue-100 bg-white">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
                  1
                </div>
                <CardTitle>Calculez votre remboursement</CardTitle>
                <CardDescription>
                  Utilisez notre calculateur intelligent pour saisir les
                  informations de votre entreprise et vos données de
                  consommation d'énergie.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="relative border-2 border-blue-100 bg-white">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
                  2
                </div>
                <CardTitle>Générez les documents</CardTitle>
                <CardDescription>
                  Notre système prépare automatiquement vos formulaires CERFA
                  avec une précision de 100%, prêts à être soumis.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="relative border-2 border-blue-100 bg-white">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
                  3
                </div>
                <CardTitle>Soumettez et suivez</CardTitle>
                <CardDescription>
                  Téléchargez vos formulaires, soumettez-les aux autorités et
                  suivez l'état de votre remboursement via notre plateforme.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 py-16 text-white md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Prêt à réclamer votre remboursement TICFE ?
          </h2>
          <p className="mb-8 text-lg md:text-xl">
            Rejoignez les entreprises à travers la France qui rationalisent déjà
            leurs remboursements de taxes énergétiques
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link href="/calculator">
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-gray-100"
              >
                Commencer maintenant
              </Button>
            </Link>
            <Link href="/guide">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                Voir la documentation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats/Trust Section */}
      <section className="border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 text-center md:grid-cols-3">
            <div>
              <div className="mb-2 text-4xl font-bold text-blue-600">100%</div>
              <div className="text-gray-600">Précision garantie</div>
            </div>
            <div>
              <div className="mb-2 text-4xl font-bold text-blue-600">5min</div>
              <div className="text-gray-600">Temps de traitement moyen</div>
            </div>
            <div>
              <div className="mb-2 text-4xl font-bold text-blue-600">24/7</div>
              <div className="text-gray-600">Support disponible</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
