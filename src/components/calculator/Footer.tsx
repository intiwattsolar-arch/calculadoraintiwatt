import { Sun } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-8 px-4 border-t border-border bg-secondary/30">
      <div className="max-w-4xl mx-auto text-center space-y-3">
        <div className="flex items-center justify-center gap-2">
          <Sun className="h-5 w-5 text-primary" />
          <span className="font-display font-semibold text-foreground">
            IntiWatt
          </span>
          <span className="text-muted-foreground">–</span>
          <span className="text-sm text-muted-foreground italic">
            La eficiencia energética
          </span>
        </div>

        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Soluciones solares basadas en ingeniería y criterios técnicos
          verificables.
        </p>

        <p className="text-xs text-muted-foreground">
          Córdoba, NOA, Santa Fe y Neuquén, Argentina
        </p>

        <p className="text-xs text-muted-foreground pt-2 border-t border-border mt-4">
          © {currentYear} IntiWatt. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
