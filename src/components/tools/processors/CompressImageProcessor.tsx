"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { compressImage } from "@/lib/pdf-processing/compressImage";
import { useDownloadGate } from "@/hooks/useDownloadGate";
import { DownloadGateModals } from "@/components/checkout/DownloadGateModals";
import { Upload, X, Loader2, Download, CheckCircle2, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";

interface ImageResult {
  id: string;
  fileName: string;
  originalSize: number;
  compressedSize: number;
  blob: Blob;
  savings: number;
}

export function CompressImageProcessor() {
  const [files, setFiles]         = useState<File[]>([]);
  const [quality, setQuality]     = useState(0.75);
  const [results, setResults]     = useState<ImageResult[]>([]);
  const [processing, setProcessing] = useState(false);
  const gate = useDownloadGate();

  const onDrop = useCallback((accepted: File[]) => {
    setFiles(prev => [...prev, ...accepted]);
    setResults([]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/jpeg": [".jpg", ".jpeg"], "image/png": [".png"], "image/webp": [".webp"] },
    multiple: true,
  });

  const handleCompress = async () => {
    if (files.length === 0) return;
    setProcessing(true);
    const out: ImageResult[] = [];
    try {
      for (const file of files) {
        const res = await compressImage(file, { quality });
        out.push({
          id: crypto.randomUUID(),
          fileName: file.name,
          originalSize: res.originalSize,
          compressedSize: res.compressedSize,
          blob: res.blob,
          savings: Math.round((1 - res.compressedSize / res.originalSize) * 100),
        });
      }
      setResults(out);
      toast.success(`Compressed ${out.length} image${out.length > 1 ? "s" : ""}!`);
    } catch { toast.error("Failed to compress images."); }
    finally { setProcessing(false); }
  };

  const formatSize = (b: number) => b < 1024 * 1024 ? `${(b / 1024).toFixed(0)} KB` : `${(b / 1024 / 1024).toFixed(1)} MB`;

  return (
    <div className="mx-auto max-w-lg space-y-4">
      <div {...getRootProps()} className={`cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition-all ${isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}>
        <input {...getInputProps()} />
        <ImageIcon className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
        <p className="font-semibold">Drop images here</p>
        <p className="text-sm text-muted-foreground">JPG, PNG or WebP · Multiple files supported</p>
      </div>

      {files.length > 0 && (
        <div className="space-y-2 rounded-xl border bg-card p-3">
          {files.map((f, i) => (
            <div key={i} className="flex items-center gap-2 text-sm">
              <ImageIcon className="h-4 w-4 text-primary shrink-0" />
              <span className="flex-1 truncate">{f.name}</span>
              <Badge variant="secondary">{formatSize(f.size)}</Badge>
              <button onClick={() => { setFiles(prev => prev.filter((_, j) => j !== i)); setResults([]); }}
                className="text-muted-foreground hover:text-destructive"><X className="h-3.5 w-3.5" /></button>
            </div>
          ))}
        </div>
      )}

      {files.length > 0 && (
        <div className="rounded-xl border bg-card p-4">
          <label className="mb-1 block text-xs font-medium text-muted-foreground">
            Quality: {Math.round(quality * 100)}% — lower = smaller file
          </label>
          <input type="range" min={0.1} max={1} step={0.05} value={quality}
            onChange={e => setQuality(parseFloat(e.target.value))}
            className="w-full accent-primary" />
          <div className="mt-1 flex justify-between text-xs text-muted-foreground">
            <span>Smallest</span><span>Best quality</span>
          </div>
        </div>
      )}

      {results.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-center gap-2 rounded-xl bg-green-50 py-3 text-green-700 dark:bg-green-900/20">
            <CheckCircle2 className="h-5 w-5" />
            <span className="font-semibold">Compression complete!</span>
          </div>
          {results.map((r) => (
            <div key={r.id} className="flex items-center gap-3 rounded-lg border bg-card px-3 py-2 text-sm">
              <div className="flex-1 min-w-0">
                <p className="truncate font-medium">{r.fileName}</p>
                <p className="text-xs text-muted-foreground">{formatSize(r.originalSize)} → {formatSize(r.compressedSize)}</p>
              </div>
              <Badge className="bg-green-100 text-green-800 shrink-0">-{r.savings}%</Badge>
              <Button size="sm" variant="outline" className="gap-1 shrink-0"
                onClick={() => gate.request(r.blob, `compressed-${r.fileName}`)}>
                <Download className="h-3.5 w-3.5" /> Save
              </Button>
            </div>
          ))}
          <Button variant="outline" size="sm" className="w-full" onClick={() => { setFiles([]); setResults([]); }}>
            Compress more images
          </Button>
        </div>
      )}

      {results.length === 0 && (
        <Button size="lg" className="w-full gap-2" onClick={handleCompress} disabled={files.length === 0 || processing}>
          {processing ? <><Loader2 className="h-4 w-4 animate-spin" />Compressing…</> : <>Compress {files.length || ""} image{files.length !== 1 ? "s" : ""}</>}
        </Button>
      )}
    </div>

      <DownloadGateModals gate={gate} toolName="Compress Image" />
  );
}
