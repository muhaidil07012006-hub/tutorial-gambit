import { Chess } from 'chess.js';
import { PIECE_NAMES_ID, PIECE_VALUES, PHASE_FORMULAS, GAMBITS } from '../data/gambits.js';
import { getExactBookMoveExplanation } from './gambitDetector.js';

const CENTER_SQUARES = new Set(['d4', 'd5', 'e4', 'e5']);
const EXTENDED_CENTER = new Set(['c3', 'd3', 'e3', 'f3', 'c4', 'f4', 'c5', 'f5', 'c6', 'd6', 'e6', 'f6']);

/**
 * Mengubah UCI (e2e4 / e7e8q) menjadi SAN yang mudah dibaca berdasarkan FEN.
 */
export function uciToSan(fen, uci) {
  if (!uci || uci.length < 4) return null;
  try {
    const tmp = new Chess(fen);
    const mv = tmp.move({
      from: uci.slice(0, 2),
      to: uci.slice(2, 4),
      promotion: uci[4] || undefined,
    });
    return mv ? mv.san : null;
  } catch {
    return null;
  }
}

/**
 * Menghitung fase permainan (opening / middlegame / endgame) serta rincian posisi untuk panel edukasi.
 */
export function analyzePositionBreakdown(chess) {
  const board = chess.board();
  let whiteMat = 0;
  let blackMat = 0;
  let whiteQueens = 0;
  let blackQueens = 0;
  let whiteMinorsMajors = 0;
  let blackMinorsMajors = 0;
  let whiteDeveloped = 0;
  let blackDeveloped = 0;
  let whiteCenter = 0;
  let blackCenter = 0;
  let wKingSq = null;
  let bKingSq = null;

  const capturedByWhite = [];
  const capturedByBlack = [];
  const startCounts = { p: 8, n: 2, b: 2, r: 2, q: 1 };
  const curW = { p: 0, n: 0, b: 0, r: 0, q: 0 };
  const curB = { p: 0, n: 0, b: 0, r: 0, q: 0 };

  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const sq = board[r][f];
      if (!sq) continue;
      const val = PIECE_VALUES[sq.type] || 0;
      const sqName = String.fromCharCode(97 + f) + (8 - r);

      if (sq.color === 'w') {
        if (curW[sq.type] !== undefined) curW[sq.type]++;
        whiteMat += val;
        if (sq.type === 'q') whiteQueens++;
        if (sq.type !== 'p' && sq.type !== 'k') whiteMinorsMajors += val;
        if ((sq.type === 'n' || sq.type === 'b') && r < 7) whiteDeveloped++;
        if (sq.type === 'k') wKingSq = { r, f, sqName };
        if (CENTER_SQUARES.has(sqName)) whiteCenter += 2;
        else if (EXTENDED_CENTER.has(sqName)) whiteCenter += 1;
      } else {
        if (curB[sq.type] !== undefined) curB[sq.type]++;
        blackMat += val;
        if (sq.type === 'q') blackQueens++;
        if (sq.type !== 'p' && sq.type !== 'k') blackMinorsMajors += val;
        if ((sq.type === 'n' || sq.type === 'b') && r > 0) blackDeveloped++;
        if (sq.type === 'k') bKingSq = { r, f, sqName };
        if (CENTER_SQUARES.has(sqName)) blackCenter += 2;
        else if (EXTENDED_CENTER.has(sqName)) blackCenter += 1;
      }
    }
  }

  for (const pt of ['q', 'r', 'b', 'n', 'p']) {
    for (let i = 0; i < Math.max(0, startCounts[pt] - curB[pt]); i++) capturedByWhite.push(pt);
    for (let i = 0; i < Math.max(0, startCounts[pt] - curW[pt]); i++) capturedByBlack.push(pt);
  }

  const ply = chess.history().length;
  const totalNonPawn = whiteMinorsMajors + blackMinorsMajors;

  let phaseId = 'middlegame';
  if (totalNonPawn <= 24 || (whiteQueens === 0 && blackQueens === 0 && totalNonPawn <= 30)) {
    phaseId = 'endgame';
  } else if (ply <= 16 && (whiteDeveloped < 4 || blackDeveloped < 4)) {
    phaseId = 'opening';
  }

  const whiteKingCastled = wKingSq && wKingSq.r === 7 && (wKingSq.f >= 6 || wKingSq.f <= 2);
  const blackKingCastled = bKingSq && bKingSq.r === 0 && (bKingSq.f >= 6 || bKingSq.f <= 2);

  return {
    phaseId,
    phaseInfo: PHASE_FORMULAS[phaseId],
    whiteMat,
    blackMat,
    materialDiff: whiteMat - blackMat,
    whiteDeveloped,
    blackDeveloped,
    whiteCenter,
    blackCenter,
    whiteKingCastled: Boolean(whiteKingCastled),
    blackKingCastled: Boolean(blackKingCastled),
    capturedByWhite,
    capturedByBlack,
  };
}

/**
 * Memeriksa apakah buah di petak `sq` menyerang beberapa perwira lawan bernilai (deteksi Garpu / Fork).
 */
