// Pelatih Suara Cowok Natural Bahasa Indonesia
// - Di laptop/lokal (localhost / 127.0.0.1): memakai Microsoft Neural Male id-ID-ArdiNeural via /api/tts.
// - Di GitHub Pages / HP Android (saat laptop mati): langsung memakai suara Bahasa Indonesia perangkat
//   (Google Bahasa Indonesia / Ardi) tanpa spam error 404!

const PIECE_SPOKEN = {
  K: 'Raja',
  Q: 'Menteri',
  R: 'Benteng',
  B: 'Gajah',
  N: 'Kuda',
};

export function sanToSpokenIndonesian(token) {
  if (!token) return '';
  let clean = token.replace(/^\d+\.+/, '').replace(/^\.\.\./, '').trim();
  const isMate = clean.includes('#');
  const isCheck = !isMate && clean.includes('+');
  clean = clean.replace(/[+#!?]+/g, '');

  if (clean === 'O-O-O' || clean === '0-0-0') {
    return 'Rokade panjang' + (isMate ? ', skakmat' : isCheck ? ', skak' : '');
  }
  if (clean === 'O-O' || clean === '0-0') {
    return 'Rokade pendek' + (isMate ? ', skakmat' : isCheck ? ', skak' : '');
  }

  let promoPart = '';
  const promoMatch = clean.match(/=([QRBN])$/);
  if (promoMatch) {
    promoPart = `, promosi jadi ${PIECE_SPOKEN[promoMatch[1]] || 'Menteri'}`;
    clean = clean.slice(0, -2);
  }

  const isCapture = clean.includes('x');
  clean = clean.replace('x', '');

  let spoken = '';
  const firstChar = clean[0];
  if (PIECE_SPOKEN[firstChar]) {
    const pieceName = PIECE_SPOKEN[firstChar];
    const dest = clean.slice(-2);
    spoken = `${pieceName} ${isCapture ? 'makan' : 'ke'} ${dest}`;
  } else if (/^[a-h][1-8]$/.test(clean)) {
    spoken = `Pion ke ${clean}`;
  } else if (/^[a-h][a-h][1-8]$/.test(clean) && isCapture) {
    spoken = `Pion ${clean[0]} makan ${clean.slice(1)}`;
  } else {
    return token;
  }

  if (promoPart) spoken += promoPart;
  if (isMate) spoken += ', skakmat!';
  else if (isCheck) spoken += ', skak!';
  return spoken;
}

export function formatTextForSpeech(text) {
  if (!text) return '';
  let out = String(text);

  out = out.replace(/[♔♚♕♛♖♜♗♝♘♞♙♟🟡🟢🔴🔵✓•#→👑💡🏆🎙️🔊⏹🔓🤖⚡🎯🛡️]+/g, ' ');
  out = out.replace(/\bGM\b/g, 'Grandmaster');
  out = out.replace(/\bQGD\b/g, 'Queens Gambit Declined');
  out = out.replace(/\bQGA\b/g, 'Queens Gambit Accepted');
  out = out.replace(/\bICBM\b/g, 'Rudal I C B M');
  out = out.replace(/\bCCT\b/g, 'Cek, Makan, dan Ancaman');
  out = out.replace(/Gunanya langkah ini:\s*/gi, '');

  out = out.replace(
    /\b(?:\d+\.{1,3}|\.{3})?(?:O-O-O|O-O|[KQRBN][a-h]?[1-8]?x?[a-h][1-8](?:=[QRBN])?|[a-h]x[a-h][1-8](?:=[QRBN])?)[+#!?]*/g,
    (match) => sanToSpokenIndonesian(match)
  );

  out = out.replace(/[!?]{2,}/g, '!').replace(/\s+/g, ' ').trim();
  return out;
}

function isLikelyLocalDevServer() {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return host === '127.0.0.1' || host === 'localhost';
}

class VoiceCoachEngine {
  constructor() {
    this.enabled = true;
    this.rate = 1.0;
    this.speaking = false;
    this.listeners = new Set();
    this.currentAudio = null;
    this.abortCtrl = null;
    this.clientAudioCache = new Map();
    this.speakToken = 0;
    this.neuralAvailable = isLikelyLocalDevServer();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    for (const fn of this.listeners) {
      try {
        fn({ speaking: this.speaking, enabled: this.enabled, rate: this.rate });
      } catch {
        // ignore
      }
    }
  }

  setEnabled(val) {
    this.enabled = Boolean(val);
    if (!this.enabled) this.stop();
    this.notify();
  }

  setRate(val) {
    this.rate = Math.max(0.8, Math.min(1.25, Number(val) || 1.0));
    this.notify();
  }

  stop() {
    this.speakToken++;
    if (this.abortCtrl) {
      try {
        this.abortCtrl.abort();
      } catch {
        // ignore
      }
      this.abortCtrl = null;
    }
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {
        // ignore
      }
      this.currentAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    this.speaking = false;
    this.notify();
  }

  fallbackBrowserSpeak(spoken, token) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (token !== this.speakToken) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(spoken);
      const voices = window.speechSynthesis.getVoices() || [];
      const idVoices = voices.filter(
        (v) => v.lang && (v.lang.toLowerCase().startsWith('id') || /indonesia/i.test(v.name))
      );
      const maleId =
        idVoices.find((v) => /ardi|andika|male|pria|id-id-x-idc|id-id-x-idd/i.test(v.name)) ||
        idVoices.find((v) => !/gadis|female|wanita/i.test(v.name)) ||
        idVoices[0] ||
        voices[0];

      if (maleId) utter.voice = maleId;
      utter.lang = 'id-ID';
      utter.rate = this.rate;
      // Nada hangat cowok jika suara perangkat bukan suara Ardi bawaan
      utter.pitch = maleId && /ardi|andika|male/i.test(maleId.name) ? 0.96 : 0.84;

      utter.onstart = () => {
        if (token === this.speakToken) {
          this.speaking = true;
          this.notify();
        }
      };
      utter.onend = () => {
        if (token === this.speakToken) {
          this.speaking = false;
          this.notify();
        }
      };
      utter.onerror = () => {
        if (token === this.speakToken) {
          this.speaking = false;
          this.notify();
        }
      };
      window.speechSynthesis.speak(utter);
    } catch {
      this.speaking = false;
      this.notify();
    }
  }

  async speak(rawText, force = false) {
    if (typeof window === 'undefined') return false;
    if (!force && !this.enabled) return false;
    const spoken = formatTextForSpeech(rawText);
    if (!spoken) return false;

    this.stop();
    const token = this.speakToken;

    // Jika di GitHub Pages / hosting statis (laptop mati), langsung pakai suara Bahasa Indonesia perangkat
    if (!this.neuralAvailable) {
      this.fallbackBrowserSpeak(spoken, token);
      return true;
    }

    const cacheKey = `${this.rate}|${spoken}`;
    const playUrl = (url) => {
      if (token !== this.speakToken) return;
      const audio = new Audio(url);
      this.currentAudio = audio;
      audio.onplay = () => {
        if (token === this.speakToken) {
          this.speaking = true;
          this.notify();
        }
      };
      audio.onended = () => {
        if (token === this.speakToken) {
          this.speaking = false;
          this.currentAudio = null;
          this.notify();
        }
      };
      audio.onerror = () => {
        if (token === this.speakToken) {
          this.speaking = false;
          this.currentAudio = null;
          this.notify();
        }
      };
      audio.play().catch(() => {
        if (token === this.speakToken) {
          this.speaking = false;
          this.currentAudio = null;
          this.notify();
        }
      });
    };

    if (this.clientAudioCache.has(cacheKey)) {
      playUrl(this.clientAudioCache.get(cacheKey));
      return true;
    }

    const ctrl = new AbortController();
    this.abortCtrl = ctrl;

    try {
      const resp = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: spoken, rate: this.rate }),
        signal: ctrl.signal,
      });

      if (!resp.ok) {
        if (resp.status === 404 || resp.status === 405) {
          this.neuralAvailable = false;
        }
        throw new Error('Neural TTS unavailable');
      }
      const blob = await resp.blob();
      if (token !== this.speakToken) return false;

      const objectUrl = URL.createObjectURL(blob);
      if (this.clientAudioCache.size > 80) {
        const oldestKey = this.clientAudioCache.keys().next().value;
        URL.revokeObjectURL(this.clientAudioCache.get(oldestKey));
        this.clientAudioCache.delete(oldestKey);
      }
      this.clientAudioCache.set(cacheKey, objectUrl);
      playUrl(objectUrl);
      return true;
    } catch (err) {
      if (err?.name === 'AbortError' || token !== this.speakToken) return false;
      this.fallbackBrowserSpeak(spoken, token);
      return true;
    }
  }
}

export const voiceCoach = new VoiceCoachEngine();
