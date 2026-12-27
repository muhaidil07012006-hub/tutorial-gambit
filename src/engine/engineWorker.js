// Grandmaster Pure-JS 0x88 Chess Engine (Web Worker)
// Fitur: PeSTO Tapered Eval, Zobrist Transposition Table, Iterative Deepening,
// Alpha-Beta, Quiescence Search, MVV-LVA, Killer Moves, Null-Move Pruning, Endgame Mop-Up.

const EMPTY = 0;
const WP = 1, WN = 2, WB = 3, WR = 4, WQ = 5, WK = 6;
const BP = 9, BN = 10, BB = 11, BR = 12, BQ = 13, BK = 14;

const WHITE = 0;
const BLACK = 8;

const MATE_SCORE = 30000;
const INF = 50000;

// PeSTO Middlegame & Endgame material values
const MG_VALUE = [0, 82, 337, 365, 477, 1025, 0];
const EG_VALUE = [0, 94, 281, 297, 512, 936, 0];
const PHASE_WEIGHT = [0, 0, 1, 1, 2, 4, 0];

// PeSTO Piece-Square Tables (from White's perspective: rank 8 index 0..7 down to rank 1 index 56..63)
const MG_PST = {
  1: [
      0,   0,   0,   0,   0,   0,  0,   0,
     98, 134,  61,  95,  68, 126, 34, -11,
     -6,   7,  26,  31,  65,  56, 25, -20,
    -14,  13,   6,  21,  23,  12, 17, -23,
    -27,  -2,  -5,  12,  17,   6, 10, -25,
    -26,  -4,  -4, -10,   3,   3, 33, -12,
    -35,  -1, -20, -23, -15,  24, 38, -22,
      0,   0,   0,   0,   0,   0,  0,   0,
  ],
  2: [
    -167, -89, -34, -49,  61, -97, -15, -107,
     -73, -41,  72,  36,  23,  62,   7,  -17,
     -47,  60,  37,  65,  84, 129,  73,   44,
      -9,  17,  19,  53,  37,  69,  18,   22,
     -13,   4,  16,  13,  28,  19,  21,   -8,
     -23,  -9,  12,  10,  19,  17,  25,  -16,
     -29, -53, -12,  -3,  -1,  18, -14,  -19,
    -105, -21, -58, -33, -17, -28, -19,  -23,
  ],
  3: [
    -29,   4, -82, -37, -25, -42,   7,  -8,
    -26,  16, -18, -13,  30,  59,  18, -47,
    -16,  37,  43,  40,  35,  50,  37,  -2,
     -4,   5,  19,  50,  37,  37,   7,  -2,
     -6,  13,  13,  26,  34,  12,  10,   4,
      0,  15,  15,  15,  14,  27,  18,  10,
      4,  15,  16,   0,   7,  21,  33,   1,
    -33,  -3, -14, -21, -13, -12, -39, -21,
  ],
  4: [
     32,  42,  32,  51, 63,  9,  31,  43,
     27,  32,  58,  62, 80, 67,  26,  44,
     -5,  19,  26,  36, 17, 45,  61,  16,
    -24, -11,   7,  26, 24, 35,  -8, -20,
    -36, -26, -12,  -1,  9, -7,   6, -23,
    -45, -25, -16, -17,  3,  0,  -5, -33,
    -44, -16, -20,  -9, -1, 11,  -6, -71,
    -19, -13,   1,  17, 16,  7, -37, -26,
  ],
  5: [
    -28,   0,  29,  12,  59,  44,  43,  45,
    -24, -39,  -5,   1, -16,  57,  28,  54,
    -13, -17,   7,   8,  29,  56,  47,  57,
    -27, -27, -16, -16,  -1,  17,  -2,   1,
     -9, -26,  -9, -10,  -2,  -4,   3,  -3,
    -14,   2, -11,  -2,  -5,   2,  14,   5,
    -35,  -8,  11,   2,   8,  15,  -3,   1,
     -1, -18,  -9,  10, -15, -25, -31, -50,
  ],
  6: [
    -65,  23,  16, -15, -56, -34,   2,  13,
     29,  -1, -20,  -7,  -8,  -4, -38, -29,
     -9,  24,   2, -16, -20,   6,  22, -22,
    -17, -20, -12, -27, -30, -25, -14, -36,
    -49,  -1, -27, -39, -46, -44, -33, -51,
    -14, -14, -22, -46, -44, -30, -15, -27,
      1,   7,  -8, -64, -43, -16,   9,   8,
    -15,  36,  12, -54,   8, -28,  24,  14,
  ],
};

