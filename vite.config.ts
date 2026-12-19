import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const MAX_BODY_BYTES = 4096;
const MAX_TEXT_LENGTH = 500;
const VOICE_ID_PATTERN = /^[a-zA-Z0-9]{10,40}$/;

function elevenLabsProxyPlugin(): Plugin {
  return {
    name: 'lamp-elevenlabs-tts-proxy',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');
      const apiKey = env.ELEVENLABS_API_KEY || '';
      const rawVoiceId = env.ELEVENLABS_VOICE_ID || 'EXAVITQu4vr4xnSDxMaL';
      const defaultVoiceId = VOICE_ID_PATTERN.test(rawVoiceId)
        ? rawVoiceId
        : 'EXAVITQu4vr4xnSDxMaL';

      server.middlewares.use('/api/tts', (req, res, next) => {
        if (req.method !== 'POST') {
          next();
          return;
        }

        if (!apiKey) {
          res.statusCode = 503;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.end(
            JSON.stringify({
              fallback: 'text',
              error: 'Voice synthesis is not configured.',
            }),
          );
          return;
        }

        let body = '';
        let aborted = false;

        req.on('data', (chunk: Buffer) => {
          if (aborted) return;
          body += chunk.toString();
          if (body.length > MAX_BODY_BYTES) {
            aborted = true;
            res.statusCode = 413;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ error: 'Request payload too large' }));
            req.destroy();
          }
        });

        req.on('end', async () => {
          if (aborted) return;
          try {
            const parsed = JSON.parse(body || '{}') as {
              text?: unknown;
              tone?: unknown;
            };
            const text = typeof parsed.text === 'string' ? parsed.text.trim() : '';
            if (!text) {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json; charset=utf-8');
              res.end(JSON.stringify({ error: 'Missing text field' }));
              return;
            }
            if (text.length > MAX_TEXT_LENGTH) {
              res.statusCode = 413;
              res.setHeader('Content-Type', 'application/json; charset=utf-8');
              res.end(
                JSON.stringify({
                  error: `Text exceeds maximum length (${MAX_TEXT_LENGTH} chars)`,
                }),
              );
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
              res.statusCode = 502;
              res.setHeader('Content-Type', 'application/json; charset=utf-8');
              res.end(JSON.stringify({ fallback: 'text', error: 'Upstream voice request failed' }));
              return;
            }

            const audioBuffer = Buffer.from(await upstream.arrayBuffer());
            res.statusCode = 200;
            res.setHeader('Content-Type', 'audio/mpeg');
            res.setHeader('Cache-Control', 'no-store');
            res.end(audioBuffer);
          } catch {
            res.statusCode = 502;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ fallback: 'text', error: 'TTS proxy error' }));
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), elevenLabsProxyPlugin()],
  server: {
    port: 5173,
  },
});
