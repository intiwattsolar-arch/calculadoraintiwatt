// IntiWatt - Datos tarifarios de referencia técnica 2026
// Valores conservadores para calculadora estimativa preliminar

export interface DistributorTariff {
  id: string;
  name: string;
  region: string;
  pricePerKwh: number; // ARS/kWh
  fixedCharge: number; // ARS/mes
  notes: string;
}

export const DISTRIBUTOR_TARIFFS: DistributorTariff[] = [
  {
    id: "edese",
    name: "EDESE",
    region: "Santiago del Estero",
    pricePerKwh: 123.89,
    fixedCharge: 7500,
    notes: "Escalón R1 – hasta 300 kWh bimestrales",
  },
  {
    id: "epec",
    name: "EPEC",
    region: "Córdoba",
    pricePerKwh: 126.08,
    fixedCharge: 1911.55,
    notes: "N1 – primeros 120 kWh",
  },
  {
    id: "epen",
    name: "EPEN",
    region: "Neuquén",
    pricePerKwh: 122.14,
    fixedCharge: 10831,
    notes: "Residencial N1 – Res. 16/25 + ajustes feb-26",
  },
  {
    id: "epe",
    name: "EPE",
    region: "Santa Fe",
    pricePerKwh: 185.0,
    fixedCharge: 1888.57,
    notes: "Valor medio técnico entre $147,62 y $229,13",
  },
];

// Factor de autoconsumo solar estimado (conservador)
export const SOLAR_AUTOCONSUMO_FACTOR = 0.75; // 75% autoconsumo estimado

// Años de proyección
export const PROJECTION_YEARS = 20;

export interface CalculationResult {
  monthlyConsumptionKwh: number;
  annualCostWithoutSolar: number;
  annualCostWithSolar: number;
  annualSavings: number;
  projectedSavings20Years: number;
  distributor: DistributorTariff;
}

export function calculateSolarSavings(
  monthlyBill: number,
  distributorId: string
): CalculationResult | null {
  const distributor = DISTRIBUTOR_TARIFFS.find((d) => d.id === distributorId);

  if (!distributor) return null;

  // Cálculo del consumo estimado en kWh
  // Fórmula: (Factura - Cargo fijo) / Precio por kWh
  const variablePortion = monthlyBill - distributor.fixedCharge;
  
  // Si el monto variable es negativo o muy bajo, retornar consumo mínimo
  const monthlyConsumptionKwh = Math.max(variablePortion / distributor.pricePerKwh, 50);

  // Costo anual sin solar
  const annualCostWithoutSolar = monthlyBill * 12;

  // Escenario con solar: ahorro del 75% en el componente variable (autoconsumo)
  const monthlyVariableSavings = variablePortion * SOLAR_AUTOCONSUMO_FACTOR;
  const monthlyCostWithSolar = monthlyBill - monthlyVariableSavings;
  const annualCostWithSolar = monthlyCostWithSolar * 12;

  // Ahorro anual estimado
  const annualSavings = annualCostWithoutSolar - annualCostWithSolar;

  // Proyección a 20 años (sin inflación ni degradación - simplificado)
  const projectedSavings20Years = annualSavings * PROJECTION_YEARS;

  return {
    monthlyConsumptionKwh,
    annualCostWithoutSolar,
    annualCostWithSolar,
    annualSavings,
    projectedSavings20Years,
    distributor,
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number, decimals = 0): string {
  return new Intl.NumberFormat("es-AR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}