const EG_PST = {
  1: [
      0,   0,   0,   0,   0,   0,   0,   0,
    178, 173, 158, 134, 147, 132, 165, 187,
     94, 100,  85,  67,  56,  53,  82,  84,
     32,  24,  13,   5,  -2,   4,  17,  17,
     13,   9,  -3,  -7,  -7,  -8,   3,  -1,
      4,   7,  -6,   1,   0,  -5,  -1,  -8,
     13,   8,   8,  10,  13,   0,   2,  -7,
      0,   0,   0,   0,   0,   0,   0,   0,
  ],
  2: [
    -58, -38, -13, -28, -31, -27, -63, -99,
    -25,  -8, -25,  -2,  -9, -25, -24, -52,
    -24, -20,  10,   9,  -1,  -9, -19, -41,
    -17,   3,  22,  22,  22,  11,   8, -18,
    -18,  -6,  16,  25,  16,  17,   4, -18,
    -23,  -3,  -1,  15,  10,  -3, -20, -22,
    -42, -20, -10,  -5,  -2, -20, -23, -44,
    -29, -51, -23, -15, -22, -18, -50, -64,
  ],
  3: [
    -14, -21, -11,  -8, -7,  -9, -17, -24,
     -8,  -4,   7, -12, -3, -13,  -4, -14,
      2,  -8,   0,  -1, -2,   6,   0,   4,
     -3,   9,  12,   9, 14,  10,   3,   2,
     -6,   3,  13,  19,  7,  10,  -3,  -9,
    -12,  -3,   8,  10, 13,   3,  -7, -15,
    -14, -18,  -7,  -1,  4,  -9, -15, -27,
    -23,  -9, -23,  -5, -9, -16,  -5, -17,
  ],
  4: [
    13, 10, 18, 15, 12,  12,   8,   5,
    11, 13, 13, 11, -3,   3,   8,   3,
     7,  7,  7,  5,  4,  -3,  -5,  -3,
     4,  3, 13,  1,  2,   1,  -1,   2,
     3,  5,  8,  4, -5,  -6,  -8, -11,
    -4,  0, -5, -1, -7, -12,  -8, -16,
    -6, -6,  0,  2, -9,  -9, -11,  -3,
    -9,  2,  3, -1, -5, -13,   4, -20,
  ],
  5: [
     -9,  22,  22,  27,  27,  19,  10,  20,
    -17,  20,  32,  41,  58,  25,  30,   0,
    -20,   6,   9,  49,  47,  35,  19,   9,
      3,  22,  24,  45,  57,  40,  57,  36,
    -18,  28,  19,  47,  31,  34,  39,  23,
    -16, -27,  15,   6,   9,  17,  10,   5,
    -22, -23, -30, -16, -16, -23, -36, -32,
    -33, -28, -22, -43,  -5, -32, -20, -41,
  ],
  6: [
    -74, -35, -18, -18, -11,  15,   4, -17,
    -12,  17,  14,  17,  17,  38,  23,  11,
     10,  17,  23,  15,  20,  45,  44,  13,
     -8,  22,  24,  27,  26,  33,  26,   3,
    -18,  -4,  21,  24,  27,  23,   9, -11,
    -19,  -3,  11,  21,  23,  16,   7,  -9,
    -27, -11,   4,  13,  14,   4,  -5, -17,
    -53, -34, -21, -11, -28, -14, -24, -43,
  ],
};

// Precompute 0x88 PST tables for fast O(1) lookup
const MG_TABLE = Array.from({ length: 16 }, () => new Int16Array(128));
const EG_TABLE = Array.from({ length: 16 }, () => new Int16Array(128));
for (let pt = 1; pt <= 6; pt++) {
  for (let sq64 = 0; sq64 < 64; sq64++) {
    const r = sq64 >> 3;
    const f = sq64 & 7;
    const sq88 = (r << 4) | f;
    const mirror64 = ((7 - r) << 3) | f;
    MG_TABLE[pt][sq88] = MG_VALUE[pt] + MG_PST[pt][sq64];
    EG_TABLE[pt][sq88] = EG_VALUE[pt] + EG_PST[pt][sq64];
    MG_TABLE[pt | 8][sq88] = MG_VALUE[pt] + MG_PST[pt][mirror64];
    EG_TABLE[pt | 8][sq88] = EG_VALUE[pt] + EG_PST[pt][mirror64];
  }
}

// Move directions in 0x88
const KNIGHT_DIRS = [-33, -31, -18, -14, 14, 18, 31, 33];
const BISHOP_DIRS = [-17, -15, 15, 17];
const ROOK_DIRS = [-16, -1, 1, 16];
const QUEEN_DIRS = [-17, -16, -15, -1, 1, 15, 16, 17];
const KING_DIRS = QUEEN_DIRS;

// Castling rights mask update by square (0x88)
const CASTLE_MASK = new Uint8Array(128).fill(15);
CASTLE_MASK[0x00] &= ~8; // a8
CASTLE_MASK[0x04] &= ~12; // e8
CASTLE_MASK[0x07] &= ~4; // h8
CASTLE_MASK[0x70] &= ~2; // a1
CASTLE_MASK[0x74] &= ~3; // e1
CASTLE_MASK[0x77] &= ~1; // h1

// Deterministic PRNG for Zobrist hashing (two 32-bit ints for 64-bit hash quality)
let prngState = 0x9e3779b9;
function rand32() {
  let x = prngState | 0;
  x ^= x << 13;
  x ^= x >>> 17;
  x ^= x << 5;
  prngState = x;
  return x >>> 0;
}

const ZOB_PIECE_HI = Array.from({ length: 16 }, () => new Uint32Array(128));
const ZOB_PIECE_LO = Array.from({ length: 16 }, () => new Uint32Array(128));
for (let p = 0; p < 16; p++) {
  for (let sq = 0; sq < 128; sq++) {
    ZOB_PIECE_HI[p][sq] = rand32();
    ZOB_PIECE_LO[p][sq] = rand32();
  }
}
const ZOB_SIDE_HI = rand32();
const ZOB_SIDE_LO = rand32();
const ZOB_CASTLE_HI = new Uint32Array(16);
const ZOB_CASTLE_LO = new Uint32Array(16);
for (let i = 0; i < 16; i++) {
  ZOB_CASTLE_HI[i] = rand32();
  ZOB_CASTLE_LO[i] = rand32();
}
const ZOB_EP_HI = new Uint32Array(128);
const ZOB_EP_LO = new Uint32Array(128);
for (let sq = 0; sq < 128; sq++) {
  ZOB_EP_HI[sq] = rand32();
  ZOB_EP_LO[sq] = rand32();
}

// Transposition Table (262,144 entries)
const TT_SIZE = 1 << 18;
const TT_MASK = TT_SIZE - 1;
const TT_KEY_HI = new Uint32Array(TT_SIZE);
const TT_KEY_LO = new Uint32Array(TT_SIZE);
const TT_DEPTH = new Int8Array(TT_SIZE);
const TT_FLAG = new Uint8Array(TT_SIZE); // 0=empty, 1=exact, 2=lower(beta), 3=upper(alpha)
const TT_SCORE = new Int16Array(TT_SIZE);
const TT_MOVE = new Int32Array(TT_SIZE);

const TT_EXACT = 1;
const TT_LOWER = 2;
const TT_UPPER = 3;

