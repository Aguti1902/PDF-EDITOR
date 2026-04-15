export interface WatermarkOptions {
  text: string;
  opacity?: number;       // 0–1, default 0.3
  fontSize?: number;      // default 60
  color?: string;         // hex, default "#888888"
  rotation?: number;      // degrees, default 45
}

export async function addWatermark(file: File, options: WatermarkOptions): Promise<Blob> {
  const { PDFDocument, rgb, degrees } = await import("pdf-lib");

  const { text, opacity = 0.3, fontSize = 60, color = "#888888", rotation = 45 } = options;

  // Parse hex color to rgb
  const r = parseInt(color.slice(1, 3), 16) / 255;
  const g = parseInt(color.slice(3, 5), 16) / 255;
  const b = parseInt(color.slice(5, 7), 16) / 255;

  const bytes = await file.arrayBuffer();
  const pdfDoc = await PDFDocument.load(bytes, { ignoreEncryption: true });

  const pages = pdfDoc.getPages();

  for (const page of pages) {
    const { width, height } = page.getSize();

    page.drawText(text, {
      x: width / 2 - (text.length * fontSize * 0.3),
      y: height / 2,
      size: fontSize,
      color: rgb(r, g, b),
      opacity,
      rotate: degrees(rotation),
    });
  }

  const output = await pdfDoc.save();
  return new Blob([output], { type: "application/pdf" });
}
