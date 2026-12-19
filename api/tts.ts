interface VercelReq {
  method?: string;
  body?: {
    text?: string;
    tone?: string;
    speed?: number;
  } | string;
}

interface VercelRes {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (body: Buffer | string) => void;
}

/**
 * Vercel Serverless Function mirroring the Vite dev /api/tts middleware.
 * Reads ELEVENLABS_API_KEY only from server environment variables.
 */
export default async function handler(req: VercelReq, res: VercelRes): Promise<void> {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  const apiKey = process.env.ELEVENLABS_API_KEY || '';
  const defaultVoiceId = process.env.ELEVENLABS_VOICE_ID || 'EXAVITQu4vr4xnSDxMaL';

  if (!apiKey) {
    res.statusCode = 503;
    res.setHeader('Content-Type', 'application/json');
    res.end(
      JSON.stringify({
        fallback: 'text',
        error: 'ELEVENLABS_API_KEY is not configured in Vercel environment variables.',
      }),
    );
    return;
  }

  try {
    const parsed =
      typeof req.body === 'string'
        ? (JSON.parse(req.body || '{}') as { text?: string; tone?: string; speed?: number })
        : (req.body ?? {});

    const text = (parsed.text || '').trim();
    if (!text) {
      res.statusCode = 400;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Missing text field' }));
      return;
    }

    const stability = parsed.tone === 'Sereno' ? 0.72 : parsed.tone === 'Enérgico' ? 0.35 : 0.5;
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
      res.statusCode = upstream.status;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ fallback: 'text', error: 'ElevenLabs request failed' }));
      return;
    }

    const audioBuffer = Buffer.from(await upstream.arrayBuffer());
    res.statusCode = 200;
    res.setHeader('Content-Type', 'audio/mpeg');
    res.end(audioBuffer);
  } catch {
    res.statusCode = 502;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ fallback: 'text', error: 'TTS proxy error' }));
  }
}