// Engine Board State
const board = new Uint8Array(128);
let side = WHITE;
let castle = 0;
let epSq = -1;
let hashHi = 0;
let hashLo = 0;
const kingSq = new Int16Array(2); // 0=White, 1=Black

// Move encoding (32-bit int):
// bits 0..6: from (0..127)
// bits 7..13: to (0..127)
// bits 14..17: captured piece (0..15)
// bits 18..21: promo piece type (0 or 2..5)
// bit 22: isEP
// bit 23: isCastle
// bit 24: isDoublePawn
function encodeMove(from, to, cap, promo, flags) {
  return from | (to << 7) | (cap << 14) | (promo << 18) | flags;
}
const FLAG_EP = 1 << 22;
const FLAG_CASTLE = 1 << 23;
const FLAG_DP = 1 << 24;

// Undo stack
const MAX_PLY = 128;
const undoCastle = new Uint8Array(MAX_PLY);
const undoEp = new Int16Array(MAX_PLY);
const undoHashHi = new Uint32Array(MAX_PLY);
const undoHashLo = new Uint32Array(MAX_PLY);
const undoCap = new Uint8Array(MAX_PLY);
let stackPtr = 0;

// Search heuristics
const killers1 = new Int32Array(MAX_PLY);
const killers2 = new Int32Array(MAX_PLY);
const historyTable = Array.from({ length: 16 }, () => new Int32Array(128));

const FEN_PIECE_MAP = {
  P: WP, N: WN, B: WB, R: WR, Q: WQ, K: WK,
  p: BP, n: BN, b: BB, r: BR, q: BQ, k: BK,
};

function sq88ToUci(sq) {
  const file = String.fromCharCode(97 + (sq & 7));
  const rank = 8 - (sq >> 4);
  return file + rank;
}

function uciToSq88(uci) {
  const f = uci.charCodeAt(0) - 97;
  const r = 8 - parseInt(uci[1], 10);
  return (r << 4) | f;
}

function moveToUci(m) {
  const from = m & 0x7f;
  const to = (m >> 7) & 0x7f;
  const promo = (m >> 18) & 0xf;
  const promoChars = ['', '', 'n', 'b', 'r', 'q'];
  return sq88ToUci(from) + sq88ToUci(to) + (promo ? promoChars[promo] : '');
}

export function loadFen(fen) {
  board.fill(EMPTY);
  const parts = fen.trim().split(/\s+/);
  const rows = parts[0].split('/');
  kingSq[0] = -1;
  kingSq[1] = -1;

  for (let r = 0; r < 8; r++) {
    let f = 0;
    for (const ch of rows[r]) {
      if (ch >= '1' && ch <= '8') {
        f += parseInt(ch, 10);
      } else {
        const p = FEN_PIECE_MAP[ch] || EMPTY;
        const sq = (r << 4) | f;
        board[sq] = p;
        if (p === WK) kingSq[0] = sq;
        if (p === BK) kingSq[1] = sq;
        f++;
      }
    }
  }

  side = parts[1] === 'b' ? BLACK : WHITE;
  castle = 0;
  const cStr = parts[2] || '-';
  if (cStr.includes('K')) castle |= 1;
  if (cStr.includes('Q')) castle |= 2;
  if (cStr.includes('k')) castle |= 4;
  if (cStr.includes('q')) castle |= 8;

  epSq = parts[3] && parts[3] !== '-' ? uciToSq88(parts[3]) : -1;

  // Compute Zobrist hash
  hashHi = 0;
  hashLo = 0;
  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const sq = (r << 4) | f;
      const p = board[sq];
      if (p) {
        hashHi ^= ZOB_PIECE_HI[p][sq];
        hashLo ^= ZOB_PIECE_LO[p][sq];
      }
    }
  }
  if (side === BLACK) {
    hashHi ^= ZOB_SIDE_HI;
    hashLo ^= ZOB_SIDE_LO;
  }
  hashHi ^= ZOB_CASTLE_HI[castle];
  hashLo ^= ZOB_CASTLE_LO[castle];
  if (epSq !== -1) {
    hashHi ^= ZOB_EP_HI[epSq];
    hashLo ^= ZOB_EP_LO[epSq];
  }
  stackPtr = 0;
}

function isSquareAttacked(sq, byColor) {
  // Pawn attacks
  if (byColor === WHITE) {
    const s1 = sq + 15;
    const s2 = sq + 17;
    if (!(s1 & 0x88) && board[s1] === WP) return true;
    if (!(s2 & 0x88) && board[s2] === WP) return true;
  } else {
    const s1 = sq - 15;
    const s2 = sq - 17;
    if (!(s1 & 0x88) && board[s1] === BP) return true;
    if (!(s2 & 0x88) && board[s2] === BP) return true;
  }

  // Knight attacks
  const enemyKnight = WN | byColor;
  for (let i = 0; i < 8; i++) {
    const t = sq + KNIGHT_DIRS[i];
    if (!(t & 0x88) && board[t] === enemyKnight) return true;
  }

  // King attacks
  const enemyKing = WK | byColor;
  for (let i = 0; i < 8; i++) {
    const t = sq + KING_DIRS[i];
    if (!(t & 0x88) && board[t] === enemyKing) return true;
  }

  // Bishop / Queen diagonal attacks
  const enemyBishop = WB | byColor;
  const enemyQueen = WQ | byColor;
  for (let i = 0; i < 4; i++) {
    const dir = BISHOP_DIRS[i];
    let t = sq + dir;
    while (!(t & 0x88)) {
      const p = board[t];
      if (p) {
        if (p === enemyBishop || p === enemyQueen) return true;
        break;
      }
      t += dir;
    }
  }

  // Rook / Queen orthogonal attacks
  const enemyRook = WR | byColor;
  for (let i = 0; i < 4; i++) {
    const dir = ROOK_DIRS[i];
    let t = sq + dir;
    while (!(t & 0x88)) {
      const p = board[t];
      if (p) {
        if (p === enemyRook || p === enemyQueen) return true;
        break;
      }
      t += dir;
    }
  }

  return false;
}

