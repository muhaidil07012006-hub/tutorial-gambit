import React from 'react';
import {
  Sparkles,
  Crown,
  AlertTriangle,
  RotateCcw,
  Compass,
  History,
  Lightbulb,
  Volume2,
  VolumeX,
  ShieldCheck,
  Eye,
} from 'lucide-react';

export function CoachPanel({
  mode,
  detection,
  activeExplanation,
  lastUserExplanation,
  breakdown,
  blunderWarning,
  hintExplanation,
  moveHistoryRecords,
  activePlyIndex,
  onSelectPly,
  onUndoBlunder,
  onSuggestFormingMove,
  onOpenDemoForGambit,
  playerColor,
  isVoiceSpeaking,
  onSpeakActiveExplanation,
  onPreviewAnticipationArrows,
}) {
  const gambit = detection?.gambit;
  const opening = detection?.opening;
  const forming = detection?.formingGambits || [];

  const isPlayerGambitSide =
    gambit && gambit.side === playerColor;
  const phaseFormulas = breakdown?.phaseInfo
    ? isPlayerGambitSide
      ? breakdown.phaseInfo.gambitPlayer
      : breakdown.phaseInfo.defender
    : [];

  // Pasangkan langkah per nomor langkah (Putih & Hitam)
  const movePairs = [];
  for (let i = 0; i < moveHistoryRecords.length; i += 2) {
    movePairs.push({
      moveNumber: Math.floor(i / 2) + 1,
      white: moveHistoryRecords[i] ? { ...moveHistoryRecords[i], ply: i + 1 } : null,
      black: moveHistoryRecords[i + 1] ? { ...moveHistoryRecords[i + 1], ply: i + 2 } : null,
    });
  }

  return (
    <div className="right-column">
      {/* 1. DETEKTOR GAMBIT & PEMBUKAAN REAL-TIME */}
      <div className={`detector-card ${gambit ? 'gambit-active' : ''}`}>
        <div className="detector-eyebrow">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={13} />
            {gambit ? 'GAMBIT TERDETEKSI OTOMATIS!' : 'DETEKTOR GAMBIT & PEMBUKAAN'}
          </span>
          {gambit && (
            <span className={`side-tag ${gambit.side === 'w' ? 'white' : 'black'}`}>
              {gambit.side === 'w' ? 'Gambit Putih' : 'Gambit Hitam'}
            </span>
          )}
        </div>

        {gambit ? (
          <>
            <div className="detector-title">
              {gambit.name}{' '}
              <span style={{ fontSize: '0.86rem', fontWeight: 600, color: '#fcd34d' }}>
                ({gambit.indonesianName})
              </span>
            </div>
            <p className="detector-subtitle">{gambit.summary}</p>
            <div className="counter-callout">
              <strong>Konter Grandmaster:</strong> {gambit.bestCounterName}
              <div style={{ marginTop: 4, opacity: 0.92 }}>{gambit.counterSummary}</div>
            </div>
            {mode === 'play' && (
              <div style={{ marginTop: 9 }}>
                <button
                  type="button"
                  className="mini-action-btn"
                  style={{ width: 'auto', padding: '5px 10px' }}
                  onClick={() => onOpenDemoForGambit(gambit.id)}
                >
                  Lihat Peragaan Lengkap {gambit.name} →
                </button>
              </div>
            )}
          </>
        ) : opening ? (
          <>
            <div className="detector-title">{opening.name}</div>
            <p className="detector-subtitle">{opening.desc}</p>
          </>
        ) : (
          <>
            <div className="detector-title">Siap Mendeteksi Gambitmu!</div>
            <p className="detector-subtitle">
              Gerakkan pion atau bidak di papan. Pelatih Grandmaster akan langsung mengenali gambit yang kamu mainkan, mengkonternya, dan menjelaskan kegunaan setiap langkah!
            </p>
          </>
        )}

        {/* Gambit yang tinggal 1-3 langkah terbentuk */}
        {!gambit && forming.length > 0 && mode === 'play' && (
          <div className="forming-box">
            <div className="forming-title">
              Klik untuk lihat panah masuk ke Gambit dari posisi ini:
            </div>
            <div className="forming-chips">
              {forming.slice(0, 5).map((item) => (
                <button
                  key={item.gambit.id}
                  type="button"
                  className="forming-chip"
                  onClick={() => onSuggestFormingMove(item)}
                  title={`Urutan menuju ${item.gambit.name}: ${item.remainingSequence.join(' ')}`}
                >
                  <span>{item.gambit.name}</span>
                  <code>{item.nextMoveSan}</code>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 2. KATA GRANDMASTER — PENJELASAN SETIAP LANGKAH */}
      <div className="coach-speech-card">
        <div className="coach-header-row">
          <span className="coach-badge">
            <Crown size={14} color="#f59e0b" />
            KATA PELATIH GRANDMASTER
          </span>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            {activeExplanation?.quality && (
              <span className={`quality-pill ${activeExplanation.quality.badgeColor}`}>
                {activeExplanation.quality.label}
              </span>
            )}
            <button
              type="button"
              className={`voice-mini-btn ${isVoiceSpeaking ? 'speaking' : ''}`}
              onClick={onSpeakActiveExplanation}
              title="Dengarkan penjelasan langkah ini dengan suara Bahasa Indonesia"
            >
              {isVoiceSpeaking ? <VolumeX size={13} /> : <Volume2 size={13} />}
              {isVoiceSpeaking ? 'Stop' : 'Bacakan'}
            </button>
          </div>
        </div>

        {hintExplanation && (
          <div
            className="coach-lesson-box"
            style={{
              marginTop: 0,
              marginBottom: 11,
              background: 'rgba(245, 158, 11, 0.16)',
              borderColor: 'rgba(245, 158, 11, 0.5)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 800, color: '#fde68a', marginBottom: 4 }}>
              <Lightbulb size={14} /> Saran Grandmaster Untukmu: {hintExplanation.san}
            </div>
            <div>{hintExplanation.purpose}</div>
          </div>
        )}

        {activeExplanation ? (
          <>
            <div className="coach-headline">{activeExplanation.headline}</div>
            <div className="coach-move-sub">{activeExplanation.moveLabel}</div>
            <div className="coach-purpose-box">{activeExplanation.purpose}</div>

            {activeExplanation.anticipation && (
              <div className="anticipation-stack">
                <div className="anticipation-warn-box">
                  <div className="anticipation-title warn">
                    <AlertTriangle size={14} /> Antisipasi Pergerakan Lawan
                  </div>
                  <div>{activeExplanation.anticipation.anticipationText}</div>
                </div>

                <div className="anticipation-solve-box">
                  <div className="anticipation-title solve">
                    <ShieldCheck size={14} /> Cara Mengatasi Antisipasinya
                  </div>
                  <div>{activeExplanation.anticipation.counterText}</div>
                </div>

                {activeExplanation.anticipation.arrows?.length > 0 && onPreviewAnticipationArrows && (
                  <button
                    type="button"
                    className="anticipation-arrow-btn"
                    onClick={() => onPreviewAnticipationArrows(activeExplanation.anticipation.arrows)}
                  >
                    <Eye size={13} /> Tunjukkan Panah Antisipasi (Merah) &amp; Solusi (Hijau) di Papan
                  </button>
                )}
              </div>
            )}

            {activeExplanation.tactics && activeExplanation.tactics.length > 0 && (
              <div className="tactic-tags-row">
                {activeExplanation.tactics.map((tag, idx) => (
                  <span key={`${tag}-${idx}`} className="tactic-tag">
                    # {tag}
                  </span>
                ))}
              </div>
            )}

            {activeExplanation.gmLesson && (
              <div className="coach-lesson-box">
                <strong>Catatan GM:</strong> {activeExplanation.gmLesson}
              </div>
            )}
          </>
        ) : (
          <div className="coach-purpose-box">
            Mulai gerakkan pion (coba <strong>1.d4</strong> lalu <strong>2.c4</strong> untuk Queen&apos;s Gambit, atau <strong>1.e4</strong> lalu <strong>2.f4</strong> untuk King&apos;s Gambit). Setiap kali saya mengkonter langkahmu, saya akan jelaskan tujuannya secara rinci di sini!
          </div>
        )}

        {/* Evaluasi langkah terakhir user (saat GM baru selesai membalas) */}
        {lastUserExplanation &&
          activeExplanation &&
          lastUserExplanation !== activeExplanation &&
          mode !== 'demo' && (
            <div className="user-eval-subcard">
              <div className="coach-header-row" style={{ marginBottom: 6 }}>
                <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#94a3b8' }}>
                  EVALUASI LANGKAHMU ({lastUserExplanation.san})
                </span>
                {lastUserExplanation.quality && (
                  <span className={`quality-pill ${lastUserExplanation.quality.badgeColor}`}>
                    {lastUserExplanation.quality.label}
                  </span>
                )}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>
                {lastUserExplanation.quality?.summary || lastUserExplanation.purpose}
              </div>
            </div>
          )}

        {/* Pelindung Blunder */}
        {blunderWarning && mode === 'play' && (
          <div className="blunder-guard-banner">
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700 }}>
              <AlertTriangle size={15} color="#fb7185" />
              Peringatan Pelatih GM: Langkah {blunderWarning.playedSan} tadi cukup berisiko!
            </div>
            <div>
              Saran Grandmaster sebelumnya adalah{' '}
              <strong style={{ color: '#fde68a' }}>{blunderWarning.bestMoveSan}</strong>. Mau coba ulang langkah itu?
            </div>
            <div className="blunder-btn-row">
              <button
                type="button"
                className="tool-btn primary"
                style={{ padding: '6px 10px', fontSize: '0.76rem' }}
                onClick={onUndoBlunder}
              >
                <RotateCcw size={13} /> Ulangi &amp; Tunjukkan Panah GM
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 3. FASE PERMAINAN (AWAL -> TENGAH -> AKHIR) & RUMUS GM */}
      <div className="panel-card">
        <div className="panel-heading">
          <h2>
            <Compass size={16} color="#38bdf8" />
            Rumus Fase Permainan (Awal → Akhir)
          </h2>
        </div>

        <div className="phase-stepper">
          {[
            { id: 'opening', label: '1. Opening' },
            { id: 'middlegame', label: '2. Tengah' },
            { id: 'endgame', label: '3. Akhir' },
          ].map((ph) => (
            <div
              key={ph.id}
              className={`phase-pill ${breakdown?.phaseId === ph.id ? 'active' : ''}`}
            >
              {ph.label}
            </div>
          ))}
        </div>

        {breakdown && (
          <div className="metrics-grid">
            <div className="metric-box">
              <div className="metric-label">Keseimbangan Materi</div>
              <div className="metric-val">
                {breakdown.materialDiff === 0
                  ? 'Seimbang (0)'
                  : breakdown.materialDiff > 0
                  ? `Putih +${breakdown.materialDiff}`
                  : `Hitam +${Math.abs(breakdown.materialDiff)}`}
              </div>
            </div>
            <div className="metric-box">
              <div className="metric-label">Perkembangan Perwira</div>
              <div className="metric-val">
                P: {breakdown.whiteDeveloped}/4 • H: {breakdown.blackDeveloped}/4
              </div>
            </div>
            <div className="metric-box">
              <div className="metric-label">Kontrol Pusat</div>
              <div className="metric-val">
                Putih {breakdown.whiteCenter} vs Hitam {breakdown.blackCenter}
              </div>
            </div>
            <div className="metric-box">
              <div className="metric-label">Keamanan Raja</div>
              <div className="metric-val">
                P: {breakdown.whiteKingCastled ? 'Rokade ✓' : 'Belum'} • H:{' '}
                {breakdown.blackKingCastled ? 'Rokade ✓' : 'Belum'}
              </div>
            </div>
          </div>
        )}

        <div
          style={{
            fontSize: '0.74rem',
            fontWeight: 700,
            color: '#fde68a',
            marginBottom: 6,
          }}
        >
          {isPlayerGambitSide
            ? 'Rumus Pelaku Gambit di Fase Ini:'
            : 'Rumus Konter & Strategi GM di Fase Ini:'}
        </div>
        <ul className="formula-list">
          {phaseFormulas.map((rule, idx) => (
            <li key={idx}>{rule}</li>
          ))}
        </ul>
      </div>

      {/* 4. RIWAYAT LANGKAH INTERAKTIF */}
      <div className="panel-card">
        <div className="panel-heading" style={{ marginBottom: 8 }}>
          <h2>
            <History size={16} color="#94a3b8" />
            Riwayat Langkah ({moveHistoryRecords.length} ply)
          </h2>
          <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
            Klik langkah untuk review
          </span>
        </div>

        {movePairs.length === 0 ? (
          <div style={{ fontSize: '0.79rem', color: '#64748b' }}>
            Belum ada langkah dimainkan.
          </div>
        ) : (
          <div className="moves-scroll">
            {movePairs.map((pair) => (
              <div key={pair.moveNumber} className="move-pair-row">
                <span className="move-num">{pair.moveNumber}.</span>
                {pair.white ? (
                  <button
                    type="button"
                    className={`move-chip ${activePlyIndex === pair.white.ply ? 'active' : ''}`}
                    onClick={() => onSelectPly(pair.white.ply)}
                  >
                    {pair.white.san}
                  </button>
                ) : (
                  <span />
                )}
                {pair.black ? (
                  <button
                    type="button"
                    className={`move-chip ${activePlyIndex === pair.black.ply ? 'active' : ''}`}
                    onClick={() => onSelectPly(pair.black.ply)}
                  >
                    {pair.black.san}
                  </button>
                ) : (
                  <span />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
