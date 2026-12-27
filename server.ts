import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { isRateLimited, preScreenQuery, buildStrictSystemInstruction, detectLanguage, getRefusalMessage } from './server/guardrails';
import { DEFAULT_PORTFOLIO_CONTEXT } from './server/portfolioSummary';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '1mb' }));

  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('GEMINI_API_KEY environment variable is required');
      }
      aiClient = new GoogleGenAI({ apiKey });
    }
    return aiClient;
  }

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      hasApiKey: Boolean(process.env.GEMINI_API_KEY),
      guarded: true,
    });
  });

  // AI Chat endpoint using @google/genai with strict portfolio guardrails
  app.post('/api/chat', async (req, res) => {
    try {
      const clientIp = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || req.socket.remoteAddress || 'unknown';

      // 1. Rate limiting guard (prevents token exhaustion attacks)
      if (isRateLimited(clientIp)) {
        return res.status(429).json({
          error: 'Rate limit exceeded',
          text: 'ขออภัยครับ มีการส่งคำถามถี่เกินไป กรุณารอสักครู่แล้วลองใหม่อีกครั้งครับ (Too many requests. Please wait a moment.)',
          code: 'RATE_LIMITED',
        });
      }

      const { contents, portfolioContext } = req.body;

      // 2. Extract latest user message
      let latestUserMessage = '';
      if (Array.isArray(contents) && contents.length > 0) {
        const lastMsg = contents[contents.length - 1];
        if (lastMsg && Array.isArray(lastMsg.parts)) {
          latestUserMessage = lastMsg.parts.map((p: any) => p?.text || '').join(' ').trim();
        }
      }

      // 3. Fast Zero-Token Heuristic Pre-Screening (rejects out-of-scope/forbidden queries immediately)
      if (latestUserMessage) {
        const preCheck = preScreenQuery(latestUserMessage);
        if (!preCheck.isAllowed) {
          // Zero tokens spent!
          return res.json({ text: preCheck.refusal });
        }
      }

      const ai = getGeminiClient();

      // 4. Server-Authoritative System Instruction (client cannot override)
      const context = (typeof portfolioContext === 'string' && portfolioContext.length < 50000)
        ? portfolioContext
        : DEFAULT_PORTFOLIO_CONTEXT;
      const strictSystemInstruction = buildStrictSystemInstruction(context);

      // Keep only recent relevant messages (max 6) to conserve tokens
      const sanitizedContents = Array.isArray(contents)
        ? contents.slice(-6).map((msg: any) => ({
            role: msg.role === 'model' || msg.role === 'assistant' ? 'model' : 'user',
            parts: Array.isArray(msg.parts)
              ? msg.parts.map((p: any) => ({ text: String(p?.text || '').slice(0, 500) }))
              : [{ text: '' }],
          }))
        : [];

      // 5. Call Gemini with strict temperature and tight token budget
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: sanitizedContents,
        config: {
          systemInstruction: strictSystemInstruction,
          temperature: 0.1, // Strict, deterministic adherence to boundaries
          maxOutputTokens: 450, // Prevents long token generation/abuse
        },
      });

      let answer = response.text || '';

      // 6. Post-verification: ensure response didn't accidentally generate unprompted arbitrary script
      if (/```(python|javascript|typescript|c\+\+|java|bash|sql)/i.test(answer) &&
          !/ecg|kidsalarm|nodemcu|esp32|rfid|smart/i.test(latestUserMessage)) {
        const lang = detectLanguage(latestUserMessage);
        answer = getRefusalMessage(lang);
      }

      res.json({ text: answer });
    } catch (error: any) {
      console.error('Server AI Chat error:', error?.message || error);
      const isConfigError = error?.message?.includes('GEMINI_API_KEY');
      res.status(isConfigError ? 401 : 500).json({
        error: error?.message || 'Failed to generate AI response',
        code: isConfigError ? 'MISSING_KEY' : 'SERVER_ERROR',
      });
    }
  });

  // Vite middleware in dev; static file serving in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