function makeMove(m) {
  const from = m & 0x7f;
  const to = (m >> 7) & 0x7f;
  const promo = (m >> 18) & 0xf;
  const piece = board[from];
  const captured = board[to];

  undoCastle[stackPtr] = castle;
  undoEp[stackPtr] = epSq;
  undoHashHi[stackPtr] = hashHi;
  undoHashLo[stackPtr] = hashLo;
  undoCap[stackPtr] = captured;
  stackPtr++;

  // Remove old ep & castle from hash
  if (epSq !== -1) {
    hashHi ^= ZOB_EP_HI[epSq];
    hashLo ^= ZOB_EP_LO[epSq];
  }
  hashHi ^= ZOB_CASTLE_HI[castle];
  hashLo ^= ZOB_CASTLE_LO[castle];

  // Move piece
  hashHi ^= ZOB_PIECE_HI[piece][from];
  hashLo ^= ZOB_PIECE_LO[piece][from];
  board[from] = EMPTY;

  if (captured) {
    hashHi ^= ZOB_PIECE_HI[captured][to];
    hashLo ^= ZOB_PIECE_LO[captured][to];
  }

  const placedPiece = promo ? (promo | side) : piece;
  board[to] = placedPiece;
  hashHi ^= ZOB_PIECE_HI[placedPiece][to];
  hashLo ^= ZOB_PIECE_LO[placedPiece][to];

  if (piece === WK) kingSq[0] = to;
  else if (piece === BK) kingSq[1] = to;

  // En passant capture
  if (m & FLAG_EP) {
    const capSq = side === WHITE ? to + 16 : to - 16;
    const capPawn = board[capSq];
    hashHi ^= ZOB_PIECE_HI[capPawn][capSq];
    hashLo ^= ZOB_PIECE_LO[capPawn][capSq];
    board[capSq] = EMPTY;
  }

  // Castling rook move
  if (m & FLAG_CASTLE) {
    let rFrom, rTo;
    if (to === 0x76) { rFrom = 0x77; rTo = 0x75; }
    else if (to === 0x72) { rFrom = 0x70; rTo = 0x73; }
    else if (to === 0x06) { rFrom = 0x07; rTo = 0x05; }
    else { rFrom = 0x00; rTo = 0x03; }
    const rook = board[rFrom];
    hashHi ^= ZOB_PIECE_HI[rook][rFrom];
    hashLo ^= ZOB_PIECE_LO[rook][rFrom];
    board[rFrom] = EMPTY;
    board[rTo] = rook;
    hashHi ^= ZOB_PIECE_HI[rook][rTo];
    hashLo ^= ZOB_PIECE_LO[rook][rTo];
  }

  // Update epSq
  if (m & FLAG_DP) {
    epSq = (from + to) >> 1;
    hashHi ^= ZOB_EP_HI[epSq];
    hashLo ^= ZOB_EP_LO[epSq];
  } else {
    epSq = -1;
  }

  // Update castling rights
  castle &= CASTLE_MASK[from] & CASTLE_MASK[to];
  hashHi ^= ZOB_CASTLE_HI[castle];
  hashLo ^= ZOB_CASTLE_LO[castle];

  // Flip side
  side ^= BLACK;
  hashHi ^= ZOB_SIDE_HI;
  hashLo ^= ZOB_SIDE_LO;

  // Legality check: our king must not be attacked by the new side to move
  const movedKingSq = kingSq[(side ^ BLACK) ? 1 : 0];
  if (isSquareAttacked(movedKingSq, side)) {
    unmakeMove(m);
    return false;
  }
  return true;
}

function unmakeMove(m) {
  side ^= BLACK;
  stackPtr--;
  castle = undoCastle[stackPtr];
  epSq = undoEp[stackPtr];
  hashHi = undoHashHi[stackPtr];
  hashLo = undoHashLo[stackPtr];
  const captured = undoCap[stackPtr];

  const from = m & 0x7f;
  const to = (m >> 7) & 0x7f;
  const promo = (m >> 18) & 0xf;
  const movedPiece = promo ? (WP | side) : board[to];

  board[from] = movedPiece;
  board[to] = captured;

  if (movedPiece === WK) kingSq[0] = from;
  else if (movedPiece === BK) kingSq[1] = from;

  if (m & FLAG_EP) {
    const capSq = side === WHITE ? to + 16 : to - 16;
    board[capSq] = WP | (side ^ BLACK);
  }

  if (m & FLAG_CASTLE) {
    let rFrom, rTo;
    if (to === 0x76) { rFrom = 0x77; rTo = 0x75; }
    else if (to === 0x72) { rFrom = 0x70; rTo = 0x73; }
    else if (to === 0x06) { rFrom = 0x07; rTo = 0x05; }
    else { rFrom = 0x00; rTo = 0x03; }
    board[rFrom] = board[rTo];
    board[rTo] = EMPTY;
  }
}

