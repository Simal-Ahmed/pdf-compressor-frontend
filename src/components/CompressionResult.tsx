import { Download, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";

interface CompressionResultProps {
  originalSize: number;
  compressedSize: number;
  downloadUrl: string;
  fileName: string;
}

export function CompressionResult({
  originalSize,
  compressedSize,
  downloadUrl,
  fileName,
}: CompressionResultProps) {
  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  const reductionPercent = Math.round(
    ((originalSize - compressedSize) / originalSize) * 100
  );

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = `compressed_${fileName}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full bg-card rounded-xl border border-border p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
          <CheckCircle2 className="w-5 h-5 text-success" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Compression Complete</h3>
          <p className="text-sm text-muted-foreground">Your PDF is ready to download</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-4 bg-secondary rounded-lg">
          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Original</p>
          <p className="font-semibold text-foreground">{formatFileSize(originalSize)}</p>
        </div>
        <div className="text-center p-4 bg-secondary rounded-lg">
          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Compressed</p>
          <p className="font-semibold text-foreground">{formatFileSize(compressedSize)}</p>
        </div>
        <div className="text-center p-4 bg-success/10 rounded-lg">
          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Reduced</p>
          <p className="font-semibold text-success">{reductionPercent}%</p>
        </div>
      </div>

      <Button onClick={handleDownload} variant="success" size="lg" className="w-full">
        <Download className="w-5 h-5" />
        Download Compressed PDF
      </Button>
    </div>
  );
}
