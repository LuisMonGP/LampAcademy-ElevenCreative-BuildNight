interface VercelReq {
  method?: string;
  body?:
    | {
        text?: unknown;
        tone?: unknown;
        speed?: unknown;
      }
    | string;
}

interface VercelRes {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (body: Buffer | string) => void;
}

const MAX_TEXT_LENGTH = 500;
const VOICE_ID_PATTERN = /^[a-zA-Z0-9]{10,40}$/;

function sendJson(res: VercelRes, statusCode: number, payload: Record<string, string>): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

/**
 * Vercel Serverless Function mirroring the Vite dev /api/tts middleware.
 * Reads ELEVENLABS_API_KEY only from server environment variables.
 */
export default async function handler(req: VercelReq, res: VercelRes): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.ELEVENLABS_API_KEY || '';
  const rawVoiceId = process.env.ELEVENLABS_VOICE_ID || 'EXAVITQu4vr4xnSDxMaL';
  const defaultVoiceId = VOICE_ID_PATTERN.test(rawVoiceId)
    ? rawVoiceId
    : 'EXAVITQu4vr4xnSDxMaL';

  if (!apiKey) {
    sendJson(res, 503, {
      fallback: 'text',
      error: 'Voice synthesis is not configured.',
    });
    return;
  }

  try {
    const parsed =
      typeof req.body === 'string'
        ? (JSON.parse(req.body || '{}') as { text?: unknown; tone?: unknown })
        : (req.body ?? {});

    const text = typeof parsed.text === 'string' ? parsed.text.trim() : '';
    if (!text) {
      sendJson(res, 400, { error: 'Missing text field' });
      return;
    }
    if (text.length > MAX_TEXT_LENGTH) {
      sendJson(res, 413, { error: `Text exceeds maximum length (${MAX_TEXT_LENGTH} chars)` });
      return;
    }

    const tone = typeof parsed.tone === 'string' ? parsed.tone : 'Cálido';
    const stability = tone === 'Sereno' ? 0.72 : tone === 'Enérgico' ? 0.35 : 0.5;
    const upstream = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${defaultVoiceId}`,
      {
        method: 'POST',
        headers: {
          'xi-api-key': apiKey,
          'Content-Type': 'application/json',
          Accept: 'audio/mpeg',
        },
        body: JSON.stringify({
          text,
          model_id: 'eleven_multilingual_v2',
          voice_settings: {
            stability,
            similarity_boost: 0.75,
          },
        }),
      },
    );

    if (!upstream.ok) {
      sendJson(res, 502, { fallback: 'text', error: 'Upstream voice request failed' });
      return;
    }

    const audioBuffer = Buffer.from(await upstream.arrayBuffer());
    res.statusCode = 200;
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'no-store');
    res.end(audioBuffer);
  } catch {
    sendJson(res, 502, { fallback: 'text', error: 'TTS proxy error' });
  }
}
