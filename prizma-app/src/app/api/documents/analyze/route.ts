import { NextResponse } from "next/server";
import path from "node:path";
import { pathToFileURL } from "node:url";
import mammoth from "mammoth";
import { PDFParse } from "pdf-parse";
import { recognize } from "tesseract.js";
import { saveDocumentBuffer } from "@/lib/document-store";
import { buildVisionVariants } from "@/lib/image-vision";

export const runtime = "nodejs";
export const maxDuration = 300;

let isPdfWorkerConfigured = false;

interface ParsedQuestion {
  number?: number;
  question: string;
  options: string[];
  correctAnswer?: string;
  confidence?: number;
  qualitySignals?: string[];
  sourceDocumentId?: string;
  sourcePage?: number;
}

type LLMQuestion = {
  number?: number;
  question?: string;
  options?: string[];
  correctOptionLetter?: string;
  correctAnswer?: string;
};

const normalizeText = (text: string) =>
  text
    .replace(/\r/g, "")
    .replace(/\u00A0/g, " ")
    .replace(/\t/g, " ")
    .replace(/[ ]{2,}/g, " ")
    .trim();

const parseJsonArrayFromText = (value: string): unknown[] => {
  const trimmed = value.trim();
  if (!trimmed) return [];

  try {
    const direct = JSON.parse(trimmed);
    return Array.isArray(direct) ? direct : [];
  } catch {
    // continue to extraction attempts
  }

  const codeBlock = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (codeBlock?.[1]) {
    try {
      const parsed = JSON.parse(codeBlock[1]);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      // continue
    }
  }

  const arrayStart = trimmed.indexOf("[");
  const arrayEnd = trimmed.lastIndexOf("]");
  if (arrayStart !== -1 && arrayEnd > arrayStart) {
    try {
      const parsed = JSON.parse(trimmed.slice(arrayStart, arrayEnd + 1));
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  return [];
};

const ocrBuffer = async (buffer: Buffer): Promise<string> => {
  const scoreText = (text: string) => {
    const normalized = normalizeText(text);
    if (!normalized) return 0;

    const lengthScore = Math.min(normalized.length / 700, 1) * 0.3;
    const questionMarkerScore = /(?:^|\s)(?:soru\s*)?\d{1,3}\s*[\)\.\-:]/im.test(normalized) ? 0.35 : 0;
    const optionMarkerMatches = normalized.match(/(?:^|\s)[A-E]\s*[\)\.\-:]/gim)?.length ?? 0;
    const optionScore = Math.min(optionMarkerMatches / 5, 1) * 0.35;

    return lengthScore + questionMarkerScore + optionScore;
  };

  try {
    const variants = await buildVisionVariants(buffer);
    let bestText = "";
    let bestScore = -1;

    for (const variant of variants) {
      try {
        const result = await Promise.race([
          recognize(variant, "tur+eng"),
          new Promise<never>((_, reject) => {
            setTimeout(() => reject(new Error("OCR timeout")), 45000);
          }),
        ]);

        const text = normalizeText(result.data.text || "");
        const score = scoreText(text);
        if (score > bestScore) {
          bestScore = score;
          bestText = text;
        }
      } catch {
        // Ignore failed variant and continue trying others.
      }
    }

    return bestText;
  } catch {
    return "";
  }
};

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

const getLLMConfig = () => {
  const modelName = process.env.LLM_MODEL ?? process.env.GROQ_MODEL ?? "gemma4:e4b";
  const baseURL =
    process.env.LLM_BASE_URL ??
    (process.env.GROQ_API_KEY ? "https://api.groq.com/openai/v1" : "http://127.0.0.1:11434/v1");
  const apiKey = process.env.LLM_API_KEY ?? process.env.GROQ_API_KEY ?? "ollama";

  return { modelName, baseURL, apiKey };
};

const extractPdfContent = async (buffer: Buffer) => {
  configurePdfWorker();

  const parser = new PDFParse({ data: buffer });
  const parsed = await parser.getText();
  await parser.destroy();

  const pages = (parsed.pages || []).map((page) => ({
    num: page.num,
    text: normalizeText(page.text || ""),
  }));

  const fullText = normalizeText(
    pages
      .map((page) => page.text)
      .filter(Boolean)
      .join("\n\n"),
  );

  return { fullText, pages };
};

