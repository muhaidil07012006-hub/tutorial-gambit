import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { Chess } from 'chess.js';
import {
  Crown,
  Swords,
  BookOpen,
  GraduationCap,
  Volume2,
  VolumeX,
  RotateCcw,
  RefreshCw,
  Lightbulb,
  ArrowUpDown,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  X,
  Sparkles,
  Mic,
  MicOff,
  Compass,
  Unlock,
  Lock,
  Bot,
  Target,
} from 'lucide-react';
import { GAMBITS, PHASE_FORMULAS } from './data/gambits.js';
import { detectOpeningAndGambit, getBookCounterMove } from './engine/gambitDetector.js';
import { gmEngine } from './engine/engineClient.js';
import {
  analyzePositionBreakdown,
  buildAnticipationGuide,
  explainMove,
  gradePlayerMove,
  uciToSan,
} from './engine/gmExplainer.js';
import { ChessBoard } from './components/ChessBoard.jsx';
import { EvalBar } from './components/EvalBar.jsx';
import { ChessPiece } from './components/ChessPiece.jsx';
import { GambitLibrary } from './components/GambitLibrary.jsx';
import { CoachPanel } from './components/CoachPanel.jsx';
import { TutorialAcademy } from './components/TutorialAcademy.jsx';
import { StrategyAdvisor } from './components/StrategyAdvisor.jsx';
import { soundEngine } from './utils/sound.js';
import { voiceCoach } from './utils/voiceCoach.js';

const START_FEN = new Chess().fen();

function buildDemoTimeline(gambit, line) {
  const chess = new Chess();
  const records = [];
  const sanSoFar = [];
  for (let i = 0; i < line.moves.length; i++) {
    const step = line.moves[i];
    const fenBefore = chess.fen();
    const moveObj = chess.move(step.san);
    if (!moveObj) break;
    sanSoFar.push(moveObj.san);
    const fenAfter = chess.fen();
    const detection = detectOpeningAndGambit(sanSoFar);
    const explanation = explainMove({
      moveObj,
      fenBefore,
      fenAfter,
      sanHistoryAfter: [...sanSoFar],
      isGmMove: moveObj.color !== gambit.side,
      bookOverride: { ...step, gambit, line },
      gambitDetection: detection,
    });
    records.push({
      san: moveObj.san,
      from: moveObj.from,
      to: moveObj.to,
      color: moveObj.color,
      fenBefore,
      fenAfter,
      explanation,
      scoreCp: 0,
      mateIn: null,
    });
  }
  return records;
}