function detectForkTargets(chessAfter, movedSq, moverColor) {
  const enemyColor = moverColor === 'w' ? 'b' : 'w';
  const piece = chessAfter.get(movedSq);
  if (!piece) return [];

  // Gunakan chess.js attackers pada petak lawan untuk mengecek target bernilai yang diserang buah ini
  // Kita simulasi giliran moverColor dari posisi after jika perlu, atau pakai aturan jangkauan cepat:
  const fenParts = chessAfter.fen().split(' ');
  fenParts[1] = moverColor;
  fenParts[3] = '-'; // clear ep
  let testChess;
  try {
    testChess = new Chess(fenParts.join(' '));
  } catch {
    return [];
  }

  const attacksFromSq = testChess.moves({ square: movedSq, verbose: true });
  const targets = [];
  const seen = new Set();
  for (const mv of attacksFromSq) {
    if (mv.captured && !seen.has(mv.to)) {
      const targetPiece = chessAfter.get(mv.to);
      if (targetPiece && targetPiece.color === enemyColor) {
        const tVal = targetPiece.type === 'k' ? 10 : PIECE_VALUES[targetPiece.type];
        const mVal = PIECE_VALUES[piece.type];
        if (tVal >= 3 || tVal > mVal) {
          seen.add(mv.to);
          targets.push({ sq: mv.to, type: targetPiece.type, value: tVal });
        }
      }
    }
  }
  return targets;
}

/**
 * Mengecek apakah pion yang digerakkan adalah pion bebas (passed pawn).
 */
function isPassedPawn(chessAfter, sq, color) {
  const file = sq.charCodeAt(0) - 97;
  const rank = parseInt(sq[1], 10);
  const enemyColor = color === 'w' ? 'b' : 'w';
  const board = chessAfter.board();

  for (let r = 0; r < 8; r++) {
    const boardRank = 8 - r;
    const isAhead = color === 'w' ? boardRank > rank : boardRank < rank;
    if (!isAhead) continue;
    for (let f = Math.max(0, file - 1); f <= Math.min(7, file + 1); f++) {
      const cell = board[r][f];
      if (cell && cell.color === enemyColor && cell.type === 'p') {
        return false;
      }
    }
  }
  return true;
}

/**
 * Mengecek apakah Benteng berada di lajur terbuka (tidak ada pion sama sekali) atau semi-terbuka.
 */
function checkRookFileStatus(chessAfter, sq, color) {
  const fileIdx = sq.charCodeAt(0) - 97;
  const board = chessAfter.board();
  let ownPawns = 0;
  let enemyPawns = 0;
  for (let r = 0; r < 8; r++) {
    const cell = board[r][fileIdx];
    if (cell && cell.type === 'p') {
      if (cell.color === color) ownPawns++;
      else enemyPawns++;
    }
  }
  if (ownPawns === 0 && enemyPawns === 0) return 'open';
  if (ownPawns === 0 && enemyPawns > 0) return 'semi-open';
  return 'closed';
}

/**
 * Menilai kualitas langkah pemain berdasarkan selisih evaluasi engine (centipawn loss).
 */
export function gradePlayerMove({
  scoreBeforeWhiteCp,
  scoreAfterWhiteCp,
  playerColor,
  isBookMove,
  bestMoveSan,
  playedSan,
}) {
  if (isBookMove) {
    return {
      code: 'book',
      label: 'Langkah Buku GM',
      badgeColor: 'gold',
      cpLoss: 0,
      summary: 'Sempurna! Ini sesuai teori pembukaan Grandmaster.',
    };
  }

  if (scoreBeforeWhiteCp === null || scoreAfterWhiteCp === null) {
    return {
      code: 'good',
      label: 'Langkah Valid',
      badgeColor: 'emerald',
      cpLoss: 0,
      summary: 'Langkah yang solid.',
    };
  }

  const sign = playerColor === 'w' ? 1 : -1;
  const beforePov = scoreBeforeWhiteCp * sign;
  const afterPov = scoreAfterWhiteCp * sign;
  const cpLoss = Math.max(0, Math.round(beforePov - afterPov));

  if (bestMoveSan && playedSan === bestMoveSan) {
    return {
      code: 'best',
      label: 'Langkah Terbaik GM!',
      badgeColor: 'emerald',
      cpLoss: 0,
      summary: 'Tepat sekali! Kamu menemukan langkah #1 pilihan engine Grandmaster.',
    };
  }
  if (cpLoss <= 25) {
    return {
      code: 'excellent',
      label: 'Sangat Bagus (!)',
      badgeColor: 'emerald',
      cpLoss,
      summary: 'Langkah sangat akurat dan menjaga keunggulan/keseimbangan posisimu.',
    };
  }
  if (cpLoss <= 65) {
    return {
      code: 'good',
      label: 'Bagus',
      badgeColor: 'sky',
      cpLoss,
      summary: 'Langkah yang cukup baik dan masih sangat bisa dimainkan.',
    };
  }
  if (cpLoss <= 135) {
    return {
      code: 'inaccuracy',
      label: 'Kurang Tepat (?!)',
      badgeColor: 'amber',
      cpLoss,
      summary: bestMoveSan
        ? `Sedikit kurang presisi (turun ~${(cpLoss / 100).toFixed(1)} pion). Saran GM lebih kuat: ${bestMoveSan}.`
        : 'Sedikit kurang presisi; ada pilihan yang lebih aktif.',
    };
  }
  if (cpLoss <= 260) {
    return {
      code: 'mistake',
      label: 'Kesalahan (?)',
      badgeColor: 'orange',
      cpLoss,
      summary: bestMoveSan
        ? `Langkah ini memberi lawan peluang besar (turun ~${(cpLoss / 100).toFixed(1)} pion). GM merekomendasikan ${bestMoveSan}.`
        : 'Kesalahan taktis/posisional yang memberi lawan inisiatif.',
    };
  }
  return {
    code: 'blunder',
    label: 'Blunder (??)',
    badgeColor: 'rose',
    cpLoss,
    summary: bestMoveSan
      ? `Awas Blunder! Posisi merosot ~${(cpLoss / 100).toFixed(1)} pion. Seharusnya mainkan ${bestMoveSan} untuk menjaga posisi!`
      : 'Awas Blunder! Perwira atau keamanan Rajamu dalam bahaya serius.',
  };
}

