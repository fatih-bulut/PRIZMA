import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { PDFParse } from "pdf-parse";
import { findStoredDocumentPath } from "@/lib/document-store";

export const runtime = "nodejs";
export const maxDuration = 120;

let isPdfWorkerConfigured = false;

const configurePdfWorker = () => {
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
};

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const documentId = (searchParams.get("documentId") || "").trim();
    const page = Number(searchParams.get("page") || "1");

    if (!documentId) {
      return NextResponse.json({ error: "documentId zorunludur." }, { status: 400 });
    }

    if (!Number.isFinite(page) || page < 1) {
      return NextResponse.json({ error: "Gecersiz sayfa numarasi." }, { status: 400 });
    }

    const documentPath = await findStoredDocumentPath(documentId);
    if (!documentPath || !documentPath.toLowerCase().endsWith(".pdf")) {
      return NextResponse.json({ error: "Dokuman bulunamadi." }, { status: 404 });
    }

    configurePdfWorker();

    const buffer = Buffer.from(await readFile(documentPath));
    const parser = new PDFParse({ data: buffer });
    const screenshot = await parser.getScreenshot({
      partial: [page],
      desiredWidth: 1200,
      imageDataUrl: false,
      imageBuffer: true,
    });
    await parser.destroy();

    const pageImage = screenshot.pages[0];
    if (!pageImage?.data) {
      return NextResponse.json({ error: "Sayfa gorseli olusturulamadi." }, { status: 404 });
    }

    return new Response(Buffer.from(pageImage.data), {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=600",
      },
      status: 200,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Sayfa gorseli olusturulamadi.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
