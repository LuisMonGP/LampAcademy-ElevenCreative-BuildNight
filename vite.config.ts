import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function elevenLabsProxyPlugin(): Plugin {
  return {
    name: 'lumi-elevenlabs-tts-proxy',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');
      const apiKey = env.ELEVENLABS_API_KEY || '';
      const defaultVoiceId = env.ELEVENLABS_VOICE_ID || 'EXAVITQu4vr4xnSDxMaL';

      server.middlewares.use('/api/tts', (req, res, next) => {
        if (req.method !== 'POST') {
          next();
          return;
        }

        if (!apiKey) {
          res.statusCode = 503;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              fallback: 'text',
              error: 'ELEVENLABS_API_KEY is not configured in the environment.',
            }),
          );
          return;
        }

        let body = '';
        req.on('data', (chunk: Buffer) => {
          body += chunk.toString();
        });
        req.on('end', async () => {
          try {
            const parsed = JSON.parse(body || '{}') as {
              text?: string;
              tone?: string;
              speed?: number;
            };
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
