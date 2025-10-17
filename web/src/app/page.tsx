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
              Simplify Your <span className="text-blue-600">TICFE Refund</span>
            </h1>
            <p className="mb-8 text-lg text-gray-600 sm:text-xl md:text-2xl">
              Accounting services for energy tax refunds. Automated, accurate,
              and hassle-free.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/calculator">
                <Button
                  size="lg"
                  className="gap-2"
                >
                  Calculate Your Refund
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/guide">
                <Button
                  size="lg"
                  variant="outline"
                >
                  Learn More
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
              Why Choose Our Services?
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              We specialize in TICFE refunds, making the complex process simple
              for your business.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-2 transition-shadow hover:shadow-lg">
              <CardHeader>
                <Calculator className="mb-2 h-10 w-10 text-blue-600" />
                <CardTitle>Instant Calculation</CardTitle>
                <CardDescription>
                  Get an immediate estimate of your TICFE refund with our
                  advanced calculator.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 transition-shadow hover:shadow-lg">
              <CardHeader>
                <FileText className="mb-2 h-10 w-10 text-blue-600" />
                <CardTitle>Automated Forms</CardTitle>
                <CardDescription>
                  Auto-generated CERFA 15652*04 forms, filled accurately with
                  your data.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 transition-shadow hover:shadow-lg">
              <CardHeader>
                <Clock className="mb-2 h-10 w-10 text-blue-600" />
                <CardTitle>Save Time</CardTitle>
                <CardDescription>
                  Reduce hours of paperwork to just minutes. Focus on your core
                  business.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 transition-shadow hover:shadow-lg">
              <CardHeader>
                <Shield className="mb-2 h-10 w-10 text-blue-600" />
                <CardTitle>Secure & Compliant</CardTitle>
                <CardDescription>
                  Full compliance with French tax regulations and GDPR data
                  protection standards.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 transition-shadow hover:shadow-lg">
              <CardHeader>
                <TrendingUp className="mb-2 h-10 w-10 text-blue-600" />
                <CardTitle>Maximize Returns</CardTitle>
                <CardDescription>
                  Our experts ensure you claim every euro you're entitled to
                  receive.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 transition-shadow hover:shadow-lg">
              <CardHeader>
                <CheckCircle2 className="mb-2 h-10 w-10 text-blue-600" />
                <CardTitle>Track Progress</CardTitle>
                <CardDescription>
                  Monitor your refund status in real-time with our document
                  management system.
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
              Simple 3-Step Process
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Getting your TICFE refund has never been easier
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <Card className="relative border-2 border-blue-100 bg-white">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
                  1
                </div>
                <CardTitle>Calculate Your Refund</CardTitle>
                <CardDescription>
                  Use our smart calculator to input your company information and
                  energy consumption data.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="relative border-2 border-blue-100 bg-white">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
                  2
                </div>
                <CardTitle>Generate Documents</CardTitle>
                <CardDescription>
                  Our system automatically prepares your CERFA forms with 100%
                  accuracy, ready for submission.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="relative border-2 border-blue-100 bg-white">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
                  3
                </div>
                <CardTitle>Submit & Track</CardTitle>
                <CardDescription>
                  Download your forms, submit to authorities, and track your
                  refund status through our platform.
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
            Ready to Claim Your TICFE Refund?
          </h2>
          <p className="mb-8 text-lg md:text-xl">
            Join businesses across France already streamlining their energy tax
            refunds
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link href="/calculator">
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-gray-100"
              >
                Get Started Now
              </Button>
            </Link>
            <Link href="/guide">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                View Documentation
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
              <div className="text-gray-600">Accuracy Guaranteed</div>
            </div>
            <div>
              <div className="mb-2 text-4xl font-bold text-blue-600">5min</div>
              <div className="text-gray-600">Average Processing Time</div>
            </div>
            <div>
              <div className="mb-2 text-4xl font-bold text-blue-600">24/7</div>
              <div className="text-gray-600">Support Available</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