const extractPdfVisionTextForPages = async (buffer: Buffer, pageNumbers: number[]) => {
  const uniquePages = Array.from(new Set(pageNumbers)).filter((page) => Number.isFinite(page) && page > 0);
  if (uniquePages.length === 0) {
    return [] as Array<{ num: number; text: string }>;
  }

  configurePdfWorker();

  const parser = new PDFParse({ data: buffer });
  const screenshots = await parser.getScreenshot({
    partial: uniquePages,
    desiredWidth: 1700,
    imageDataUrl: false,
    imageBuffer: true,
  });
  await parser.destroy();

  const results: Array<{ num: number; text: string }> = [];
  for (const page of screenshots.pages) {
    const text = await ocrBuffer(Buffer.from(page.data));
    results.push({ num: page.pageNumber, text });
  }

  return results;
};

const extractTextFromFile = async (filename: string, buffer: Buffer): Promise<{ text: string; ocrText: string[] }> => {
  const ext = filename.split(".").pop()?.toLowerCase() ?? "";
  const ocrText: string[] = [];

  if (["txt", "md", "csv"].includes(ext)) {
    return { text: normalizeText(buffer.toString("utf-8")), ocrText };
  }

  if (ext === "pdf") {
    const pdf = await extractPdfContent(buffer);
    return { text: pdf.fullText, ocrText };
  }

  if (ext === "docx") {
    const raw = await mammoth.extractRawText({ buffer });

    // Also try OCR on embedded images in docx.
    await mammoth.convertToHtml(
      { buffer },
      {
        convertImage: mammoth.images.imgElement(async (image) => {
          const imageBase64 = await image.read("base64");
          const imageBuffer = Buffer.from(imageBase64, "base64");
          const ocr = await ocrBuffer(imageBuffer);
          if (ocr) {
            ocrText.push(ocr);
          }

          return { src: "" };
        }),
      },
    );

    return { text: normalizeText(raw.value || ""), ocrText };
  }

  if (["png", "jpg", "jpeg", "webp", "bmp", "tiff"].includes(ext)) {
    const ocr = await ocrBuffer(buffer);
    return { text: ocr, ocrText: ocr ? [ocr] : [] };
  }

  // Fallback: treat as text if possible.
  return { text: normalizeText(buffer.toString("utf-8")), ocrText };
};

const QUESTION_START_REGEX = /^\s*(?:soru\s*)?(\d{1,3})\s*[\)\.\-:]\s+/gim;
const RELAXED_QUESTION_START_REGEX = /(?:^|\s)(?:soru\s*)?(\d{1,3})\s*[\)\.\-:]\s+/gim;
const OPTION_MARKER_REGEX = /(?:^|\s|\n)(?:\(?([A-E])\)?\s*[\)\.\-:]|\(([A-E])\))\s+/gim;

const NOISE_LINE_REGEXES: RegExp[] = [
  /^\s*\d+\s*\/\s*\d+\s*$/i,
  /^\s*sayfa\s*\d+.*$/i,
  /^\s*di[ğg]er\s+sayfaya\s+ge[cç]iniz.*$/i,
  /^\s*tyt\b.*$/i,
  /^\s*ayt\b.*$/i,
  /^\s*yks\b.*$/i,
  /^\s*temel\s+yeterlilik\s+testi.*$/i,
  /^\s*alan\s+yeterlilik\s+testi.*$/i,
  /^\s*t\.c\.\s*ölçme.*$/i,
  /^\s*osym\b.*$/i,
  /^\s*bu\s+testte\s+\d+\s+soru\s+vardir.*$/i,
  /^\s*cevaplarinizi\s+cevap\s+ka[gğ]idina.*$/i,
];

const EXAM_META_PATTERNS: RegExp[] = [
  /test\s+bitti/i,
  /cevaplarinizi\s+kontrol\s+ediniz/i,
  /bu\s+testte\s+\d+\s+soru\s+vard/i,
  /sinav\s+bitmistir/i,
  /cevap\s+anahtari/i,
  /di[ğg]er\s+sayfaya\s+ge[cç]iniz/i,
];

