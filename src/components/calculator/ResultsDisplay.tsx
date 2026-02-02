import { CalculationResult, formatCurrency, formatNumber } from "@/lib/tariff-data";
import { TrendingDown, Zap, Sun, Calendar, Leaf } from "lucide-react";

interface ResultsDisplayProps {
  results: CalculationResult;
}

export function ResultsDisplay({ results }: ResultsDisplayProps) {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header del escenario */}
      <div className="text-center p-4 gradient-solar-subtle rounded-xl border border-primary/20">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sun className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-primary">
            Escenario estimado
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          Con sistema solar correctamente dimensionado para alto autoconsumo
        </p>
      </div>

      {/* Grid de resultados */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Consumo estimado */}
        <div className="result-card">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Zap className="h-4 w-4 text-primary" />
            </div>
            <span className="text-sm text-muted-foreground">
              Consumo mensual estimado
            </span>
          </div>
          <p className="text-2xl font-bold text-foreground">
            {formatNumber(results.monthlyConsumptionKwh, 0)}{" "}
            <span className="text-base font-normal text-muted-foreground">
              kWh
            </span>
          </p>
        </div>

        {/* Costo anual sin solar */}
        <div className="result-card">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2 rounded-lg bg-destructive/10">
              <Calendar className="h-4 w-4 text-destructive" />
            </div>
            <span className="text-sm text-muted-foreground">
              Costo anual estimado sin solar
            </span>
          </div>
          <p className="text-2xl font-bold text-foreground">
            {formatCurrency(results.annualCostWithoutSolar)}
          </p>
        </div>

        {/* Costo anual con solar */}
        <div className="result-card">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2 rounded-lg bg-success/10">
              <Sun className="h-4 w-4 text-success" />
            </div>
            <span className="text-sm text-muted-foreground">
              Costo anual estimado con solar
            </span>
          </div>
          <p className="text-2xl font-bold text-success">
            {formatCurrency(results.annualCostWithSolar)}
          </p>
        </div>

        {/* Ahorro anual */}
        <div className="result-card border-success/30 bg-gradient-to-br from-success/5 to-success/10">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2 rounded-lg bg-success/20">
              <TrendingDown className="h-4 w-4 text-success" />
            </div>
            <span className="text-sm text-muted-foreground">
              Ahorro anual estimado
            </span>
          </div>
          <p className="text-2xl font-bold text-success">
            {formatCurrency(results.annualSavings)}
          </p>
        </div>
      </div>

      {/* Proyección 20 años */}
      <div className="p-6 rounded-xl gradient-solar text-primary-foreground">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-white/20">
            <Leaf className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm opacity-90">
              Proyección estimativa a 20 años
            </p>
            <p className="text-3xl font-bold">
              {formatCurrency(results.projectedSavings20Years)}
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer de proyección */}
      <p className="text-xs text-muted-foreground text-center leading-relaxed">
        La proyección a 20 años no contempla inflación, aumentos tarifarios,
        degradación de equipos, mantenimiento ni reposición de componentes.
      </p>
    </div>
  );
}
