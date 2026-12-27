import { GAMBITS, CLASSIC_OPENINGS } from '../data/gambits.js';

// Bonus respons pembukaan GM umum saat posisi belum masuk gambit spesifik
// Memastikan AI bermain pembukaan ala Grandmaster (termasuk pilihan balasan agar user mudah mencoba gambit!)
const GENERAL_GM_OPENING_BOOK = {
  // User main Putih: 1. e4
  'e4': [
    {
      san: 'e5',
      title: 'Balasan Klasik GM: 1...e5',
      explanation:
        'Hitam langsung mengimbangi penguasaan pusat di e5. Ini membuka peluang bagi kamu (Putih) untuk meluncurkan King\'s Gambit (2.f4), Vienna Gambit (2.Nc3), Danish Gambit (2.d4), atau Italian/Evans Gambit (2.Nf3)!',
      tag: 'defense',
      arrows: [{ from: 'e5', to: 'd4', color: 'blue' }],
    },
  ],
  // User main Putih: 1. d4
  'd4': [
    {
      san: 'd5',
      title: 'Balasan Klasik GM: 1...d5',
      explanation:
        'Hitam langsung menahan pusat di d5 agar Putih tidak leluasa mendorong e4. Sekarang kamu bisa langsung memainkan Queen\'s Gambit dengan 2.c4!',
      tag: 'defense',
      arrows: [{ from: 'd5', to: 'e4', color: 'blue' }],
    },
  ],
  // User main Putih: 1. Nf3 (Reti)
  'Nf3': [
    {
      san: 'd5',
      title: 'Klaim Pusat dengan 1...d5',
      explanation:
        'Karena Putih belum menempati pusat dengan pion, Hitam langsung mengklaim ruang pusat di d5 dan membuka diagonal Gajah c8.',
      tag: 'defense',
    },
  ],
  // User main Putih: 1. c4 (English)
  'c4': [
    {
      san: 'e5',
      title: 'Reversed Sicilian: 1...e5',
      explanation:
        'Hitam langsung mengambil kontrol petak d4 dan pusat e5 melawan Pembukaan Inggris (1.c4).',
      tag: 'defense',
    },
  ],
  // User main Putih: 1. e4 e5 2. Nf3
  'e4 e5 Nf3': [
    {
      san: 'Nc6',
      title: 'Konter Klasik: Kuda Menjaga Pion e5',
      explanation:
        'Hitam mengembangkan Kuda ke petak terbaiknya sambil langsung melindungi pion pusat e5. Dari sini kamu bisa masuk ke Italian/Evans Gambit (3.Bc4), Scotch Gambit (3.d4), atau Ruy Lopez (3.Bb5)!',
      tag: 'defense',
      arrows: [{ from: 'c6', to: 'e5', color: 'green' }],
    },
  ],
  // User main Putih: 1. e4 e5 2. Bc4 (Bishop's Opening)
  'e4 e5 Bc4': [
    {
      san: 'Nf6',
      title: 'Konter Aktif: Serang Balik e4!',
      explanation:
        'Melawan Pembukaan Gajah (2.Bc4), langkah terkuat GM adalah 2...Nf6 — berkembang cepat sambil langsung menyerang pion e4 Putih.',
      tag: 'counter',
      arrows: [{ from: 'f6', to: 'e4', color: 'green' }],
    },
  ],
  // User main Putih: 1. e4 e5 2. Qh5?! (Wayward Queen / jebakan Scholar's Mate pemula!)
  'e4 e5 Qh5': [
    {
      san: 'Nc6',
      title: 'Konter GM Anti-Scholar\'s Mate: 2...Nc6!',
      explanation:
        'Hati-hati! Mengeluarkan Menteri terlalu cepat (Qh5) sering dipakai pemula untuk jebakan Scholar\'s Mate, tapi melanggar prinsip pembukaan. Hitam tenang menjaga e5 dengan Nc6 — nanti Menteri Putih akan terusir oleh ...Nf6!',
      tag: 'counter',
      arrows: [{ from: 'c6', to: 'e5', color: 'green' }],
    },
  ],
  'e4 e5 Qh5 Nc6 Bc4': [
    {
      san: 'g6',
      title: 'Konter GM Anti-Skakmat 4 Langkah: 3...g6!',
      explanation:
        'Jebakan Scholar\'s Mate di f7 digagalkan! Pion g6 langsung memotong diagonal Menteri h5 sekaligus mengusirnya dengan tempo.',
      tag: 'counter',
      arrows: [{ from: 'g6', to: 'h5', color: 'green' }],
    },
  ],
  'e4 e5 Qh5 Nc6 Bc4 g6 Qf3': [
    {
      san: 'Nf6',
      title: 'Menutup Skakmat f7 Selamanya dengan 4...Nf6!',
      explanation:
        'Kuda menutup ancaman Qxf7# sekaligus berkembang sempurna. Sekarang Hitam unggul tempo dan siap menghukum Menteri Putih yang keluar terlalu dini!',
      tag: 'counter',
      arrows: [{ from: 'f6', to: 'f7', color: 'green' }],
    },
  ],
  // User main Putih: 1. e4 e5 2. Nf3 Nc6 3. Bc4 -> Italian
  'e4 e5 Nf3 Nc6 Bc4': [
    {
      san: 'Bc5',
      title: 'Giuoco Piano (3...Bc5) — Pintu Masuk Evans Gambit',
      explanation:
        'Hitam mengembangkan Gajah ke petak aktif c5 membidik f2. Sekarang kalau kamu mau mencoba Evans Gambit, cukup dorong pion b4 pada langkah berikutnya!',
      tag: 'development',
      arrows: [{ from: 'c5', to: 'f2', color: 'blue' }],
    },
  ],
  // User main Putih: 1. e4 e5 2. d4 (Center Game / menuju Danish Gambit)
  'e4 e5 d4': [
    {
      san: 'exd4',
      title: 'Menerima Pertukaran Pusat: 2...exd4',
      explanation:
        'Hitam wajib memakan d4 agar Putih tidak mendominasi pusat. Dari sini kamu bisa meluncurkan Danish Gambit dengan 3.c3!',
      tag: 'counter',
    },
  ],
  // User main Putih: 1. e4 e5 2. Nc3 (Vienna Game)
  'e4 e5 Nc3': [
    {
      san: 'Nf6',
      title: 'Konter Utama Vienna: 2...Nf6',
      explanation:
        'Hitam mengembangkan Kuda dan menekan e4. Sekarang kamu bisa langsung menguji Vienna Gambit dengan 3.f4!',
      tag: 'development',
      arrows: [{ from: 'f6', to: 'e4', color: 'blue' }],
    },
  ],
  // User main Putih: 1. e4 e5 2. Nf3 Nc6 3. d4 (Scotch)
  'e4 e5 Nf3 Nc6 d4': [
    {
      san: 'exd4',
      title: 'Menerima Pusat Scotch: 3...exd4',
      explanation:
        'Hitam memakan d4 untuk membuka permainan. Dari sini kamu bisa memilih Scotch Gambit dengan 4.Bc4!',
      tag: 'counter',
    },
  ],
  // User main Putih: 1. d4 d5 2. Bf4 (London System -> pintu London System Gambit!)
  'd4 d5 Bf4': [
    {
      san: 'c5',
      title: 'Konter Aktif Melawan London System: 2...c5!',
      explanation:
        'Hitam langsung menantang pion pusat d4 London System! Dari sini kamu bisa main tenang 3.e3 (London klasik) atau langsung meluncurkan London System Gambit yang mengejutkan dengan 3.e4!',
      tag: 'counter',
      arrows: [{ from: 'c5', to: 'd4', color: 'green' }],
    },
  ],
  // User main Putih: 1. e4 e5 2. Nf3 Nc6 3. Nc3 (Three Knights -> pintu Halloween Gambit!)
  'e4 e5 Nf3 Nc6 Nc3': [
    {
      san: 'Nf6',
      title: 'Four Knights Game (3...Nf6) — Pintu ke Halloween Gambit!',
      explanation:
        'Hitam mengeluarkan Kuda keempat secara simetris. Jika kamu ingin menguji Halloween Gambit (korban Kuda seram!), langsung makan 4.Nxe5!.',
      tag: 'development',
    },
  ],
  // User main Putih melawan Caro-Kann -> pintu Alien Gambit!
  'e4 c6 d4': [
    {
      san: 'd5',
      title: 'Caro-Kann Pusat: 2...d5',
      explanation:
        'Hitam menantang e4. Lanjutkan 3.Nc3 dxe4 4.Nxe4 Nf6 5.Ng5 h6 6.Nxf7! kalau kamu mau meledakkan Alien Gambit!',
      tag: 'defense',
    },
  ],
  'e4 c6 d4 d5 Nc3': [
    {
      san: 'dxe4',
      title: 'Tukar Pion Caro-Kann: 3...dxe4',
      explanation: 'Hitam memakan e4 agar Kuda Putih maju ke tengah.',
      tag: 'counter',
    },
  ],
  'e4 c6 d4 d5 Nc3 dxe4 Nxe4': [
    {
      san: 'Nf6',
      title: 'Menantang Kuda e4 (Menuju Alien Gambit)',
      explanation: 'Hitam menantang Kuda e4. Sekarang kamu bisa lempar pancingan 5.Ng5! menuju Alien Gambit!',
      tag: 'development',
    },
  ],
  'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5': [
    {
      san: 'h6',
      title: 'Hitam Mengusir Kuda — Saatnya 6.Nxf7! (Alien Gambit)',
      explanation: 'Hitam mendorong h6! Sekarang kamu bisa langsung menekan 6.Nxf7! untuk meluncurkan Alien Gambit!',
      tag: 'defense',
    },
  ],
  // Albin Countergambit saat Putih main QG & Hitam balas e5
  'd4 d5 c4 e5': [
    {
      san: 'dxe5',
      title: 'Konter GM Melawan Albin Countergambit: 3.dxe5!',
      explanation:
        'Putih menerima pion e5! Setelah 3...d4, Putih cukup berkembang tenang dengan Nf3, g3, Bg2 untuk memblokir dan meruntuhkan pion d4 Hitam.',
      tag: 'counter',
    },
  ],
  // Ketika User main HITAM, GM Putih mulai dari awal (ply 0)
  '': [
    {
      san: 'e4',
      title: 'Pembukaan Pion Raja GM: 1.e4',
      explanation:
        'Grandmaster memulai dengan 1.e4 untuk menguasai pusat dan membuka jalur Gajah & Menteri. Sebagai Hitam, kamu bisa mencoba balas 1...e5 (menuju Stafford/Elephant/Schliemann) atau 1...c5 (Sisilia)!',
      tag: 'development',
      arrows: [{ from: 'e4', to: 'd5', color: 'gold' }],
    },
  ],
  // User main Hitam melawan 1.e4 -> 1...c5 (Sisilia)
  'e4 c5': [
    {
      san: 'Nf3',
      title: 'Open Sicilian: 2.Nf3',
      explanation:
        'Putih mengembangkan Kuda sambil mempersiapkan dorongan pusat d4 untuk membuka papan melawan Pertahanan Sisilia.',
      tag: 'development',
    },
  ],
  // User main Hitam melawan 1.e4 -> 1...e6 (French)
  'e4 e6': [
    {
      san: 'd4',
      title: 'Kuasai Pusat Penuh Melawan Prancis: 2.d4',
      explanation:
        'Karena Hitam memilih langkah tertutup 1...e6, Putih langsung membangun duet pion pusat ideal e4+d4.',
      tag: 'development',
    },
  ],
  // User main Hitam melawan 1.e4 -> 1...c6 (Caro-Kann)
  'e4 c6': [
    {
      san: 'd4',
      title: 'Kuasai Pusat Melawan Caro-Kann: 2.d4',
      explanation:
        'Putih langsung mengambil ruang pusat penuh dengan d4 sebelum Hitam mendorong ...d5.',
      tag: 'development',
    },
  ],
  // User main Hitam melawan 1.e4 -> 1...d5 (Scandinavian)
  'e4 d5': [
    {
      san: 'exd5',
      title: 'Konter GM Skandinavia: 2.exd5!',
      explanation:
        'Putih wajib memakan d5 agar nanti bisa mengusir Menteri Hitam (Qxd5) dengan Nc3 sambil mendapat tempo perkembangan gratis.',
      tag: 'counter',
    },
  ],
  // User main Hitam: 1.e4 e5 2.Nf3 Nf6 (Petrov -> pintu ke Stafford Gambit!)
  'e4 e5 Nf3 Nf6': [
    {
      san: 'Nxe5',
      title: 'Menerima Tantangan Petrov: 3.Nxe5',
      explanation:
        'Putih memakan pion e5! Jika kamu ingin menguji Stafford Gambit sebagai Hitam, sekaranglah momennya dengan 3...Nc6!',
      tag: 'attack',
    },
  ],
  // User main Hitam: 1.d4 Nf6 (Indian -> pintu ke Budapest / Benko!)
  'd4 Nf6': [
    {
      san: 'c4',
      title: 'Ekspansi Pusat GM: 2.c4',
      explanation:
        'Putih memperluas kendali pusat d5. Sebagai Hitam, dari sini kamu bisa meluncurkan Budapest Gambit (2...e5) atau menyiapkan Benko Gambit (2...c5 3.d5 b5)!',
      tag: 'development',
    },
  ],
  // User main Hitam: 1.d4 Nf6 2.c4 c5 (Benoni -> pintu ke Benko!)
  'd4 Nf6 c4 c5': [
    {
      san: 'd5',
      title: 'Ambil Ruang Pusat: 3.d5',
      explanation:
        'Putih mendorong pion ke d5 untuk mengambil keunggulan ruang. Sekarang kamu bisa langsung meluncurkan Benko Gambit dengan 3...b5!',
      tag: 'attack',
    },
  ],
};

