import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Chess } from 'chess.js';
import {
  Compass,
  Sparkles,
  RotateCcw,
  RefreshCw,
  ArrowUpDown,
  Play,
  Swords,
  Volume2,
  VolumeX,
  Bot,
  Target,
  Shield,
  AlertTriangle,
  ShieldCheck,
  Eye,
} from 'lucide-react';
import { GAMBITS } from '../data/gambits.js';
import { detectOpeningAndGambit } from '../engine/gambitDetector.js';
import { gmEngine } from '../engine/engineClient.js';
import { analyzePositionBreakdown, uciToSan, explainMove } from '../engine/gmExplainer.js';
import { ChessBoard } from './ChessBoard.jsx';
import { EvalBar } from './EvalBar.jsx';
import { soundEngine } from '../utils/sound.js';
import { voiceCoach } from '../utils/voiceCoach.js';

const START_FEN = new Chess().fen();

// Skenario populer "Kalau musuh mulai begini, bagusnya pakai Gambit & Strategi apa?"
const ENEMY_SCENARIOS = [
  {
    id: 'enemy-e4',
    title: 'Musuh Buka 1.e4 (Kamu Hitam)',
    sideForUser: 'b',
    moves: ['e4'],
    strategyHeadline: 'Balas Agresif atau Pasang Trap Melawan 1.e4!',
    strategyDetail:
      'Melawan 1.e4, kamu punya 3 gaya andalan: (1) Main 1...e5 untuk masuk ke jebakan Blackburne Shilling / Stafford / Traxler / Elephant Gambit; (2) Main 1...c5 (Sisilia) untuk pertarungan tajam; atau (3) Main 1...c6 (Caro-Kann) untuk pertahanan paling solid.',
    recommendedGambitIds: ['stafford-gambit', 'blackburne-shilling-gambit', 'traxler-counterattack', 'elephant-gambit', 'schliemann-gambit'],
  },
  {
    id: 'enemy-d4',
    title: 'Musuh Buka 1.d4 (Kamu Hitam)',
    sideForUser: 'b',
    moves: ['d4'],
    strategyHeadline: 'Bongkar Pembukaan 1.d4 dengan Gambit Kejutan!',
    strategyDetail:
      'Pemain 1.d4 biasanya suka permainan tenang. Kagetkan mereka dengan: (1) Englund Gambit (1...e5) untuk jebakan skakmat 8 langkah; (2) 1...Nf6 lalu Budapest Gambit (2...e5) atau Benko Gambit (2...c5 3.d5 b5) yang menekan sampai endgame; atau (3) 1...d5 lalu Magnus Gambit (3...a6!).',
    recommendedGambitIds: ['englund-gambit', 'budapest-gambit', 'benko-gambit', 'magnus-gambit'],
  },
  {
    id: 'enemy-e5',
    title: 'Musuh Balas 1...e5 (Kamu Putih)',
    sideForUser: 'w',
    moves: ['e4', 'e5'],
    strategyHeadline: 'Surga Gambit Putih! Pilih Gaya Seranganmu:',
    strategyDetail:
      'Dari 1.e4 e5, hampir semua gambit mematikan Putih terbuka lebar! Mau langsung tajam di langkah ke-2? Pilih King\'s Gambit (2.f4) atau Danish Gambit (2.d4). Mau jebakan pintar? Pilih Vienna Gambit (2.Nc3) atau kembangkan 2.Nf3 menuju Evans, Italian, Fried Liver, atau Halloween Gambit!',
    recommendedGambitIds: ['kings-gambit', 'vienna-gambit', 'danish-gambit', 'evans-gambit', 'italian-gambit', 'halloween-gambit', 'fried-liver-attack'],
  },
  {
    id: 'enemy-d5',
    title: 'Musuh Balas 1...d5 (Kamu Putih)',
    sideForUser: 'w',
    moves: ['d4', 'd5'],
    strategyHeadline: 'Dominasi Pusat 1.d4 d5 — Solid atau Agresif!',
    strategyDetail:
      'Pilih Queen\'s Gambit (2.c4) untuk penguasaan pusat paling klasik dan solid. Kalau mau bikin musuh kaget dari Sistem London, main 2.Bf4 c5 3.e4!? (London System Gambit), atau langsung gas dengan Blackmar-Diemer Gambit (2.e4)!',
    recommendedGambitIds: ['queens-gambit', 'london-system-gambit', 'blackmar-diemer-gambit'],
  },
  {
    id: 'enemy-c5',
    title: 'Musuh Main Sisilia 1...c5 (Kamu Putih)',
    sideForUser: 'w',
    moves: ['e4', 'c5'],
    strategyHeadline: 'Hancurkan Pertahanan Sisilia dengan Smith-Morra!',
    strategyDetail:
      'Banyak pemula bingung menghadapi 1...c5 (Sicilian Defense). Solusi paling simpel & mematikan: mainkan Smith-Morra Gambit (2.d4 cxd4 3.c3!). Kamu korbankan 1 pion demi lajur c & d terbuka lebar dan serangan kilat!',
    recommendedGambitIds: ['smith-morra-gambit'],
  },
  {
    id: 'enemy-c6',
    title: 'Musuh Main Caro-Kann 1...c6 (Kamu Putih)',
    sideForUser: 'w',
    moves: ['e4', 'c6'],
    strategyHeadline: 'Ledakkan Pertahanan Solid Caro-Kann pakai Alien Gambit!',
    strategyDetail:
      'Caro-Kann terkenal sangat keras ditembus. Kalau mau memaksa lawan keluar dari zona nyaman, siapkan jalur Alien Gambit: 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Ng5 h6 6.Nxf7!!',
    recommendedGambitIds: ['alien-gambit'],
  },
  {
    id: 'enemy-italian',
    title: 'Musuh Main Italian 3.Bc4 (Kamu Hitam)',
    sideForUser: 'b',
    moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4'],
    strategyHeadline: 'Pasang Trap Balik Melawan Italian Game!',
    strategyDetail:
      'Melawan Italian Game (3.Bc4), kamu bisa memasang jebakan skakmat 7 langkah Blackburne Shilling (3...Nd4!), atau main 3...Nf6 — jika Putih serakah main 4.Ng5, ledakkan balik dengan Traxler Counterattack (4...Bc5!!)!',
    recommendedGambitIds: ['blackburne-shilling-gambit', 'traxler-counterattack'],
  },
  {
    id: 'enemy-ruy',
    title: 'Musuh Main Ruy Lopez 3.Bb5 (Kamu Hitam)',
    sideForUser: 'b',
    moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5'],
    strategyHeadline: 'Balas Tekanan Ruy Lopez dengan 3 Senjata Hitam!',
    strategyDetail:
      'Jangan mau ditekan terus di Ruy Lopez! Pilih: (1) Schliemann Gambit (3...f5!) untuk serangan balik instan; (2) 3...Nf6 lalu Fishing Pole Trap (...Ng4 + ...h5!) kalau Putih rokade; atau (3) Marshall Attack (8...d5!) untuk level Master!',
    recommendedGambitIds: ['schliemann-gambit', 'fishing-pole-trap', 'marshall-attack'],
  },
  {
    id: 'enemy-london',
    title: 'Musuh Main London 2.Bf4 (Kamu Hitam)',
    sideForUser: 'b',
    moves: ['d4', 'd5', 'Bf4'],
    strategyHeadline: 'Cara Jitu Membongkar Sistem London!',
    strategyDetail:
      'Jangan biarkan pemain London membangun piramida nyamannya! Langsung pukul pusat dengan 2...c5!, lalu ikuti ...Nc6 dan ...Qb6 untuk menekan pion d4 dan pion b2 Putih bersamaan!',
    recommendedGambitIds: ['london-system-gambit'],
  },
  {
    id: 'enemy-scholars',
    title: 'Musuh Mau Skakmat 4 Langkah 2.Qh5 (Kamu Hitam)',
    sideForUser: 'b',
    moves: ['e4', 'e5', 'Qh5'],
    strategyHeadline: 'Hukum Menteri yang Keluar Terlalu Cepat!',
    strategyDetail:
      'Tetap tenang! Langkah 1: lindungi pion e5 dulu pakai 2...Nc6! (JANGAN 2...g6?? karena kena Qxe5+ garpu Benteng h8!). Langkah 2: setelah Putih main 3.Bc4, baru dorong 3...g6! menutup f7 sambil mengusir Menteri! Langkah 3: jika 4.Qf3, tutup selamanya pakai 4...Nf6!.',
    recommendedGambitIds: [],
  },
];

