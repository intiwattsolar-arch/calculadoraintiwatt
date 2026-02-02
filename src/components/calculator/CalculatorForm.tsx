import { useState, useMemo } from "react";
import { DistributorSelect } from "./DistributorSelect";
import { BillInput } from "./BillInput";
import { ResultsDisplay } from "./ResultsDisplay";
import { TechnicalWarnings } from "./TechnicalWarnings";
import { ContactButton } from "./ContactButton";
import { calculateSolarSavings } from "@/lib/tariff-data";
import { Button } from "@/components/ui/button";
import { Calculator, RefreshCw } from "lucide-react";

const MIN_BILL = 1000;
const MAX_BILL = 700000;

export function CalculatorForm() {
  const [distributorId, setDistributorId] = useState("");
  const [billAmount, setBillAmount] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [error, setError] = useState("");

  const billValue = billAmount ? Number(billAmount) : 0;

  const results = useMemo(() => {
    if (!distributorId || !billValue) return null;
    return calculateSolarSavings(billValue, distributorId);
  }, [distributorId, billValue]);

  const validateAndCalculate = () => {
    setError("");

    if (!distributorId) {
      setError("Por favor, seleccioná una distribuidora eléctrica.");
      return;
    }

    if (!billValue || billValue < MIN_BILL) {
      setError(`El importe mínimo es ${MIN_BILL.toLocaleString("es-AR")} ARS.`);
      return;
    }

    if (billValue > MAX_BILL) {
      setError(
        `El importe máximo es ${MAX_BILL.toLocaleString("es-AR")} ARS.`
      );
      return;
    }

    setShowResults(true);
  };

  const handleReset = () => {
    setDistributorId("");
    setBillAmount("");
    setShowResults(false);
    setError("");
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 space-y-8">
      {/* Form Card */}
      <div className="card-elevated p-6 md:p-8 space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-semibold text-foreground">
            Datos de tu factura
          </h2>
          <p className="text-sm text-muted-foreground">
            Ingresá la información de tu servicio eléctrico
          </p>
        </div>

        <div className="space-y-5">
          <DistributorSelect
            value={distributorId}
            onChange={(value) => {
              setDistributorId(value);
              if (showResults) setShowResults(false);
            }}
          />

          <BillInput
            value={billAmount}
            onChange={(value) => {
              setBillAmount(value);
              if (showResults) setShowResults(false);
              if (error) setError("");
            }}
            error={error}
          />
        </div>

        <div className="flex gap-3 pt-2">
          <Button
            onClick={validateAndCalculate}
            size="lg"
            className="flex-1 h-12 font-semibold gradient-solar hover:opacity-90 transition-opacity"
          >
            <Calculator className="h-4 w-4 mr-2" />
            Calcular escenario
          </Button>

          {(distributorId || billAmount) && (
            <Button
              onClick={handleReset}
              variant="outline"
              size="lg"
              className="h-12"
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Results */}
      {showResults && results && (
        <div className="card-elevated p-6 md:p-8 space-y-6">
          <ResultsDisplay results={results} />
        </div>
      )}

      {/* Technical Warnings - Always visible */}
      <div className="space-y-6">
        <TechnicalWarnings />
      </div>

      {/* Contact CTA */}
      <div className="py-4">
        <ContactButton />
      </div>
    </div>
  );
}
