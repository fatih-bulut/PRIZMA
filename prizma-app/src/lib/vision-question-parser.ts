import { z } from "zod";

const QuestionJsonSchema = z.object({
  soru_metni: z.string().min(1),
  secenekler: z.object({
    A: z.string().default(""),
    B: z.string().default(""),
    C: z.string().default(""),
    D: z.string().default(""),
    E: z.string().default(""),
  }),
});

export type ParsedVisionQuestion = z.infer<typeof QuestionJsonSchema>;

export type VisionParseInput = {
  imageBuffer: Buffer;
  mimeType: string;
  filename?: string;
};

const SYSTEM_PROMPT = [
  "Sen bir sinav soru ayiklama motorusun.",
  "Gorseldeki sadece akademik soruyu ve siklari (A, B, C, D, E) ayikla.",
  "Sayfa numarasi, test kodu, logo, baslik, altbilgi, 'diger sayfaya geciniz', 'sayfa 32', 'TYT/TEM' gibi gereksiz hicbir metni alma.",
  "Metni yorumlama, eksikse bos string don.",
  "Ciktin SADECE ve SADECE asagidaki JSON formatinda olmali, disina tek bir kelime bile yazma:",
  '{"soru_metni":"Buraya sorunun govdesi gelecek.","secenekler":{"A":"A sikki metni","B":"B sikki metni","C":"C sikki metni","D":"D sikki metni","E":"E sikki metni"}}',
].join("\n");

function getVisionConfig() {
  const baseURL =
    process.env.VISION_BASE_URL ??
    process.env.LLM_BASE_URL ??
    (process.env.OPENAI_API_KEY ? "https://api.openai.com/v1" : "http://127.0.0.1:11434/v1");

  const model =
    process.env.VISION_MODEL ??
    process.env.LLM_VISION_MODEL ??
    process.env.LLM_MODEL ??
    "gpt-4.1-mini";

  const apiKey =
    process.env.VISION_API_KEY ?? process.env.LLM_API_KEY ?? process.env.OPENAI_API_KEY ?? "ollama";

  return { baseURL, model, apiKey };
}

function extractJsonObject(raw: string): unknown {
  const trimmed = raw.trim();
  if (!trimmed) {
    throw new Error("Vision modeli bos yanit verdi.");
  }

  try {
    return JSON.parse(trimmed);
  } catch {
    // continue
  }

  const codeBlock = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (codeBlock?.[1]) {
    return JSON.parse(codeBlock[1]);
  }

  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");
  if (start !== -1 && end > start) {
    return JSON.parse(trimmed.slice(start, end + 1));
  }

  throw new Error("Vision modeli gecerli JSON donmedi.");
}

function toDataUrl(buffer: Buffer, mimeType: string) {
  return `data:${mimeType};base64,${buffer.toString("base64")}`;
}

export async function parseQuestionFromVision(input: VisionParseInput): Promise<ParsedVisionQuestion> {
  const { baseURL, model, apiKey } = getVisionConfig();

  const response = await fetch(`${baseURL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: SYSTEM_PROMPT,
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Gorseldeki tek soruyu parse et ve sadece istenen JSON'u dondur.",
            },
            {
              type: "image_url",
              image_url: {
                url: toDataUrl(input.imageBuffer, input.mimeType),
              },
            },
          ],
        },
      ],
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Vision API hatasi: ${response.status} ${text}`);
  }

  const payload = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };

  const content = payload.choices?.[0]?.message?.content ?? "";
  const parsed = extractJsonObject(content);
  return QuestionJsonSchema.parse(parsed);
}