export function StrategyAdvisor({
  boardTheme,
  showArrows,
  voiceAutoEnabled,
  onStartDemo,
  onStartPractice,
}) {
  const [sanHistory, setSanHistory] = useState(['e4']);
  const [orientation, setOrientation] = useState('b');
  const [selectedScenarioId, setSelectedScenarioId] = useState('enemy-e4');
  const [previewArrows, setPreviewArrows] = useState([]);
  const [engineAnalysis, setEngineAnalysis] = useState({
    loading: false,
    scoreCp: 20,
    mateIn: null,
    topMoves: [],
  });
  const [lastMoveInfo, setLastMoveInfo] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    return voiceCoach.subscribe((st) => setIsSpeaking(st.speaking));
  }, []);

  // Bangun posisi chess dari sanHistory
  const { chess, fen, lastMove } = useMemo(() => {
    const c = new Chess();
    let last = null;
    for (const san of sanHistory) {
      const mv = c.move(san);
      if (mv) last = { from: mv.from, to: mv.to, san: mv.san };
    }
    return { chess: c, fen: c.fen(), lastMove: last };
  }, [sanHistory]);

  const detection = useMemo(() => detectOpeningAndGambit(sanHistory), [sanHistory]);
  const breakdown = useMemo(() => analyzePositionBreakdown(chess), [chess]);

  // Skenario aktif jika sanHistory cocok dengan salah satu skenario preset
  const activeScenario = useMemo(() => {
    const exact = ENEMY_SCENARIOS.find(
      (s) => s.moves.length === sanHistory.length && s.moves.every((m, idx) => m === sanHistory[idx])
    );
    return exact || null;
  }, [sanHistory]);

  // Daftar gambit yang direkomendasikan dari posisi papan saat ini (otomatis + skenario!)
  const recommendedGambits = useMemo(() => {
    const list = [];
    const seen = new Set();

    // 1. Jika sudah masuk gambit tertentu, taruh paling atas
    if (detection.gambit) {
      seen.add(detection.gambit.id);
      list.push({
        gambit: detection.gambit,
        nextMoveSan: null,
        statusLabel: 'Sedang Aktif di Papan!',
      });
    }

    // 2. Gambit yang tinggal 1-4 langkah terbentuk dari posisi saat ini
    for (const item of detection.formingGambits) {
      if (!seen.has(item.gambit.id)) {
        seen.add(item.gambit.id);
        list.push({
          gambit: item.gambit,
          nextMoveSan: item.nextMoveSan,
          remainingSequence: item.remainingSequence,
          statusLabel:
            item.remainingMoves === 1
              ? `1 langkah lagi: ${item.nextMoveSan}`
              : `Mulai dengan: ${item.nextMoveSan} (${item.remainingSequence.join(' ')})`,
        });
      }
    }

    // 3. Rekomendasi skenario preset
    if (activeScenario) {
      for (const gId of activeScenario.recommendedGambitIds) {
        if (!seen.has(gId)) {
          const g = GAMBITS.find((item) => item.id === gId);
          if (g) {
            seen.add(g.id);
            const nextMove =
              g.triggerMoves.length > sanHistory.length ? g.triggerMoves[sanHistory.length] : null;
            list.push({
              gambit: g,
              nextMoveSan: nextMove,
              statusLabel: `Jalur: ${g.triggerMoves.join(' ')}`,
            });
          }
        }
      }
    }

    return list.slice(0, 7);
  }, [detection, activeScenario, sanHistory]);

  // Jalankan analisis mesin GM real-time setiap posisi berubah
  useEffect(() => {
    let cancelled = false;
    if (chess.isGameOver()) {
      setEngineAnalysis({ loading: false, scoreCp: 0, mateIn: null, topMoves: [] });
      return;
    }

    setEngineAnalysis((prev) => ({ ...prev, loading: true }));
    gmEngine
      .search(fen, { level: 'master', maxDepth: 6, timeMs: 360 })
      .then((res) => {
        if (cancelled || !res) return;
        const formattedTop = (res.topMoves || []).map((tm) => ({
          uci: tm.uci,
          san: uciToSan(fen, tm.uci) || tm.uci,
          scoreCp: tm.scoreCp,
        }));
        setEngineAnalysis({
          loading: false,
          scoreCp: res.scoreCp,
          mateIn: res.mateIn,
          topMoves: formattedTop,
        });
      })
      .catch(() => {
        if (!cancelled) setEngineAnalysis((prev) => ({ ...prev, loading: false }));
      });

    return () => {
      cancelled = true;
    };
  }, [fen, chess]);

  // Gerakkan bidak bebas (Putih ATAU Hitam!) di papan Lab Penasihat
  const handleFreeBoardMove = useCallback(
    ({ from, to, promotion }) => {
      const c = new Chess(fen);
      let mv;
      try {
        mv = c.move({ from, to, promotion: promotion || 'q' });
      } catch {
        return;
      }
      if (!mv) return;

      const nextSans = [...sanHistory, mv.san];
      const nextDetect = detectOpeningAndGambit(nextSans);
      const exp = explainMove({
        moveObj: mv,
        fenBefore: fen,
        fenAfter: c.fen(),
        sanHistoryAfter: nextSans,
        isGmMove: false,
        gambitDetection: nextDetect,
      });

      setSanHistory(nextSans);
      setSelectedScenarioId(null);
      setPreviewArrows(exp.arrows || []);
      setLastMoveInfo(exp);
      soundEngine.playMove();

      if (voiceAutoEnabled) {
        voiceCoach.speak(exp.spokenSummary || exp.purpose);
      }
    },
    [fen, sanHistory, voiceAutoEnabled]
  );

  // Pilih skenario musuh preset
  const applyScenario = (scenario) => {
    setSelectedScenarioId(scenario.id);
    setSanHistory([...scenario.moves]);
    setOrientation(scenario.sideForUser);
    setPreviewArrows([]);
    setLastMoveInfo(null);
    soundEngine.playMove();
    if (voiceAutoEnabled) {
      voiceCoach.speak(`${scenario.title}. ${scenario.strategyHeadline} ${scenario.strategyDetail}`);
    }
  };

  // Klik "Biarkan GM Main 1 Langkah Terbaik"
  const playEngineBestMove = () => {
    const best = engineAnalysis.topMoves[0];
    if (!best || !best.uci || best.uci.length < 4) return;
    handleFreeBoardMove({
      from: best.uci.slice(0, 2),
      to: best.uci.slice(2, 4),
      promotion: best.uci[4] || undefined,
    });
  };

  // Preview panah saat klik saran gambit atau saran engine
  const showMoveArrow = (sanOrUci, isUci = false) => {
    try {
      const c = new Chess(fen);
      const mv = isUci
        ? c.move({ from: sanOrUci.slice(0, 2), to: sanOrUci.slice(2, 4), promotion: sanOrUci[4] })
        : c.move(sanOrUci);
      if (mv) {
        setPreviewArrows([{ from: mv.from, to: mv.to, color: 'gold' }]);
      }
    } catch {
      // ignore
    }
  };

  const speakCurrentAdvice = () => {
    if (isSpeaking) {
      voiceCoach.stop();
      return;
    }
    if (lastMoveInfo) {
      voiceCoach.speak(lastMoveInfo.spokenSummary || lastMoveInfo.purpose, true);
    } else if (activeScenario) {
      voiceCoach.speak(`${activeScenario.strategyHeadline} ${activeScenario.strategyDetail}`, true);
    } else if (detection.gambit) {
      voiceCoach.speak(
        `${detection.gambit.name}. ${detection.gambit.summary} Konter terbaik: ${detection.gambit.counterSummary}`,
        true
      );
    } else {
      const topSan = engineAnalysis.topMoves[0]?.san;
      voiceCoach.speak(
        topSan
          ? `Untuk giliran ${chess.turn() === 'w' ? 'Putih' : 'Hitam'} saat ini, langkah terkuat Grandmaster adalah ${topSan}.`
          : 'Gerakkan bidak Putih atau Hitam di papan untuk menanyakan strategi dan gambit terbaik kepada Grandmaster.',
        true
      );
    }
  };

  const turnLabel = chess.turn() === 'w' ? 'Putih (♔)' : 'Hitam (♚)';

  return (
    <main className="academy-workspace">
      {/* LEFT: SKENARIO "MUSUH MULAI BEGINI -> PAKAI APA?" */}
      <aside className="left-column">
        <div className="panel-card">
          <div className="panel-heading">
            <h2>
              <Target size={16} color="#f59e0b" />
              Musuh Mulai Begini → Pakai Apa?
            </h2>
          </div>
          <p style={{ fontSize: '0.76rem', color: '#94a3b8', marginBottom: 10 }}>
            Pilih langkah pembukaan musuh di bawah, <strong>ATAU gerakkan sendiri bidak Putih &amp; Hitam bebas di papan!</strong>
          </p>

          <div className="gambit-list-scroll" style={{ maxHeight: 590 }}>
            {ENEMY_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                className={`gambit-item-card ${selectedScenarioId === sc.id ? 'selected' : ''}`}
                onClick={() => applyScenario(sc)}
              >
                <div className="gambit-card-top">
                  <span className="gambit-card-name" style={{ fontSize: '0.82rem' }}>
                    {sc.title}
                  </span>
                </div>
                <div className="gambit-moves-mono">{sc.moves.join(' ')}</div>
                <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                  {sc.strategyHeadline}
                </div>
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* CENTER: PAPAN LAB BEBAS 2 SISI (ATUR SEMUA BIDAK) */}
      <section className="center-column">
        <div className="mode-banner">
          <div className="mode-banner-text">
            <strong>Mode Penasihat &amp; Lab Bebas 2-Sisi:</strong> Kamu bebas menggerakkan <strong>Putih &amp; Hitam</strong> untuk mengetes skenario apa pun!
          </div>
          <span className="quality-pill gold">Giliran: {turnLabel}</span>
        </div>

        <div className="board-stage-row">
          <EvalBar
            scoreCp={engineAnalysis.scoreCp}
            mateIn={engineAnalysis.mateIn}
            orientation={orientation}
          />
          <ChessBoard
            fen={fen}
            orientation={orientation}
            interactive={!chess.isGameOver()}
            allowedColor={null}
            lastMove={lastMove}
            arrows={previewArrows}
            showArrows={showArrows}
            boardTheme={boardTheme}
            onMove={handleFreeBoardMove}
          />
        </div>

        <div className="board-toolbar">
          <div className="toolbar-group">
            <button
              type="button"
              className="tool-btn"
              disabled={sanHistory.length === 0}
              onClick={() => {
                setSanHistory((prev) => prev.slice(0, -1));
                setPreviewArrows([]);
                setLastMoveInfo(null);
              }}
            >
              <RotateCcw size={14} /> Mundur 1 Langkah
            </button>
            <button
              type="button"
              className="tool-btn primary"
              disabled={engineAnalysis.loading || engineAnalysis.topMoves.length === 0}
              onClick={playEngineBestMove}
              title="Biarkan Grandmaster langsung menjalankan langkah terbaik di posisi ini"
            >
              <Bot size={14} /> Jalankan Langkah GM Terbaik
            </button>
          </div>
          <div className="toolbar-group">
            <button
              type="button"
              className="tool-btn"
              onClick={() => setOrientation((o) => (o === 'w' ? 'b' : 'w'))}
            >
              <ArrowUpDown size={14} /> Putar
            </button>
            <button
              type="button"
              className="tool-btn"
              onClick={() => {
                setSanHistory([]);
                setSelectedScenarioId(null);
                setPreviewArrows([]);
                setLastMoveInfo(null);
              }}
            >
              <RefreshCw size={14} /> Papan Awal
            </button>
          </div>
        </div>
      </section>

      {/* RIGHT: REKOMENDASI GAMBIT & STRATEGI GM */}
      <aside className="right-column">
        {/* 1. Strategi Utama Posisi Ini */}
        <div className={`detector-card ${detection.gambit || activeScenario ? 'gambit-active' : ''}`}>
          <div className="detector-eyebrow">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Compass size={14} />
              SARAN STRATEGI GRANDMASTER
            </span>
            <button
              type="button"
              className={`voice-mini-btn ${isSpeaking ? 'speaking' : ''}`}
              onClick={speakCurrentAdvice}
            >
              {isSpeaking ? <VolumeX size={13} /> : <Volume2 size={13} />}
              {isSpeaking ? 'Stop' : 'Bacakan'}
            </button>
          </div>

          {activeScenario ? (
            <>
              <div className="detector-title">{activeScenario.strategyHeadline}</div>
              <p className="detector-subtitle" style={{ color: '#f1f5f9' }}>
                {activeScenario.strategyDetail}
              </p>
            </>
          ) : detection.gambit ? (
            <>
              <div className="detector-title">
                {detection.gambit.name} ({detection.gambit.indonesianName})
              </div>
              <p className="detector-subtitle">{detection.gambit.summary}</p>
              <div className="counter-callout">
                <strong>Strategi Konter GM:</strong> {detection.gambit.counterSummary}
              </div>
            </>
          ) : (
            <>
              <div className="detector-title">
                {detection.opening ? detection.opening.name : `Analisis Posisi (Langkah ${sanHistory.length})`}
              </div>
              <p className="detector-subtitle">
                {lastMoveInfo
                  ? lastMoveInfo.purpose
                  : detection.opening?.desc ||
                    `Saat ini giliran ${turnLabel}. Gunakan rekomendasi Gambit dan 3 langkah terkuat GM di bawah untuk merencanakan seranganmu!`}
              </p>
            </>
          )}

          {lastMoveInfo?.anticipation && (
            <div className="anticipation-stack" style={{ marginTop: 11 }}>
              <div className="anticipation-warn-box">
                <div className="anticipation-title warn">
                  <AlertTriangle size={14} /> Antisipasi Pergerakan Lawan
                </div>
                <div>{lastMoveInfo.anticipation.anticipationText}</div>
              </div>
              <div className="anticipation-solve-box">
                <div className="anticipation-title solve">
                  <ShieldCheck size={14} /> Cara Mengatasi Antisipasinya
                </div>
                <div>{lastMoveInfo.anticipation.counterText}</div>
              </div>
              {lastMoveInfo.anticipation.arrows?.length > 0 && (
                <button
                  type="button"
                  className="anticipation-arrow-btn"
                  onClick={() => setPreviewArrows(lastMoveInfo.anticipation.arrows)}
                >
                  <Eye size={13} /> Tunjukkan Panah Antisipasi &amp; Solusi di Papan
                </button>
              )}
            </div>
          )}
        </div>

        {/* 2. Top 3 Langkah Terkuat Mesin GM di Posisi Ini */}
        <div className="panel-card">
          <div className="panel-heading" style={{ marginBottom: 8 }}>
            <h2>
              <Sparkles size={16} color="#10b981" />
              3 Langkah Terkuat GM untuk {turnLabel}
            </h2>
          </div>
          {engineAnalysis.loading ? (
            <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
              Grandmaster sedang menghitung variasi terbaik...
            </div>
          ) : (
            <div className="top-moves-list">
              {engineAnalysis.topMoves.map((tm, idx) => {
                const pawns = (tm.scoreCp / 100).toFixed(1);
                const sign = tm.scoreCp > 5 ? '+' : '';
                return (
                  <button
                    key={tm.uci}
                    type="button"
                    className="top-move-row"
                    onMouseEnter={() => showMoveArrow(tm.uci, true)}
                    onClick={() =>
                      handleFreeBoardMove({
                        from: tm.uci.slice(0, 2),
                        to: tm.uci.slice(2, 4),
                        promotion: tm.uci[4] || undefined,
                      })
                    }
                    title="Klik untuk langsung jalankan langkah ini di papan!"
                  >
                    <span className="top-move-rank">#{idx + 1}</span>
                    <span className="top-move-san">{tm.san}</span>
                    <span className="top-move-eval">
                      {sign}
                      {pawns}
                    </span>
                    <span className="top-move-cta">Coba →</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 3. Rekomendasi Gambit & Trap yang Bisa Dipakai dari Posisi Ini */}
        <div className="panel-card">
          <div className="panel-heading" style={{ marginBottom: 8 }}>
            <h2>
              <Swords size={16} color="#f59e0b" />
              Gambit &amp; Trap Cocok dari Posisi Ini ({recommendedGambits.length})
            </h2>
          </div>

          {recommendedGambits.length === 0 ? (
            <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
              Posisi ini sudah masuk jalur permainan tengah/bebas (Fase: <strong>{breakdown.phaseInfo.name}</strong>). Gunakan 3 langkah terkuat GM di atas atau tekan <strong>Papan Awal</strong> untuk memilih pembukaan lain!
            </div>
          ) : (
            <div className="gambit-list-scroll" style={{ maxHeight: 330 }}>
              {recommendedGambits.map(({ gambit, nextMoveSan, statusLabel }) => (
                <div
                  key={gambit.id}
                  className="gambit-item-card"
                  onMouseEnter={() => nextMoveSan && showMoveArrow(nextMoveSan, false)}
                >
                  <div className="gambit-card-top">
                    <span className="gambit-card-name">{gambit.name}</span>
                    <span className={`side-tag ${gambit.side === 'w' ? 'white' : 'black'}`}>
                      {gambit.side === 'w' ? 'Putih' : 'Hitam'}
                    </span>
                  </div>
                  <div className="gambit-moves-mono">{statusLabel}</div>
                  <div style={{ fontSize: '0.73rem', color: '#cbd5e1', marginBottom: 6 }}>
                    {gambit.style} • {gambit.indonesianName}
                  </div>
                  <div className="gambit-card-actions">
                    <button
                      type="button"
                      className="mini-action-btn"
                      onClick={() => onStartDemo(gambit.id)}
                    >
                      <Play size={12} /> Peragakan
                    </button>
                    <button
                      type="button"
                      className="mini-action-btn practice"
                      onClick={() => onStartPractice(gambit.id, gambit.side)}
                    >
                      <Swords size={12} /> Latih
                    </button>
                    <button
                      type="button"
                      className="mini-action-btn practice"
                      onClick={() => onStartPractice(gambit.id, gambit.side === 'w' ? 'b' : 'w')}
                    >
                      <Shield size={12} /> Konter
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </main>
  );
}
