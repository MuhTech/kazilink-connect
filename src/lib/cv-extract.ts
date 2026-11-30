/**
 * Reads the text of a CV file in the browser. The file is never uploaded.
 * The PDF and Word readers are loaded on demand, so they only run in the browser
 * and do not make the rest of the site heavier.
 */

const MAX_BYTES = 5 * 1024 * 1024;
const MAX_PDF_PAGES = 12;

export async function extractCvText(file: File): Promise<string> {
  if (file.size > MAX_BYTES) throw new Error("File is larger than 5 MB");
  const name = file.name.toLowerCase();

  if (name.endsWith(".txt") || name.endsWith(".md") || file.type === "text/plain") {
    return file.text();
  }

  if (name.endsWith(".pdf") || file.type === "application/pdf") {
    const pdfjs = await import("pdfjs-dist");
    // @ts-ignore - Vite resolves the "?url" suffix to the worker file's address
    const workerUrl: string = (await import("pdfjs-dist/build/pdf.worker.min.mjs?url")).default;
    pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
    const pdf = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
    const pages = Math.min(pdf.numPages, MAX_PDF_PAGES);
    const parts: string[] = [];
    for (let i = 1; i <= pages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      parts.push(content.items.map((item) => ("str" in item ? item.str : "")).join(" "));
    }
    return parts.join("\n");
  }

  if (name.endsWith(".docx")) {
    // @ts-ignore - mammoth's browser build has no type declarations
    const mammoth = await import("mammoth/mammoth.browser");
    const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
    return result.value as string;
  }

  throw new Error("Unsupported file type. Use PDF, DOCX or TXT.");
}