/**
 * Mencari 1-2 langkah lanjutan dari buku Gambit untuk memberi antisipasi & cara mengatasinya secara akurat.
 */
function findBookLookahead(sanHistoryAfter, preferredGambitId = null, preferredLineId = null) {
  if (!sanHistoryAfter || sanHistoryAfter.length === 0) return null;
  const ply = sanHistoryAfter.length;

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
      if (ply < line.moves.length) {
        const match = sanHistoryAfter.every((san, idx) => line.moves[idx].san === san);
        if (match) {
          return {
            gambit,
            line,
            next1: line.moves[ply] || null,
            next2: line.moves[ply + 1] || null,
          };
        }
      }
    }
  }
  return null;
}

/**
 * Menganalisis secara nyata: (1) Antisipasi pergerakan lawan berikutnya (ancaman / rencana lawan),
 * dan (2) Cara mengatasi antisipasi tersebut (langkah balasan konkret + alasannya),
 * baik dari Buku Gambit maupun analisis papan langsung (Opening -> Middlegame -> Endgame)!
 */
export function buildAnticipationGuide({
  chessAfter,
  moveObj,
  sanHistoryAfter,
  isGmMove,
  preferredGambitId = null,
  preferredLineId = null,
  engineBestReplySan = null,
}) {
  if (chessAfter.isGameOver()) return null;

  const fenAfter = chessAfter.fen();
  const moverColor = moveObj.color; // warna yang baru saja melangkah
  const moverSide = moverColor === 'w' ? 'Putih' : 'Hitam';
  const nextColor = chessAfter.turn(); // warna yang sekarang giliran melangkah
  const nextSide = nextColor === 'w' ? 'Putih' : 'Hitam';

  const legalMovesNext = chessAfter.moves({ verbose: true });
  if (legalMovesNext.length === 0) return null;

  // --- A. CEK ANCAMAN LANGSUNG DARI LANGKAH YANG BARU SAJA TERJADI ---
  // (Apa yang terjadi jika giliran lawan tidak merespons ancaman kita?)
  const immediateThreats = [];
  if (chessAfter.isCheck()) {
    immediateThreats.push({
      type: 'check',
      text: `${moverSide} sedang memberi SKAK langsung ke Raja ${nextSide}!`,
      arrow: { from: moveObj.to, to: moveObj.to, color: 'red' },
    });
  } else {
    // Simulasi jika moverColor boleh jalan lagi untuk mendeteksi ancaman nyata (makan gratis / skakmat)
    const fenSwap = fenAfter.split(' ');
    fenSwap[1] = moverColor;
    fenSwap[3] = '-';
    try {
      const threatSim = new Chess(fenSwap.join(' '));
      const moverFollowUps = threatSim.moves({ verbose: true });
      let bestThreat = null;
      let bestThreatScore = 0;

      for (const fm of moverFollowUps) {
        const tAfter = new Chess(fenSwap.join(' '));
        tAfter.move(fm);
        let sc = 0;
        let reason = '';
        if (tAfter.isCheckmate()) {
          sc = 1000;
          reason = `mengancam SKAKMAT langsung lewat ${PIECE_NAMES_ID[fm.piece]} ke ${fm.to} (${fm.san})`;
        } else if (fm.captured) {
          const capVal = PIECE_VALUES[fm.captured] || 1;
          const myVal = PIECE_VALUES[fm.piece] || 1;
          const isDefended = threatSim.isAttacked(fm.to, nextColor);
          if (!isDefended || capVal > myVal) {
            sc = capVal * 15 - (isDefended ? myVal * 8 : 0) + (fm.from === moveObj.to ? 10 : 0);
            reason = `mengancam ${PIECE_NAMES_ID[fm.piece]} makan ${PIECE_NAMES_ID[fm.captured]} di ${fm.to} (${
              !isDefended ? 'belum dijaga' : 'bernilai lebih tinggi'
            })`;
          }
        }
        if (sc > bestThreatScore) {
          bestThreatScore = sc;
          bestThreat = { mv: fm, reason, score: sc };
        }
      }

      if (bestThreat && bestThreatScore >= 15) {
        immediateThreats.push({
          type: bestThreatScore >= 1000 ? 'mate' : 'capture',
          move: bestThreat.mv,
          text: `${moverSide} ${bestThreat.reason}`,
          arrow: { from: bestThreat.mv.from, to: bestThreat.mv.to, color: 'red' },
        });
      }
    } catch {
      // Abaikan jika posisi simulasi tidak valid (misal raja sedang skak)
    }
  }

  // --- B. JALUR BUKU GAMBIT (SANGAT AKURAT UNTUK PEMBUKAAN & GAMBIT) ---
  const bookAhead = findBookLookahead(sanHistoryAfter, preferredGambitId, preferredLineId);
  if (bookAhead && bookAhead.next1) {
    const tmp1 = new Chess(fenAfter);
    const mv1 = tmp1.move(bookAhead.next1.san);
    if (mv1) {
      const intro1 = buildPlainMoveIntro(mv1, tmp1);
      let mv2 = null;
      let intro2 = null;
      if (bookAhead.next2) {
        const tmp2 = new Chess(tmp1.fen());
        mv2 = tmp2.move(bookAhead.next2.san);
        if (mv2) intro2 = buildPlainMoveIntro(mv2, tmp2);
      }

      // Jika GM baru saja melangkah (sekarang giliran PEMAIN):
      // - Antisipasi = ancaman GM saat ini + rencana lanjutan GM (mv2)
      // - Cara mengatasi = langkah terbaik pemain sekarang (mv1)!
      if (isGmMove) {
        const threatPart = immediateThreats[0]
          ? `Awas! ${immediateThreats[0].text}. `
          : '';
        const followPart = intro2
          ? `Antisipasi berikutnya, ${intro2} (${mv2.san}) — ${bookAhead.next2.title}.`
          : `Antisipasi ${moverSide} akan terus menekan titik lemah dan menguasai pusat papan.`;

        const anticipationText = `${threatPart}${followPart}`;
        const counterText = `Cara mengatasinya: Siapkan ${intro1} (${mv1.san}). ${bookAhead.next1.explanation}`;
        const arrows = [{ from: mv1.from, to: mv1.to, color: 'green' }];
        if (immediateThreats[0]?.arrow && immediateThreats[0].arrow.from !== immediateThreats[0].arrow.to) {
          arrows.push(immediateThreats[0].arrow);
        } else if (mv2) {
          arrows.push({ from: mv2.from, to: mv2.to, color: 'red' });
        }

        return {
          anticipationText,
          counterText,
          spokenShort: `Antisipasi lawan: ${
            immediateThreats[0] ? immediateThreats[0].text : intro2 ? intro2 : `${moverSide} terus menekan pusat`
          }. Cara mengatasinya, siapkan ${intro1}.`,
          recommendedSan: mv1.san,
          arrows,
        };
      }

      // Jika PEMAIN baru saja melangkah (atau sedang Demo/Sandbox):
      // - Antisipasi = langkah balasan terbaik lawan berikutnya (mv1)!
      // - Cara mengatasi = langkah jawaban kita setelahnya (mv2)!
      const anticipationText = `Antisipasi lawan (${nextSide}) kemungkinan besar akan membalas dengan ${intro1} (${mv1.san}) — tujuannya: ${bookAhead.next1.title}.`;
      const counterText = intro2
        ? `Cara mengatasinya: Jika lawan benar ke ${mv1.to}, langsung balas dengan ${intro2} (${mv2.san})! ${bookAhead.next2.explanation}`
        : `Cara mengatasinya: Pertahankan koordinasi perwira, cepat rokade, dan jangan biarkan lawan mengambil alih inisiatif di pusat.`;

      const arrows = [{ from: mv1.from, to: mv1.to, color: 'red' }];
      if (mv2) arrows.push({ from: mv2.from, to: mv2.to, color: 'green' });

      return {
        anticipationText,
        counterText,
        spokenShort: `Antisipasi lawan bisa ${intro1}. ${
          intro2 ? `Cara mengatasinya, balas dengan ${intro2}.` : 'Siapkan pertahanan pusat dan rokade aman.'
        }`,
        recommendedSan: mv2 ? mv2.san : mv1.san,
        arrows,
      };
    }
  }

  // --- C. ANALISIS DINAMIS NYATA DI PAPAN (MIDDLEGAME / ENDGAME / DI LUAR BUKU) ---
  // Pilih langkah terbaik/terancam untuk pihak yang sedang giliran (nextColor)
  let bestReply = null;
  if (engineBestReplySan) {
    try {
      const t = new Chess(fenAfter);
      bestReply = t.move(engineBestReplySan);
    } catch {
      bestReply = null;
    }
  }

  if (!bestReply) {
    // Skor cepat heuristik untuk memilih langkah balasan paling logis
    let bestSc = -9999;
    for (const lm of legalMovesNext) {
      let sc = 0;
      const t = new Chess(fenAfter);
      t.move(lm);
      if (t.isCheckmate()) sc += 5000;
      else if (t.isCheck()) sc += 45;

      if (lm.captured) {
        const capVal = PIECE_VALUES[lm.captured] || 1;
        const myVal = PIECE_VALUES[lm.piece] || 1;
        sc += capVal * 30 - myVal * 8;
      }
      if (lm.flags.includes('k') || lm.flags.includes('q')) sc += 55;
      if (CENTER_SQUARES.has(lm.to)) sc += 22;
      if ((lm.piece === 'n' || lm.piece === 'b') && (lm.from[1] === '1' || lm.from[1] === '8')) {
        sc += 20;
      }
      // Bonus jika langkah ini menyelamatkan bidak yang sedang terancam!
      if (immediateThreats[0]?.move && lm.from === immediateThreats[0].move.to) {
        sc += 75;
      }
      // Bonus jika tidak pindah ke petak yang langsung dimakan bidak lebih murah
      if (t.isAttacked(lm.to, moverColor) && !t.isAttacked(lm.to, nextColor)) {
        sc -= (PIECE_VALUES[lm.piece] || 1) * 35;
      }
      if (sc > bestSc) {
        bestSc = sc;
        bestReply = lm;
      }
    }
  }

  const afterBestReply = new Chess(fenAfter);
  const executedBestReply = bestReply ? afterBestReply.move(bestReply) : null;
  const bestReplyIntro = executedBestReply
    ? buildPlainMoveIntro(executedBestReply, afterBestReply)
    : `${nextSide} memperkuat posisi`;

  // Cari 1 ancaman balasan lawan SETELAH bestReply (untuk antisipasi 1 langkah ke depan!)
  let followUpThreat = null;
  if (executedBestReply && !afterBestReply.isGameOver()) {
    const oppMoves = afterBestReply.moves({ verbose: true });
    let topOppSc = -999;
    for (const om of oppMoves) {
      let sc = 0;
      if (om.captured) sc += (PIECE_VALUES[om.captured] || 1) * 25 - (PIECE_VALUES[om.piece] || 1) * 6;
      if (om.san.includes('+')) sc += 30;
      if (CENTER_SQUARES.has(om.to)) sc += 15;
      if (om.flags.includes('k') || om.flags.includes('q')) sc += 25;
      if (sc > topOppSc) {
        topOppSc = sc;
        followUpThreat = om;
      }
    }
  }

  if (isGmMove) {
    // Giliran PEMAIN sekarang -> jelaskan ancaman GM & cara pemain mengatasinya!
    let anticipationText = '';
    if (chessAfter.isCheck()) {
      anticipationText = `Awas! ${moverSide} baru saja memberi SKAK ke Rajamu! Kamu WAJIB menyelamatkan Raja sekarang (geser Raja, tutup jalur skak, atau makan penyerangnya).`;
    } else if (immediateThreats[0]) {
      anticipationText = `Antisipasi bahaya langsung: ${immediateThreats[0].text}! Jangan abaikan ancaman ini di giliran sekarang.`;
    } else if (followUpThreat) {
      const fIntro = buildPlainMoveIntro(followUpThreat);
      anticipationText = `Antisipasi langkah berikutnya: ${fIntro} (${followUpThreat.san}) untuk menambah tekanan di papan.`;
    } else {
      anticipationText = `Antisipasi ${moverSide} akan mengaktifkan perwira ke tengah papan dan mencari bidakmu yang tidak terjaga.`;
    }

    let counterReason = 'menjaga keseimbangan posisi dan memperkuat pertahananmu';
    if (chessAfter.isCheck()) {
      counterReason = 'langsung keluar dari ancaman skak dengan aman';
    } else if (immediateThreats[0]?.move && executedBestReply?.from === immediateThreats[0].move.to) {
      counterReason = `menyelamatkan ${PIECE_NAMES_ID[executedBestReply.piece]} dari ancaman makan lawan`;
    } else if (executedBestReply?.captured) {
      counterReason = `membalas tekanan dengan merebut ${PIECE_NAMES_ID[executedBestReply.captured]} di ${executedBestReply.to}`;
    } else if (executedBestReply?.flags.includes('k') || executedBestReply?.flags.includes('q')) {
      counterReason = 'langsung mengamankan Raja dan menyambungkan Benteng';
    } else if (executedBestReply && CENTER_SQUARES.has(executedBestReply.to)) {
      counterReason = `mempertahankan kendali petak pusat ${executedBestReply.to}`;
    }

    const counterText = executedBestReply
      ? `Cara mengatasinya: Balas dengan ${bestReplyIntro} (${executedBestReply.san}) untuk ${counterReason}.`
      : `Cara mengatasinya: Lindungi bidak yang terancam, kuasai pusat, dan amankan Rajamu.`;

    const arrows = [];
    if (immediateThreats[0]?.arrow && immediateThreats[0].arrow.from !== immediateThreats[0].arrow.to) {
      arrows.push(immediateThreats[0].arrow);
    } else if (followUpThreat) {
      arrows.push({ from: followUpThreat.from, to: followUpThreat.to, color: 'red' });
    }
    if (executedBestReply) {
      arrows.push({ from: executedBestReply.from, to: executedBestReply.to, color: 'green' });
    }

    return {
      anticipationText,
      counterText,
      spokenShort: `Antisipasi lawan: ${
        chessAfter.isCheck()
          ? 'Rajamu sedang kena skak'
          : immediateThreats[0]
          ? immediateThreats[0].text
          : followUpThreat
          ? buildPlainMoveIntro(followUpThreat)
          : `${moverSide} siap menekan pusat`
      }. Cara mengatasinya, balas ${bestReplyIntro}.`,
      recommendedSan: executedBestReply?.san || null,
      arrows,
    };
  }

  // Giliran LAWAN (misal setelah user melangkah di Sandbox / Penasihat / Demo):
  const anticipationText = executedBestReply
    ? `Antisipasi pergerakan ${nextSide} berikutnya: lawan kemungkinan membalas ${bestReplyIntro} (${executedBestReply.san}) untuk ${
        executedBestReply.captured
          ? `memakan ${PIECE_NAMES_ID[executedBestReply.captured]} di ${executedBestReply.to}`
          : executedBestReply.san.includes('+')
          ? 'memberi skak dan merebut tempo'
          : 'menekan pusat dan mengaktifkan perwira'
      }.`
    : `Antisipasi ${nextSide} akan membalas mengembangkan perwira ke pusat.`;

  const counterText = followUpThreat
    ? `Cara mengatasinya: Jika lawan benar ke ${executedBestReply?.to || 'sana'}, siapkan balasan ${buildPlainMoveIntro(
        followUpThreat
      )} (${followUpThreat.san}) agar posisimu tetap aman dan aktif!`
    : `Cara mengatasinya: Jaga semua bidak agar tidak tergantung, amankan Raja dengan rokade, dan cari serangan balik di pusat.`;

  const arrows = [];
  if (executedBestReply) arrows.push({ from: executedBestReply.from, to: executedBestReply.to, color: 'red' });
  if (followUpThreat) arrows.push({ from: followUpThreat.from, to: followUpThreat.to, color: 'green' });

  return {
    anticipationText,
    counterText,
    spokenShort: `Antisipasi lawan bisa ${bestReplyIntro}. ${
      followUpThreat ? `Cara mengatasinya, siapkan ${buildPlainMoveIntro(followUpThreat)}.` : 'Jaga bidak dan amankan Raja.'
    }`,
    recommendedSan: followUpThreat?.san || null,
    arrows,
  };
}
/**
 * Membangun kalimat super jelas ala pelatih pemula:
 * "Putih gerak Pion ke d4", "Hitam gerak Kuda makan f7 (Skak!)", "Putih gerak Rokade Pendek", dll.
 */
