import logoIntiwatt from "@/assets/logo-intiwatt.png";

export function Header() {
  return (
    <header className="w-full py-8 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src={logoIntiwatt}
            alt="IntiWatt - La eficiencia energética"
            className="h-20 w-auto"
          />
        </div>

        {/* Title */}
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
          Calculadora Simplificada{" "}
          <span className="text-gradient-solar">IntiWatt</span>
        </h1>

        {/* Subtitle / Disclaimer */}
        <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          Herramienta estimativa preliminar basada en tarifas eléctricas sin
          subsidios. No reemplaza un estudio técnico con facturas reales y
          relevamiento en sitio.
        </p>
      </div>
    </header>
  );
}