function generateMoves(capturesOnly) {
  const moves = [];
  const enemy = side ^ BLACK;
  const pawnDir = side === WHITE ? -16 : 16;
  const startRank = side === WHITE ? 6 : 1;
  const promoRank = side === WHITE ? 0 : 7;

  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const sq = (r << 4) | f;
      const p = board[sq];
      if (!p || (p & BLACK) !== side) continue;
      const pt = p & 7;

      if (pt === 1) {
        // Pawn
        const one = sq + pawnDir;
        if (!(one & 0x88) && board[one] === EMPTY) {
          if ((one >> 4) === promoRank) {
            moves.push(encodeMove(sq, one, 0, 5, 0));
            moves.push(encodeMove(sq, one, 0, 4, 0));
            moves.push(encodeMove(sq, one, 0, 3, 0));
            moves.push(encodeMove(sq, one, 0, 2, 0));
          } else if (!capturesOnly) {
            moves.push(encodeMove(sq, one, 0, 0, 0));
            if (r === startRank) {
              const two = one + pawnDir;
              if (board[two] === EMPTY) {
                moves.push(encodeMove(sq, two, 0, 0, FLAG_DP));
              }
            }
          }
        }
        // Captures
        const caps = side === WHITE ? [-17, -15] : [15, 17];
        for (let i = 0; i < 2; i++) {
          const to = sq + caps[i];
          if (to & 0x88) continue;
          const target = board[to];
          if (target && (target & BLACK) === enemy) {
            if ((to >> 4) === promoRank) {
              moves.push(encodeMove(sq, to, target, 5, 0));
              moves.push(encodeMove(sq, to, target, 4, 0));
              moves.push(encodeMove(sq, to, target, 3, 0));
              moves.push(encodeMove(sq, to, target, 2, 0));
            } else {
              moves.push(encodeMove(sq, to, target, 0, 0));
            }
          } else if (to === epSq) {
            moves.push(encodeMove(sq, to, WP | enemy, 0, FLAG_EP));
          }
        }
      } else if (pt === 2) {
        // Knight
        for (let i = 0; i < 8; i++) {
          const to = sq + KNIGHT_DIRS[i];
          if (to & 0x88) continue;
          const target = board[to];
          if (!target) {
            if (!capturesOnly) moves.push(encodeMove(sq, to, 0, 0, 0));
          } else if ((target & BLACK) === enemy) {
            moves.push(encodeMove(sq, to, target, 0, 0));
          }
        }
      } else if (pt === 6) {
        // King
        for (let i = 0; i < 8; i++) {
          const to = sq + KING_DIRS[i];
          if (to & 0x88) continue;
          const target = board[to];
          if (!target) {
            if (!capturesOnly) moves.push(encodeMove(sq, to, 0, 0, 0));
          } else if ((target & BLACK) === enemy) {
            moves.push(encodeMove(sq, to, target, 0, 0));
          }
        }
        // Castling
        if (!capturesOnly) {
          if (side === WHITE && sq === 0x74) {
            if (
              (castle & 1) &&
              board[0x75] === EMPTY &&
              board[0x76] === EMPTY &&
              board[0x77] === WR &&
              !isSquareAttacked(0x74, BLACK) &&
              !isSquareAttacked(0x75, BLACK) &&
              !isSquareAttacked(0x76, BLACK)
            ) {
              moves.push(encodeMove(0x74, 0x76, 0, 0, FLAG_CASTLE));
            }
            if (
              (castle & 2) &&
              board[0x73] === EMPTY &&
              board[0x72] === EMPTY &&
              board[0x71] === EMPTY &&
              board[0x70] === WR &&
              !isSquareAttacked(0x74, BLACK) &&
              !isSquareAttacked(0x73, BLACK) &&
              !isSquareAttacked(0x72, BLACK)
            ) {
              moves.push(encodeMove(0x74, 0x72, 0, 0, FLAG_CASTLE));
            }
          } else if (side === BLACK && sq === 0x04) {
            if (
              (castle & 4) &&
              board[0x05] === EMPTY &&
              board[0x06] === EMPTY &&
              board[0x07] === BR &&
              !isSquareAttacked(0x04, WHITE) &&
              !isSquareAttacked(0x05, WHITE) &&
              !isSquareAttacked(0x06, WHITE)
            ) {
              moves.push(encodeMove(0x04, 0x06, 0, 0, FLAG_CASTLE));
            }
            if (
              (castle & 8) &&
              board[0x03] === EMPTY &&
              board[0x02] === EMPTY &&
              board[0x01] === EMPTY &&
              board[0x00] === BR &&
              !isSquareAttacked(0x04, WHITE) &&
              !isSquareAttacked(0x03, WHITE) &&
              !isSquareAttacked(0x02, WHITE)
            ) {
              moves.push(encodeMove(0x04, 0x02, 0, 0, FLAG_CASTLE));
            }
          }
        }
      } else {
        // Sliding pieces (B, R, Q)
        const dirs = pt === 3 ? BISHOP_DIRS : pt === 4 ? ROOK_DIRS : QUEEN_DIRS;
        for (let i = 0; i < dirs.length; i++) {
          const dir = dirs[i];
          let to = sq + dir;
          while (!(to & 0x88)) {
            const target = board[to];
            if (!target) {
              if (!capturesOnly) moves.push(encodeMove(sq, to, 0, 0, 0));
            } else {
              if ((target & BLACK) === enemy) {
                moves.push(encodeMove(sq, to, target, 0, 0));
              }
              break;
            }
            to += dir;
          }
        }
      }
    }
  }
  return moves;
}

// Fast Tapered Evaluation (returns score from side-to-move's perspective in centipawns)
const wPawnFiles = new Uint8Array(8);
const bPawnFiles = new Uint8Array(8);
const wPawnMaxRank = new Int8Array(8); // most advanced (lowest r)
const bPawnMinRank = new Int8Array(8); // most advanced (highest r)

