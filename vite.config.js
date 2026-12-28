import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

// Cache LRU in-memory untuk suara Neural Male Indonesia (Ardi) saat dijalankan secara lokal
const ttsCache = new Map();
const MAX_CACHE_ENTRIES = 160;

function neuralTtsPlugin() {
  return {
    name: 'neural-male-tts-middleware',
    configureServer(server) {
      server.middlewares.use('/api/tts', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end('Method Not Allowed');
          return;
        }

        try {
          const chunks = [];
          for await (const chunk of req) chunks.push(chunk);
          const body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
          const text = String(body.text || '').trim().slice(0, 800);
          const rateNum = Number(body.rate) || 1.0;

          if (!text) {
            res.statusCode = 400;
            res.end('Missing text');
            return;
          }

          const pct = Math.round((rateNum - 1.0) * 100);
          const rateStr = `${pct >= 0 ? '+' : ''}${pct}%`;
          const voiceName = 'id-ID-GadisNeural';
          const cacheKey = `${voiceName}|${rateStr}|${text}`;

          if (ttsCache.has(cacheKey)) {
            const cached = ttsCache.get(cacheKey);
            res.setHeader('Content-Type', 'audio/mpeg');
            res.setHeader('Cache-Control', 'public, max-age=3600');
            res.end(cached);
            return;
          }

          const synthesize = async () => {
            const tts = new MsEdgeTTS();
            await tts.setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
            const { audioStream } = tts.toStream(text, {
              rate: rateStr,
              pitch: '+0Hz',
            });
            const audioChunks = [];
            for await (const c of audioStream) audioChunks.push(c);
            return Buffer.concat(audioChunks);
          };

          let mp3Buf;
          try {
            mp3Buf = await synthesize();
          } catch {
            mp3Buf = await synthesize();
          }

          if (ttsCache.size >= MAX_CACHE_ENTRIES) {
            const oldestKey = ttsCache.keys().next().value;
            ttsCache.delete(oldestKey);
          }
          ttsCache.set(cacheKey, mp3Buf);

          res.setHeader('Content-Type', 'audio/mpeg');
          res.setHeader('Cache-Control', 'public, max-age=3600');
          res.end(mp3Buf);
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: err?.message || 'TTS failed' }));
        }
      });
    },
  };
}

export default defineConfig({
  base: './', // Path relatif agar jalan 100% mulus di GitHub Pages & hosting statis!
  plugins: [react(), neuralTtsPlugin()],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
  worker: {
    format: 'es',
  },
});
