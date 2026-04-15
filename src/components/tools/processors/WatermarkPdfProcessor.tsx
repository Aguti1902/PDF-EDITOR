"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DownloadGateModals } from "@/components/checkout/DownloadGateModals";
import { addWatermark } from "@/lib/pdf-processing/watermarkPdf";
import { useDownloadGate } from "@/hooks/useDownloadGate";
import { Upload, FileText, Loader2, Download, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export function WatermarkPdfProcessor() {
  const [file, setFile]           = useState<File | null>(null);
  const [text, setText]           = useState("CONFIDENTIAL");
  const [opacity, setOpacity]     = useState(0.3);
  const [fontSize, setFontSize]   = useState(60);
  const [color, setColor]         = useState("#888888");
  const [rotation, setRotation]   = useState(45);
  const [result, setResult]       = useState<Blob | null>(null);
  const [processing, setProcessing] = useState(false);
  const gate = useDownloadGate();

  const onDrop = useCallback((accepted: File[]) => {
    if (accepted[0]) { setFile(accepted[0]); setResult(null); }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { "application/pdf": [".pdf"] }, multiple: false,
  });

  const handleProcess = async () => {
    if (!file) return;
    if (!text.trim()) { toast.error("Please enter watermark text."); return; }
    setProcessing(true);
    try {
      const blob = await addWatermark(file, { text: text.trim(), opacity, fontSize, color, rotation });
      setResult(blob);
      toast.success("Watermark added!");
    } catch { toast.error("Failed to add watermark."); }
    finally { setProcessing(false); }
  };

  return (
    <div className="mx-auto max-w-lg space-y-4">
      {!file ? (
        <div {...getRootProps()} className={`cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition-all ${isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}>
          <input {...getInputProps()} />
          <Upload className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
          <p className="font-semibold">Drop your PDF here</p>
          <p className="text-sm text-muted-foreground">or click to browse</p>
        </div>
      ) : (
        <div className="flex items-center gap-2 rounded-xl border bg-card px-4 py-3">
          <FileText className="h-5 w-5 text-primary shrink-0" />
          <span className="flex-1 truncate text-sm">{file.name}</span>
          <Badge variant="secondary">{(file.size / 1024 / 1024).toFixed(1)} MB</Badge>
          <button onClick={() => { setFile(null); setResult(null); }} className="text-xs text-muted-foreground hover:text-destructive">✕</button>
        </div>
      )}

      {file && (
        <div className="rounded-xl border bg-card p-4 space-y-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">Watermark Text</label>
            <input
              type="text" value={text} onChange={e => setText(e.target.value)} maxLength={50}
              className="w-full rounded-lg border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="e.g. CONFIDENTIAL"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Opacity: {Math.round(opacity * 100)}%</label>
              <input type="range" min={0.05} max={1} step={0.05} value={opacity}
                onChange={e => setOpacity(parseFloat(e.target.value))}
                className="w-full accent-primary" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Font Size: {fontSize}pt</label>
              <input type="range" min={20} max={120} step={5} value={fontSize}
                onChange={e => setFontSize(parseInt(e.target.value))}
                className="w-full accent-primary" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Rotation: {rotation}°</label>
              <input type="range" min={0} max={90} step={5} value={rotation}
                onChange={e => setRotation(parseInt(e.target.value))}
                className="w-full accent-primary" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Colour</label>
              <input type="color" value={color} onChange={e => setColor(e.target.value)}
                className="h-9 w-full cursor-pointer rounded-lg border" />
            </div>
          </div>
        </div>
      )}

      {result ? (
        <div className="space-y-2">
          <div className="flex items-center justify-center gap-2 rounded-xl bg-green-50 py-3 text-green-700 dark:bg-green-900/20 dark:text-green-400">
            <CheckCircle2 className="h-5 w-5" />
            <span className="font-semibold">Watermark added!</span>
            <Badge variant="secondary">{(result.size / 1024 / 1024).toFixed(1)} MB</Badge>
          </div>
          <Button size="lg" className="w-full gap-2" onClick={() => gate.request(result, `watermarked-${file?.name ?? "document.pdf"}`)}>
            <Download className="h-4 w-4" /> Download PDF
          </Button>
          <Button variant="outline" size="sm" className="w-full" onClick={() => setResult(null)}>Add to another file</Button>
        </div>
      ) : (
        <Button size="lg" className="w-full gap-2" onClick={handleProcess} disabled={!file || processing}>
          {processing ? <><Loader2 className="h-4 w-4 animate-spin" />Adding watermark…</> : "Add Watermark"}
        </Button>
      )}

      <DownloadGateModals gate={gate} toolName="Add Watermark to PDF" />
    </div>
  );
}
