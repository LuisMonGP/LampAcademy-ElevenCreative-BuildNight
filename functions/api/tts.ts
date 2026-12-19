interface PagesEnv {
  ELEVENLABS_API_KEY?: string;
  ELEVENLABS_VOICE_ID?: string;
}

interface PagesContext {
  request: Request;
  env: PagesEnv;
}

const MAX_TEXT_LENGTH = 500;
const VOICE_ID_PATTERN = /^[a-zA-Z0-9]{10,40}$/;

function jsonResponse(payload: Record<string, string>, status: number): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

/**
 * Cloudflare Pages Function for POST /api/tts.
 * Reads ELEVENLABS_API_KEY only from server env and degrades gracefully to text mode.
 */
export async function onRequestPost(context: PagesContext): Promise<Response> {
  const apiKey = context.env.ELEVENLABS_API_KEY || '';
  const rawVoiceId = context.env.ELEVENLABS_VOICE_ID || 'EXAVITQu4vr4xnSDxMaL';
  const defaultVoiceId = VOICE_ID_PATTERN.test(rawVoiceId)
    ? rawVoiceId
    : 'EXAVITQu4vr4xnSDxMaL';

  if (!apiKey) {
    return jsonResponse(
      { fallback: 'text', error: 'Voice synthesis is not configured.' },
      503,
    );
  }

  try {
    const parsed = (await context.request.json()) as { text?: unknown; tone?: unknown };
    const text = typeof parsed.text === 'string' ? parsed.text.trim() : '';
    if (!text) {
      return jsonResponse({ error: 'Missing text field' }, 400);
    }
    if (text.length > MAX_TEXT_LENGTH) {
      return jsonResponse(
        { error: `Text exceeds maximum length (${MAX_TEXT_LENGTH} chars)` },
        413,
      );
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
      return jsonResponse({ fallback: 'text', error: 'Upstream voice request failed' }, 502);
    }

    const audioBuffer = await upstream.arrayBuffer();
    return new Response(audioBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return jsonResponse({ fallback: 'text', error: 'TTS proxy error' }, 502);
  }
}
