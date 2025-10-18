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
              CERFA 3310 TICSD Guide
            </h1>
          </div>
          <p className="text-xl text-gray-600">
            Internal Tax on Energy Products - TICFE Declaration (Electricity)
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          {/* Section 1: Download */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5" />
                Where to Download the Form?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Globe className="h-4 w-4" />
                    Online
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>
                      <strong>Official website:</strong>{" "}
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
                      <strong>Search:</strong> Type "CERFA 3310 TICSD" or "form
                      3310"
                    </li>
                    <li>
                      <strong>Impots.gouv.fr:</strong>{" "}
                      <a
                        href="https://www.impots.gouv.fr"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        Professional space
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
                    By Phone
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    <strong>0 800 94 40 40</strong> (free)
                  </p>
                  <p className="text-sm text-gray-600">
                    Monday to Friday, 8:30 AM - 6:00 PM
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
                Required Documents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <Card className="border-2 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      1. CERFA 3310 TICSD Form
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Completed and signed</li>
                      <li>• Company stamp</li>
                      <li>• All sections filled</li>
                      <li>• Monthly or quarterly declaration</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-2 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      2. Accounting Certificate
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Certified accountant or auditor</li>
                      <li>• Certifying the added value</li>
                      <li>• Validating the ratio</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-2 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      3. Financial Statements
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Relevant fiscal year</li>
                      <li>• Assets and liabilities</li>
                      <li>• Profit and loss statement</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-2 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      4. Electricity Bills
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Annual invoices</li>
                      <li>• Meter readings</li>
                      <li>• Supplier summary</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-2 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      5. Detailed Calculation
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Added value</li>
                      <li>• Electricity cost</li>
                      <li>• TICFE/VA ratio</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-2 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      6. Administrative Info
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• SIRET/SIREN</li>
                      <li>• Recent Kbis extract</li>
                      <li>• Bank details (if refund)</li>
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
                Calendar and Deadlines
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <Alert className="border-blue-300 bg-blue-50">
                <FileText className="h-4 w-4" />
                <AlertDescription>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Monthly or Quarterly Declaration
                  </h3>
                  <p className="text-gray-700">
                    Form 3310 TICSD must be filed:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                    <li>
                      <strong>Monthly</strong>: before the 25th of the following
                      month
                    </li>
                    <li>
                      <strong>Quarterly</strong>: before the 25th of the month
                      following the end of the quarter (if eligible)
                    </li>
                  </ul>
                </AlertDescription>
              </Alert>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-2 text-left">
                        Period
                      </th>
                      <th className="border border-gray-300 px-4 py-2 text-left">
                        Action
                      </th>
                      <th className="border border-gray-300 px-4 py-2 text-left">
                        Deadline
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2 font-semibold">
                        January
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        January consumption declaration
                      </td>
                      <td className="border border-gray-300 px-4 py-2 font-semibold text-red-700">
                        February 25
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2 font-semibold">
                        Quarter 1
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        Q1 declaration (Jan-Feb-Mar)
                      </td>
                      <td className="border border-gray-300 px-4 py-2 font-semibold text-red-700">
                        April 25
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2 font-semibold">
                        Year N-2
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        Fiscal year closing
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        December 31, N-2
                      </td>
                    </tr>
                    <tr className="bg-red-50">
                      <td className="border border-gray-300 px-4 py-2 font-semibold">
                        March N+1
                      </td>
                      <td className="border border-gray-300 px-4 py-2 font-semibold text-red-700">
                        Reduced rate application (year N-2)
                      </td>
                      <td className="border border-gray-300 px-4 py-2 font-semibold text-red-700 flex items-center gap-1">
                        <AlertTriangle className="h-4 w-4" />
                        March 31, N+1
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
                    The reduced rate application is based on the{" "}
                    <strong>added value of year N-2</strong> to benefit from the
                    rate in year N.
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
                Main Sections of CERFA 3310
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <details className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <summary className="font-semibold text-gray-900 cursor-pointer flex items-center gap-2">
                  <Building2 className="h-4 w-4" />
                  Section A: Taxpayer Identification
                </summary>
                <div className="mt-3 text-gray-700 space-y-2">
                  <p>
                    • <strong>Company name</strong>: Legal name (see Kbis)
                  </p>
                  <p>
                    • <strong>SIRET</strong>: 14 digits
                  </p>
                  <p>
                    • <strong>Address</strong>: Complete headquarters
                  </p>
                  <p>
                    • <strong>NAF/APE code</strong>: Main activity
                  </p>
                  <p>
                    • <strong>Excise number</strong>: If already assigned
                  </p>
                  <p>
                    • <strong>Contact</strong>: Name, phone, email
                  </p>
                </div>
              </details>

              <details className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <summary className="font-semibold text-gray-900 cursor-pointer flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Section B: Electricity Consumption Volumes
                </summary>
                <div className="mt-3 text-gray-700 space-y-2">
                  <p>
                    • <strong>Total consumption</strong>: In MWh (see invoices)
                  </p>
                  <p>
                    • <strong>Period</strong>: Relevant month or quarter
                  </p>
                  <p>
                    • <strong>Tariff profile</strong>: Blue/Yellow/Green
                  </p>
                  <p>
                    • <strong>Supplier(s)</strong>: Name of supplier(s)
                  </p>
                  <p>
                    • <strong>Meter number(s)</strong>: Delivery points
                  </p>
                  <Alert className="bg-blue-50 border-blue-200 mt-2">
                    <HelpCircle className="h-4 w-4" />
                    <AlertDescription className="text-sm">
                      Request a monthly summary from your supplier
                    </AlertDescription>
                  </Alert>
                </div>
              </details>

              <details className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <summary className="font-semibold text-gray-900 cursor-pointer flex items-center gap-2">
                  <DollarSign className="h-4 w-4" />
                  Section C: Reduced Rate Application
                </summary>
                <div className="mt-3 text-gray-700 space-y-2">
                  <p>
                    • <strong>Checkbox</strong>: Reduced rate application
                  </p>
                  <p>
                    • <strong>Supporting documents</strong>: TICFE/VA ratio ≥
                    0.5%
                  </p>
                  <div className="p-3 bg-blue-50 rounded font-mono text-sm">
                    Added Value = Revenue excl. VAT - Purchases excl. VAT
                    <br />
                    <span className="text-xs">(excluding fixed assets)</span>
                  </div>
                  <p>
                    <strong>Example:</strong>
                  </p>
                  <p>• Revenue excl. VAT: €2,500,000</p>
                  <p>• Purchases excl. VAT: €1,000,000</p>
                  <p>
                    • <strong>VA = €1,500,000</strong>
                  </p>
                </div>
              </details>

              <details className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <summary className="font-semibold text-gray-900 cursor-pointer flex items-center gap-2">
                  <Calculator className="h-4 w-4" />
                  Section D: TICFE and Ratio Calculation
                </summary>
                <div className="mt-3 text-gray-700 space-y-2">
                  <div className="p-3 bg-green-50 rounded font-mono text-sm">
                    Ratio = (TICFE Cost / VA) × 100
                  </div>
                  <p>
                    <strong>Example:</strong>
                  </p>
                  <p>• Consumption: 150 MWh</p>
                  <p>• Full rate: €20.5/MWh (Yellow/Green)</p>
                  <p>• TICFE cost: 150 × 20.5 = €3,075</p>
                  <p>• Annual VA: €1,500,000</p>
                  <p>
                    • <strong>Ratio = 0.205%</strong>
                  </p>
                  <Alert className="bg-green-50 border-green-300 mt-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertDescription className="font-semibold">
                      Eligibility criterion: Ratio ≥ 0.5%
                    </AlertDescription>
                  </Alert>
                  <Alert className="bg-amber-50 border-amber-300">
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                    <AlertDescription className="text-sm text-amber-700">
                      The added value must be from year N-2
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
                Applicable Rates (since February 1, 2024)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-blue-100">
                      <th className="border border-gray-300 px-4 py-2 text-left">
                        Profile
                      </th>
                      <th className="border border-gray-300 px-4 py-2 text-right">
                        Full Rate
                      </th>
                      <th className="border border-gray-300 px-4 py-2 text-right">
                        Reduced Rate
                      </th>
                      <th className="border border-gray-300 px-4 py-2 text-left">
                        For Whom?
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2 font-semibold">
                        Blue Tariff
                      </td>
                      <td className="border border-gray-300 px-4 py-2 text-right">
                        €21/MWh
                      </td>
                      <td className="border border-gray-300 px-4 py-2 text-right text-green-700 font-semibold">
                        €0.5/MWh
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        Small Business (&lt; 36 kVA)
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2 font-semibold">
                        Yellow/Green Tariff
                      </td>
                      <td className="border border-gray-300 px-4 py-2 text-right">
                        €20.5/MWh
                      </td>
                      <td className="border border-gray-300 px-4 py-2 text-right text-green-700 font-semibold">
                        €0.5/MWh
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        SME/Industry (&gt; 36 kVA)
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
                Pre-Submission Checklist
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
                      <li>☐ CERFA 3310 TICSD signed</li>
                      <li>☐ Accounting certificate</li>
                      <li>☐ Certified statements (N-2)</li>
                      <li>☐ Electricity bills for period</li>
                      <li>☐ Ratio calculation</li>
                      <li>☐ SIRET/Kbis</li>
                      <li>☐ Meter readings</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-green-50 border-green-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle className="h-4 w-4" />
                      Verifications
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>☐ All sections filled</li>
                      <li>☐ Stamp affixed</li>
                      <li>☐ Consistent dates</li>
                      <li>☐ Calculations verified</li>
                      <li>☐ Ratio ≥ 0.5%</li>
                      <li>☐ Valid signature</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-yellow-50 border-yellow-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      Submission
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>☐ Copy kept</li>
                      <li>☐ Electronic or mail submission</li>
                      <li>☐ Before 25th of next month</li>
                      <li>☐ Declaration number noted</li>
                      <li>☐ Acknowledgment kept</li>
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
                Need Help?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <Card className="bg-blue-50 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      Customs Information Service
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg font-bold text-blue-600">
                      0 800 94 40 40
                    </p>
                    <p className="text-sm text-gray-600">(free)</p>
                    <p className="text-sm text-gray-600">
                      Monday-Friday, 8:30 AM - 6:00 PM
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-green-50 border-green-200">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Globe className="h-4 w-4" />
                      In Writing
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">
                      Via the form on{" "}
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
                      Response within 5 business days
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
                Important Note
              </h3>
              <p className="text-gray-700 text-sm">
                Form <strong>3310 TICSD</strong> (Internal Tax on Energy
                Products - electricity) replaces the old CERFA 15649 form. It is
                a periodic declaration (monthly or quarterly) that allows you to
                declare consumed electricity volumes and request the application
                of the reduced TICFE rate if your company is eligible.
              </p>
            </AlertDescription>
          </Alert>
        </div>
      </div>
    </div>
  );
}