function evaluate() {
  let mgW = 0, mgB = 0, egW = 0, egB = 0;
  let phase = 0;
  let wBishops = 0, bBishops = 0;
  let wRookFiles = 0, bRookFiles = 0;

  wPawnFiles.fill(0);
  bPawnFiles.fill(0);
  wPawnMaxRank.fill(8);
  bPawnMinRank.fill(-1);

  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const sq = (r << 4) | f;
      const p = board[sq];
      if (!p) continue;
      const pt = p & 7;
      phase += PHASE_WEIGHT[pt];
      if ((p & BLACK) === WHITE) {
        mgW += MG_TABLE[p][sq];
        egW += EG_TABLE[p][sq];
        if (pt === 1) {
          wPawnFiles[f]++;
          if (r < wPawnMaxRank[f]) wPawnMaxRank[f] = r;
        } else if (pt === 3) {
          wBishops++;
        } else if (pt === 4) {
          wRookFiles |= 1 << f;
        }
      } else {
        mgB += MG_TABLE[p][sq];
        egB += EG_TABLE[p][sq];
        if (pt === 1) {
          bPawnFiles[f]++;
          if (r > bPawnMinRank[f]) bPawnMinRank[f] = r;
        } else if (pt === 3) {
          bBishops++;
        } else if (pt === 4) {
          bRookFiles |= 1 << f;
        }
      }
    }
  }

  // Bishop pair
  if (wBishops >= 2) { mgW += 30; egW += 45; }
  if (bBishops >= 2) { mgB += 30; egB += 45; }

  // Pawn structure (doubled, passed) & Rook on open/semi-open file
  for (let f = 0; f < 8; f++) {
    if (wPawnFiles[f] > 1) { mgW -= 12 * (wPawnFiles[f] - 1); egW -= 18 * (wPawnFiles[f] - 1); }
    if (bPawnFiles[f] > 1) { mgB -= 12 * (bPawnFiles[f] - 1); egB -= 18 * (bPawnFiles[f] - 1); }

    // Passed pawn check
    if (wPawnFiles[f] > 0) {
      const r = wPawnMaxRank[f];
      const noBlockLeft = f === 0 || bPawnMinRank[f - 1] <= r;
      const noBlockMid = bPawnMinRank[f] <= r;
      const noBlockRight = f === 7 || bPawnMinRank[f + 1] <= r;
      if (noBlockLeft && noBlockMid && noBlockRight) {
        const adv = 7 - r; // 1..6
        mgW += adv * 7;
        egW += adv * adv * 5;
      }
    }
    if (bPawnFiles[f] > 0) {
      const r = bPawnMinRank[f];
      const noBlockLeft = f === 0 || wPawnMaxRank[f - 1] >= r;
      const noBlockMid = wPawnMaxRank[f] >= r;
      const noBlockRight = f === 7 || wPawnMaxRank[f + 1] >= r;
      if (noBlockLeft && noBlockMid && noBlockRight) {
        const adv = r; // 1..6
        mgB += adv * 7;
        egB += adv * adv * 5;
      }
    }

    // Rook on open/semi-open file
    if (wRookFiles & (1 << f)) {
      if (wPawnFiles[f] === 0) {
        mgW += bPawnFiles[f] === 0 ? 22 : 11;
        egW += 10;
      }
    }
    if (bRookFiles & (1 << f)) {
      if (bPawnFiles[f] === 0) {
        mgB += wPawnFiles[f] === 0 ? 22 : 11;
        egB += 10;
      }
    }
  }

  // Endgame Mop-up eval (drive losing king to corner & bring own king closer)
  if (phase <= 6) {
    const egDiff = egW - egB;
    if (Math.abs(egDiff) > 250) {
      const wkR = kingSq[0] >> 4, wkF = kingSq[0] & 7;
      const bkR = kingSq[1] >> 4, bkF = kingSq[1] & 7;
      const dist = Math.abs(wkR - bkR) + Math.abs(wkF - bkF);
      if (egDiff > 0) {
        const bkEdge = Math.max(3 - bkR, bkR - 4) + Math.max(3 - bkF, bkF - 4);
        egW += bkEdge * 12 + (14 - dist) * 5;
      } else {
        const wkEdge = Math.max(3 - wkR, wkR - 4) + Math.max(3 - wkF, wkF - 4);
        egB += wkEdge * 12 + (14 - dist) * 5;
      }
    }
  }

  const mgPhase = Math.min(24, phase);
  const egPhase = 24 - mgPhase;
  const whiteScore = Math.round(((mgW - mgB) * mgPhase + (egW - egB) * egPhase) / 24);
  return side === WHITE ? whiteScore : -whiteScore;
}

// Search globals
let nodes = 0;
let stopTime = 0;
let stopped = false;

const MVV_VAL = [0, 100, 320, 330, 500, 900, 10000];

function scoreMoves(moves, ttMove, ply) {
  const scores = new Int32Array(moves.length);
  for (let i = 0; i < moves.length; i++) {
    const m = moves[i];
    if (m === ttMove) {
      scores[i] = 2000000;
      continue;
    }
    const cap = (m >> 14) & 0xf;
    const promo = (m >> 18) & 0xf;
    if (cap) {
      const attacker = board[m & 0x7f] & 7;
      const victim = cap & 7;
      scores[i] = 1000000 + MVV_VAL[victim] * 10 - MVV_VAL[attacker];
    } else if (promo) {
      scores[i] = 950000 + MVV_VAL[promo];
    } else if (m === killers1[ply]) {
      scores[i] = 900000;
    } else if (m === killers2[ply]) {
      scores[i] = 850000;
    } else {
      const from = m & 0x7f;
      const to = (m >> 7) & 0x7f;
      scores[i] = historyTable[board[from]][to];
    }
  }
  return scores;
}

function pickBestMove(moves, scores, startIdx) {
  let bestIdx = startIdx;
  let bestScore = scores[startIdx];
  for (let i = startIdx + 1; i < moves.length; i++) {
    if (scores[i] > bestScore) {
      bestScore = scores[i];
      bestIdx = i;
    }
  }
  if (bestIdx !== startIdx) {
    const tmpM = moves[startIdx];
    moves[startIdx] = moves[bestIdx];
    moves[bestIdx] = tmpM;
    const tmpS = scores[startIdx];
    scores[startIdx] = scores[bestIdx];
    scores[bestIdx] = tmpS;
  }
  return moves[startIdx];
}

function quiesce(alpha, beta, ply) {
  nodes++;
  if ((nodes & 2047) === 0 && Date.now() >= stopTime) {
    stopped = true;
    return 0;
  }
  if (ply >= MAX_PLY - 1) return evaluate();

  const standPat = evaluate();
  if (standPat >= beta) return beta;
  if (standPat > alpha) alpha = standPat;

  const moves = generateMoves(true);
  const scores = scoreMoves(moves, 0, ply);

  for (let i = 0; i < moves.length; i++) {
    const m = pickBestMove(moves, scores, i);
    if (!makeMove(m)) continue;
    const score = -quiesce(-beta, -alpha, ply + 1);
    unmakeMove(m);
    if (stopped) return 0;
    if (score >= beta) return beta;
    if (score > alpha) alpha = score;
  }
  return alpha;
}