export default function App() {
  // Mode utama: 'play' (Main & Konter GM), 'demo' (Peragakan Semua Gambit), 'practice' (Latihan Gambit), 'tutorial' (Sekolah Taktik & Pin)
  const [mode, setMode] = useState('play');

  // Pengaturan permainan
  const [playerColor, setPlayerColor] = useState('w');
  const [orientation, setOrientation] = useState('w');
  const [aiLevel, setAiLevel] = useState('gm'); // 'gm' | 'master' | 'club' | 'beginner'
  const [openingPromptStyle, setOpeningPromptStyle] = useState('auto'); // 'auto' | 'sicilian' | 'carokann' | 'd4'
  const [showArrows, setShowArrows] = useState(true);
  const [blunderGuard, setBlunderGuard] = useState(true);
  const [soundOn, setSoundOn] = useState(true);
  const [voiceAuto, setVoiceAuto] = useState(true);
  const [voiceRate, setVoiceRate] = useState(1.05);
  const [isVoiceSpeaking, setIsVoiceSpeaking] = useState(false);
  const [boardTheme, setBoardTheme] = useState('walnut');
  const [showGuideModal, setShowGuideModal] = useState(false);

  // State papan & riwayat
  // records[i] adalah ply ke-(i+1); activePlyIndex = 0 berarti posisi awal, = records.length berarti posisi terbaru
  const [records, setRecords] = useState([]);
  const [activePlyIndex, setActivePlyIndex] = useState(0);
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [evalState, setEvalState] = useState({ scoreCp: 20, mateIn: null });
  const [blunderWarning, setBlunderWarning] = useState(null);
  const [hintState, setHintState] = useState(null); // { arrows, explanation }
  const [customArrows, setCustomArrows] = useState([]);
  const [lastDetectedGambitId, setLastDetectedGambitId] = useState(null);

  // State Demo & Latihan Gambit
  const [selectedGambitId, setSelectedGambitId] = useState(GAMBITS[0].id);
  const [selectedLineId, setSelectedLineId] = useState(GAMBITS[0].lines[0].id);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [practiceRoleColor, setPracticeRoleColor] = useState('w');
  const [practiceStatusMsg, setPracticeStatusMsg] = useState(null);
  // Mode Bebas 2-Sisi (Atur Semua Bidak Putih & Hitam di dalam Demo / Latihan!)
  const [sandboxBothSides, setSandboxBothSides] = useState(false);
  const [isDemoBranched, setIsDemoBranched] = useState(false);

  // Ref untuk membatalkan kalkulasi AI & timer yang usang saat reset/undo/ganti mode
  const gameSessionRef = useRef(0);
  const gmTimerRef = useRef(null);
  const lastEvalBeforeUserRef = useRef({ scoreCp: 20, bestMoveSan: null, bestMoveUci: null });

  const cancelPendingGm = useCallback(() => {
    gameSessionRef.current += 1;
    if (gmTimerRef.current) {
      clearTimeout(gmTimerRef.current);
      gmTimerRef.current = null;
    }
    setIsAiThinking(false);
    voiceCoach.stop();
  }, []);

  const selectedGambit = useMemo(
    () => GAMBITS.find((g) => g.id === selectedGambitId) || GAMBITS[0],
    [selectedGambitId]
  );

  const selectedLine = useMemo(
    () =>
      selectedGambit.lines.find((l) => l.id === selectedLineId) || selectedGambit.lines[0],
    [selectedGambit, selectedLineId]
  );

  // Posisi papan aktif saat ini (mendukung klik riwayat langkah untuk inspeksi)
  const currentFen = useMemo(() => {
    if (activePlyIndex <= 0 || records.length === 0) return START_FEN;
    const rec = records[Math.min(activePlyIndex, records.length) - 1];
    return rec ? rec.fenAfter : START_FEN;
  }, [records, activePlyIndex]);

  const currentChess = useMemo(() => new Chess(currentFen), [currentFen]);

  const activeSanHistory = useMemo(
    () => records.slice(0, activePlyIndex).map((r) => r.san),
    [records, activePlyIndex]
  );

  const detection = useMemo(
    () => detectOpeningAndGambit(activeSanHistory),
    [activeSanHistory]
  );

  const breakdown = useMemo(
    () => analyzePositionBreakdown(currentChess),
    [currentChess]
  );

  const isViewingLatest = activePlyIndex === records.length;

  const currentLastMove = useMemo(() => {
    if (activePlyIndex <= 0 || !records[activePlyIndex - 1]) return null;
    const r = records[activePlyIndex - 1];
    return { from: r.from, to: r.to };
  }, [records, activePlyIndex]);

  // Penjelasan langkah aktif & langkah user terakhir
  const activeExplanation = useMemo(() => {
    if (activePlyIndex <= 0) return null;
    return records[activePlyIndex - 1]?.explanation || null;
  }, [records, activePlyIndex]);

  const lastUserExplanation = useMemo(() => {
    for (let i = activePlyIndex - 1; i >= 0; i--) {
      if (records[i] && !records[i].explanation?.isGmMove) {
        return records[i].explanation;
      }
    }
    return null;
  }, [records, activePlyIndex]);

  // Panah panduan otomatis di Mode Latihan Gambit
  const practiceGuideArrows = useMemo(() => {
    if (mode !== 'practice' || !isViewingLatest) return [];
    if (currentChess.turn() !== playerColor) return [];
    const nextBook = getBookCounterMove(activeSanHistory, {
      preferredGambitId: selectedGambit.id,
      preferredLineId: selectedLine.id,
    });
    if (!nextBook) return [];
    try {
      const tmp = new Chess(currentFen);
      const mv = tmp.move(nextBook.san);
      if (mv) return [{ from: mv.from, to: mv.to, color: 'gold' }];
    } catch {
      return [];
    }
    return [];
  }, [mode, isViewingLatest, currentChess, playerColor, activeSanHistory, selectedGambit, selectedLine, currentFen]);

  // Kumpulan panah yang digambar di atas papan
  const displayedArrows = useMemo(() => {
    if (hintState?.arrows?.length) return hintState.arrows;
    if (customArrows.length > 0) return customArrows;
    if (mode === 'practice' && practiceGuideArrows.length > 0) {
      return [...(activeExplanation?.arrows || []), ...practiceGuideArrows];
    }
    return activeExplanation?.arrows || [];
  }, [hintState, customArrows, mode, practiceGuideArrows, activeExplanation]);

  // Deteksi status Game Over
  const gameOverMessage = useMemo(() => {
    if (!isViewingLatest || mode === 'demo') return null;
    if (currentChess.isCheckmate()) {
      const winner = currentChess.turn() === 'w' ? 'Hitam' : 'Putih';
      const userWon = (currentChess.turn() === 'w' ? 'b' : 'w') === playerColor;
      return userWon
        ? `SKAKMAT! Selamat, kamu (${winner}) mengalahkan Pelatih!`
        : `SKAKMAT! Grandmaster (${winner}) memenangkan permainan.`;
    }
    if (currentChess.isStalemate()) return 'Remis (Stalemate) — Raja tidak punya langkah legal.';
    if (currentChess.isThreefoldRepetition()) return 'Remis (Pengulangan 3 Kali).';
    if (currentChess.isInsufficientMaterial()) return 'Remis (Materi Tidak Cukup untuk Skakmat).';
    if (currentChess.isDraw()) return 'Permainan Berakhir Remis!';
    return null;
  }, [currentChess, isViewingLatest, mode, playerColor]);

  // Bunyi notifikasi saat Gambit baru terdeteksi di Free Play
  useEffect(() => {
    if (mode === 'play' && detection.gambit && detection.gambit.id !== lastDetectedGambitId) {
      setLastDetectedGambitId(detection.gambit.id);
      soundEngine.playGambitDetected();
    } else if (!detection.gambit && lastDetectedGambitId) {
      setLastDetectedGambitId(null);
    }
  }, [mode, detection.gambit, lastDetectedGambitId]);

  useEffect(() => {
    soundEngine.setEnabled(soundOn);
  }, [soundOn]);

  useEffect(() => {
    voiceCoach.setEnabled(voiceAuto);
  }, [voiceAuto]);

  useEffect(() => {
    voiceCoach.setRate(voiceRate);
  }, [voiceRate]);

  useEffect(() => {
    return voiceCoach.subscribe((st) => setIsVoiceSpeaking(st.speaking));
  }, []);

  // Bacakan penjelasan langkah aktif secara instan (format "Putih gerak... / Hitam gerak...")
  const speakExplanation = useCallback((exp, force = false) => {
    if (!exp) {
      if (force) {
        voiceCoach.speak(
          'Selamat datang di Tutorial Gambit! Gerakkan bidak di papan, nanti saya langsung sebutkan langkah Putih dan Hitam beserta tujuannya.',
          true
        );
      }
      return;
    }
    const text = exp.spokenSummary || exp.purpose || exp.headline;
    voiceCoach.speak(text, force);
  }, []);

  const handleManualSpeakToggle = useCallback(() => {
    if (isVoiceSpeaking) {
      voiceCoach.stop();
      return;
    }
    speakExplanation(hintState?.explanation || activeExplanation, true);
  }, [isVoiceSpeaking, speakExplanation, hintState, activeExplanation]);

  // Putar suara langkah
  const playMoveSound = useCallback((moveObj, chessAfter) => {
    if (chessAfter.isCheck()) soundEngine.playCheck();
    else if (moveObj.captured) soundEngine.playCapture();
    else soundEngine.playMove();
  }, []);

  // Fungsi AI GM melangkah & mengkonter
  const triggerGmTurn = useCallback(
    async (baseRecords, targetMode, opts = {}) => {
      const sessionId = gameSessionRef.current;
      const latestFen =
        baseRecords.length > 0 ? baseRecords[baseRecords.length - 1].fenAfter : START_FEN;
      const chess = new Chess(latestFen);
      if (chess.isGameOver()) return;

      const sanList = baseRecords.map((r) => r.san);
      setIsAiThinking(true);
      setHintState(null);
      setCustomArrows([]);

      // Cek Buku Konter GM terlebih dahulu
      const bookMove = getBookCounterMove(sanList, {
        preferredGambitId: targetMode === 'practice' ? opts.gambitId || selectedGambit.id : null,
        preferredLineId: targetMode === 'practice' ? opts.lineId || selectedLine.id : null,
        openingPromptStyle: opts.openingStyle || openingPromptStyle,
      });

      let chosenMoveObj = null;
      let engineScoreCp = evalState.scoreCp;
      let engineMateIn = null;

      // Jeda super singkat untuk buku agar terasa instan tanpa delay!
      try {
        if (bookMove) {
          await new Promise((res) => setTimeout(res, 90));
        }
        if (gameSessionRef.current !== sessionId) return;

        if (bookMove) {
          try {
            const testChess = new Chess(latestFen);
            chosenMoveObj = testChess.move(bookMove.san);
          } catch {
            chosenMoveObj = null;
          }
        }

        if (!chosenMoveObj) {
          try {
            const res = await gmEngine.search(latestFen, {
              level: targetMode === 'practice' ? 'gm' : opts.level || aiLevel,
              timeMs: (opts.level || aiLevel) === 'gm' ? 480 : 280,
            });
            if (gameSessionRef.current !== sessionId) return;
            if (res?.bestMove) {
              const testChess = new Chess(latestFen);
              chosenMoveObj = testChess.move({
                from: res.bestMove.slice(0, 2),
                to: res.bestMove.slice(2, 4),
                promotion: res.bestMove[4] || undefined,
              });
              engineScoreCp = res.scoreCp;
              engineMateIn = res.mateIn;
            }
          } catch {
            const fallbackMoves = chess.moves({ verbose: true });
            if (fallbackMoves.length > 0) chosenMoveObj = chess.move(fallbackMoves[0]);
          }
        }

        if (gameSessionRef.current !== sessionId) return;
        if (!chosenMoveObj) return;

        const afterChess = new Chess(latestFen);
        const executed = afterChess.move({
          from: chosenMoveObj.from,
          to: chosenMoveObj.to,
          promotion: chosenMoveObj.promotion || undefined,
        });
        const fenAfter = afterChess.fen();
        const nextSans = [...sanList, executed.san];
        const nextDetect = detectOpeningAndGambit(nextSans);
        const prevDetect = detectOpeningAndGambit(sanList);

        const gmExplanation = explainMove({
          moveObj: executed,
          fenBefore: latestFen,
          fenAfter,
          sanHistoryAfter: nextSans,
          isGmMove: true,
          bookOverride: bookMove || null,
          preferredGambitId: targetMode === 'practice' ? opts.gambitId || selectedGambit.id : null,
          preferredLineId: targetMode === 'practice' ? opts.lineId || selectedLine.id : null,
          gambitDetection: nextDetect,
        });

        const initialMate = afterChess.isCheckmate() ? (afterChess.turn() === 'w' ? -1 : 1) : engineMateIn;

        const newRecord = {
          san: executed.san,
          from: executed.from,
          to: executed.to,
          color: executed.color,
          fenBefore: latestFen,
          fenAfter,
          explanation: gmExplanation,
          scoreCp: engineScoreCp,
          mateIn: initialMate,
        };

        const updatedRecords = [...baseRecords, newRecord];

        // LANGSUNG tampilkan langkah, bunyikan papan, & BICARA INSTAN tanpa menunggu postEval!
        setRecords(updatedRecords);
        setActivePlyIndex(updatedRecords.length);
        setEvalState({ scoreCp: engineScoreCp, mateIn: initialMate });
        playMoveSound(executed, afterChess);

        if (voiceAuto) {
          const lastUserRec = baseRecords[baseRecords.length - 1];
          const userPrefix =
            lastUserRec && !lastUserRec.explanation?.isGmMove && lastUserRec.explanation?.plainIntro
              ? `${lastUserRec.explanation.plainIntro}. `
              : '';
          const gambitAlert =
            nextDetect?.gambit && !prevDetect?.gambit
              ? `Gambit ${nextDetect.gambit.name} aktif! `
              : prevDetect?.gambit && baseRecords.length === prevDetect.gambit.triggerMoves.length
              ? `Gambit ${prevDetect.gambit.name} terdeteksi! `
              : '';
          voiceCoach.speak(`${userPrefix}${gambitAlert}${gmExplanation.spokenSummary || gmExplanation.purpose}`);
        }

        // Hitung evaluasi posisi di latar belakang (non-blocking) agar Eval Bar, Pelindung Blunder,
        // dan Antisipasi Middlegame/Endgame selalu akurat sesuai langkah #1 mesin GM!
        if (!afterChess.isGameOver()) {
          gmEngine
            .search(fenAfter, {
              level: 'master',
              maxDepth: 5,
              timeMs: 180,
            })
            .then((quickRes) => {
              if (gameSessionRef.current !== sessionId || !quickRes) return;
              const bestSan = uciToSan(fenAfter, quickRes.engineBestMove);
              lastEvalBeforeUserRef.current = {
                scoreCp: quickRes.scoreCp,
                bestMoveSan: bestSan,
                bestMoveUci: quickRes.engineBestMove,
              };
              setEvalState({ scoreCp: quickRes.scoreCp, mateIn: quickRes.mateIn });

              if (!bookMove && bestSan) {
                const refined = buildAnticipationGuide({
                  chessAfter: new Chess(fenAfter),
                  moveObj: executed,
                  sanHistoryAfter: nextSans,
                  isGmMove: true,
                  engineBestReplySan: bestSan,
                });
                if (refined) {
                  setRecords((prev) =>
                    prev.map((rec, idx) =>
                      idx === prev.length - 1 && rec.fenAfter === fenAfter
                        ? {
                            ...rec,
                            scoreCp: quickRes.scoreCp,
                            mateIn: quickRes.mateIn,
                            explanation: {
                              ...rec.explanation,
                              anticipation: refined,
                              spokenSummary: `${rec.explanation.purpose} ${refined.spokenShort}`,
                            },
                          }
                        : rec
                    )
                  );
                }
              }
            })
            .catch(() => {});
        }
      } finally {
        if (gameSessionRef.current === sessionId) {
          setIsAiThinking(false);
        }
      }
    },
    [aiLevel, evalState.scoreCp, openingPromptStyle, playMoveSound, selectedGambit.id, selectedLine.id]
  );

  // Mulai game baru (Main & Konter GM)
  const startNewFreeGame = useCallback(
    (newColor = playerColor, newOpeningStyle = openingPromptStyle, newLevel = aiLevel) => {
      cancelPendingGm();
      setMode('play');
      setSandboxBothSides(false);
      setIsDemoBranched(false);
      setIsAutoPlaying(false);
      setPlayerColor(newColor);
      setOrientation(newColor);
      setRecords([]);
      setActivePlyIndex(0);
      setEvalState({ scoreCp: 20, mateIn: null });
      setBlunderWarning(null);
      setHintState(null);
      setCustomArrows([]);
      setPracticeStatusMsg(null);
      setLastDetectedGambitId(null);
      lastEvalBeforeUserRef.current = { scoreCp: 20, bestMoveSan: 'e4', bestMoveUci: 'e2e4' };

      if (newColor === 'b') {
        const expectedSession = gameSessionRef.current;
        gmTimerRef.current = setTimeout(() => {
          if (gameSessionRef.current !== expectedSession) return;
          triggerGmTurn([], 'play', {
            openingStyle: newOpeningStyle,
            level: newLevel,
          });
        }, 60);
      }
    },
    [aiLevel, cancelPendingGm, openingPromptStyle, playerColor, triggerGmTurn]
  );

  // Mulai Mode Peragaan (Demo Interaktif)
  const startDemoMode = useCallback((gambitId, lineId = null) => {
    cancelPendingGm();
    const g = GAMBITS.find((item) => item.id === gambitId) || GAMBITS[0];
    const line = (lineId && g.lines.find((l) => l.id === lineId)) || g.lines[0];
    const timeline = buildDemoTimeline(g, line);

    setMode('demo');
    setSelectedGambitId(g.id);
    setSelectedLineId(line.id);
    setOrientation(g.side);
    setPlayerColor(g.side);
    setRecords(timeline);
    setActivePlyIndex(timeline.length > 0 ? 1 : 0);
    setIsAutoPlaying(false);
    setSandboxBothSides(false);
    setIsDemoBranched(false);
    setBlunderWarning(null);
    setHintState(null);
    setCustomArrows([]);
    setPracticeStatusMsg(null);
    setEvalState({ scoreCp: 0, mateIn: null });
  }, [cancelPendingGm]);

  // Lanjutkan bermain melawan GM dari posisi Demo saat ini!
  const continuePlayFromDemo = useCallback(() => {
    const sliced = records.slice(0, activePlyIndex);
    const fen = sliced.length > 0 ? sliced[sliced.length - 1].fenAfter : START_FEN;
    const c = new Chess(fen);
    const myColor = orientation;

    cancelPendingGm();
    setMode('play');
    setIsAutoPlaying(false);
    setPlayerColor(myColor);
    setRecords(sliced);
    setActivePlyIndex(sliced.length);
    setBlunderWarning(null);
    setHintState(null);
    setCustomArrows([]);

    if (!c.isGameOver() && c.turn() !== myColor) {
      const expectedSession = gameSessionRef.current;
      gmTimerRef.current = setTimeout(() => {
        if (gameSessionRef.current !== expectedSession) return;
        triggerGmTurn(sliced, 'play');
      }, 100);
    }
  }, [records, activePlyIndex, orientation, cancelPendingGm, triggerGmTurn]);

  // Mulai Mode Latihan Gambit
  const startPracticeMode = useCallback(
    (gambitId, roleColor = null, lineId = null) => {
      cancelPendingGm();
      const g = GAMBITS.find((item) => item.id === gambitId) || GAMBITS[0];
      const line = (lineId && g.lines.find((l) => l.id === lineId)) || g.lines[0];
      const userCol = roleColor || g.side;

      setMode('practice');
      setSelectedGambitId(g.id);
      setSelectedLineId(line.id);
      setPracticeRoleColor(userCol);
      setPlayerColor(userCol);
      setOrientation(userCol);
      setRecords([]);
      setActivePlyIndex(0);
      setIsAutoPlaying(false);
      setSandboxBothSides(false);
      setIsDemoBranched(false);
      setBlunderWarning(null);
      setHintState(null);
      setCustomArrows([]);
      setEvalState({ scoreCp: 20, mateIn: null });
      setPracticeStatusMsg(
        userCol === g.side
          ? `Latihan: Mainkan ${g.name} sebagai ${userCol === 'w' ? 'Putih' : 'Hitam'} (ikuti panah emas atau main bebas!).`
          : `Latihan Konter: GM akan memainkan ${g.name}, tugasmu mengkonternya dengan presisi Grandmaster!`
      );
      lastEvalBeforeUserRef.current = { scoreCp: 20, bestMoveSan: line.moves[0]?.san, bestMoveUci: null };

      if (userCol === 'b') {
        const expectedSession = gameSessionRef.current;
        gmTimerRef.current = setTimeout(() => {
          if (gameSessionRef.current !== expectedSession) return;
          triggerGmTurn([], 'practice', { gambitId: g.id, lineId: line.id });
        }, 120);
      }
    },
    [cancelPendingGm, triggerGmTurn]
  );

  // Auto-play Demo Timer
  useEffect(() => {
    if (mode !== 'demo' || !isAutoPlaying) return;
    if (activePlyIndex >= records.length) {
      setIsAutoPlaying(false);
      return;
    }
    const timer = setTimeout(() => {
      setActivePlyIndex((prev) => {
        const next = Math.min(records.length, prev + 1);
        if (records[next - 1]) {
          soundEngine.playMove();
          if (voiceAuto && records[next - 1].explanation) {
            speakExplanation(records[next - 1].explanation, false);
          }
        }
        return next;
      });
    }, voiceAuto ? 4600 : 2600);
    return () => clearTimeout(timer);
  }, [mode, isAutoPlaying, activePlyIndex, records, voiceAuto, speakExplanation]);

  // Saat USER menggerakkan bidak di papan!
  const handleUserMove = useCallback(
    async ({ from, to, promotion }) => {
      if (isAiThinking) return;

      // MODE ATUR SEMUA BIDAK (SANDBOX 2-SISI) DI DALAM PERAGAAN / LATIHAN:
      // User bebas menggerakkan Putih DAN Hitam untuk mencoba variasi gerakan baru!
      if (sandboxBothSides && (mode === 'demo' || mode === 'practice')) {
        const baseRecords = records.slice(0, activePlyIndex);
        const fenBefore =
          baseRecords.length > 0 ? baseRecords[baseRecords.length - 1].fenAfter : START_FEN;
        const chess = new Chess(fenBefore);
        if (chess.isGameOver()) return;

        let executed;
        try {
          executed = chess.move({ from, to, promotion: promotion || 'q' });
        } catch {
          return;
        }
        if (!executed) return;

        const sessionId = gameSessionRef.current;
        const fenAfter = chess.fen();
        const nextSans = [...baseRecords.map((r) => r.san), executed.san];
        const nextDetect = detectOpeningAndGambit(nextSans);

        setIsAutoPlaying(false);
        setHintState(null);
        setCustomArrows([]);
        setBlunderWarning(null);
        if (mode === 'demo') setIsDemoBranched(true);
        playMoveSound(executed, chess);

        const customExp = explainMove({
          moveObj: executed,
          fenBefore,
          fenAfter,
          sanHistoryAfter: nextSans,
          isGmMove: false,
          preferredGambitId: selectedGambit.id,
          preferredLineId: selectedLine.id,
          gambitDetection: nextDetect,
        });

        const newRecord = {
          san: executed.san,
          from: executed.from,
          to: executed.to,
          color: executed.color,
          fenBefore,
          fenAfter,
          explanation: customExp,
          scoreCp: evalState.scoreCp,
          mateIn: null,
        };

        const updated = [...baseRecords, newRecord];
        setRecords(updated);
        setActivePlyIndex(updated.length);

        // Suara langsung bunyi INSTAN tanpa menunggu kalkulasi eval!
        if (voiceAuto) {
          voiceCoach.speak(customExp.spokenSummary || customExp.purpose);
        }

        if (!chess.isGameOver()) {
          gmEngine
            .search(fenAfter, {
              level: 'master',
              maxDepth: 5,
              timeMs: 180,
            })
            .then((checkRes) => {
              if (gameSessionRef.current !== sessionId || !checkRes) return;
              setEvalState({ scoreCp: checkRes.scoreCp, mateIn: checkRes.mateIn });
            })
            .catch(() => {});
        }
        return;
      }

      if (mode === 'demo' || !isViewingLatest) return;

      const fenBefore = currentFen;
      const chess = new Chess(fenBefore);
      if (chess.turn() !== playerColor || chess.isGameOver()) return;

      let executed;
      try {
        executed = chess.move({ from, to, promotion: promotion || 'q' });
      } catch {
        return;
      }
      if (!executed) return;

      const sessionId = gameSessionRef.current;
      const fenAfter = chess.fen();
      const prevSans = records.map((r) => r.san);
      const nextSans = [...prevSans, executed.san];
      const nextDetect = detectOpeningAndGambit(nextSans);

      setHintState(null);
      setCustomArrows([]);
      setBlunderWarning(null);
      playMoveSound(executed, chess);

      // Cek apakah langkah ini ada di Buku Gambit / Pembukaan
      const expectedBook = getBookCounterMove(prevSans, {
        preferredGambitId: mode === 'practice' ? selectedGambit.id : null,
        preferredLineId: mode === 'practice' ? selectedLine.id : null,
      });

      const isBookMove = Boolean(expectedBook && expectedBook.san === executed.san);

      // Pesan feedback khusus mode latihan
      if (mode === 'practice' && expectedBook) {
        if (isBookMove) {
          setPracticeStatusMsg(`Tepat sekali! ${executed.san} sesuai buku teori ${selectedGambit.name}.`);
        } else {
          setPracticeStatusMsg(
            `Kamu memilih variasi sendiri (${executed.san}). Teori utama menyarankan ${expectedBook.san} — tapi tidak apa-apa, GM tetap akan mengkonter dan melanjutkannya!`
          );
        }
      }

      // Evaluasi cepat kualitas langkah user (ringan agar respons GM tidak telat!)
      const prevEval = lastEvalBeforeUserRef.current;
      let scoreAfterCp = prevEval.scoreCp;
      let mateAfter = null;

      if (chess.isCheckmate()) {
        scoreAfterCp = playerColor === 'w' ? 30000 : -30000;
        mateAfter = playerColor === 'w' ? 1 : -1;
      } else if (!isBookMove && !chess.isGameOver()) {
        try {
          const checkRes = await gmEngine.search(fenAfter, {
            level: 'club',
            maxDepth: 4,
            timeMs: 95,
          });
          if (gameSessionRef.current !== sessionId) return;
          if (checkRes) {
            scoreAfterCp = checkRes.scoreCp;
            mateAfter = checkRes.mateIn;
          }
        } catch {
          // keep previous score
        }
      }

      const quality = gradePlayerMove({
        scoreBeforeWhiteCp: prevEval.scoreCp,
        scoreAfterWhiteCp: scoreAfterCp,
        playerColor,
        isBookMove,
        bestMoveSan: isBookMove ? executed.san : prevEval.bestMoveSan,
        playedSan: executed.san,
      });

      const userExplanation = explainMove({
        moveObj: executed,
        fenBefore,
        fenAfter,
        sanHistoryAfter: nextSans,
        isGmMove: false,
        preferredGambitId: mode === 'practice' ? selectedGambit.id : null,
        preferredLineId: mode === 'practice' ? selectedLine.id : null,
        quality,
        gambitDetection: nextDetect,
      });

      const userRecord = {
        san: executed.san,
        from: executed.from,
        to: executed.to,
        color: executed.color,
        fenBefore,
        fenAfter,
        explanation: userExplanation,
        scoreCp: scoreAfterCp,
        mateIn: mateAfter,
      };

      const updatedRecords = [...records, userRecord];
      setRecords(updatedRecords);
      setActivePlyIndex(updatedRecords.length);
      setEvalState({ scoreCp: scoreAfterCp, mateIn: mateAfter });

      // Aktifkan Pelindung Blunder jika diaktifkan & user blunder parah
      if (
        blunderGuard &&
        mode === 'play' &&
        quality.code === 'blunder' &&
        prevEval.bestMoveSan &&
        prevEval.bestMoveSan !== executed.san
      ) {
        soundEngine.playBlunder();
        setBlunderWarning({
          playedSan: executed.san,
          bestMoveSan: prevEval.bestMoveSan,
          bestMoveUci: prevEval.bestMoveUci,
          fenBeforeBlunder: fenBefore,
        });
      }

      // Jika user langsung skakmat/game over, langsung bacakan kemenangannya
      if (chess.isGameOver()) {
        if (voiceAuto) voiceCoach.speak(userExplanation.spokenSummary || userExplanation.purpose);
      } else {
        // Langsung panggil Grandmaster untuk MENGKONTER langkah user (tanpa menunggu eval lambat!)
        triggerGmTurn(updatedRecords, mode, {
          gambitId: selectedGambit.id,
          lineId: selectedLine.id,
        });
      }
    },
    [
      mode,
      sandboxBothSides,
      activePlyIndex,
      evalState.scoreCp,
      voiceAuto,
      isAiThinking,
      isViewingLatest,
      currentFen,
      playerColor,
      records,
      playMoveSound,
      selectedGambit.id,
      selectedGambit.name,
      selectedLine.id,
      blunderGuard,
      triggerGmTurn,
    ]
  );

  // Undo 1 pasang langkah (kembali ke giliran user)
  const handleUndo = useCallback(() => {
    if (mode === 'demo' || records.length === 0) return;
    cancelPendingGm();
    setHintState(null);
    setBlunderWarning(null);
    setCustomArrows([]);

    let targetLen = records.length - 1;
    // Pastikan kembali sampai giliran user
    while (targetLen > 0) {
      const tmp = new Chess(records[targetLen - 1].fenAfter);
      if (tmp.turn() === playerColor) break;
      targetLen--;
    }
    if (targetLen === 0 && playerColor === 'b') {
      // Kalau main Hitam dan undo sampai awal, biarkan GM buka lagi
      startNewFreeGame('b');
      return;
    }

    const sliced = records.slice(0, targetLen);
    setRecords(sliced);
    setActivePlyIndex(sliced.length);
    const lastRec = sliced[sliced.length - 1];
    setEvalState({
      scoreCp: lastRec ? lastRec.scoreCp : 20,
      mateIn: lastRec ? lastRec.mateIn : null,
    });
  }, [mode, records, playerColor, startNewFreeGame]);

  // Undo khusus dari tombol Pelindung Blunder + tampilkan panah saran GM!
  const handleUndoBlunder = useCallback(() => {
    const warn = blunderWarning;
    handleUndo();
    if (warn?.bestMoveUci && warn.bestMoveUci.length >= 4) {
      setCustomArrows([
        {
          from: warn.bestMoveUci.slice(0, 2),
          to: warn.bestMoveUci.slice(2, 4),
          color: 'gold',
        },
      ]);
      setHintState({
        arrows: [
          {
            from: warn.bestMoveUci.slice(0, 2),
            to: warn.bestMoveUci.slice(2, 4),
            color: 'gold',
          },
        ],
        explanation: {
          san: warn.bestMoveSan,
          purpose: `Coba mainkan ${warn.bestMoveSan} (ditandai panah emas) untuk menghindari blunder dan menjaga posisi tetap solid!`,
        },
      });
    }
  }, [blunderWarning, handleUndo]);

  // Minta Saran Grandmaster (Hint) untuk langkah user sekarang
  const handleAskHint = useCallback(async () => {
    if (isAiThinking || mode === 'demo' || !isViewingLatest) return;
    if (currentChess.isGameOver() || currentChess.turn() !== playerColor) return;

    const bookHint = getBookCounterMove(activeSanHistory, {
      preferredGambitId: mode === 'practice' ? selectedGambit.id : null,
      preferredLineId: mode === 'practice' ? selectedLine.id : null,
    });

    if (bookHint) {
      const tmp = new Chess(currentFen);
      const mv = tmp.move(bookHint.san);
      if (mv) {
        const exp = explainMove({
          moveObj: mv,
          fenBefore: currentFen,
          fenAfter: tmp.fen(),
          sanHistoryAfter: [...activeSanHistory, mv.san],
          isGmMove: false,
          bookOverride: bookHint,
        });
        setHintState({
          arrows: [{ from: mv.from, to: mv.to, color: 'gold' }],
          explanation: exp,
        });
        if (voiceAuto) {
          voiceCoach.speak(`Saran Grandmaster untukmu: ${mv.san}. ${exp.purpose}`);
        }
        return;
      }
    }

    setIsAiThinking(true);
    try {
      const res = await gmEngine.search(currentFen, { level: 'gm', timeMs: 500 });
      if (res?.engineBestMove) {
        const tmp = new Chess(currentFen);
        const mv = tmp.move({
          from: res.engineBestMove.slice(0, 2),
          to: res.engineBestMove.slice(2, 4),
          promotion: res.engineBestMove[4] || undefined,
        });
        if (mv) {
          const exp = explainMove({
            moveObj: mv,
            fenBefore: currentFen,
            fenAfter: tmp.fen(),
            sanHistoryAfter: [...activeSanHistory, mv.san],
            isGmMove: false,
            gambitDetection: detection,
          });
          setHintState({
            arrows: [{ from: mv.from, to: mv.to, color: 'gold' }],
            explanation: exp,
          });
          if (voiceAuto) {
            voiceCoach.speak(`Saran Grandmaster untukmu: ${mv.san}. ${exp.purpose}`);
          }
        }
      }
    } finally {
      setIsAiThinking(false);
    }
  }, [
    isAiThinking,
    mode,
    isViewingLatest,
    currentChess,
    playerColor,
    activeSanHistory,
    selectedGambit.id,
    selectedLine.id,
    currentFen,
    detection,
  ]);

  // Klik chip "Jalur Gambit yang Bisa Kamu Bentuk" -> gambar panah langsung di papan!
  const handleSuggestFormingMove = useCallback(
    (formingItem) => {
      if (!isViewingLatest) return;
      try {
        const tmp = new Chess(currentFen);
        const mv = tmp.move(formingItem.nextMoveSan);
        if (mv) {
          setCustomArrows([{ from: mv.from, to: mv.to, color: 'gold' }]);
          setHintState({
            arrows: [{ from: mv.from, to: mv.to, color: 'gold' }],
            explanation: {
              san: mv.san,
              purpose: `Mainkan ${mv.san} untuk mengarah ke ${formingItem.gambit.name} (${formingItem.gambit.indonesianName})! Urutan lengkapnya: ${formingItem.remainingSequence.join(' ')}.`,
            },
          });
        }
      } catch {
        // Jika bukan giliran warna yang dimaksud, tetap tampilkan info urutan
        setHintState({
          arrows: [],
          explanation: {
            san: formingItem.nextMoveSan,
            purpose: `Urutan menuju ${formingItem.gambit.name}: ${formingItem.remainingSequence.join(' ')}.`,
          },
        });
      }
    },
    [currentFen, isViewingLatest]
  );

  // Hitung bidak termakan untuk strip atas & bawah papan
  const topColor = orientation === 'w' ? 'b' : 'w';
  const bottomColor = orientation;
  const topCaptured = topColor === 'w' ? breakdown.capturedByWhite : breakdown.capturedByBlack;
  const bottomCaptured = bottomColor === 'w' ? breakdown.capturedByWhite : breakdown.capturedByBlack;
  const topMatAdv =
    topColor === 'w'
      ? Math.max(0, breakdown.materialDiff)
      : Math.max(0, -breakdown.materialDiff);
  const bottomMatAdv =
    bottomColor === 'w'
      ? Math.max(0, breakdown.materialDiff)
      : Math.max(0, -breakdown.materialDiff);

  const cycleBoardTheme = () => {
    setBoardTheme((prev) =>
      prev === 'walnut' ? 'emerald' : prev === 'emerald' ? 'slate' : 'walnut'
    );
  };

  return (
    <div className="app-shell">
      {/* ==================== TOP NAVBAR ==================== */}
      <header className="top-nav">
        <div className="brand-block">
          <div className="brand-icon">
            <Crown size={22} />
          </div>
          <div>
            <div className="brand-title">Grandmaster Gambit Academy</div>
            <div className="brand-sub">
              {GAMBITS.length} Gambit • Suara Pelatih GM • Sekolah Taktik &amp; Pin
            </div>
          </div>
        </div>

        <nav className="mode-tabs" aria-label="Mode Akademi">
          <button
            type="button"
            className={`mode-tab ${mode === 'play' ? 'active' : ''}`}
            onClick={() => {
              if (mode !== 'play') startNewFreeGame(playerColor);
            }}
          >
            <Swords size={15} />
            Main &amp; Konter GM
          </button>
          <button
            type="button"
            className={`mode-tab ${mode === 'demo' ? 'active' : ''}`}
            onClick={() => startDemoMode(selectedGambit.id)}
          >
            <BookOpen size={15} />
            Peragakan ({GAMBITS.length})
          </button>
          <button
            type="button"
            className={`mode-tab ${mode === 'practice' ? 'active' : ''}`}
            onClick={() => startPracticeMode(selectedGambit.id, selectedGambit.side)}
          >
            <Compass size={15} />
            Latihan
          </button>
          <button
            type="button"
            className={`mode-tab ${mode === 'advisor' ? 'active' : ''}`}
            onClick={() => {
              cancelPendingGm();
              setIsAutoPlaying(false);
              setMode('advisor');
            }}
          >
            <Target size={15} />
            Penasihat Strategi
          </button>
          <button
            type="button"
            className={`mode-tab ${mode === 'tutorial' ? 'active' : ''}`}
            onClick={() => {
              cancelPendingGm();
              setIsAutoPlaying(false);
              setMode('tutorial');
            }}
          >
            <GraduationCap size={15} />
            Sekolah Pin &amp; Taktik
          </button>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className={`icon-pill-btn ${voiceAuto ? 'active' : ''}`}
            onClick={() => setVoiceAuto((v) => !v)}
            title="Suara Pelatih Cewek Bahasa Indonesia (Instan Tanpa Delay)"
          >
            {voiceAuto ? <Mic size={15} /> : <MicOff size={15} />}
            Suara Cewek: {voiceAuto ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            className="icon-pill-btn"
            onClick={cycleBoardTheme}
            title="Ganti warna tema papan catur"
          >
            Papan: {boardTheme === 'walnut' ? 'Kayu' : boardTheme === 'emerald' ? 'Hijau' : 'Batu'}
          </button>
          <button
            type="button"
            className={`icon-pill-btn ${soundOn ? 'active' : ''}`}
            onClick={() => setSoundOn((v) => !v)}
            title="Suara efek bidak catur"
          >
            {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>
          <button
            type="button"
            className="icon-pill-btn"
            onClick={() => setShowGuideModal(true)}
          >
            <HelpCircle size={15} /> Rumus
          </button>
        </div>
      </header>

      {/* ==================== MAIN WORKSPACE ==================== */}
      {mode === 'tutorial' ? (
        <TutorialAcademy
          boardTheme={boardTheme}
          showArrows={showArrows}
          voiceAutoEnabled={voiceAuto}
        />
      ) : mode === 'advisor' ? (
        <StrategyAdvisor
          boardTheme={boardTheme}
          showArrows={showArrows}
          voiceAutoEnabled={voiceAuto}
          onStartDemo={(gId) => startDemoMode(gId)}
          onStartPractice={(gId, col) => startPracticeMode(gId, col)}
        />
      ) : (
      <main className="academy-workspace">
        {/* LEFT COLUMN */}
        <aside className="left-column">
          {mode === 'play' ? (
            <>
              <div className="panel-card">
                <div className="panel-heading">
                  <h2>
                    <Swords size={16} color="#f59e0b" />
                    Pengaturan Pelatih GM
                  </h2>
                </div>

                <div className="control-section">
                  <div className="control-label">Kamu Main Sebagai</div>
                  <div className="segmented-row">
                    <button
                      type="button"
                      className={`seg-btn ${playerColor === 'w' ? 'active' : ''}`}
                      onClick={() => startNewFreeGame('w')}
                    >
                      ♔ Putih (Jalan Duluan)
                    </button>
                    <button
                      type="button"
                      className={`seg-btn ${playerColor === 'b' ? 'active' : ''}`}
                      onClick={() => startNewFreeGame('b')}
                    >
                      ♚ Hitam (Konter)
                    </button>
                  </div>
                </div>

                <div className="control-section">
                  <div className="control-label">Level Kekuatan GM</div>
                  <div className="segmented-row cols-4">
                    {[
                      { id: 'gm', label: 'Grandmaster' },
                      { id: 'master', label: 'Master' },
                      { id: 'club', label: 'Menengah' },
                      { id: 'beginner', label: 'Pemula' },
                    ].map((lvl) => (
                      <button
                        key={lvl.id}
                        type="button"
                        className={`seg-btn ${aiLevel === lvl.id ? 'active-emerald' : ''}`}
                        onClick={() => setAiLevel(lvl.id)}
                      >
                        {lvl.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="control-section">
                  <div className="control-label">Pancingan Pembukaan GM</div>
                  <select
                    className="variant-select"
                    value={openingPromptStyle}
                    onChange={(e) => {
                      const val = e.target.value;
                      setOpeningPromptStyle(val);
                      startNewFreeGame(playerColor, val);
                    }}
                  >
                    <option value="auto">Otomatis GM (Klasik 1.e4 / 1...e5 / 1...d5)</option>
                    <option value="carokann">GM Balas 1...c6 Caro-Kann (Untuk Alien Gambit!)</option>
                    <option value="sicilian">GM Balas 1...c5 Sisilia (Untuk Smith-Morra)</option>
                    <option value="d4">GM Buka 1.d4 (Untuk Englund/Budapest/Benko)</option>
                  </select>
                </div>

                <div className="control-section">
                  <div className="control-label">Kecepatan Suara Pelatih</div>
                  <div className="segmented-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                    {[
                      { val: 0.9, label: 'Pelan' },
                      { val: 1.05, label: 'Normal' },
                      { val: 1.2, label: 'Cepat' },
                    ].map((sp) => (
                      <button
                        key={sp.val}
                        type="button"
                        className={`seg-btn ${voiceRate === sp.val ? 'active-emerald' : ''}`}
                        onClick={() => setVoiceRate(sp.val)}
                      >
                        {sp.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="control-section">
                  <div className="toggle-row">
                    <span>Panah Penjelasan di Papan</span>
                    <button
                      type="button"
                      className={`toggle-switch ${showArrows ? 'on' : ''}`}
                      onClick={() => setShowArrows((v) => !v)}
                      aria-label="Toggle panah bantuan"
                    />
                  </div>
                  <div className="toggle-row">
                    <span>Pelindung Blunder (Undo + Saran)</span>
                    <button
                      type="button"
                      className={`toggle-switch ${blunderGuard ? 'on' : ''}`}
                      onClick={() => setBlunderGuard((v) => !v)}
                      aria-label="Toggle pelindung blunder"
                    />
                  </div>
                </div>
              </div>

              {/* Shortcut Cepat Pelajari & Latih Gambit */}
              <GambitLibrary
                selectedGambitId={detection?.gambit?.id || null}
                onStartDemo={(gId) => startDemoMode(gId)}
                onStartPractice={(gId, col) => startPracticeMode(gId, col)}
              />
            </>
          ) : (
            <GambitLibrary
              selectedGambitId={selectedGambit.id}
              onStartDemo={(gId) => startDemoMode(gId)}
              onStartPractice={(gId, col) => startPracticeMode(gId, col)}
            />
          )}
        </aside>

        {/* CENTER COLUMN: BOARD + EVAL + TOOLBAR */}
        <section className="center-column">
          {/* Banner Mode Demo / Latihan */}
          {mode === 'demo' && (
            <div className="mode-banner">
              <div className="mode-banner-text">
                <strong>Mode Peragaan{sandboxBothSides ? ' (Bebas Atur Semua Bidak!)' : ''}:</strong>{' '}
                {selectedGambit.name} — Langkah {activePlyIndex}/{records.length}
                {isDemoBranched && ' • Variasi Eksperimenmu'}
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                <button
                  type="button"
                  className={`tool-btn ${sandboxBothSides ? 'primary' : ''}`}
                  style={{ padding: '5px 10px', fontSize: '0.75rem' }}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setSandboxBothSides((v) => !v);
                  }}
                  title="Aktifkan agar kamu bisa menggerakkan bidak Putih DAN Hitam bebas untuk tes gerakan baru!"
                >
                  {sandboxBothSides ? <Unlock size={13} /> : <Lock size={13} />}
                  {sandboxBothSides ? 'Atur Semua Bidak: ON' : 'Atur Semua Bidak'}
                </button>
                {isDemoBranched && (
                  <button
                    type="button"
                    className="tool-btn emerald"
                    style={{ padding: '5px 9px', fontSize: '0.75rem' }}
                    onClick={() => startDemoMode(selectedGambit.id, selectedLine.id)}
                  >
                    ↩ Kembali ke Jalur Demo
                  </button>
                )}
                <select
                  className="variant-select"
                  value={selectedLine.id}
                  onChange={(e) => startDemoMode(selectedGambit.id, e.target.value)}
                >
                  {selectedGambit.lines.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {mode === 'practice' && (
            <div className="mode-banner">
              <div className="mode-banner-text">
                <strong>
                  Mode Latihan ({selectedGambit.name})
                  {sandboxBothSides ? ' — Bebas Atur Putih & Hitam!' : ''}:
                </strong>{' '}
                {sandboxBothSides
                  ? 'Gerakkan bidak Putih ATAU Hitam sesukamu untuk mengetes variasi gerakan baru!'
                  : practiceStatusMsg || 'Ikuti panah emas atau uji ingatanmu!'}
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`tool-btn ${sandboxBothSides ? 'primary' : ''}`}
                  style={{ padding: '5px 9px', fontSize: '0.74rem' }}
                  onClick={() => setSandboxBothSides((v) => !v)}
                  title="Bebas atur bidak Putih & Hitam sendiri tanpa langkah otomatis lawan"
                >
                  {sandboxBothSides ? <Unlock size={13} /> : <Lock size={13} />}
                  {sandboxBothSides ? 'Atur Semua Bidak: ON' : 'Atur Semua Bidak'}
                </button>
                <button
                  type="button"
                  className={`mini-action-btn ${practiceRoleColor === selectedGambit.side && !sandboxBothSides ? 'practice' : ''}`}
                  style={{ width: 'auto', padding: '5px 9px' }}
                  onClick={() => startPracticeMode(selectedGambit.id, selectedGambit.side)}
                >
                  Main Gambitnya
                </button>
                <button
                  type="button"
                  className={`mini-action-btn ${practiceRoleColor !== selectedGambit.side && !sandboxBothSides ? 'practice' : ''}`}
                  style={{ width: 'auto', padding: '5px 9px' }}
                  onClick={() =>
                    startPracticeMode(selectedGambit.id, selectedGambit.side === 'w' ? 'b' : 'w')
                  }
                >
                  Latih Konternya
                </button>
              </div>
            </div>
          )}

          {gameOverMessage && (
            <div className="gameover-banner">
              <span>{gameOverMessage}</span>
              <button
                type="button"
                className="tool-btn primary"
                onClick={() => startNewFreeGame(playerColor)}
              >
                Main Lagi
              </button>
            </div>
          )}

          {/* Opponent Strip (Top) */}
          <div
            className={`player-strip ${
              currentChess.turn() === topColor && !currentChess.isGameOver() ? 'is-turn' : ''
            }`}
          >
            <div className="player-identity">
              <div className={`player-avatar ${topColor !== playerColor || mode === 'demo' ? 'gm' : 'user'}`}>
                {mode === 'demo' ? (topColor === 'w' ? '♔' : '♚') : topColor !== playerColor ? 'GM' : 'KM'}
              </div>
              <div>
                <div className="player-name">
                  {mode === 'demo'
                    ? topColor === 'w'
                      ? 'Sisi Putih (Peragaan)'
                      : 'Sisi Hitam (Peragaan)'
                    : topColor !== playerColor
                    ? `Pelatih Grandmaster (${aiLevel.toUpperCase()})`
                    : 'Kamu'}
                  {isAiThinking && topColor !== playerColor && (
                    <span className="thinking-pill">
                      <Sparkles size={11} /> Menyiapkan Konter...
                    </span>
                  )}
                </div>
                <div className="player-meta">
                  {topColor === 'w' ? 'Bidak Putih' : 'Bidak Hitam'}
                </div>
              </div>
            </div>
            <div className="captured-strip">
              {topCaptured.map((pt, idx) => (
                <div key={`${pt}-${idx}`} className="captured-mini-piece">
                  <ChessPiece type={pt} color={topColor === 'w' ? 'b' : 'w'} />
                </div>
              ))}
              {topMatAdv > 0 && <span className="material-badge">+{topMatAdv}</span>}
            </div>
          </div>

          {/* Eval Bar + Interactive Chessboard */}
          <div className="board-stage-row">
            <EvalBar
              scoreCp={evalState.scoreCp}
              mateIn={evalState.mateIn}
              orientation={orientation}
            />
            <ChessBoard
              fen={currentFen}
              orientation={orientation}
              interactive={
                sandboxBothSides
                  ? !isAiThinking && !currentChess.isGameOver()
                  : mode !== 'demo' && isViewingLatest && !isAiThinking && !currentChess.isGameOver()
              }
              allowedColor={sandboxBothSides ? null : playerColor}
              lastMove={currentLastMove}
              arrows={displayedArrows}
              showArrows={showArrows}
              boardTheme={boardTheme}
              onMove={handleUserMove}
            />
          </div>

          {/* Bottom Strip (Player) */}
          <div
            className={`player-strip ${
              currentChess.turn() === bottomColor && !currentChess.isGameOver() ? 'is-turn' : ''
            }`}
          >
            <div className="player-identity">
              <div className={`player-avatar ${bottomColor === playerColor && mode !== 'demo' ? 'user' : 'gm'}`}>
                {mode === 'demo' ? (bottomColor === 'w' ? '♔' : '♚') : bottomColor === playerColor ? 'KM' : 'GM'}
              </div>
              <div>
                <div className="player-name">
                  {mode === 'demo'
                    ? bottomColor === 'w'
                      ? 'Sisi Putih (Peragaan)'
                      : 'Sisi Hitam (Peragaan)'
                    : bottomColor === playerColor
                    ? 'Kamu (Pemain)'
                    : `Pelatih Grandmaster (${aiLevel.toUpperCase()})`}
                </div>
                <div className="player-meta">
                  {bottomColor === 'w' ? 'Bidak Putih' : 'Bidak Hitam'} •{' '}
                  {currentChess.turn() === bottomColor ? 'Giliran Melangkah' : 'Menunggu Giliran'}
                </div>
              </div>
            </div>
            <div className="captured-strip">
              {bottomCaptured.map((pt, idx) => (
                <div key={`${pt}-${idx}`} className="captured-mini-piece">
                  <ChessPiece type={pt} color={bottomColor === 'w' ? 'b' : 'w'} />
                </div>
              ))}
              {bottomMatAdv > 0 && <span className="material-badge">+{bottomMatAdv}</span>}
            </div>
          </div>

          {/* Board Control Toolbar */}
          {mode === 'demo' ? (
            <div className="board-toolbar">
              <div className="toolbar-group">
                <button
                  type="button"
                  className="tool-btn"
                  disabled={activePlyIndex <= 0}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setActivePlyIndex(0);
                  }}
                  title="Ke Awal"
                >
                  <SkipBack size={15} />
                </button>
                <button
                  type="button"
                  className="tool-btn"
                  disabled={activePlyIndex <= 0}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setActivePlyIndex((p) => Math.max(0, p - 1));
                  }}
                  title="Langkah Sebelumnya"
                >
                  <ChevronLeft size={16} /> Mundur
                </button>
                <button
                  type="button"
                  className="tool-btn primary"
                  onClick={() => {
                    if (activePlyIndex >= records.length) {
                      setActivePlyIndex(0);
                      setIsAutoPlaying(true);
                    } else {
                      setIsAutoPlaying((v) => !v);
                    }
                  }}
                >
                  {isAutoPlaying ? <Pause size={15} /> : <Play size={15} />}
                  {isAutoPlaying ? 'Jeda' : 'Putar Otomatis'}
                </button>
                <button
                  type="button"
                  className="tool-btn"
                  disabled={activePlyIndex >= records.length}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setActivePlyIndex((p) => {
                      const next = Math.min(records.length, p + 1);
                      soundEngine.playMove();
                      if (voiceAuto && records[next - 1]?.explanation) {
                        speakExplanation(records[next - 1].explanation, false);
                      }
                      return next;
                    });
                  }}
                  title="Langkah Berikutnya"
                >
                  Maju <ChevronRight size={16} />
                </button>
                <button
                  type="button"
                  className="tool-btn"
                  disabled={activePlyIndex >= records.length}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setActivePlyIndex(records.length);
                  }}
                  title="Ke Akhir"
                >
                  <SkipForward size={15} />
                </button>
              </div>
              <div className="toolbar-group">
                {sandboxBothSides && (
                  <button
                    type="button"
                    className="tool-btn primary"
                    disabled={isAiThinking || currentChess.isGameOver()}
                    onClick={() => {
                      const base = records.slice(0, activePlyIndex);
                      setIsDemoBranched(true);
                      triggerGmTurn(base, 'play');
                    }}
                    title="Biarkan Grandmaster membalas 1 langkah di posisi eksperimenmu!"
                  >
                    <Bot size={14} /> GM Balas 1 Langkah
                  </button>
                )}
                <button
                  type="button"
                  className="tool-btn emerald"
                  onClick={continuePlayFromDemo}
                  title="Lanjutkan bermain langsung melawan GM dari posisi ini sampai akhir!"
                >
                  <Swords size={14} /> Main vs GM dari Sini
                </button>
                <button
                  type="button"
                  className="tool-btn"
                  onClick={() => setOrientation((o) => (o === 'w' ? 'b' : 'w'))}
                  title="Putar Papan"
                >
                  <ArrowUpDown size={14} />
                </button>
              </div>
            </div>
          ) : (
            <div className="board-toolbar">
              <div className="toolbar-group">
                <button
                  type="button"
                  className="tool-btn"
                  disabled={records.length === 0 || isAiThinking}
                  onClick={handleUndo}
                >
                  <RotateCcw size={14} /> Ulangi
                </button>
                <button
                  type="button"
                  className="tool-btn primary"
                  disabled={
                    isAiThinking ||
                    !isViewingLatest ||
                    currentChess.isGameOver() ||
                    (!sandboxBothSides && currentChess.turn() !== playerColor)
                  }
                  onClick={
                    sandboxBothSides
                      ? () => triggerGmTurn(records.slice(0, activePlyIndex), 'play')
                      : handleAskHint
                  }
                >
                  {sandboxBothSides ? <Bot size={14} /> : <Lightbulb size={14} />}
                  {sandboxBothSides ? 'GM Balas 1 Langkah' : 'Saran GM'}
                </button>
                {!isViewingLatest && (
                  <button
                    type="button"
                    className="tool-btn emerald"
                    onClick={() => setActivePlyIndex(records.length)}
                  >
                    Kembali ke Langkah Terbaru →
                  </button>
                )}
              </div>
              <div className="toolbar-group">
                <button
                  type="button"
                  className="tool-btn"
                  onClick={() => setOrientation((o) => (o === 'w' ? 'b' : 'w'))}
                  title="Putar sudut pandang papan"
                >
                  <ArrowUpDown size={14} /> Putar
                </button>
                <button
                  type="button"
                  className="tool-btn"
                  onClick={() =>
                    mode === 'practice'
                      ? startPracticeMode(selectedGambit.id, practiceRoleColor, selectedLine.id)
                      : startNewFreeGame(playerColor)
                  }
                >
                  <RefreshCw size={14} /> Mulai Ulang
                </button>
              </div>
            </div>
          )}
        </section>

        {/* RIGHT COLUMN: LIVE DETECTOR + GM EXPLAINER + PHASE FORMULAS */}
        <CoachPanel
          mode={mode}
          detection={detection}
          activeExplanation={activeExplanation}
          lastUserExplanation={lastUserExplanation}
          breakdown={breakdown}
          blunderWarning={blunderWarning}
          hintExplanation={hintState?.explanation || null}
          moveHistoryRecords={records}
          activePlyIndex={activePlyIndex}
          onSelectPly={(ply) => {
            setIsAutoPlaying(false);
            setActivePlyIndex(ply);
            if (voiceAuto && ply > 0 && records[ply - 1]?.explanation) {
              speakExplanation(records[ply - 1].explanation, false);
            }
          }}
          onUndoBlunder={handleUndoBlunder}
          onSuggestFormingMove={handleSuggestFormingMove}
          onOpenDemoForGambit={(gId) => startDemoMode(gId)}
          playerColor={playerColor}
          isVoiceSpeaking={isVoiceSpeaking}
          onSpeakActiveExplanation={handleManualSpeakToggle}
          onPreviewAnticipationArrows={(arrows) => {
            setHintState(null);
            setCustomArrows(arrows);
          }}
        />
      </main>
      )}

      {/* ==================== MODAL RUMUS PEMULA LENGKAP ==================== */}
      {showGuideModal && (
        <div className="modal-backdrop" onClick={() => setShowGuideModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="panel-heading" style={{ marginBottom: 12 }}>
              <h2>Buku Rumus Grandmaster untuk Pemula (Awal → Akhir)</h2>
              <button
                type="button"
                className="icon-pill-btn"
                onClick={() => setShowGuideModal(false)}
              >
                <X size={16} /> Tutup
              </button>
            </div>
            <p style={{ fontSize: '0.84rem', color: '#cbd5e1' }}>
              Semua rumus penting catur agar kamu paham kenapa Grandmaster melangkah seperti itu dari langkah ke-1 sampai skakmat:
            </p>

            <div className="guide-grid">
              <div className="guide-box">
                <h3>1. Nilai Bidak &amp; Notasi</h3>
                <p>
                  <strong>Pion (1)</strong>, <strong>Kuda / N (3)</strong>,{' '}
                  <strong>Gajah / B (3)</strong>, <strong>Benteng / R (5)</strong>,{' '}
                  <strong>Menteri / Q (9)</strong>, <strong>Raja / K (∞)</strong>.
                  <br />
                  <code>O-O</code> = Rokade Pendek, <code>x</code> = Makan, <code>+</code> = Skak,{' '}
                  <code>#</code> = Skakmat.
                </p>
              </div>

              <div className="guide-box">
                <h3>2. Rumus Opening (Main Awal)</h3>
                <ul className="formula-list">
                  {PHASE_FORMULAS.opening.defender.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="guide-box">
                <h3>3. Rumus Middlegame (Tengah)</h3>
                <ul className="formula-list">
                  {PHASE_FORMULAS.middlegame.gambitPlayer.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="guide-box">
                <h3>4. Rumus Endgame (Akhir)</h3>
                <ul className="formula-list">
                  {PHASE_FORMULAS.endgame.defender.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="guide-box">
                <h3>5. Arti Warna Panah di Papan</h3>
                <p>
                  🟡 <strong>Emas:</strong> Langkah Gambit / Saran Grandmaster<br />
                  🟢 <strong>Hijau:</strong> Langkah Konter &amp; Pertahanan GM<br />
                  🔴 <strong>Merah:</strong> Ancaman Langsung / Garpu / Paku<br />
                  🔵 <strong>Biru:</strong> Kontrol Petak Strategis
                </p>
              </div>

              <div className="guide-box">
                <h3>6. Cek 3 Hal Sebelum Melangkah!</h3>
                <p>
                  Kebiasaan wajib Grandmaster di setiap giliran (<strong>CCT</strong>):
                  <br />
                  1. <strong>Checks</strong> (Ada skak?)<br />
                  2. <strong>Captures</strong> (Ada bidak bisa dimakan?)<br />
                  3. <strong>Threats</strong> (Apa ancaman lawan barusan?)
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