function startsWithMoves(history, prefix) {
  if (history.length < prefix.length) return false;
  for (let i = 0; i < prefix.length; i++) {
    if (history[i] !== prefix[i]) return false;
  }
  return true;
}

/**
 * Mendeteksi Gambit atau Pembukaan yang sedang dimainkan secara real-time,
 * serta daftar Gambit yang tinggal 1-2 langkah lagi terbentuk!
 */
export function detectOpeningAndGambit(sanHistory) {
  const history = sanHistory || [];

  // 1. Cari Gambit yang SUDAH TERPICU (match penuh terhadap triggerMoves, pilih yang paling panjang/spesifik)
  let matchedGambit = null;
  let matchedLine = null;
  let bestTriggerLen = 0;

  for (const gambit of GAMBITS) {
    if (startsWithMoves(history, gambit.triggerMoves)) {
      if (gambit.triggerMoves.length > bestTriggerLen) {
        bestTriggerLen = gambit.triggerMoves.length;
        matchedGambit = gambit;
      }
    }
  }

  // Jika ada gambit yang cocok, cek juga variasi/line mana yang paling sesuai
  if (matchedGambit) {
    let bestLineScore = -1;
    for (const line of matchedGambit.lines) {
      const lineSans = line.moves.map((m) => m.san);
      let common = 0;
      const limit = Math.min(history.length, lineSans.length);
      for (let i = 0; i < limit; i++) {
        if (history[i] === lineSans[i]) common++;
        else break;
      }
      if (common > bestLineScore) {
        bestLineScore = common;
        matchedLine = {
          line,
          matchedPlies: common,
          isExactInBook: common === history.length,
        };
      }
    }
  }

  // 2. Cari Pembukaan Klasik (jika belum masuk gambit, atau sebagai konteks awal)
  let matchedOpening = null;
  let bestOpeningLen = 0;
  for (const op of CLASSIC_OPENINGS) {
    if (startsWithMoves(history, op.moves) && op.moves.length > bestOpeningLen) {
      bestOpeningLen = op.moves.length;
      matchedOpening = op;
    }
  }

  // 3. Cari Gambit yang SEDANG TERBENTUK (history adalah prefix ketat dari triggerMoves)
  const formingGambits = [];
  for (const gambit of GAMBITS) {
    if (
      history.length < gambit.triggerMoves.length &&
      startsWithMoves(gambit.triggerMoves, history)
    ) {
      const remaining = gambit.triggerMoves.length - history.length;
      if (remaining <= 4) {
        formingGambits.push({
          gambit,
          nextMoveSan: gambit.triggerMoves[history.length],
          remainingMoves: remaining,
          remainingSequence: gambit.triggerMoves.slice(history.length),
          whoseTurnNext: history.length % 2 === 0 ? 'w' : 'b',
        });
      }
    }
  }
  formingGambits.sort((a, b) => a.remainingMoves - b.remainingMoves);

  return {
    gambit: matchedGambit,
    matchedLine,
    opening: matchedOpening,
    formingGambits,
    isGambitActive: Boolean(matchedGambit),
  };
}

