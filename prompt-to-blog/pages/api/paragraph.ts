import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

type ParagraphResponse = { paragraph: string; wordCount: number };
type ErrorResponse = { message: string; details?: string };

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ParagraphResponse | ErrorResponse>
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Method Not Allowed. Use POST.' });
  }

  const { prompt } = req.body || {};
  if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
    return res.status(400).json({ message: 'Eksik veya hatalı parametre: prompt (string) gereklidir.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ message: 'Sunucu yapılandırma hatası: GEMINI_API_KEY tanımlı değil.' });
  }

  const userInstruction = `Türkçe yaz. Sadece tek bir paragraf üret. 200 ile 250 kelime arasında olsun. Liste, başlık, markdown, kod, numaralandırma KULLANMA. Sadece akıcı bir blog paragrafı yaz. Konu: "${prompt.trim()}".`;

  try {
    let modelText: string | undefined;

    // Try multiple models to avoid 404 NOT_FOUND due to account/model availability
    const preferred = process.env.GEMINI_MODEL;
    // Restrict strictly to the two requested models; allow 1.5-mini as last-resort fallback
    const candidates = [
      preferred,
      'gemini-2.5-flash',
      'gemini-2.5-pro',
      'gemini-1.5-mini',
    ].filter(Boolean) as string[];

    let lastErr: any = null;
    for (const modelId of candidates) {
      try {
        const base = modelId.includes('2.5') ? 'v1' : 'v1beta';
        const url = `https://generativelanguage.googleapis.com/${base}/models/${modelId}:generateContent`;
        // Simple retry for 503 overloads
        let response: any;
        let attempt = 0;
        let lastErrInner: any = null;
        while (attempt < 3) {
          try {
            response = await axios.post(
              url,
              {
                contents: [
                  {
                    role: 'user',
                    parts: [{ text: userInstruction }],
                  },
                ],
                generationConfig: {
                  temperature: 0.7,
                  maxOutputTokens: 800,
                },
                // safetySettings removed for compatibility; rely on default policy
              },
              {
                headers: {
                  'Content-Type': 'application/json',
                  'x-goog-api-key': apiKey,
                },
                timeout: 30000,
              }
            );
            break;
          } catch (inner: any) {
            const sc = inner?.response?.status;
            if (sc === 503) {
              lastErrInner = inner;
              await new Promise((r) => setTimeout(r, 500 * (attempt + 1)));
              attempt++;
              continue;
            }
            throw inner;
          }
        }

        const data = response?.data;
        const candidates = data?.candidates || [];
        let extracted: string | undefined;
        if (Array.isArray(candidates) && candidates.length > 0) {
          const first = candidates[0];
          // Common locations for text
          extracted = first?.content?.parts?.find((p: any) => typeof p?.text === 'string')?.text
            ?? first?.content?.parts?.[0]?.text
            ?? first?.output
            ?? first?.content?.text
            ?? data?.text;
        }
        modelText = typeof extracted === 'string' ? extracted : modelText;
        if (typeof modelText === 'string' && modelText.trim().length > 0) {
          break;
        }
        lastErr = new Error('Empty model text');
      } catch (e: any) {
        // If NOT_FOUND (404) for model, continue to next candidate
        const status = e?.response?.status;
        const msg: string = e?.response?.data?.error?.message || e?.message || '';
        if (status === 404 || /not found/i.test(msg)) {
          lastErr = e;
          continue;
        }
        // Other errors: stop and surface
        throw e;
      }
    }

    if (!modelText) {
      const detail = lastErr?.response?.data || lastErr?.message || 'unknown';
      return res.status(502).json({ message: 'Gemini çağrısı başarısız oldu (tüm modeller).', details: typeof detail === 'string' ? detail : JSON.stringify(detail), triedModels: candidates });
    }

    if (typeof modelText !== 'string' || modelText.trim().length === 0) {
      return res.status(502).json({ message: 'Model yanıtı beklenen formatta değil.' });
    }

    // Markdown bold karakterlerini temizle
    const removeBold = (str: string): string => {
      return str.replace(/\*\*(.*?)\*\*/g, '$1').replace(/__(.*?)__/g, '$1');
    };

    const text = removeBold(modelText.replace(/\s+/g, ' ').trim());
    const wordCount = text.split(/\s+/).filter(Boolean).length;
    return res.status(200).json({ paragraph: text, wordCount });
  } catch (error: any) {
    const status = error?.response?.status || 500;
    const data = error?.response?.data;
    return res.status(status).json({
      message: 'Gemini çağrısı başarısız oldu.',
      details: typeof data === 'string' ? data : JSON.stringify(data || {}),
    });
  }
}