const cleanLine = (line: string) => normalizeText(line.replace(/[\u200B-\u200D\uFEFF]/g, ""));

const sanitizeForQuestionParsing = (rawText: string): string => {
  return rawText
    .split("\n")
    .map(cleanLine)
    .filter((line) => {
      if (!line) return false;
      return !NOISE_LINE_REGEXES.some((regex) => regex.test(line));
    })
    .join("\n");
};

const parseAnswerKey = (rawText: string): Map<number, string> => {
  const answerMap = new Map<number, string>();
  const normalized = sanitizeForQuestionParsing(rawText);
  const keySectionMatch = normalized.match(/(cevap\s+anahtari|answer\s+key)[\s\S]*$/i);
  const source = keySectionMatch ? keySectionMatch[0] : normalized;

  const pairRegex = /(\d{1,3})\s*[\)\.\-: ]\s*([A-E])\b/gi;
  for (const match of source.matchAll(pairRegex)) {
    const qn = Number(match[1]);
    const letter = (match[2] || "").toUpperCase();
    if (qn > 0 && letter) {
      answerMap.set(qn, letter);
    }
  }

  return answerMap;
};

const normalizeOptionText = (text: string) =>
  normalizeText(
    text
      .replace(/\n{2,}/g, "\n")
      .replace(/^(?:[A-E][\)\.\-:]\s*){2,}/i, "")
      .replace(/^(dogru\s*cevap|doğru\s*cevap|cevap)\s*[:\-].*$/gim, "")
      .replace(/\s+(?:soru\s*)?\d{1,3}\s*[\)\.\-:]\s+[\s\S]*$/i, "")
      .replace(/\s*\n\s*/g, " "),
  );

const normalizeQuestionStem = (text: string) =>
  normalizeText(
    text
      .replace(/^(?:[A-E][\)\.\-:]\s*){3,}/i, "")
      .replace(/^(?:[A-E]\s+){3,}/i, "")
      .replace(/\s*di[ğg]er\s+sayfaya\s+ge[cç]iniz\.?\s*/gi, " ")
      .replace(/^(?:dogru\s*cevap|doğru\s*cevap)\s*[:\-]\s*/i, ""),
  );

const isValidOption = (option: string) => {
  const normalized = normalizeOptionText(option);
  if (!normalized || normalized.length < 2) {
    return false;
  }

  // Avoid capturing answer-key snippets as options.
  if (/^(?:\d{1,3}\s*[-:]\s*)?[A-E]$/i.test(normalized)) {
    return false;
  }

  return true;
};

const recoverInlineOptionsFromQuestion = (question: string, options: string[]) => {
  if (options.length >= 2) {
    return {
      question: normalizeQuestionStem(question),
      options,
    };
  }

  const inline = extractOptionsFromBlock(question);
  if (inline.options.length >= 2 && inline.questionPart.length >= 8) {
    return {
      question: normalizeQuestionStem(inline.questionPart),
      options: inline.options,
    };
  }

  return {
    question: normalizeQuestionStem(question),
    options,
  };
};

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

const assessQuestionQuality = (question: string, options: string[]) => {
  const signals: string[] = [];
  let confidence = 0.35;

  const normalizedQuestion = normalizeQuestionStem(question);
  const normalizedOptions = options.map((opt) => normalizeOptionText(opt)).filter(Boolean);

  if (normalizedQuestion.length >= 18) {
    confidence += 0.15;
  } else {
    signals.push("short-question");
  }

  if (normalizedQuestion.includes("?")) {
    confidence += 0.1;
  } else {
    signals.push("no-question-mark");
    confidence -= 0.08;
  }

  if (normalizedOptions.length === 5) {
    confidence += 0.25;
  } else if (normalizedOptions.length >= 3) {
    confidence += 0.1;
    signals.push("partial-options");
  } else if (normalizedOptions.length > 0) {
    confidence -= 0.15;
    signals.push("too-few-options");
  } else {
    confidence -= 0.18;
    signals.push("no-options");
  }

  if (EXAM_META_PATTERNS.some((regex) => regex.test(normalizedQuestion))) {
    confidence = Math.min(confidence, 0.05);
    signals.push("exam-meta-line");
  }

  if (/\b(?:soru\s*)?\d{1,3}\s*[\)\.\-:]\s+/i.test(normalizedQuestion)) {
    confidence -= 0.25;
    signals.push("contains-next-question-marker");
  }

  if (/(?:^|\s)[A-E][\)\.\-:]\s+/g.test(normalizedQuestion)) {
    confidence -= 0.2;
    signals.push("contains-option-markers-in-question");
  }

  if (/di[ğg]er\s+sayfaya\s+ge[cç]iniz/i.test(normalizedQuestion)) {
    confidence -= 0.3;
    signals.push("contains-page-navigation");
  }

  if (normalizedQuestion.length > 480) {
    confidence -= 0.25;
    signals.push("very-long-question");
  }

  const uniqueOptions = new Set(normalizedOptions.map((opt) => opt.toLocaleLowerCase("tr-TR")));
  if (normalizedOptions.length > 0 && uniqueOptions.size < normalizedOptions.length) {
    confidence -= 0.15;
    signals.push("duplicate-options");
  }

  return {
    confidence: clamp(confidence, 0, 1),
    signals,
    question: normalizedQuestion,
    options: normalizedOptions,
  };
};

