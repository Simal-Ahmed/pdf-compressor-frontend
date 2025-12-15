import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export type CompressionLevel = "screen" | "ebook" | "printer" | "preserve";

interface CompressionLevelSelectorProps {
  value: CompressionLevel;
  onChange: (value: CompressionLevel) => void;
}

const levels = [
  { value: "screen" as const, label: "Small size", description: "lower quality" },
  { value: "ebook" as const, label: "Balanced", description: "recommended" },
  { value: "printer" as const, label: "High quality", description: "" },
  { value: "preserve" as const, label: "Preserve images", description: "safe mode" },
];

export const CompressionLevelSelector = ({
  value,
  onChange,
}: CompressionLevelSelectorProps) => {
  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium text-foreground">
        Compression Level
      </Label>
      
      <RadioGroup
        value={value}
        onValueChange={(val) => onChange(val as CompressionLevel)}
        className="grid grid-cols-2 gap-3"
      >
        {levels.map((level) => (
          <div key={level.value} className="relative">
            <RadioGroupItem
              value={level.value}
              id={level.value}
              className="peer sr-only"
            />
            <Label
              htmlFor={level.value}
              className="flex flex-col items-center justify-center rounded-xl border-2 border-border bg-card p-3 cursor-pointer transition-all hover:border-primary/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5"
            >
              <span className="text-sm font-medium text-foreground">
                {level.label}
              </span>
              {level.description && (
                <span className="text-xs text-muted-foreground">
                  ({level.description})
                </span>
              )}
            </Label>
          </div>
        ))}
      </RadioGroup>
      
      <p className="text-xs text-muted-foreground">
        Higher compression reduces image quality. Choose 'High quality' or 'Preserve images' to keep clarity.
      </p>
    </div>
  );
};
