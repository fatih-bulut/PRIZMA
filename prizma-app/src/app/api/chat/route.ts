import { createOpenAI } from '@ai-sdk/openai';
import { streamText } from 'ai';
import { NextResponse } from 'next/server';

// Local models can be slow on long answers; allow longer stream window.
export const maxDuration = 300;

type RawMessagePart = {
  type?: string;
  text?: string;
};

type RawMessage = {
  role?: string;
  text?: unknown;
  content?: unknown;
  parts?: unknown;
};

function extractTextFromParts(parts: unknown): string {
  if (!Array.isArray(parts)) return '';

  return parts
    .filter((part): part is RawMessagePart => typeof part === 'object' && part !== null)
    .filter((part) => part.type === 'text' && typeof part.text === 'string')
    .map((part) => part.text)
    .join('\n')
    .trim();
}

function normalizeMessages(messages: unknown) {
  if (!Array.isArray(messages)) return [];

  return messages
    .map((message): { role: 'user' | 'assistant' | 'system'; content: string } | null => {
      const raw = message as RawMessage;
      const rawRole = raw.role;

      if (rawRole !== 'user' && rawRole !== 'assistant' && rawRole !== 'system') {
        return null;
      }

      let content = '';
      if (typeof raw.text === 'string') {
        content = raw.text.trim();
      }

      if (!content && typeof raw.content === 'string') {
        content = raw.content.trim();
      }

      if (!content) {
        content = extractTextFromParts(raw.parts);
      }

      if (!content) {
        content = extractTextFromParts(raw.content);
      }

      if (!content) {
        return null;
      }

      // Do not send local timeout/status helper texts back to the model.
      if (
        rawRole === 'assistant' &&
        /yanit beklenenden uzun surdu|model yogun olabilir|model yanit hazirliyor/i.test(content)
      ) {
        return null;
      }

      return { role: rawRole, content };
    })
    .filter((message): message is { role: 'user' | 'assistant' | 'system'; content: string } =>
      Boolean(message),
    );
}

export async function POST(req: Request) {
  try {
    const { messages, taskContext } = await req.json();
    const modelName = process.env.LLM_MODEL ?? process.env.GROQ_MODEL ?? 'gemma4:e4b';
    const fallbackModel = process.env.LLM_FALLBACK_MODEL ?? 'gemma4:e2b';
    const baseURL =
      process.env.LLM_BASE_URL ??
      (process.env.GROQ_API_KEY ? 'https://api.groq.com/openai/v1' : 'http://127.0.0.1:11434/v1');
    const apiKey = process.env.LLM_API_KEY ?? process.env.GROQ_API_KEY ?? 'ollama';

    const isCloudProvider = /groq\.com|openai\.com/i.test(baseURL);
    if (isCloudProvider && !process.env.LLM_API_KEY && !process.env.GROQ_API_KEY) {
      return NextResponse.json(
        {
          error: 'API key missing',
          message:
            'Cloud provider secili ama API key bulunamadi. LLM_API_KEY veya GROQ_API_KEY tanimlayin.',
        },
        { status: 400 },
      );
    }

    const llm = createOpenAI({
      baseURL,
      apiKey,
    });

    const normalizedMessages = normalizeMessages(messages)
      .slice(-16)
      .map((message) => ({
        ...message,
        content: message.content.slice(0, 1200),
      }));

    const now = new Date();
    const serverDateTime = new Intl.DateTimeFormat('tr-TR', {
      dateStyle: 'full',
      timeStyle: 'medium',
      timeZone: 'Europe/Istanbul',
    }).format(now);

    const createSystemPrompt = (activeModel: string) => `Sen PRIZMA asistanısın. (Aktif model: ${activeModel}).

PRIZMA BAĞLAMI:
- PRIZMA bir eğitim platformudur.
- Öğrenci, öğretmen ve veli panelleri içerir.
- Öğrenci tarafında görev, ilerleme ve Sokratik sohbet desteği vardır.

GENEL KURALLAR:
1. Kullanıcının son mesajındaki niyeti takip et; konu dayatma yapma.
2. Genel sorulara kısa, net ve doğrudan cevap ver.
3. Kullanıcı selam verirse doğal şekilde selamlaş.
4. "Thinking Process", "Reasoning", "Analiz" gibi iç muhakeme metni yazma.
5. LaTeX/Markdown matematik notasyonu kullanma (\\frac, $...$ gibi); sade Türkçe yaz.
6. Yanıtı kısa tut: en fazla 3 cümle, gerekirse 1 soru.
7. Kullanıcı tarih/saat/gün sorarsa "bilemiyorum" deme; aşağıdaki sunucu zamanını doğrudan kullanarak cevap ver.

SUNUCU ZAMANI (Türkiye):
- ${serverDateTime}

EĞİTİM MODU (yalnızca kullanıcı ders/soru yardımı istediğinde):
1. Aşağıdaki görev bağlamını kullan.
2. Doğrudan cevabı vermek yerine adım adım düşündür.
3. Tek bir kısa yönlendirici soru sor.

GÖREV BAĞLAMI:
- Soru: ${taskContext?.question || 'Yok'}
- Şıklar: ${taskContext?.options?.join(', ') || 'Yok'}
- Konu: ${taskContext?.subject || 'Yok'}`;

    const runWithModel = async (activeModel: string) =>
      streamText({
        model: llm(activeModel),
        system: createSystemPrompt(activeModel),
        messages: normalizedMessages,
        temperature: 0.2,
      });

    let result;
    try {
      result = await runWithModel(modelName);
    } catch (primaryError) {
      if (!isCloudProvider && modelName !== fallbackModel) {
        console.warn(`Birincil model basarisiz (${modelName}), fallback calisiyor: ${fallbackModel}`);
        result = await runWithModel(fallbackModel);
      } else {
        throw primaryError;
      }
    }

    return result.toUIMessageStreamResponse({ sendReasoning: false });
  } catch (error) {
    console.error("Chat API Hatası:", error);
    return NextResponse.json({ error: "Sokratik asistan şu anda yanıt veremedi." }, { status: 500 });
  }
}
