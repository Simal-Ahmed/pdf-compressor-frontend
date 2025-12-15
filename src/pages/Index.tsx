import { useState } from "react";
import { FileArchive, Shield, Zap, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UploadZone } from "@/components/UploadZone";
import { ProgressIndicator } from "@/components/ProgressIndicator";
import { CompressionResult } from "@/components/CompressionResult";
import { CompressionLevelSelector, CompressionLevel } from "@/components/CompressionLevelSelector";

type CompressionState = "idle" | "compressing" | "complete" | "error";

interface CompressionResultData {
  originalSize: number;
  compressedSize: number;
  downloadUrl: string;
}

const Index = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [state, setState] = useState<CompressionState>("idle");
  const [result, setResult] = useState<CompressionResultData | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [compressionLevel, setCompressionLevel] = useState<CompressionLevel>("ebook");
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  const handleCompress = async () => {
  if (!selectedFile) return;

  setState("compressing");
  setErrorMessage(null);
  setInfoMessage(null);

  try {
    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("level", compressionLevel);

    const response = await fetch(
      "https://pdf-backend-ct9c.onrender.com/compress",
      {
        method: "POST",
        body: formData,
      }
    );

    if (!response.ok) {
      // backend may return JSON error
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const data = await response.json();
        throw new Error(data.error || data.warning || "Compression failed");
      }
      throw new Error("Compression failed. Please try again.");
    }

    // SUCCESS: backend returns PDF binary
    const blob = await response.blob();
    const downloadUrl = URL.createObjectURL(blob);

    setResult({
      originalSize: selectedFile.size,
      compressedSize: blob.size,
      downloadUrl,
    });

    setState("complete");
  } catch (error) {
    setErrorMessage(
      error instanceof Error
        ? error.message
        : "Compression failed. Please try again."
    );
    setState("error");
  }
};
;

  const handleReset = () => {
    setSelectedFile(null);
    setState("idle");
    setResult(null);
    setErrorMessage(null);
    setInfoMessage(null);
    setCompressionLevel("ebook");
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-2xl py-12 md:py-20">
        {/* Header */}
        <header className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent rounded-full mb-6">
            <FileArchive className="w-5 h-5 text-accent-foreground" />
            <span className="text-sm font-medium text-accent-foreground">Free Online Tool</span>
          </div>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
            Compress PDF Online
            <span className="block text-primary">Reduce File Size Instantly</span>
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Reduce your PDF file size in seconds. No installation required. 
            Your files are processed securely and never stored.
          </p>
        </header>

        {/* Features */}
        <div className="grid grid-cols-2 gap-4 mb-10">
          <div className="flex items-center gap-3 p-4 bg-card rounded-xl border border-border">
            <Zap className="w-5 h-5 text-primary shrink-0" />
            <span className="text-sm font-medium text-foreground">Fast Processing</span>
          </div>
          <div className="flex items-center gap-3 p-4 bg-card rounded-xl border border-border">
            <Shield className="w-5 h-5 text-primary shrink-0" />
            <span className="text-sm font-medium text-foreground">100% Secure</span>
          </div>
        </div>

        {/* Main Content */}
        <section aria-label="PDF Compression Tool" className="space-y-6">
          {state === "idle" && (
            <>
              <UploadZone
                onFileSelect={setSelectedFile}
                selectedFile={selectedFile}
              />
              
              <CompressionLevelSelector
                value={compressionLevel}
                onChange={setCompressionLevel}
              />
              
              <Button
                onClick={handleCompress}
                disabled={!selectedFile}
                size="xl"
                className="w-full"
              >
                <FileArchive className="w-5 h-5" />
                Compress PDF
              </Button>
            </>
          )}

          {state === "compressing" && <ProgressIndicator />}

          {state === "complete" && result && (
            <>
              {infoMessage && (
                <div className="flex items-start gap-3 p-4 bg-accent/50 rounded-xl border border-border">
                  <Info className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                  <p className="text-sm text-muted-foreground">{infoMessage}</p>
                </div>
              )}
              
              <CompressionResult
                originalSize={result.originalSize}
                compressedSize={result.compressedSize}
                downloadUrl={result.downloadUrl}
                fileName={selectedFile?.name || "document.pdf"}
              />
              
              <Button
                onClick={handleReset}
                variant="outline"
                size="lg"
                className="w-full"
              >
                Compress Another PDF
              </Button>
            </>
          )}

          {state === "error" && (
            <div className="text-center p-6 bg-destructive/10 rounded-xl">
              <p className="text-destructive font-medium mb-4">{errorMessage}</p>
              <Button onClick={handleReset} variant="outline">
                Try Again
              </Button>
            </div>
          )}
        </section>

        {/* Trust Note */}
        <footer className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="w-4 h-4" />
            <span>Files are automatically deleted after processing.</span>
          </div>
        </footer>
      </div>
    </main>
  );
};

export default Index;
