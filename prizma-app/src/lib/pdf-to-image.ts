import path from "node:path";
import { pathToFileURL } from "node:url";
import { PDFParse } from "pdf-parse";

export type PdfImagePage = {
  pageNumber: number;
  mimeType: "image/png";
  buffer: Buffer;
};

export type PdfToImageOptions = {
  pageLimit?: number;
  pages?: number[];
  desiredWidth?: number;
};

let isPdfWorkerConfigured = false;

function configurePdfWorker() {
  if (isPdfWorkerConfigured) {
    return;
  }

  const workerPath = path.join(
    process.cwd(),
    "node_modules",
    "pdf-parse",
    "dist",
    "pdf-parse",
    "esm",
    "pdf.worker.mjs",
  );

  PDFParse.setWorker(pathToFileURL(workerPath).href);
  isPdfWorkerConfigured = true;
}

export async function convertPdfBufferToImages(
  pdfBuffer: Buffer,
  options: PdfToImageOptions = {},
): Promise<PdfImagePage[]> {
  configurePdfWorker();

  const desiredWidth = options.desiredWidth ?? 1700;
  const pageLimit = options.pageLimit ?? 3;
  const selectedPages =
    options.pages && options.pages.length > 0
      ? Array.from(new Set(options.pages)).filter((value) => Number.isFinite(value) && value > 0)
      : undefined;

  const parser = new PDFParse({ data: pdfBuffer });

  try {
    const screenshots = await parser.getScreenshot({
      partial: selectedPages,
      desiredWidth,
      imageDataUrl: false,
      imageBuffer: true,
    });

    const pages = screenshots.pages
      .slice(0, Math.max(1, pageLimit))
      .map((page) => ({
        pageNumber: page.pageNumber,
        mimeType: "image/png" as const,
        buffer: Buffer.from(page.data),
      }));

    return pages;
  } finally {
    await parser.destroy();
  }
}

/*
  Not:
  - Bu projede PDF->gorsel icin mevcut bagimlilikla pdf-parse screenshot kullaniyoruz.
  - Poppler kurulu ortamlarda pdf2pic veya pdf-poppler ile ayni adapter arayuzu degistirilerek kullanilabilir.
*/