function hasNonPawnMaterial(col) {
  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const p = board[(r << 4) | f];
      if (p && (p & BLACK) === col) {
        const pt = p & 7;
        if (pt >= 2 && pt <= 5) return true;
      }
    }
  }
  return false;
}

function negamax(depth, alpha, beta, ply, allowNull) {
  nodes++;
  if ((nodes & 2047) === 0 && Date.now() >= stopTime) {
    stopped = true;
    return 0;
  }
  if (ply >= MAX_PLY - 1) return evaluate();

  const myKingSq = kingSq[side ? 1 : 0];
  const inCheck = isSquareAttacked(myKingSq, side ^ BLACK);

  if (inCheck && ply < 24) {
    depth++;
  }

  if (depth <= 0) {
    return quiesce(alpha, beta, ply);
  }

  const origAlpha = alpha;
  const ttIdx = hashLo & TT_MASK;
  let ttMove = 0;
  if (
    TT_FLAG[ttIdx] !== 0 &&
    TT_KEY_HI[ttIdx] === hashHi &&
    TT_KEY_LO[ttIdx] === hashLo
  ) {
    ttMove = TT_MOVE[ttIdx];
    if (TT_DEPTH[ttIdx] >= depth && ply > 0) {
      let ttScore = TT_SCORE[ttIdx];
      if (ttScore > MATE_SCORE - 200) ttScore -= ply;
      else if (ttScore < -MATE_SCORE + 200) ttScore += ply;
      const flag = TT_FLAG[ttIdx];
      if (flag === TT_EXACT) return ttScore;
      if (flag === TT_LOWER && ttScore >= beta) return ttScore;
      if (flag === TT_UPPER && ttScore <= alpha) return ttScore;
    }
  }

  // Null-Move Pruning
  if (allowNull && !inCheck && depth >= 3 && ply > 0 && hasNonPawnMaterial(side)) {
    const savedEp = epSq;
    const savedHashHi = hashHi;
    const savedHashLo = hashLo;
    if (epSq !== -1) {
      hashHi ^= ZOB_EP_HI[epSq];
      hashLo ^= ZOB_EP_LO[epSq];
      epSq = -1;
    }
    side ^= BLACK;
    hashHi ^= ZOB_SIDE_HI;
    hashLo ^= ZOB_SIDE_LO;

    const nullScore = -negamax(depth - 3, -beta, -beta + 1, ply + 1, false);

    side ^= BLACK;
    epSq = savedEp;
    hashHi = savedHashHi;
    hashLo = savedHashLo;

    if (stopped) return 0;
    if (nullScore >= beta && nullScore < MATE_SCORE - 200) {
      return beta;
    }
  }

  const moves = generateMoves(false);
  const scores = scoreMoves(moves, ttMove, ply);

  let legalMoves = 0;
  let bestScore = -INF;
  let bestMove = 0;

  for (let i = 0; i < moves.length; i++) {
    const m = pickBestMove(moves, scores, i);
    if (!makeMove(m)) continue;
    legalMoves++;

    let score;
    const isCapOrPromo = ((m >> 14) & 0xff) !== 0;
    if (legalMoves === 1) {
      score = -negamax(depth - 1, -beta, -alpha, ply + 1, true);
    } else {
      // Late Move Reduction (LMR) for quiet late moves
      let reduction = 0;
      if (depth >= 3 && legalMoves >= 4 && !inCheck && !isCapOrPromo) {
        reduction = 1;
      }
      score = -negamax(depth - 1 - reduction, -alpha - 1, -alpha, ply + 1, true);
      if (score > alpha && reduction > 0) {
        score = -negamax(depth - 1, -alpha - 1, -alpha, ply + 1, true);
      }
      if (score > alpha && score < beta) {
        score = -negamax(depth - 1, -beta, -alpha, ply + 1, true);
      }
    }

    unmakeMove(m);
    if (stopped) return 0;

    if (score > bestScore) {
      bestScore = score;
      bestMove = m;
      if (score > alpha) {
        alpha = score;
        if (alpha >= beta) {
          if (!isCapOrPromo) {
            if (killers1[ply] !== m) {
              killers2[ply] = killers1[ply];
              killers1[ply] = m;
            }
            const from = m & 0x7f;
            const to = (m >> 7) & 0x7f;
            historyTable[board[from]][to] += depth * depth;
          }
          break;
        }
      }
    }
  }

  if (legalMoves === 0) {
    return inCheck ? -MATE_SCORE + ply : 0;
  }

  // Store in TT
  let storeScore = bestScore;
  if (storeScore > MATE_SCORE - 200) storeScore += ply;
  else if (storeScore < -MATE_SCORE + 200) storeScore -= ply;

  TT_KEY_HI[ttIdx] = hashHi;
  TT_KEY_LO[ttIdx] = hashLo;
  TT_DEPTH[ttIdx] = depth;
  TT_SCORE[ttIdx] = storeScore;
  TT_MOVE[ttIdx] = bestMove;
  TT_FLAG[ttIdx] =
    bestScore <= origAlpha ? TT_UPPER : bestScore >= beta ? TT_LOWER : TT_EXACT;

  return bestScore;
}

function extractPV(maxLen) {
  const pv = [];
  const seen = new Set();
  const played = [];
  for (let i = 0; i < maxLen; i++) {
    const key = hashHi + ':' + hashLo;
    if (seen.has(key)) break;
    seen.add(key);
    const ttIdx = hashLo & TT_MASK;
    if (
      TT_FLAG[ttIdx] === 0 ||
      TT_KEY_HI[ttIdx] !== hashHi ||
      TT_KEY_LO[ttIdx] !== hashLo ||
      !TT_MOVE[ttIdx]
    ) {
      break;
    }
    const m = TT_MOVE[ttIdx];
    const legal = generateMoves(false);
    if (!legal.includes(m)) break;
    if (!makeMove(m)) break;
    played.push(m);
    pv.push(moveToUci(m));
  }
  for (let i = played.length - 1; i >= 0; i--) {
    unmakeMove(played[i]);
  }
  return pv;
}

