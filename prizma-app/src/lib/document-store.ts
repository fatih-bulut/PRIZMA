import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

const DOCUMENT_DIR = path.join(process.cwd(), ".prizma-documents");

const sanitizeDocumentId = (documentId: string) => {
  return documentId.replace(/[^a-zA-Z0-9\-]/g, "");
};

export const saveDocumentBuffer = async (buffer: Buffer, extension: string) => {
  const safeExt = extension.replace(/[^a-z0-9]/gi, "").toLowerCase() || "bin";
  const documentId = randomUUID();
  const filename = `${documentId}.${safeExt}`;

  await mkdir(DOCUMENT_DIR, { recursive: true });
  await writeFile(path.join(DOCUMENT_DIR, filename), buffer);

  return { documentId, extension: safeExt };
};

export const findStoredDocumentPath = async (documentId: string): Promise<string | null> => {
  const safeId = sanitizeDocumentId(documentId);
  if (!safeId) {
    return null;
  }

  await mkdir(DOCUMENT_DIR, { recursive: true });
  const files = await readdir(DOCUMENT_DIR);
  const file = files.find((item) => item.startsWith(`${safeId}.`));

  return file ? path.join(DOCUMENT_DIR, file) : null;
};
