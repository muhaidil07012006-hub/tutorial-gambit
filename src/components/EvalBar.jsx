import React from 'react';

export function EvalBar({ scoreCp = 0, mateIn = null, orientation = 'w' }) {
  // Hitung persentase area Putih (sigmoid halus seperti Lichess/Chess.com)
  let whitePct = 50;
  let label = '0.0';

  if (mateIn !== null) {
    whitePct = mateIn > 0 ? 97 : 3;
    label = `M${Math.abs(mateIn)}`;
  } else {
    const pawns = scoreCp / 100;
    const clamped = Math.max(-10, Math.min(10, pawns));
    whitePct = Math.round(50 + 50 * (2 / (1 + Math.exp(-0.42 * clamped)) - 1));
    whitePct = Math.max(4, Math.min(96, whitePct));
    const sign = pawns > 0.05 ? '+' : '';
    label = `${sign}${pawns.toFixed(1)}`;
  }

  const whiteAdvantage = mateIn !== null ? mateIn > 0 : scoreCp >= 0;
  const topIsBlack = orientation === 'w';
  const topHeight = topIsBlack ? 100 - whitePct : whitePct;

  return (
    <div
      className="eval-bar-shell"
      title={`Evaluasi Posisi: ${label} (${whiteAdvantage ? 'Putih unggul' : 'Hitam unggul'})`}
    >
      <div
        className={`eval-bar-top ${topIsBlack ? 'is-black' : 'is-white'}`}
        style={{ height: `${topHeight}%` }}
      />
      <div
        className={`eval-bar-bottom ${topIsBlack ? 'is-white' : 'is-black'}`}
        style={{ height: `${100 - topHeight}%` }}
      />
      <span
        className={`eval-bar-label ${
          (topIsBlack && whiteAdvantage) || (!topIsBlack && !whiteAdvantage)
            ? 'pos-bottom'
            : 'pos-top'
        } ${whiteAdvantage ? 'text-dark' : 'text-light'}`}
      >
        {label}
      </span>
    </div>
  );
}