export function buildPlainMoveIntro(moveObj, chessAfter = null) {
  const sideLabel = moveObj.color === 'w' ? 'Putih' : 'Hitam';
  const pieceName = PIECE_NAMES_ID[moveObj.piece] || 'Bidak';
  let core = '';

  if (moveObj.flags && moveObj.flags.includes('k')) {
    core = `${sideLabel} gerak Rokade Pendek`;
  } else if (moveObj.flags && moveObj.flags.includes('q')) {
    core = `${sideLabel} gerak Rokade Panjang`;
  } else if (moveObj.captured) {
    const capName = PIECE_NAMES_ID[moveObj.captured] || 'bidak';
    core = `${sideLabel} gerak ${pieceName} makan ${capName} di ${moveObj.to}`;
  } else {
    core = `${sideLabel} gerak ${pieceName} ke ${moveObj.to}`;
  }

  if (moveObj.promotion) {
    const promoName = PIECE_NAMES_ID[moveObj.promotion] || 'Menteri';
    core += ` promosi jadi ${promoName}`;
  }

  if (chessAfter?.isCheckmate()) core += ' (SKAKMAT!)';
  else if (chessAfter?.isCheck()) core += ' (Skak!)';

  return core;
}

/**
 * Menghasilkan penjelasan Grandmaster lengkap dalam bahasa Indonesia untuk SETIAP langkah
 * (baik langkah GM saat mengkonter maupun langkah pemain).
 */