export function searchBestMove(fen, options = {}) {
  const { maxDepth = 7, timeMs = 750, level = 'gm' } = options;

  loadFen(fen);
  nodes = 0;
  stopped = false;
  killers1.fill(0);
  killers2.fill(0);
  for (let p = 0; p < 16; p++) historyTable[p].fill(0);

  const depthCap =
    level === 'beginner' ? 2 : level === 'club' ? 4 : level === 'master' ? 6 : maxDepth;
  const budget =
    level === 'beginner' ? 120 : level === 'club' ? 280 : level === 'master' ? 480 : timeMs;

  stopTime = Date.now() + budget;

  const rootMoves = generateMoves(false).filter((m) => {
    if (!makeMove(m)) return false;
    unmakeMove(m);
    return true;
  });

  if (rootMoves.length === 0) {
    return { bestMove: null, scoreCp: 0, mateIn: null, depth: 0, nodes: 0, pv: [], topMoves: [] };
  }

  let bestMove = rootMoves[0];
  let bestScore = 0;
  let completedDepth = 0;
  let moveResults = rootMoves.map((m) => ({ move: m, score: 0 }));

  for (let depth = 1; depth <= depthCap; depth++) {
    let alpha = -INF;
    const beta = INF;
    let curBestMove = moveResults[0].move;
    let curBestScore = -INF;
    const nextResults = [];

    // Order root moves from previous iteration
    for (let i = 0; i < moveResults.length; i++) {
      const m = moveResults[i].move;
      makeMove(m);
      let score;
      if (i === 0) {
        score = -negamax(depth - 1, -beta, -alpha, 1, true);
      } else {
        score = -negamax(depth - 1, -alpha - 1, -alpha, 1, true);
        if (score > alpha) {
          score = -negamax(depth - 1, -beta, -alpha, 1, true);
        }
      }
      unmakeMove(m);

      if (stopped && depth > 1) break;

      nextResults.push({ move: m, score });
      if (score > curBestScore) {
        curBestScore = score;
        curBestMove = m;
        if (score > alpha) alpha = score;
      }
    }

    if (stopped && depth > 1) break;

    nextResults.sort((a, b) => b.score - a.score);
    moveResults = nextResults;
    bestMove = curBestMove;
    bestScore = curBestScore;
    completedDepth = depth;

    // Store root best move in TT for PV extraction
    const ttIdx = hashLo & TT_MASK;
    TT_KEY_HI[ttIdx] = hashHi;
    TT_KEY_LO[ttIdx] = hashLo;
    TT_DEPTH[ttIdx] = depth;
    TT_SCORE[ttIdx] = bestScore;
    TT_MOVE[ttIdx] = bestMove;
    TT_FLAG[ttIdx] = TT_EXACT;

    if (Math.abs(bestScore) > MATE_SCORE - 200) break;
    if (Date.now() >= stopTime) break;
  }

  // Optional gentle humanization only for beginner/club levels
  let chosenMove = bestMove;
  if (level === 'beginner' && moveResults.length > 1 && Math.random() < 0.35) {
    const pool = moveResults.slice(0, Math.min(3, moveResults.length));
    const safePool = pool.filter((r) => r.score > bestScore - 180);
    if (safePool.length > 0) {
      chosenMove = safePool[Math.floor(Math.random() * safePool.length)].move;
    }
  } else if (level === 'club' && moveResults.length > 1 && Math.random() < 0.18) {
    const pool = moveResults.slice(0, Math.min(2, moveResults.length));
    const safePool = pool.filter((r) => r.score > bestScore - 70);
    if (safePool.length > 0) {
      chosenMove = safePool[Math.floor(Math.random() * safePool.length)].move;
    }
  }

  const pv = extractPV(6);
  // Convert score to White's perspective
  const whiteScore = side === WHITE ? bestScore : -bestScore;
  let mateIn = null;
  if (Math.abs(whiteScore) > MATE_SCORE - 200) {
    const pliesToMate = MATE_SCORE - Math.abs(whiteScore);
    const fullMoves = Math.max(1, Math.ceil(pliesToMate / 2));
    mateIn = whiteScore > 0 ? fullMoves : -fullMoves;
  }

  // Hitung skor akurat untuk kandidat #2 dan #3 (Multi-PV ringan) agar tidak bias oleh fail-low PVS
  const altCandidates = [];
  if (rootMoves.length > 1) {
    stopped = false;
    stopTime = Date.now() + 90;
    const altDepth = Math.min(3, Math.max(2, completedDepth - 2));
    for (let i = 0; i < rootMoves.length; i++) {
      const m = rootMoves[i];
      if (m === bestMove) continue;
      makeMove(m);
      const sc = -negamax(altDepth - 1, -INF, INF, 1, false);
      unmakeMove(m);
      if (stopped) break;
      altCandidates.push({ move: m, score: sc });
    }
    altCandidates.sort((a, b) => b.score - a.score);
  }

  const rankedTop = [
    { move: bestMove, score: bestScore },
    ...altCandidates.slice(0, 2),
  ];

  const topMoves = rankedTop.map((r) => ({
    uci: moveToUci(r.move),
    scoreCp: side === WHITE ? r.score : -r.score,
  }));

  return {
    bestMove: moveToUci(chosenMove),
    engineBestMove: moveToUci(bestMove),
    scoreCp: whiteScore,
    mateIn,
    depth: completedDepth,
    nodes,
    pv,
    topMoves,
  };
}

// Web Worker message handler
if (typeof self !== 'undefined' && typeof self.postMessage === 'function') {
  self.onmessage = (e) => {
    const { id, type, fen, options } = e.data || {};
    if (type === 'search') {
      try {
        const result = searchBestMove(fen, options);
        self.postMessage({ id, type: 'result', result });
      } catch (err) {
        self.postMessage({ id, type: 'error', error: err.message });
      }
    }
  };
}