/**
 * Mengambil langkah Konter/Buku GM dari ensiklopedia untuk posisi saat ini.
 * Mengembalikan { san, title, explanation, tag, arrows, source, gambitName } atau null jika sudah di luar buku.
 */
export function getBookCounterMove(sanHistory, options = {}) {
  const { preferredGambitId = null, preferredLineId = null, openingPromptStyle = 'auto' } = options;
  const history = sanHistory || [];
  const ply = history.length;

  // 1. Jika ada line/gambit khusus (misal mode Latihan Gambit), utamakan line tersebut
  if (preferredGambitId) {
    const g = GAMBITS.find((item) => item.id === preferredGambitId);
    if (g) {
      const targetLine = preferredLineId
        ? g.lines.find((l) => l.id === preferredLineId) || g.lines[0]
        : g.lines[0];
      if (targetLine && ply < targetLine.moves.length) {
        const prefixMatch = targetLine.moves
          .slice(0, ply)
          .every((m, idx) => m.san === history[idx]);
        if (prefixMatch) {
          const next = targetLine.moves[ply];
          return {
            ...next,
            source: 'practice-book',
            gambitName: g.name,
            lineName: targetLine.name,
          };
        }
      }
    }
  }

  // 2. Pilihan pancingan pembukaan di Free Play (agar user bisa mengetes Smith-Morra atau Gambit Hitam 1.d4 dsb.)
  if (ply === 0 && openingPromptStyle === 'd4') {
    return {
      san: 'd4',
      title: 'Pembukaan Pion Menteri GM: 1.d4',
      explanation:
        'GM membuka dengan 1.d4! Sebagai Hitam, kamu bisa langsung mencoba Englund Gambit (1...e5), atau main 1...Nf6 untuk masuk ke Budapest Gambit (2...e5) atau Benko Gambit (2...c5 3.d5 b5)!',
      tag: 'development',
      arrows: [{ from: 'd4', to: 'e5', color: 'gold' }],
      source: 'opening-book',
    };
  }
  if (ply === 1 && history[0] === 'e4' && openingPromptStyle === 'sicilian') {
    return {
      san: 'c5',
      title: 'Pertahanan Sisilia: 1...c5 (Pintu ke Smith-Morra Gambit!)',
      explanation:
        'GM membalas dengan Sisilia (1...c5). Jika kamu ingin meluncurkan Smith-Morra Gambit, dorong 2.d4 lalu 3.c3 setelah dimakan!',
      tag: 'defense',
      arrows: [{ from: 'c5', to: 'd4', color: 'blue' }],
      source: 'opening-book',
    };
  }
  if (ply === 1 && history[0] === 'e4' && openingPromptStyle === 'carokann') {
    return {
      san: 'c6',
      title: 'Caro-Kann Defense: 1...c6 (Pintu ke Alien Gambit!)',
      explanation:
        'GM membalas dengan Caro-Kann (1...c6)! Sekarang kamu bisa langsung menuju Alien Gambit dengan 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Ng5 h6 6.Nxf7!',
      tag: 'defense',
      arrows: [{ from: 'c6', to: 'd5', color: 'blue' }],
      source: 'opening-book',
    };
  }

  // 3. Cek apakah history cocok persis dengan garis konter GM di ensiklopedia GAMBITS
  // Prioritaskan gambit yang sudah terpicu atau line utama (lines[0]) dari tiap gambit
  const candidates = [];
  for (const gambit of GAMBITS) {
    for (let li = 0; li < gambit.lines.length; li++) {
      const line = gambit.lines[li];
      if (ply < line.moves.length) {
        const prefixMatches = line.moves
          .slice(0, ply)
          .every((m, idx) => m.san === history[idx]);
        if (prefixMatches) {
          const isTriggered = startsWithMoves(history, gambit.triggerMoves);
          // Hanya gunakan line dari gambit jika gambitnya sudah terpicu (atau mendekati konter langsung),
          // agar di langkah ke-1 GM tidak terkunci ke 1 gambit tertentu saja.
          if (isTriggered || ply >= 3) {
            candidates.push({
              move: line.moves[ply],
              gambit,
              line,
              priority: (isTriggered ? 100 : 20) + (li === 0 ? 10 : 0) + gambit.triggerMoves.length,
            });
          }
        }
      }
    }
  }

  if (candidates.length > 0) {
    candidates.sort((a, b) => b.priority - a.priority);
    const best = candidates[0];
    return {
      ...best.move,
      source: 'gambit-book',
      gambitName: best.gambit.name,
      lineName: best.line.name,
    };
  }

  // 4. Cek Buku Pembukaan GM Umum
  const key = history.join(' ');
  const generalMoves = GENERAL_GM_OPENING_BOOK[key];
  if (generalMoves && generalMoves.length > 0) {
    return {
      ...generalMoves[0],
      source: 'opening-book',
    };
  }

  return null;
}

