import { NextResponse } from "next/server";
import { saveDocumentBuffer } from "@/lib/document-store";
import { convertPdfBufferToImages } from "@/lib/pdf-to-image";
import { parseQuestionFromVision, type ParsedVisionQuestion } from "@/lib/vision-question-parser";

export const runtime = "nodejs";
export const maxDuration = 300;

const IMAGE_MIME_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
  "image/bmp",
  "image/tiff",
]);

type ParseResult = {
  pageNumber: number;
  result: ParsedVisionQuestion;
};

function getExtension(filename: string) {
  const pieces = filename.split(".");
  return pieces.length > 1 ? pieces[pieces.length - 1].toLowerCase() : "";
}

function isPdf(file: File, extension: string) {
  return file.type === "application/pdf" || extension === "pdf";
}

function isImage(file: File, extension: string) {
  return IMAGE_MIME_TYPES.has(file.type) || ["png", "jpg", "jpeg", "webp", "bmp", "tiff"].includes(extension);
}

async function parsePdf(fileBuffer: Buffer): Promise<ParseResult> {
  const pages = await convertPdfBufferToImages(fileBuffer, {
    pageLimit: Number(process.env.PARSE_QUESTION_PAGE_LIMIT ?? "3"),
    desiredWidth: Number(process.env.PARSE_QUESTION_IMAGE_WIDTH ?? "1700"),
  });

  if (pages.length === 0) {
    throw new Error("PDF icinde islenebilir sayfa bulunamadi.");
  }

  let lastError: unknown;

  for (const page of pages) {
    try {
      const result = await parseQuestionFromVision({
        imageBuffer: page.buffer,
        mimeType: page.mimeType,
      });

      return {
        pageNumber: page.pageNumber,
        result,
      };
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError instanceof Error ? lastError : new Error("Vision parse islemi basarisiz oldu.");
}

async function parseImage(fileBuffer: Buffer, mimeType: string): Promise<ParseResult> {
  const result = await parseQuestionFromVision({
    imageBuffer: fileBuffer,
    mimeType,
  });

  return {
    pageNumber: 1,
    result,
  };
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Dosya bulunamadi. 'file' alani zorunlu." }, { status: 400 });
    }

    const filename = file.name || "uploaded-file";
    const extension = getExtension(filename);
    const buffer = Buffer.from(await file.arrayBuffer());

    const storage = await saveDocumentBuffer(buffer, extension || "bin");

    let parsed: ParseResult;

    if (isPdf(file, extension)) {
      parsed = await parsePdf(buffer);
    } else if (isImage(file, extension)) {
      const mimeType = IMAGE_MIME_TYPES.has(file.type) ? file.type : "image/png";
      parsed = await parseImage(buffer, mimeType);
    } else {
      return NextResponse.json(
        {
          error: "Desteklenmeyen dosya tipi. Sadece PDF veya gorsel yukleyin.",
        },
        { status: 415 },
      );
    }

    return NextResponse.json({
      documentId: storage.documentId,
      source: {
        filename,
        pageNumber: parsed.pageNumber,
      },
      data: parsed.result,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Bilinmeyen hata";
    return NextResponse.json(
      {
        error: "Belge parse islemi basarisiz oldu.",
        detail: message,
      },
      { status: 500 },
    );
  }
}
