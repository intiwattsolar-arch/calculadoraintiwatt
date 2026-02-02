import { AlertTriangle, Info } from "lucide-react";

export function TechnicalWarnings() {
  return (
    <div className="space-y-4">
      {/* Warning box */}
      <div className="disclaimer-box">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-warning shrink-0 mt-0.5" />
          <div className="space-y-2">
            <h3 className="font-medium text-foreground">
              Advertencias técnicas
            </h3>
            <ul className="text-sm text-muted-foreground space-y-2 leading-relaxed">
              <li>
                • Esta calculadora utiliza un modelo tarifario simplificado con
                precios promedio sin subsidios.
              </li>
              <li>
                • No reproduce la estructura real completa de una factura
                eléctrica.
              </li>
              <li>• El consumo en kWh es estimado.</li>
              <li>• Los resultados representan escenarios preliminares.</li>
              <li>
                • El ahorro real solo puede determinarse con facturas reales y
                relevamiento técnico.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Nota técnica */}
      <div className="p-4 rounded-lg bg-secondary/50 border border-border">
        <div className="flex items-start gap-3">
          <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            Las tarifas eléctricas residenciales en Argentina se estructuran por
            bloques de consumo, cargos fijos escalonados e impuestos
            provinciales y municipales. Los valores aquí utilizados corresponden
            a referencias técnicas conservadoras, adecuadas para una herramienta
            estimativa preliminar.
          </p>
        </div>
      </div>
    </div>
  );
}
