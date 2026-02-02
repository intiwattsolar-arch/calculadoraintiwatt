import { Input } from "@/components/ui/input";
import { Receipt, AlertCircle } from "lucide-react";

interface BillInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function BillInput({ value, onChange, error }: BillInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Solo permitir números
    const rawValue = e.target.value.replace(/\D/g, "");
    onChange(rawValue);
  };

  // Formatear para mostrar
  const displayValue = value
    ? `$ ${Number(value).toLocaleString("es-AR")}`
    : "";

  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-medium text-foreground">
        <Receipt className="h-4 w-4 text-primary" />
        Importe mensual de factura eléctrica SIN subsidios (ARS)
      </label>
      <div className="relative">
        <Input
          type="text"
          inputMode="numeric"
          value={displayValue}
          onChange={handleChange}
          placeholder="$ 0"
          className={`h-12 text-lg font-medium pl-4 pr-4 bg-background border-input hover:border-primary/50 transition-colors ${
            error ? "border-destructive focus-visible:ring-destructive" : ""
          }`}
        />
      </div>
      {error && (
        <p className="flex items-center gap-1.5 text-sm text-destructive">
          <AlertCircle className="h-3.5 w-3.5" />
          {error}
        </p>
      )}
      <p className="text-xs text-muted-foreground flex items-start gap-1.5 mt-2">
        <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" />
        Si tu factura tiene subsidios, este valor es solo una referencia
        estimativa.
      </p>
    </div>
  );
}
