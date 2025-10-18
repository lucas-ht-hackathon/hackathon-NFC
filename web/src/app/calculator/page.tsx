"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import Link from "next/link";
import {
  Zap,
  FileText,
  Home,
  Settings,
  BarChart3,
  TrendingUp,
  CheckCircle2,
  XCircle,
  DollarSign,
  Target,
  Rocket,
  Info,
  Phone,
  Globe,
} from "lucide-react";

interface CalculationResult {
  sector: string;
  consumptionMWh: number;
  fullTICFEPrice: number;
  reducedTICFEPrice: number;
  addedValue: number;
  fullTICFE: number;
  reducedTICFE: number;
  savings: number;
  ticfeVaRatio: number;
  adminTime: number;
  estimatedAdminCost: number;
  netGain: number;
  eligible: boolean;
  profitable: boolean;
}

export default function TICFECalculator() {
  // Form state
  const [sector, setSector] = useState("");
  const [consumptionMWh, setConsumptionMWh] = useState<number>(0);
  const [addedValue, setAddedValue] = useState<number>(0);
  const [hourlyAdminRate, setHourlyAdminRate] = useState<number>(50);
  const [tariffProfile, setTariffProfile] = useState<string>("yellow-green");

  // Configurable parameters
  const [eligibilityThreshold, setEligibilityThreshold] = useState<number>(0.5);
  const [netGainThreshold, setNetGainThreshold] = useState<number>(500);

  // TICFE rates (€/MWh) - Since February 1, 2024
  const TICFE_RATES = {
    "yellow-green": 20.5, // Yellow and Green tariff
    blue: 21, // SME Blue tariff
  };
  const REDUCED_TICFE_PRICE = 0.5;

  // Calculation result
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  // Predefined sectors with typical values
  const predefinedSectors = [
    { name: "Bakery (small)", consumption: 10, value: 100000 },
    { name: "Bakery (medium)", consumption: 30, value: 250000 },
    { name: "Industrial SME", consumption: 150, value: 1500000 },
    { name: "Large industry", consumption: 1000, value: 10000000 },
    { name: "Metallurgy", consumption: 500, value: 3000000 },
    { name: "Agri-food", consumption: 300, value: 2000000 },
    { name: "Data center", consumption: 2000, value: 5000000 },
    { name: "Custom", consumption: 0, value: 0 },
  ];

  // Calculate result
  const calculate = () => {
    if (!sector || consumptionMWh <= 0 || addedValue <= 0) {
      alert("Please fill in all fields with valid values");
      return;
    }

    const fullTICFEPrice =
      TICFE_RATES[tariffProfile as keyof typeof TICFE_RATES];
    const fullTICFE = consumptionMWh * fullTICFEPrice;
    const reducedTICFE = consumptionMWh * REDUCED_TICFE_PRICE;
    const savings = fullTICFE - reducedTICFE;
    const ticfeVaRatio = (fullTICFE / addedValue) * 100;

    // Administrative time estimate (based on size)
    let adminTime = 3;
    if (consumptionMWh > 50) adminTime = 6;
    if (consumptionMWh > 200) adminTime = 15;
    if (consumptionMWh > 800) adminTime = 30;

    const estimatedAdminCost = adminTime * hourlyAdminRate;
    const netGain = savings - estimatedAdminCost;

    const eligible = ticfeVaRatio >= eligibilityThreshold;
    const profitable = netGain >= netGainThreshold;

    const calculationResult: CalculationResult = {
      sector,
      consumptionMWh,
      fullTICFEPrice: fullTICFEPrice,
      reducedTICFEPrice: REDUCED_TICFE_PRICE,
      addedValue,
      fullTICFE,
      reducedTICFE,
      savings,
      ticfeVaRatio,
      adminTime,
      estimatedAdminCost,
      netGain,
      eligible,
      profitable,
    };

    setResult(calculationResult);
    setShowResult(true);
  };

  // Reset form
  const reset = () => {
    setSector("");
    setConsumptionMWh(0);
    setAddedValue(0);
    setResult(null);
    setShowResult(false);
  };

  // Handle predefined sector selection
  const handleSectorChange = (sectorName: string) => {
    setSector(sectorName);
    const sectorData = predefinedSectors.find((s) => s.name === sectorName);
    if (sectorData && sectorName !== "Custom") {
      setConsumptionMWh(sectorData.consumption);
      setAddedValue(sectorData.value);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">
              TICFE Calculator
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Estimate your eligibility for the reduced rate of the Internal Tax
            on Final Electricity Consumption
          </p>
        </header>

        {/* Threshold parameters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Threshold Parameters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="eligibilityThreshold">
                  Eligibility Threshold (TICFE/VA Ratio)
                </Label>
                <div className="flex items-center gap-2 mt-1">
                  <Input
                    id="eligibilityThreshold"
                    type="number"
                    step="0.1"
                    value={eligibilityThreshold}
                    onChange={(e) =>
                      setEligibilityThreshold(parseFloat(e.target.value))
                    }
                  />
                  <span className="font-bold text-gray-700">%</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Default: 0.5%</p>
              </div>
              <div>
                <Label htmlFor="netGainThreshold">
                  Minimum Net Gain Threshold
                </Label>
                <div className="flex items-center gap-2 mt-1">
                  <Input
                    id="netGainThreshold"
                    type="number"
                    step="100"
                    value={netGainThreshold}
                    onChange={(e) =>
                      setNetGainThreshold(parseFloat(e.target.value))
                    }
                  />
                  <span className="font-bold text-gray-700">€</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Default: 500 €</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Your Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Tariff profile */}
              <div>
                <Label htmlFor="tariffProfile">
                  Electricity Tariff Profile
                </Label>
                <Select
                  value={tariffProfile}
                  onValueChange={setTariffProfile}
                >
                  <SelectTrigger
                    id="tariffProfile"
                    className="mt-1"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yellow-green">
                      Yellow/Green Tariff (SME/Industry) - €20.5/MWh
                    </SelectItem>
                    <SelectItem value="blue">
                      Blue Tariff (Small Business) - €21/MWh
                    </SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                  <Info className="h-3 w-3" />
                  Rates effective since February 1, 2024
                </p>
              </div>

              {/* Business sector */}
              <div>
                <Label htmlFor="sector">Business Sector</Label>
                <Select
                  value={sector}
                  onValueChange={handleSectorChange}
                >
                  <SelectTrigger
                    id="sector"
                    className="mt-1"
                  >
                    <SelectValue placeholder="Select a sector" />
                  </SelectTrigger>
                  <SelectContent>
                    {predefinedSectors.map((s) => (
                      <SelectItem
                        key={s.name}
                        value={s.name}
                      >
                        {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Electricity consumption */}
              <div>
                <Label htmlFor="consumption">
                  Annual Electricity Consumption (MWh)
                </Label>
                <Input
                  id="consumption"
                  type="number"
                  step="1"
                  value={consumptionMWh || ""}
                  onChange={(e) =>
                    setConsumptionMWh(parseFloat(e.target.value) || 0)
                  }
                  placeholder="e.g., 150"
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Find this information on your electricity bill
                </p>
              </div>

              {/* Added value */}
              <div>
                <Label htmlFor="addedValue">Annual Added Value (€)</Label>
                <Input
                  id="addedValue"
                  type="number"
                  step="1000"
                  value={addedValue || ""}
                  onChange={(e) =>
                    setAddedValue(parseFloat(e.target.value) || 0)
                  }
                  placeholder="e.g., 1500000"
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Added Value = Revenue excl. VAT - Purchases excl. VAT (excl.
                  fixed assets)
                </p>
              </div>

              {/* Admin hourly rate */}
              <div>
                <Label htmlFor="hourlyRate">
                  Administrative Hourly Cost (€/h)
                </Label>
                <Input
                  id="hourlyRate"
                  type="number"
                  step="5"
                  value={hourlyAdminRate}
                  onChange={(e) =>
                    setHourlyAdminRate(parseFloat(e.target.value))
                  }
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Estimated cost of your time or your accountant&apos;s
                </p>
              </div>

              {/* Buttons */}
              <div className="flex gap-4">
                <Button
                  onClick={calculate}
                  className="flex-1"
                >
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Calculate
                </Button>
                <Button
                  onClick={reset}
                  variant="outline"
                >
                  Reset
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <Card>
            {!showResult ? (
              <CardContent className="h-full flex flex-col items-center justify-center text-center text-gray-400 py-12">
                <TrendingUp className="h-16 w-16 mb-4" />
                <p className="text-lg font-medium">
                  Fill in the form to see results
                </p>
              </CardContent>
            ) : result ? (
              <>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Results
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Eligibility status */}
                  <Alert
                    className={
                      result.eligible && result.profitable
                        ? "bg-green-50 border-green-400"
                        : "bg-red-50 border-red-400"
                    }
                  >
                    <AlertDescription>
                      <div className="text-center">
                        <div className="flex justify-center mb-3">
                          {result.eligible && result.profitable ? (
                            <CheckCircle2 className="h-12 w-12 text-green-600" />
                          ) : (
                            <XCircle className="h-12 w-12 text-red-600" />
                          )}
                        </div>
                        <h3 className="text-xl font-bold mb-2">
                          {result.eligible && result.profitable
                            ? "ELIGIBLE AND PROFITABLE!"
                            : result.eligible
                              ? "ELIGIBLE but not very profitable"
                              : "NOT ELIGIBLE"}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {result.eligible && result.profitable
                            ? "You can benefit from the reduced rate"
                            : result.eligible
                              ? "Eligible but admin costs exceed gains"
                              : "Your TICFE/VA ratio is insufficient"}
                        </p>
                      </div>
                    </AlertDescription>
                  </Alert>

                  {/* Details */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                      <span className="font-medium text-gray-700">
                        TICFE / Added Value Ratio
                      </span>
                      <span
                        className={`font-bold text-lg ${
                          result.ticfeVaRatio >= eligibilityThreshold
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {result.ticfeVaRatio.toFixed(3)}%
                      </span>
                    </div>

                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                      <span className="font-medium text-gray-700">
                        Full TICFE rate
                      </span>
                      <span className="font-bold text-lg text-gray-900">
                        {result.fullTICFE.toLocaleString("en-US")} €
                      </span>
                    </div>

                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                      <span className="font-medium text-gray-700">
                        Reduced TICFE rate
                      </span>
                      <span className="font-bold text-lg text-gray-900">
                        {result.reducedTICFE.toLocaleString("en-US")} €
                      </span>
                    </div>

                    <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg border-2 border-blue-300">
                      <span className="font-bold text-gray-900 flex items-center gap-2">
                        <DollarSign className="h-5 w-5 text-blue-600" />
                        Potential Savings
                      </span>
                      <span className="font-bold text-xl text-blue-600">
                        {result.savings.toLocaleString("en-US")} €
                      </span>
                    </div>

                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                      <span className="font-medium text-gray-700">
                        Estimated administrative time
                      </span>
                      <span className="font-bold text-lg text-gray-900">
                        {result.adminTime}h
                      </span>
                    </div>

                    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                      <span className="font-medium text-gray-700">
                        Estimated administrative cost
                      </span>
                      <span className="font-bold text-lg text-gray-900">
                        {result.estimatedAdminCost.toLocaleString("en-US")} €
                      </span>
                    </div>

                    <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg border-2 border-green-300">
                      <span className="font-bold text-gray-900 flex items-center gap-2">
                        <Target className="h-5 w-5 text-green-600" />
                        Estimated Net Gain
                      </span>
                      <span
                        className={`font-bold text-xl ${
                          result.netGain >= netGainThreshold
                            ? "text-green-600"
                            : "text-orange-600"
                        }`}
                      >
                        {result.netGain.toLocaleString("en-US")} €
                      </span>
                    </div>
                  </div>

                  {/* Next steps */}
                  {result.eligible && result.profitable && (
                    <Alert className="bg-blue-50 border-blue-300">
                      <AlertDescription>
                        <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                          <Rocket className="h-4 w-4 text-blue-600" />
                          Next Steps
                        </h4>
                        <ol className="list-decimal list-inside space-y-1 text-sm text-gray-700">
                          <li>Gather your accounting documents</li>
                          <li>Contact customs (0 800 94 40 40)</li>
                          <li>Submit your reduced rate application</li>
                          <li>
                            Wait for validation (average delay: 2-3 months)
                          </li>
                        </ol>
                      </AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </>
            ) : null}
          </Card>
        </div>

        {/* Additional information */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5" />
              Information about TICFE
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-700">
              <div>
                <h3 className="font-bold text-gray-900 mb-2">What is TICFE?</h3>
                <p>
                  The Internal Tax on Final Electricity Consumption is a tax
                  levied on electricity consumed in France. Since February 1,
                  2024, the rates are <strong>€20.5/MWh</strong> (Yellow/Green
                  Tariff) and <strong>€21/MWh</strong> (Blue Tariff for Small
                  Businesses).
                </p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">
                  Who can benefit from the reduced rate?
                </h3>
                <p>
                  Energy-intensive companies whose electricity cost represents
                  at least <strong>0.5%</strong> of their added value. The
                  reduced rate is <strong>€0.5/MWh</strong>.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">
                  Tariff profiles
                </h3>
                <p>
                  <strong>Blue Tariff</strong>: Small businesses (power &lt; 36
                  kVA)
                  <br />
                  <strong>Yellow/Green Tariff</strong>: SMEs and industries
                  (power &gt; 36 kVA)
                </p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">
                  How to calculate added value?
                </h3>
                <p>
                  Added Value = Revenue excl. VAT - Purchases of goods and
                  services excl. VAT (excl. fixed assets). This information can
                  be found in your balance sheet.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Contact</h3>
                <p>
                  For any questions, contact DGDDI:
                  <br />
                  <span className="inline-flex items-center gap-1">
                    <Phone className="h-3 w-3" />
                    <strong>0 800 94 40 40</strong> (free)
                  </span>
                  <br />
                  <span className="inline-flex items-center gap-1">
                    <Globe className="h-3 w-3" />
                    <a
                      href="https://www.douane.gouv.fr"
                      className="text-blue-600 hover:underline"
                    >
                      www.douane.gouv.fr
                    </a>
                  </span>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <footer className="mt-8 text-center text-sm text-gray-500">
          <p className="flex items-center justify-center gap-2">
            <Zap className="h-4 w-4" />
            TICFE Calculator - Estimation tool for informational purposes
          </p>
          <p className="mt-1">
            For an official application, contact customs or your accountant
          </p>
        </footer>
      </div>
    </div>
  );
}