export function explainMove({
  moveObj,
  fenBefore,
  fenAfter,
  sanHistoryAfter,
  isGmMove,
  bookOverride = null,
  preferredGambitId = null,
  preferredLineId = null,
  quality = null,
  gambitDetection = null,
}) {
  const chessAfter = new Chess(fenAfter);
  const breakdown = analyzePositionBreakdown(chessAfter);
  const moverLabel = moveObj.color === 'w' ? 'Putih' : 'Hitam';
  const pieceName = PIECE_NAMES_ID[moveObj.piece] || 'Perwira';
  const plainIntro = buildPlainMoveIntro(moveObj, chessAfter);
  const moveLabel = `${plainIntro} (${moveObj.san})`;

  // 1. Cek jika ada penjelasan buku kurasi (dari Gambit Book / Opening Book)
  const bookInfo =
    bookOverride ||
    getExactBookMoveExplanation(sanHistoryAfter, preferredGambitId, preferredLineId);

  const tactics = [];
  const arrows = [];

  if (chessAfter.isCheckmate()) {
    tactics.push('SKAKMAT!');
    const purpose = `${plainIntro}. Mengunci semua petak kabur Raja lawan dan langsung mengakhiri permainan dengan SKAKMAT!`;
    return {
      headline: isGmMove ? `Skakmat oleh Grandmaster (${moveObj.san})` : `SKAKMAT! Kamu Menang (${moveObj.san})`,
      moveLabel,
      plainIntro,
      san: moveObj.san,
      isGmMove,
      purpose,
      spokenSummary: purpose,
      gmLesson: isGmMove
        ? 'Evaluasi kembali fase pembukaan/tengah tadi untuk melihat di mana pertahanan Raja mulai terbuka.'
        : 'Luar biasa! Kamu berhasil menyelesaikan permainan sampai tuntas dengan skakmat!',
      tactics,
      arrows: [{ from: moveObj.from, to: moveObj.to, color: 'red' }],
      quality,
      tag: 'brilliant',
      phaseId: breakdown.phaseId,
    };
  }

  if (bookInfo) {
    if (bookInfo.tag === 'gambit' || bookInfo.isGambitTriggerStep) tactics.push('Gambit');
    if (bookInfo.tag === 'counter') tactics.push('Konter GM');
    if (bookInfo.tag === 'trap') tactics.push('Jebakan');
    if (chessAfter.isCheck()) tactics.push('Skak (+)');

    const extraGambitNote =
      bookInfo.isGambitTriggerStep && bookInfo.gambit
        ? ` Gambit terdeteksi: ${bookInfo.gambit.name}!`
        : '';

    const purpose = `${plainIntro}. ${bookInfo.explanation}${extraGambitNote}`;
    const anticipation = buildAnticipationGuide({
      chessAfter,
      moveObj,
      sanHistoryAfter,
      isGmMove,
      preferredGambitId,
      preferredLineId,
    });

    return {
      headline: bookInfo.title || `${isGmMove ? 'Konter GM' : 'Langkah Buku'}: ${moveObj.san}`,
      moveLabel,
      plainIntro,
      san: moveObj.san,
      isGmMove,
      purpose,
      anticipation,
      spokenSummary: anticipation
        ? `${purpose} ${anticipation.spokenShort}`
        : purpose,
      gmLesson:
        bookInfo.gambit?.coreIdea ||
        (breakdown.phaseId === 'opening'
          ? 'Di pembukaan, utamakan kontrol pusat, pengembangan perwira cepat, dan keamanan Raja.'
          : 'Pertahankan koordinasi perwira dan selalu periksa ancaman balik lawan.'),
      tactics: tactics.length > 0 ? tactics : ['Teori GM'],
      arrows:
        bookInfo.arrows && bookInfo.arrows.length > 0
          ? bookInfo.arrows
          : [{ from: moveObj.from, to: moveObj.to, color: isGmMove ? 'green' : 'gold' }],
      quality,
      tag: bookInfo.tag || (isGmMove ? 'counter' : 'development'),
      phaseId: breakdown.phaseId,
    };
  }

  // 2. Penjelasan Dinamis Berbasis Analisis Papan Nyata (Middlegame / Endgame / Di Luar Buku)
  const reasons = [];
  let headline = isGmMove ? `Langkah Konter GM: ${moveObj.san}` : `Langkahmu: ${moveObj.san}`;
  let gmLesson = '';

  // Skak
  if (chessAfter.isCheck()) {
    tactics.push('Skak (+)');
    reasons.push(
      `memberi SKAK langsung kepada Raja lawan, memaksa lawan bereaksi dan mengambil alih tempo permainan`
    );
    headline = isGmMove ? `Serangan Skak GM: ${moveObj.san}` : `Skak ke Raja Lawan: ${moveObj.san}`;
  }

  // Promosi pion
  if (moveObj.promotion) {
    const promoName = PIECE_NAMES_ID[moveObj.promotion] || 'Menteri';
    tactics.push('Promosi!');
    reasons.push(`mempromosikan Pion menjadi ${promoName} baru yang memberi keunggulan materi masif`);
    headline = `Promosi Pion ke ${promoName}! (${moveObj.san})`;
  }

  // Rokade
  if (moveObj.flags.includes('k') || moveObj.flags.includes('q')) {
    const sideStr = moveObj.flags.includes('k') ? 'Rokade Pendek (O-O)' : 'Rokade Panjang (O-O-O)';
    tactics.push('Rokade');
    reasons.push(
      `melakukan ${sideStr} untuk memindahkan Raja ke benteng yang aman sekaligus mengaktifkan Benteng menuju lajur tengah`
    );
    headline = `${sideStr}: Amankan Raja!`;
    gmLesson = 'Rumus GM: Selalu usahakan rokade dalam 10 langkah pertama sebelum pusat papan terbuka lebar.';
  }

  // Makan perwira
  if (moveObj.captured) {
    const capName = PIECE_NAMES_ID[moveObj.captured] || 'perwira';
    const capVal = PIECE_VALUES[moveObj.captured] || 1;
    const myVal = PIECE_VALUES[moveObj.piece] || 1;
    tactics.push(`Makan ${capName}`);

    if (capVal > myVal) {
      reasons.push(
        `memakan ${capName} lawan (bernilai ${capVal}) menggunakan ${pieceName} (bernilai ${myVal}) untuk meraih keunggulan materi bersih`
      );
      headline = isGmMove ? `GM Memenangkan Materi: ${moveObj.san}` : `Menang Materi: ${moveObj.san}`;
    } else if (capVal === myVal) {
      reasons.push(
        `menukar ${capName} di petak ${moveObj.to} untuk menyederhanakan posisi dan mengurangi daya serang lawan`
      );
    } else {
      reasons.push(
        `merebut ${capName} di ${moveObj.to} demi menghancurkan pertahanan lawan atau memulai kombinasi taktis`
      );
    }
  }

  // Cek Garpu (Fork)
  const forkTargets = detectForkTargets(chessAfter, moveObj.to, moveObj.color);
  if (forkTargets.length >= 2) {
    const targetDesc = forkTargets
      .slice(0, 2)
      .map((t) => `${PIECE_NAMES_ID[t.type]} di ${t.sq}`)
      .join(' dan ');
    tactics.push('Garpu (Fork)!');
    reasons.push(`menciptakan serangan ganda (Garpu/Fork) terhadap ${targetDesc} secara bersamaan`);
    if (!chessAfter.isCheck()) {
      headline = isGmMove ? `Taktik Garpu GM: ${moveObj.san}` : `Taktik Garpu (Fork)! ${moveObj.san}`;
    }
    forkTargets.slice(0, 2).forEach((t) => {
      arrows.push({ from: moveObj.to, to: t.sq, color: 'red' });
    });
  } else if (forkTargets.length === 1 && !moveObj.captured) {
    const t = forkTargets[0];
    tactics.push(`Ancam ${PIECE_NAMES_ID[t.type]}`);
    reasons.push(`langsung mengancam ${PIECE_NAMES_ID[t.type]} lawan di ${t.sq} untuk merebut inisiatif`);
    arrows.push({ from: moveObj.to, to: t.sq, color: isGmMove ? 'red' : 'gold' });
  }

  // Penguasaan pusat
  if (CENTER_SQUARES.has(moveObj.to)) {
    tactics.push('Kontrol Pusat');
    reasons.push(`menempati petak pusat vital ${moveObj.to} untuk memperluas ruang gerak seluruh perwira`);
  }

  // Perkembangan perwira minor di Opening
  const isHomeRank =
    (moveObj.color === 'w' && moveObj.from[1] === '1') ||
    (moveObj.color === 'b' && moveObj.from[1] === '8');
  if ((moveObj.piece === 'n' || moveObj.piece === 'b') && isHomeRank && breakdown.phaseId === 'opening') {
    tactics.push('Perkembangan');
    reasons.push(`mengeluarkan ${pieceName} dari baris awal agar segera aktif bertarung dan mendekatkan rokade`);
    if (headline.startsWith('Langkah')) {
      headline = `Mengembangkan ${pieceName} ke ${moveObj.to}`;
    }
  }

  // Benteng ke lajur terbuka
  if (moveObj.piece === 'r') {
    const fileStatus = checkRookFileStatus(chessAfter, moveObj.to, moveObj.color);
    if (fileStatus === 'open') {
      tactics.push('Lajur Terbuka');
      reasons.push(`menempatkan Benteng di lajur terbuka "${moveObj.to[0]}" agar bisa menyusup ke baris belakang lawan`);
      gmLesson = 'Rumus GM: Benteng paling kuat saat diletakkan di lajur terbuka (tanpa pion) atau baris ke-7!';
    } else if (fileStatus === 'semi-open') {
      tactics.push('Lajur Semi-Terbuka');
      reasons.push(`mengaktifkan Benteng di lajur semi-terbuka "${moveObj.to[0]}" untuk menekan pion target lawan`);
    }
  }

  // Pion bebas di Endgame / Middlegame
  if (moveObj.piece === 'p' && isPassedPawn(chessAfter, moveObj.to, moveObj.color)) {
    const rankNum = parseInt(moveObj.to[1], 10);
    const farEnough = moveObj.color === 'w' ? rankNum >= 5 : rankNum <= 4;
    if (farEnough) {
      tactics.push('Pion Bebas!');
      reasons.push(`mendorong Pion Bebas (Passed Pawn) di ${moveObj.to} semakin dekat ke petak promosi`);
      gmLesson = 'Rumus Endgame GM: "Pion bebas harus didorong!" — ikat perwira lawan menjaganya lalu serang sisi lain.';
    }
  }

  // Aktivasi Raja di Endgame
  if (moveObj.piece === 'k' && breakdown.phaseId === 'endgame' && !moveObj.flags.includes('k') && !moveObj.flags.includes('q')) {
    tactics.push('Raja Aktif');
    reasons.push(`mengaktifkan Raja menuju pusat papan — di permainan akhir, Raja menjadi perwira penyerang yang sangat kuat`);
    gmLesson = 'Rumus Endgame GM: Jangan sembunyikan Raja di pojok saat endgame; bawa ke pusat untuk membantu pion promosi!';
  }

  // Fallback strategis jika langkahnya tenang/posisional
  if (reasons.length === 0) {
    if (moveObj.piece === 'p') {
      reasons.push(`memperbaiki struktur pion, mengambil ruang di petak ${moveObj.to}, dan membatasi pergerakan perwira lawan`);
    } else {
      reasons.push(`memperbaiki koordinasi ${pieceName} ke petak lebih aktif (${moveObj.to}) untuk menyiapkan rencana serangan/pertahanan berikutnya`);
    }
  }

  if (arrows.length === 0) {
    arrows.push({ from: moveObj.from, to: moveObj.to, color: isGmMove ? 'green' : 'gold' });
  }

  // Pelajaran GM kontekstual berdasarkan fase permainan & gambit aktif
  if (!gmLesson) {
    if (gambitDetection?.isGambitActive) {
      gmLesson = `Rencana ${gambitDetection.gambit.name} (${breakdown.phaseInfo.badge}): ${
        gambitDetection.gambit.phases[breakdown.phaseId]
      }`;
    } else if (breakdown.phaseId === 'opening') {
      gmLesson = 'Rumus Opening GM: Kuasai pusat (e4/d4/e5/d5), keluarkan Kuda & Gajah cepat, lalu segera Rokade.';
    } else if (breakdown.phaseId === 'middlegame') {
      gmLesson = 'Rumus Middlegame GM: Cari petak lemah lawan, hubungkan kedua Benteng, dan selalu periksa 3 hal sebelum melangkah: Skak, Makan, Ancaman!';
    } else {
      gmLesson = 'Rumus Endgame GM: Aktifkan Raja ke pusat, dorong Pion Bebas, dan letakkan Benteng di belakang pion bebas.';
    }
  }

  const purposeText = `${plainIntro}. Tujuannya untuk ${reasons.join(', serta ')}.`;
  const anticipation = buildAnticipationGuide({
    chessAfter,
    moveObj,
    sanHistoryAfter,
    isGmMove,
    preferredGambitId,
    preferredLineId,
  });

  return {
    headline,
    moveLabel,
    plainIntro,
    san: moveObj.san,
    isGmMove,
    purpose: purposeText,
    anticipation,
    spokenSummary: anticipation
      ? `${purposeText} ${anticipation.spokenShort}`
      : purposeText,
    gmLesson,
    tactics: tactics.length > 0 ? tactics : [breakdown.phaseInfo.badge],
    arrows,
    quality,
    tag: isGmMove ? 'counter' : quality?.code === 'blunder' ? 'trap' : 'development',
    phaseId: breakdown.phaseId,
  };
}
