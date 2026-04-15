/**
 * Extracts text content from a PDF and exports it as an Excel spreadsheet.
 * Each PDF page becomes a sheet; text lines become rows in column A.
 */
export async function pdfToExcel(file: File): Promise<Blob> {
  // 1. Extract text from PDF using pdfjs-dist
  const pdfjsLib = await import("pdfjs-dist");
  pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) }).promise;

  const pages: string[][] = [];

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();

    const lines: string[] = [];
    let currentY: number | null = null;
    let currentLine = "";

    for (const item of content.items) {
      if (!("str" in item)) continue;
      const textItem = item as { str: string; transform: number[] };
      const y = Math.round(textItem.transform[5]);

      if (currentY === null) {
        currentY = y;
        currentLine = textItem.str;
      } else if (Math.abs(y - currentY) > 5) {
        if (currentLine.trim()) lines.push(currentLine.trim());
        currentY = y;
        currentLine = textItem.str;
      } else {
        currentLine += " " + textItem.str;
      }
    }
    if (currentLine.trim()) lines.push(currentLine.trim());

    pages.push(lines);
  }

  // 2. Create xlsx workbook
  const XLSX = await import("xlsx");
  const wb = XLSX.utils.book_new();

  pages.forEach((lines, idx) => {
    const ws = XLSX.utils.aoa_to_sheet(lines.map(l => [l]));
    XLSX.utils.book_append_sheet(wb, ws, `Page ${idx + 1}`);
  });

  const buf = XLSX.write(wb, { type: "array", bookType: "xlsx" });
  return new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}
