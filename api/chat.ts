import { GoogleGenAI } from '@google/genai';
import {
  buildStrictSystemInstruction,
  detectLanguage,
  getRefusalMessage,
  isRateLimited,
  MAX_USER_PROMPT_LENGTH,
  preScreenQuery,
} from '../server/guardrails';
import { DEFAULT_PORTFOLIO_CONTEXT } from '../server/portfolioSummary';

interface ApiRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: {
    contents?: Array<{
      role?: string;
      parts?: Array<{ text?: unknown }>;
    }>;
    portfolioContext?: string;
  };
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
  end: () => void;
  setHeader: (name: string, value: string) => void;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

  if (req.method === 'GET') {
    return res.status(200).json({
      status: 'ok',
      service: 'vercel-api-chat',
      hasApiKey: Boolean(process.env.GEMINI_API_KEY),
      guarded: true,
      model,
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const forwarded = req.headers['x-forwarded-for'];
    const rawIp = Array.isArray(forwarded) ? forwarded[0] : forwarded;
    const clientIp = rawIp?.split(',')[0]?.trim() || 'unknown';

    if (isRateLimited(clientIp)) {
      return res.status(429).json({
        error: 'Rate limit exceeded',
        text: 'ขออภัยครับ มีการส่งคำถามถี่เกินไป กรุณารอสักครู่แล้วลองใหม่อีกครั้งครับ (Too many requests. Please wait a moment.)',
        code: 'RATE_LIMITED',
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: 'GEMINI_API_KEY environment variable is not configured in Vercel.',
        code: 'MISSING_KEY',
      });
    }

    const { contents, portfolioContext } = req.body || {};

    let latestUserMessage = '';
    if (Array.isArray(contents) && contents.length > 0) {
      const lastMsg = contents[contents.length - 1];
      if (lastMsg && Array.isArray(lastMsg.parts)) {
        latestUserMessage = lastMsg.parts.map((p) => String(p?.text || '')).join(' ').trim();
      }
    }

    if (latestUserMessage) {
      const preCheck = preScreenQuery(latestUserMessage);
      if (!preCheck.isAllowed) {
        return res.status(200).json({ text: preCheck.refusal });
      }
    }

    const sanitizedContents = Array.isArray(contents)
      ? contents.slice(-6).map((msg) => ({
          role: msg.role === 'model' || msg.role === 'assistant' ? 'model' : 'user',
          parts: Array.isArray(msg.parts)
            ? msg.parts.map((p) => ({
                text: String(p?.text || '').slice(0, MAX_USER_PROMPT_LENGTH),
              }))
            : [{ text: '' }],
        }))
      : [];

    const context =
      typeof portfolioContext === 'string' && portfolioContext.length < 50_000
        ? portfolioContext
        : DEFAULT_PORTFOLIO_CONTEXT;

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model,
      contents: sanitizedContents,
      config: {
        systemInstruction: buildStrictSystemInstruction(context),
        temperature: 0.1,
        maxOutputTokens: 450,
      },
    });

    let answer = response.text || '';

    if (
      /```(python|javascript|typescript|c\+\+|java|bash|sql)/i.test(answer) &&
      !/ecg|ekg|kidsalarm|nodemcu|esp32|rfid|smart|nate|ekkaluck/i.test(latestUserMessage)
    ) {
      answer = getRefusalMessage(detectLanguage(latestUserMessage));
    }

    return res.status(200).json({ text: answer });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Failed to generate AI response';
    return res.status(500).json({ error: msg, code: 'SERVER_ERROR' });
  }
}
