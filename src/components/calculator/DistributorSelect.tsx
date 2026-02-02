import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DISTRIBUTOR_TARIFFS } from "@/lib/tariff-data";
import { Zap } from "lucide-react";

interface DistributorSelectProps {
  value: string;
  onChange: (value: string) => void;
}

export function DistributorSelect({ value, onChange }: DistributorSelectProps) {
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-medium text-foreground">
        <Zap className="h-4 w-4 text-primary" />
        Distribuidora eléctrica
      </label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full h-12 text-base bg-background border-input hover:border-primary/50 transition-colors">
          <SelectValue placeholder="Seleccioná tu distribuidora" />
        </SelectTrigger>
        <SelectContent>
          {DISTRIBUTOR_TARIFFS.map((distributor) => (
            <SelectItem
              key={distributor.id}
              value={distributor.id}
              className="py-3"
            >
              <div className="flex flex-col items-start">
                <span className="font-medium">{distributor.name}</span>
                <span className="text-xs text-muted-foreground">
                  {distributor.region}
                </span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
