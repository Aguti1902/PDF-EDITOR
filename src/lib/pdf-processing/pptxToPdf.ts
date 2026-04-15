/**
 * Converts a PPTX file to a PDF by extracting text from each slide
 * and creating one PDF page per slide.
 */
export async function pptxToPdf(file: File): Promise<Blob> {
  const JSZip = (await import("jszip")).default;
  const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");

  const arrayBuffer = await file.arrayBuffer();
  const zip = await JSZip.loadAsync(arrayBuffer);

  // Find all slide files ordered numerically
  const slideFiles = Object.keys(zip.files)
    .filter(name => /^ppt\/slides\/slide\d+\.xml$/.test(name))
    .sort((a, b) => {
      const na = parseInt(a.match(/slide(\d+)\.xml$/)?.[1] ?? "0");
      const nb = parseInt(b.match(/slide(\d+)\.xml$/)?.[1] ?? "0");
      return na - nb;
    });

  if (slideFiles.length === 0) throw new Error("No slides found in this PPTX file.");

  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  // Slide dimensions: standard 10×7.5 inches at 72 dpi = 720×540 pts
  const W = 720, H = 540;

  for (const slidePath of slideFiles) {
    const xmlStr = await zip.files[slidePath].async("string");

    // Extract text runs from XML (simplified parser)
    const textParts: string[] = [];
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlStr, "text/xml");

    const paras = xmlDoc.getElementsByTagNameNS("http://schemas.openxmlformats.org/drawingml/2006/main", "p");
    for (let i = 0; i < paras.length; i++) {
      const runs = paras[i].getElementsByTagNameNS("http://schemas.openxmlformats.org/drawingml/2006/main", "t");
      let line = "";
      for (let j = 0; j < runs.length; j++) {
        line += runs[j].textContent ?? "";
      }
      if (line.trim()) textParts.push(line.trim());
    }

    const page = pdfDoc.addPage([W, H]);

    // White background
    page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: rgb(1, 1, 1) });

    // Slide number indicator
    const slideNum = slideFiles.indexOf(slidePath) + 1;
    page.drawText(`Slide ${slideNum}`, {
      x: W - 70, y: 10,
      size: 9,
      font,
      color: rgb(0.6, 0.6, 0.6),
    });

    if (textParts.length === 0) {
      page.drawText("[No text content on this slide]", {
        x: 40, y: H / 2,
        size: 12,
        font,
        color: rgb(0.5, 0.5, 0.5),
      });
    } else {
      let y = H - 50;
      textParts.forEach((line, idx) => {
        if (y < 40) return;
        const isFirst = idx === 0;
        const size = isFirst ? 20 : 13;
        const f = isFirst ? boldFont : font;
        const maxWidth = W - 80;

        // Word-wrap
        const words = line.split(" ");
        let currentLine = "";
        for (const word of words) {
          const candidate = currentLine ? `${currentLine} ${word}` : word;
          const w = f.widthOfTextAtSize(candidate, size);
          if (w > maxWidth && currentLine) {
            page.drawText(currentLine, { x: 40, y, size, font: f, color: rgb(0.1, 0.1, 0.1) });
            y -= size + 4;
            currentLine = word;
          } else {
            currentLine = candidate;
          }
        }
        if (currentLine && y >= 40) {
          page.drawText(currentLine, { x: 40, y, size, font: f, color: rgb(0.1, 0.1, 0.1) });
          y -= size + (isFirst ? 16 : 6);
        }
      });
    }
  }

  const pdfBytes = await pdfDoc.save();
  return new Blob([pdfBytes], { type: "application/pdf" });
}