const finalizeParsedQuestion = (
  questionNumber: number,
  question: string,
  options: string[],
  answerMap: Map<number, string>,
): ParsedQuestion | null => {
  const recovered = recoverInlineOptionsFromQuestion(question, options.slice(0, 5));
  const quality = assessQuestionQuality(recovered.question, recovered.options);

  if (quality.confidence < 0.28) {
    return null;
  }

  const answerLetter = answerMap.get(questionNumber);
  const correctAnswer = answerLetter ? quality.options[answerLetter.charCodeAt(0) - 65] : undefined;

  return {
    number: questionNumber,
    question: quality.question,
    options: quality.options,
    correctAnswer,
    confidence: quality.confidence,
    qualitySignals: quality.signals,
  };
};

const extractWithLLMForPage = async (
  pageText: string,
  pageNumber: number,
  answerMap: Map<number, string>,
): Promise<ParsedQuestion[]> => {
  const sanitized = sanitizeForQuestionParsing(pageText);
  if (!sanitized || sanitized.length < 80) {
    return [];
  }

  const likelyContainsQuestion =
    /(?:^|\s)(?:soru\s*)?\d{1,3}\s*[\)\.\-:]/im.test(sanitized) ||
    /(?:^|\s)A\s*[\)\.\-:]/im.test(sanitized);
  if (!likelyContainsQuestion) {
    return [];
  }

  const { modelName, baseURL, apiKey } = getLLMConfig();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 25000);

  try {
    const prompt = [
      "Aşağıdaki sayfa metninden yalnızca gerçek soruları çıkar.",
      "Sınav yönergesi, başlık, sayfa notu, 'test bitti', 'diğer sayfaya geçiniz' gibi metinleri ASLA soru yapma.",
      "Sadece JSON array döndür. Başka metin yazma.",
      "Her eleman şu alanları içersin:",
      "number (number), question (string), options (string[]), correctOptionLetter (A-E ya da boş).",
      `Sayfa: ${pageNumber}`,
      "Metin:",
      sanitized.slice(0, 9000),
    ].join("\n");

    const response = await fetch(`${baseURL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: modelName,
        temperature: 0,
        messages: [
          {
            role: "system",
            content:
              "You extract exam questions. Return only strict JSON array. No markdown, no explanations.",
          },
          { role: "user", content: prompt },
        ],
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      return [];
    }

    const payload = await response.json();
    const content = payload?.choices?.[0]?.message?.content;
    if (typeof content !== "string") {
      return [];
    }

    const rawArray = parseJsonArrayFromText(content);
    const extracted = rawArray
      .filter((item): item is LLMQuestion => typeof item === "object" && item !== null)
      .map((item) => {
        const number = Number(item.number);
        const rawQuestion = typeof item.question === "string" ? item.question : "";
        const rawOptions = Array.isArray(item.options)
          ? item.options.filter((opt): opt is string => typeof opt === "string")
          : [];

        if (!Number.isFinite(number) || number <= 0) {
          return null;
        }

        const recovered = recoverInlineOptionsFromQuestion(rawQuestion, rawOptions.slice(0, 5));
        const quality = assessQuestionQuality(recovered.question, recovered.options);
        if (quality.confidence < 0.3) {
          return null;
        }

        const letter = typeof item.correctOptionLetter === "string" ? item.correctOptionLetter.toUpperCase() : "";
        const indexedAnswer = /^[A-E]$/.test(letter)
          ? quality.options[letter.charCodeAt(0) - 65]
          : undefined;
        const mappedAnswer = answerMap.get(number)
          ? quality.options[(answerMap.get(number) || "A").charCodeAt(0) - 65]
          : undefined;

        return {
          number,
          question: quality.question,
          options: quality.options,
          correctAnswer: indexedAnswer ?? mappedAnswer,
          confidence: clamp(quality.confidence + 0.12, 0, 1),
          qualitySignals: [...quality.signals, "llm-extraction"],
          sourcePage: pageNumber,
        } satisfies ParsedQuestion;
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    return extracted;
  } catch {
    return [];
  } finally {
    clearTimeout(timeoutId);
  }
};

const mergeQuestions = (ruleBased: ParsedQuestion[], llmBased: ParsedQuestion[]) => {
  const byNumber = new Map<number, ParsedQuestion>();

  for (const item of ruleBased) {
    if (!item.number) continue;
    byNumber.set(item.number, item);
  }

  for (const llmItem of llmBased) {
    if (!llmItem.number) continue;
    const existing = byNumber.get(llmItem.number);

    if (!existing) {
      byNumber.set(llmItem.number, llmItem);
      continue;
    }

    const existingConf = existing.confidence ?? 0;
    const llmConf = llmItem.confidence ?? 0;
    const existingHasGoodOptions = (existing.options?.length ?? 0) >= 3;
    const llmHasGoodOptions = (llmItem.options?.length ?? 0) >= 3;

    if ((llmHasGoodOptions && !existingHasGoodOptions) || llmConf > existingConf + 0.08) {
      byNumber.set(llmItem.number, {
        ...llmItem,
        sourceDocumentId: existing.sourceDocumentId ?? llmItem.sourceDocumentId,
        sourcePage: llmItem.sourcePage ?? existing.sourcePage,
      });
    }
  }

  return Array.from(byNumber.values()).sort((a, b) => (a.number ?? 0) - (b.number ?? 0));
};

const getQuestionStartMatches = (text: string): Array<{ number: number; index: number }> => {
  const strict = Array.from(text.matchAll(QUESTION_START_REGEX)).map((m) => ({
    number: Number(m[1]),
    index: m.index ?? 0,
  }));

  if (strict.length >= 2) {
    return strict;
  }

  const relaxed = Array.from(text.matchAll(RELAXED_QUESTION_START_REGEX)).map((m) => ({
    number: Number(m[1]),
    index: m.index ?? 0,
  }));

  return relaxed.length > 0 ? relaxed : strict;
};

const extractOptionsFromBlock = (block: string): { questionPart: string; options: string[] } => {
  const workingBlock = block.replace(/^\s*(?:[A-E][\)\.\-:]\s*){3,}/i, "");
  const markers: Array<{ letter: string; start: number; end: number }> = [];

  for (const match of workingBlock.matchAll(OPTION_MARKER_REGEX)) {
    const letter = ((match[1] || match[2] || "").toUpperCase());
    if (!letter) continue;

    markers.push({
      letter,
      start: match.index ?? 0,
      end: (match.index ?? 0) + match[0].length,
    });
  }

  // Keep the first ordered A->... sequence to avoid false positive markers in the question stem.
  const ordered: Array<{ letter: string; start: number; end: number }> = [];
  let expectedCode = 65;
  for (const marker of markers) {
    const code = marker.letter.charCodeAt(0);
    if (ordered.length === 0) {
      if (marker.letter === "A") {
        ordered.push(marker);
        expectedCode = 66;
      }
      continue;
    }

    if (code === expectedCode && expectedCode <= 69) {
      ordered.push(marker);
      expectedCode += 1;
    }

    if (expectedCode > 69) {
      break;
    }
  }

  if (ordered.length < 2) {
    return {
      questionPart: normalizeQuestionStem(workingBlock),
      options: [],
    };
  }

  const questionPart = normalizeQuestionStem(workingBlock.slice(0, ordered[0].start));
  const options: string[] = [];

  for (let i = 0; i < ordered.length; i += 1) {
    const current = ordered[i];
    const next = ordered[i + 1];
    const rawOption = workingBlock.slice(current.end, next ? next.start : workingBlock.length);
    const option = normalizeOptionText(rawOption);
    if (isValidOption(option)) {
      options.push(option);
    }
  }

  return { questionPart, options };
};

const parseQuestionsCore = (rawText: string, answerMap: Map<number, string>): ParsedQuestion[] => {
  const sanitized = sanitizeForQuestionParsing(rawText);
  const questionOnlyText = sanitized.replace(/(?:\n|^)(cevap\s+anahtari|answer\s+key)[\s\S]*$/i, "");
  const matches = getQuestionStartMatches(questionOnlyText);
  const parsed: ParsedQuestion[] = [];

  for (let i = 0; i < matches.length; i += 1) {
    const current = matches[i];
    const next = matches[i + 1];
    const start = current.index;
    const end = next?.index ?? questionOnlyText.length;
    const block = questionOnlyText.slice(start, end).trim();
    const number = Number(current.number);

    if (!block || !number) {
      continue;
    }

    const withoutPrefix = block.replace(/^\s*(?:soru\s*)?\d{1,3}\s*[\)\.\-:]\s*/i, "");
    const { questionPart, options } = extractOptionsFromBlock(withoutPrefix);
    const question = normalizeQuestionStem(questionPart || withoutPrefix);

    if (!question || question.length < 8 || question.length > 1200) {
      continue;
    }

    const finalQuestion = finalizeParsedQuestion(number, question, options, answerMap);
    if (finalQuestion) {
      parsed.push(finalQuestion);
    }
  }

  const seen = new Set<number>();
  return parsed.filter((item) => {
    if (!item.number || seen.has(item.number)) {
      return false;
    }
    seen.add(item.number);
    return true;
  });
};

const parseQuestions = (rawText: string): ParsedQuestion[] => {
  const sanitized = sanitizeForQuestionParsing(rawText);
  const answerMap = parseAnswerKey(sanitized);
  const questionOnlyText = sanitized.replace(/(?:\n|^)(cevap\s+anahtari|answer\s+key)[\s\S]*$/i, "");
  const parsed = parseQuestionsCore(sanitized, answerMap);

  if (parsed.length > 0) {
    return parsed;
  }

  // Fallback strategy: line-based parsing for simpler documents.
  const lines = questionOnlyText
    .split("\n")
    .map((line) => normalizeText(line))
    .filter(Boolean);

  const fallback: ParsedQuestion[] = [];
  let current: ParsedQuestion | null = null;

  for (const line of lines) {
    const startMatch = line.match(/^(?:soru\s*)?(\d{1,3})\s*[\)\.\-:]\s*(.+)$/i);
    if (startMatch) {
      if (current?.question) {
        fallback.push(current);
      }

      current = {
        number: Number(startMatch[1]),
        question: normalizeQuestionStem(startMatch[2] || ""),
        options: [],
      };
      continue;
    }

    const optionMatch = line.match(/^([A-E])[\)\.\-:]\s*(.+)$/i);
    if (optionMatch && current) {
      current.options.push(normalizeText(optionMatch[2] || ""));
      continue;
    }

    if (current) {
      current.question = normalizeQuestionStem(`${current.question} ${line}`);
    }
  }

  if (current?.question) {
    fallback.push(current);
  }

  return fallback
    .filter((q) => q.question.length > 8)
    .map((q) => {
      const answerLetter = q.number ? answerMap.get(q.number) : undefined;
      const recovered = recoverInlineOptionsFromQuestion(q.question, q.options.slice(0, 5));
      const quality = assessQuestionQuality(recovered.question, recovered.options);
      return {
        ...q,
        question: quality.question,
        options: quality.options,
        confidence: quality.confidence,
        qualitySignals: quality.signals,
        correctAnswer:
          answerLetter && quality.options.length > 0
            ? quality.options[answerLetter.charCodeAt(0) - 65]
            : undefined,
      };
    })
    .filter((q) => (q.confidence ?? 0) >= 0.28);
};

const parseQuestionsWithAnswerMap = (rawText: string, answerMap: Map<number, string>): ParsedQuestion[] => {
  return parseQuestionsCore(rawText, answerMap);
};

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Dosya bulunamadi." }, { status: 400 });
    }

    const filename = file.name || "dokuman";
    const ext = filename.split(".").pop()?.toLowerCase() ?? "";
    const buffer = Buffer.from(await file.arrayBuffer());

    if (ext === "pdf") {
      const { documentId } = await saveDocumentBuffer(buffer, "pdf");
      const { fullText, pages } = await extractPdfContent(buffer);

      if (!fullText) {
        return NextResponse.json(
          { error: "PDF'den okunabilir icerik cikartilamadi." },
          { status: 422 },
        );
      }

      const answerMap = parseAnswerKey(fullText);
      const ruleBasedQuestions = pages.flatMap((page) =>
        parseQuestionsWithAnswerMap(page.text, answerMap).map((item) => ({
          ...item,
          sourceDocumentId: documentId,
          sourcePage: page.num,
        })),
      );

      const useLLM = (process.env.LLM_EXTRACTION_ENABLED ?? "true") !== "false";
      let llmQuestions: ParsedQuestion[] = [];

      if (useLLM) {
        for (const page of pages) {
          const extracted = await extractWithLLMForPage(page.text, page.num, answerMap);
          if (extracted.length > 0) {
            llmQuestions.push(
              ...extracted.map((item) => ({
                ...item,
                sourceDocumentId: documentId,
                sourcePage: item.sourcePage ?? page.num,
              })),
            );
          }
        }
      }

      const parsedQuestions = mergeQuestions(ruleBasedQuestions, llmQuestions);

      const questionsByPage = new Map<number, number>();
      for (const item of parsedQuestions) {
        if (!item.sourcePage) continue;
        questionsByPage.set(item.sourcePage, (questionsByPage.get(item.sourcePage) ?? 0) + 1);
      }

      const visionLimit = Number(process.env.VISION_PAGE_LIMIT ?? "10");
      const lowYieldPages = pages
        .filter((page) => (questionsByPage.get(page.num) ?? 0) === 0)
        .map((page) => page.num)
        .slice(0, Number.isFinite(visionLimit) ? Math.max(0, visionLimit) : 10);

      let visionQuestions: ParsedQuestion[] = [];
      if (lowYieldPages.length > 0) {
        const visionPages = await extractPdfVisionTextForPages(buffer, lowYieldPages);
        visionQuestions = visionPages.flatMap((page) =>
          parseQuestionsWithAnswerMap(page.text, answerMap).map((item) => ({
            ...item,
            sourceDocumentId: documentId,
            sourcePage: page.num,
            confidence: Math.min(1, (item.confidence ?? 0.45) + 0.08),
            qualitySignals: [...(item.qualitySignals ?? []), "vision-ocr"],
          })),
        );
      }

      const mergedQuestions = mergeQuestions(parsedQuestions, visionQuestions);

      const fallbackQuestions =
        mergedQuestions.length > 0
          ? mergedQuestions
          : parseQuestions(fullText).map((item) => ({
              ...item,
              sourceDocumentId: documentId,
            }));

      return NextResponse.json({
        filename,
        documentId,
        parsedQuestionCount: fallbackQuestions.length,
        parsedQuestions: fallbackQuestions,
        previewText: fullText.slice(0, 2000),
      });
    }

    const { text, ocrText } = await extractTextFromFile(filename, buffer);

    if (!text && ocrText.length === 0) {
      return NextResponse.json(
        { error: "Dosyadan okunabilir icerik cikartilamadi." },
        { status: 422 },
      );
    }

    const fullText = normalizeText([text, ...ocrText].join("\n\n"));
    const parsedQuestions = parseQuestions(fullText);

    return NextResponse.json({
      filename,
      parsedQuestionCount: parsedQuestions.length,
      parsedQuestions,
      previewText: fullText.slice(0, 2000),
    });
  } catch (error) {
    console.error("Document analyze error:", error);
    const message = error instanceof Error ? error.message : "Dokuman analizi basarisiz oldu.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
