// Pelatih Suara Cewek Bahasa Indonesia — INSTAN TANPA DELAY (Zero-Latency Web Speech API)
// Langsung berbicara <30ms begitu bidak digerakkan, jalan mulus di Laptop & HP Android (GitHub Pages)!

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
    return 'rokade panjang' + (isMate ? ', skakmat' : isCheck ? ', skak' : '');
  }
  if (clean === 'O-O' || clean === '0-0') {
    return 'rokade pendek' + (isMate ? ', skakmat' : isCheck ? ', skak' : '');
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

class VoiceCoachEngine {
  constructor() {
    this.enabled = true;
    this.rate = 1.05; // Sedikit lebih lincah agar tidak terasa lambat
    this.speaking = false;
    this.listeners = new Set();
    this.cachedFemaleVoice = null;
    this.speakToken = 0;

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.pickFemaleVoice();
      window.speechSynthesis.onvoiceschanged = () => {
        this.pickFemaleVoice();
      };
    }
  }

  isSupported() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  pickFemaleVoice() {
    if (!this.isSupported()) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (voices.length === 0) return null;

    const idVoices = voices.filter(
      (v) => v.lang && (v.lang.toLowerCase().startsWith('id') || /indonesia/i.test(v.name))
    );

    if (idVoices.length > 0) {
      // Prioritaskan suara CEWEK Indonesia terbaik (Gadis Natural, Google Bahasa Indonesia, Damayanti, Female)
      const femaleId =
        idVoices.find((v) => /gadis|damayanti|google bahasa indonesia|female|wanita|id-id-x-idf|id-id-x-dfe/i.test(v.name)) ||
        idVoices.find((v) => !/ardi|andika|male|pria/i.test(v.name)) ||
        idVoices[0];
      this.cachedFemaleVoice = femaleId;
      return femaleId;
    }

    const msVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ms'));
    this.cachedFemaleVoice = msVoice || voices[0];
    return this.cachedFemaleVoice;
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
    this.rate = Math.max(0.85, Math.min(1.3, Number(val) || 1.05));
    this.notify();
  }

  stop() {
    this.speakToken++;
    if (this.isSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    this.speaking = false;
    this.notify();
  }

  /**
   * Langsung berbicara instan (<30ms, tanpa delay jaringan!) memakai suara cewek Indonesia.
   */
  speak(rawText, force = false) {
    if (!this.isSupported()) return false;
    if (!force && !this.enabled) return false;
    const spoken = formatTextForSpeech(rawText);
    if (!spoken) return false;

    try {
      this.speakToken++;
      const token = this.speakToken;
      window.speechSynthesis.cancel();

      const utter = new SpeechSynthesisUtterance(spoken);
      const voice = this.cachedFemaleVoice || this.pickFemaleVoice();
      if (voice) utter.voice = voice;
      utter.lang = voice?.lang || 'id-ID';
      utter.rate = this.rate;
      // Nada cewek natural & cerah (jika voice sistem kebetulan cowok, naikkan pitch sedikit)
      const isMaleFallback = voice && /ardi|andika|male|pria/i.test(voice.name);
      utter.pitch = isMaleFallback ? 1.28 : 1.06;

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
      return true;
    } catch {
      this.speaking = false;
      this.notify();
      return false;
    }
  }
}

export const voiceCoach = new VoiceCoachEngine();