/**
 * Mengambil penjelasan khusus dari buku jika langkah yang baru saja dimainkan (history lengkap termasuk langkah terakhir)
 * ada di dalam buku Gambit.
 */
export function getExactBookMoveExplanation(sanHistory, preferredGambitId = null, preferredLineId = null) {
  if (!sanHistory || sanHistory.length === 0) return null;
  const lastIdx = sanHistory.length - 1;

  const orderedGambits = preferredGambitId
    ? [
        ...GAMBITS.filter((g) => g.id === preferredGambitId),
        ...GAMBITS.filter((g) => g.id !== preferredGambitId),
      ]
    : GAMBITS;

  for (const gambit of orderedGambits) {
    const orderedLines =
      gambit.id === preferredGambitId && preferredLineId
        ? [
            ...gambit.lines.filter((l) => l.id === preferredLineId),
            ...gambit.lines.filter((l) => l.id !== preferredLineId),
          ]
        : gambit.lines;

    for (const line of orderedLines) {
      if (sanHistory.length <= line.moves.length) {
        const match = sanHistory.every((san, idx) => line.moves[idx].san === san);
        if (match) {
          const isGambitTriggerStep =
            sanHistory.length === gambit.triggerMoves.length &&
            startsWithMoves(sanHistory, gambit.triggerMoves);
          return {
            ...line.moves[lastIdx],
            gambit,
            line,
            isGambitTriggerStep,
          };
        }
      }
    }
  }

  // Cek buku umum (ply sebelum terakhir -> san terakhir)
  const prevKey = sanHistory.slice(0, -1).join(' ');
  const lastSan = sanHistory[lastIdx];
  const genList = GENERAL_GM_OPENING_BOOK[prevKey];
  if (genList) {
    const found = genList.find((item) => item.san === lastSan);
    if (found) return { ...found, isGeneralBook: true };
  }

  return null;
}
