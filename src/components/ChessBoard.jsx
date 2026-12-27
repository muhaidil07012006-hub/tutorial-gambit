import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Chess } from 'chess.js';
import { ChessPiece } from './ChessPiece.jsx';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

const ARROW_COLORS = {
  gold: { stroke: '#f59e0b', fill: '#f59e0b' },
  green: { stroke: '#10b981', fill: '#10b981' },
  red: { stroke: '#ef4444', fill: '#ef4444' },
  blue: { stroke: '#38bdf8', fill: '#38bdf8' },
};

function squareToPercent(sq, orientation) {
  if (!sq || sq.length !== 2) return null;
  const f = sq.charCodeAt(0) - 97;
  const r = 8 - parseInt(sq[1], 10);
  if (f < 0 || f > 7 || r < 0 || r > 7) return null;
  const col = orientation === 'w' ? f : 7 - f;
  const row = orientation === 'w' ? r : 7 - r;
  return {
    x: col * 12.5 + 6.25,
    y: row * 12.5 + 6.25,
  };
}

export function ChessBoard({
  fen,
  orientation = 'w',
  interactive = true,
  allowedColor = null,
  lastMove = null,
  arrows = [],
  showArrows = true,
  boardTheme = 'walnut',
  onMove,
}) {
  const [selectedSq, setSelectedSq] = useState(null);
  const [pendingPromo, setPendingPromo] = useState(null);
  const [dragFrom, setDragFrom] = useState(null);
  const boardRef = useRef(null);

  // Bersihkan petak terpilih & modal promosi setiap kali posisi papan berubah (anti-bug!)
  useEffect(() => {
    setSelectedSq(null);
    setPendingPromo(null);
    setDragFrom(null);
  }, [fen]);

  const chess = useMemo(() => {
    try {
      return new Chess(fen);
    } catch {
      return new Chess();
    }
  }, [fen]);

  const boardGrid = useMemo(() => chess.board(), [chess]);
  const inCheck = chess.isCheck();
  const turn = chess.turn();

  // Cari petak Raja yang sedang skak
  const checkKingSq = useMemo(() => {
    if (!inCheck) return null;
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const cell = boardGrid[r][f];
        if (cell && cell.type === 'k' && cell.color === turn) {
          return FILES[f] + RANKS[r];
        }
      }
    }
    return null;
  }, [boardGrid, inCheck, turn]);

  // Langkah legal dari petak yang dipilih
  const legalMovesFromSelected = useMemo(() => {
    if (!selectedSq) return [];
    return chess.moves({ square: selectedSq, verbose: true });
  }, [chess, selectedSq]);

  const legalTargetsMap = useMemo(() => {
    const map = new Map();
    for (const mv of legalMovesFromSelected) {
      if (!map.has(mv.to)) map.set(mv.to, mv);
    }
    return map;
  }, [legalMovesFromSelected]);

  const canInteractWithPiece = (piece) => {
    if (!interactive || !piece) return false;
    if (piece.color !== turn) return false;
    if (allowedColor && piece.color !== allowedColor) return false;
    return true;
  };

  const tryExecuteMove = (from, to) => {
    const matchingMoves = chess
      .moves({ square: from, verbose: true })
      .filter((m) => m.to === to);

    if (matchingMoves.length === 0) return false;

    const isPromotion = matchingMoves.some((m) => Boolean(m.promotion));
    if (isPromotion) {
      setPendingPromo({ from, to, color: turn });
      setSelectedSq(null);
      return true;
    }

    setSelectedSq(null);
    setDragFrom(null);
    if (onMove) onMove({ from, to });
    return true;
  };

  const handleSquareClick = (sq) => {
    if (!interactive) return;

    if (selectedSq) {
      if (selectedSq === sq) {
        setSelectedSq(null);
        return;
      }
      if (legalTargetsMap.has(sq)) {
        tryExecuteMove(selectedSq, sq);
        return;
      }
    }

    const piece = chess.get(sq);
    if (canInteractWithPiece(piece)) {
      setSelectedSq(sq);
    } else {
      setSelectedSq(null);
    }
  };

  const handleDragStart = (e, sq, piece) => {
    if (!canInteractWithPiece(piece)) {
      e.preventDefault();
      return;
    }
    setDragFrom(sq);
    setSelectedSq(sq);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', sq);
  };

  const handleDragOver = (e) => {
    if (dragFrom) e.preventDefault();
  };

  const handleDrop = (e, toSq) => {
    e.preventDefault();
    const fromSq = dragFrom || e.dataTransfer.getData('text/plain');
    setDragFrom(null);
    if (!fromSq || fromSq === toSq) return;
    tryExecuteMove(fromSq, toSq);
  };

  const displayRows = orientation === 'w' ? [0, 1, 2, 3, 4, 5, 6, 7] : [7, 6, 5, 4, 3, 2, 1, 0];
  const displayCols = orientation === 'w' ? [0, 1, 2, 3, 4, 5, 6, 7] : [7, 6, 5, 4, 3, 2, 1, 0];

  const validArrows = useMemo(() => {
    if (!showArrows || !arrows || arrows.length === 0) return [];
    const seen = new Set();
    const list = [];
    for (const a of arrows) {
      const key = `${a.from}-${a.to}-${a.color}`;
      if (seen.has(key)) continue;
      const p1 = squareToPercent(a.from, orientation);
      const p2 = squareToPercent(a.to, orientation);
      if (!p1 || !p2 || (p1.x === p2.x && p1.y === p2.y)) continue;
      seen.add(key);
      // Persingkat ujung garis sedikit agar panah mendarat rapi di tengah petak
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const len = Math.hypot(dx, dy);
      const shrinkEnd = 2.6;
      const shrinkStart = 1.6;
      const x1 = p1.x + (dx / len) * shrinkStart;
      const y1 = p1.y + (dy / len) * shrinkStart;
      const x2 = p2.x - (dx / len) * shrinkEnd;
      const y2 = p2.y - (dy / len) * shrinkEnd;
      list.push({
        key,
        x1,
        y1,
        x2,
        y2,
        colorKey: ARROW_COLORS[a.color] ? a.color : 'gold',
      });
    }
    return list;
  }, [arrows, showArrows, orientation]);

  return (
    <div className={`chessboard-frame theme-${boardTheme}`} ref={boardRef}>
      <div className="chessboard-grid">
        {displayRows.map((r, rIdx) =>
          displayCols.map((f, cIdx) => {
            const sq = FILES[f] + RANKS[r];
            const isLight = (r + f) % 2 === 0;
            const piece = boardGrid[r][f];
            const isSelected = selectedSq === sq;
            const isLastFrom = lastMove && lastMove.from === sq;
            const isLastTo = lastMove && lastMove.to === sq;
            const isCheckSq = checkKingSq === sq;
            const legalTarget = legalTargetsMap.get(sq);
            const canDrag = canInteractWithPiece(piece);

            return (
              <div
                key={sq}
                data-square={sq}
                className={[
                  'board-square',
                  isLight ? 'sq-light' : 'sq-dark',
                  isSelected ? 'sq-selected' : '',
                  isLastFrom || isLastTo ? 'sq-last-move' : '',
                  isCheckSq ? 'sq-check' : '',
                  canDrag ? 'sq-draggable' : '',
                  legalTarget ? 'sq-legal' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => handleSquareClick(sq)}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, sq)}
              >
                {/* Koordinat Baris (1-8) di kolom paling kiri */}
                {cIdx === 0 && (
                  <span className={`coord-rank ${isLight ? 'coord-on-light' : 'coord-on-dark'}`}>
                    {RANKS[r]}
                  </span>
                )}
                {/* Koordinat Kolom (a-h) di baris paling bawah */}
                {rIdx === 7 && (
                  <span className={`coord-file ${isLight ? 'coord-on-light' : 'coord-on-dark'}`}>
                    {FILES[f]}
                  </span>
                )}

                {/* Indikator langkah legal */}
                {legalTarget && !piece && <span className="legal-dot" />}
                {legalTarget && piece && <span className="legal-capture-ring" />}

                {/* Bidak Catur */}
                {piece && (
                  <div
                    className={`piece-wrapper ${dragFrom === sq ? 'is-dragging' : ''}`}
                    draggable={canDrag}
                    onDragStart={(e) => handleDragStart(e, sq, piece)}
                    onDragEnd={() => setDragFrom(null)}
                  >
                    <ChessPiece type={piece.type} color={piece.color} />
                  </div>
                )}
              </div>
            );
          })
        )}

        {/* Overlay Panah Strategi & Konter GM */}
        {validArrows.length > 0 && (
          <svg className="board-arrows-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              {Object.entries(ARROW_COLORS).map(([key, c]) => (
                <marker
                  key={key}
                  id={`arrowhead-${key}`}
                  markerWidth="4.2"
                  markerHeight="4.2"
                  refX="2.2"
                  refY="2.1"
                  orient="auto"
                >
                  <polygon points="0 0.2, 4 2.1, 0 4" fill={c.fill} />
                </marker>
              ))}
            </defs>
            {validArrows.map((a) => (
              <line
                key={a.key}
                x1={a.x1}
                y1={a.y1}
                x2={a.x2}
                y2={a.y2}
                stroke={ARROW_COLORS[a.colorKey].stroke}
                strokeWidth="1.9"
                strokeLinecap="round"
                opacity="0.84"
                markerEnd={`url(#arrowhead-${a.colorKey})`}
              />
            ))}
          </svg>
        )}

        {/* Modal Promosi Pion */}
        {pendingPromo && (
          <div className="promo-overlay" onClick={() => setPendingPromo(null)}>
            <div className="promo-modal" onClick={(e) => e.stopPropagation()}>
              <div className="promo-title">Pilih Promosi Pion:</div>
              <div className="promo-choices">
                {[
                  { pt: 'q', label: 'Menteri' },
                  { pt: 'r', label: 'Benteng' },
                  { pt: 'b', label: 'Gajah' },
                  { pt: 'n', label: 'Kuda' },
                ].map((opt) => (
                  <button
                    key={opt.pt}
                    type="button"
                    className="promo-btn"
                    onClick={() => {
                      const { from, to } = pendingPromo;
                      setPendingPromo(null);
                      if (onMove) onMove({ from, to, promotion: opt.pt });
                    }}
                  >
                    <div className="promo-piece-box">
                      <ChessPiece type={opt.pt} color={pendingPromo.color} />
                    </div>
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
