import { Loader2 } from "lucide-react";

interface ProgressIndicatorProps {
  status?: string;
}

export function ProgressIndicator({ status = "Compressing…" }: ProgressIndicatorProps) {
  return (
    <div className="w-full bg-card rounded-xl border border-border p-8 shadow-sm">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        </div>
        <div className="text-center">
          <p className="font-medium text-foreground animate-pulse-soft">{status}</p>
          <p className="text-sm text-muted-foreground mt-1">
            Please wait while we process your file
          </p>
        </div>
      </div>
    </div>
  );
}
