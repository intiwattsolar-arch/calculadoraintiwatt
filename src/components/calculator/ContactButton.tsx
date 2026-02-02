import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_NUMBER = "5493518670464";
const DEFAULT_MESSAGE = encodeURIComponent(
  "Hola, quiero una evaluación técnica personalizada a partir de la Calculadora Simplificada IntiWatt."
);

export function ContactButton() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${DEFAULT_MESSAGE}`;

  return (
    <div className="text-center space-y-3">
      <Button
        asChild
        size="lg"
        className="h-14 px-8 text-base font-semibold gradient-solar hover:opacity-90 transition-opacity animate-pulse-glow"
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3"
        >
          <MessageCircle className="h-5 w-5" />
          Consulta sin compromiso
        </a>
      </Button>
      <p className="text-xs text-muted-foreground">
        Contactanos por WhatsApp para una evaluación técnica personalizada
      </p>
    </div>
  );
}
