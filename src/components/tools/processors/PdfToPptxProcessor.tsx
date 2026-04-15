"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DownloadGateModals } from "@/components/checkout/DownloadGateModals";
import { pdfToPptx } from "@/lib/pdf-processing/pdfToPptx";
import { useDownloadGate } from "@/hooks/useDownloadGate";
import { Upload, FileText, Loader2, Download, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export function PdfToPptxProcessor() {
  const [file, setFile]             = useState<File | null>(null);
  const [result, setResult]         = useState<Blob | null>(null);
  const [processing, setProcessing] = useState(false);
  const gate = useDownloadGate();

  const onDrop = useCallback((accepted: File[]) => {
    if (accepted[0]) { setFile(accepted[0]); setResult(null); }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { "application/pdf": [".pdf"] }, multiple: false,
  });

  const handleConvert = async () => {
    if (!file) return;
    setProcessing(true);
    try {
      const blob = await pdfToPptx(file);
      setResult(blob);
      toast.success("Converted to PowerPoint!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to convert PDF to PowerPoint.");
    } finally {
      setProcessing(false);
    }
  };

  const outputName = file ? file.name.replace(/\.pdf$/i, ".pptx") : "presentation.pptx";

  return (
    <div className="mx-auto max-w-lg space-y-4">
      {!file ? (
        <div {...getRootProps()} className={`cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition-all ${isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}>
          <input {...getInputProps()} />
          <Upload className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
          <p className="font-semibold">Drop your PDF here</p>
          <p className="text-sm text-muted-foreground">or click to browse · Each page becomes a slide</p>
        </div>
      ) : (
        <div className="flex items-center gap-2 rounded-xl border bg-card px-4 py-3">
          <FileText className="h-5 w-5 text-primary shrink-0" />
          <span className="flex-1 truncate text-sm">{file.name}</span>
          <Badge variant="secondary">{(file.size / 1024 / 1024).toFixed(1)} MB</Badge>
          <button onClick={() => { setFile(null); setResult(null); }} className="text-xs text-muted-foreground hover:text-destructive">✕</button>
        </div>
      )}

      {result ? (
        <div className="space-y-2">
          <div className="flex items-center justify-center gap-2 rounded-xl bg-green-50 py-3 text-green-700 dark:bg-green-900/20 dark:text-green-400">
            <CheckCircle2 className="h-5 w-5" />
            <span className="font-semibold">PowerPoint ready!</span>
            <Badge variant="secondary">{(result.size / 1024).toFixed(0)} KB</Badge>
          </div>
          <Button size="lg" className="w-full gap-2" onClick={() => gate.request(result, outputName)}>
            <Download className="h-4 w-4" /> Download PPTX
          </Button>
          <Button variant="outline" size="sm" className="w-full" onClick={() => { setFile(null); setResult(null); }}>Convert another PDF</Button>
        </div>
      ) : (
        <Button size="lg" className="w-full gap-2" onClick={handleConvert} disabled={!file || processing}>
          {processing ? <><Loader2 className="h-4 w-4 animate-spin" />Converting…</> : "Convert to PowerPoint"}
        </Button>
      )}

      <DownloadGateModals gate={gate} toolName="PDF to PowerPoint" />
    </div>
  );
}
