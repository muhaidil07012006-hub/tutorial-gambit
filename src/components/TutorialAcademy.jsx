import React, { useState, useEffect, useMemo } from 'react';
import { Chess } from 'chess.js';
import {
  GraduationCap,
  CheckCircle2,
  Lightbulb,
  Volume2,
  VolumeX,
  RotateCcw,
  ArrowRight,
  Trophy,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { TUTORIAL_CHAPTERS, TUTORIAL_LESSONS } from '../data/tutorials.js';
import { ChessBoard } from './ChessBoard.jsx';
import { soundEngine } from '../utils/sound.js';
import { voiceCoach } from '../utils/voiceCoach.js';

const STORAGE_KEY = 'gm_gambit_academy_tutorials_v1';

export function TutorialAcademy({ boardTheme, showArrows, voiceAutoEnabled }) {
  const [selectedId, setSelectedId] = useState(TUTORIAL_LESSONS[0].id);
  const [completedIds, setCompletedIds] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [fen, setFen] = useState(TUTORIAL_LESSONS[0].fen);
  const [status, setStatus] = useState('playing'); // 'playing' | 'solved' | 'wrong'
  const [showHint, setShowHint] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [lastMove, setLastMove] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const lesson = useMemo(
    () => TUTORIAL_LESSONS.find((l) => l.id === selectedId) || TUTORIAL_LESSONS[0],
    [selectedId]
  );

  const lessonIndex = useMemo(
    () => TUTORIAL_LESSONS.findIndex((l) => l.id === lesson.id),
    [lesson.id]
  );

  useEffect(() => {
    return voiceCoach.subscribe((st) => setIsSpeaking(st.speaking));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore storage errors
    }
  }, [completedIds]);

  const loadLesson = (id, autoSpeakIntro = false) => {
    const target = TUTORIAL_LESSONS.find((l) => l.id === id) || TUTORIAL_LESSONS[0];
    setSelectedId(target.id);
    setFen(target.fen);
    setStatus('playing');
    setShowHint(false);
    setFeedbackMsg('');
    setLastMove(null);
    voiceCoach.stop();

    if (autoSpeakIntro && voiceAutoEnabled) {
      voiceCoach.speak(`${target.title}. ${target.simpleExplanation} ${target.taskPrompt}`);
    }
  };

  const handleTutorialMove = ({ from, to, promotion }) => {
    if (status === 'solved') return;
    const chess = new Chess(fen);
    let executed;
    try {
      executed = chess.move({ from, to, promotion: promotion || 'q' });
    } catch {
      return;
    }
    if (!executed) return;

    const isCorrect = lesson.solutionSans.includes(executed.san);

    if (isCorrect) {
      setFen(chess.fen());
      setLastMove({ from: executed.from, to: executed.to });
      setStatus('solved');
      setShowHint(false);
      setFeedbackMsg(lesson.successExplanation);
      soundEngine.playGambitDetected();

      setCompletedIds((prev) => (prev.includes(lesson.id) ? prev : [...prev, lesson.id]));

      if (voiceAutoEnabled) {
        voiceCoach.speak(`${lesson.successHeadline} ${lesson.successExplanation}`);
      }
    } else {
      // Langkah kurang tepat — kembalikan posisi dan beri petunjuk ramah!
      soundEngine.playBlunder();
      setStatus('wrong');
      const msg = `Langkah ${executed.san} belum tepat untuk jurus ${lesson.badge} ini. Coba lagi ya! ${lesson.howToSpot}`;
      setFeedbackMsg(msg);
      if (voiceAutoEnabled) {
        voiceCoach.speak(`Belum tepat! ${lesson.howToSpot}`);
      }
    }
  };

  const activeArrows = useMemo(() => {
    if (status === 'solved') return lesson.successArrows || [];
    if (showHint) return lesson.hintArrows || [];
    return [];
  }, [status, showHint, lesson]);

  const completedCount = completedIds.length;
  const totalCount = TUTORIAL_LESSONS.length;
  const rankLabel =
    completedCount >= 10
      ? 'Grandmaster Muda 👑'
      : completedCount >= 7
      ? 'Calon Master ♞'
      : completedCount >= 4
      ? 'Petarung Klub ♜'
      : 'Pemula Berbakat ♟';

  const speakLessonBrief = () => {
    if (isSpeaking) {
      voiceCoach.stop();
      return;
    }
    const textToRead =
      status === 'solved'
        ? `${lesson.successHeadline}. ${lesson.successExplanation}. ${lesson.proTip}`
        : `${lesson.title}. ${lesson.simpleExplanation} ${lesson.howToSpot} ${lesson.taskPrompt}`;
    voiceCoach.speak(textToRead, true);
  };

  const nextLesson =
    lessonIndex < TUTORIAL_LESSONS.length - 1 ? TUTORIAL_LESSONS[lessonIndex + 1] : null;

  return (
    <main className="academy-workspace">
      {/* LEFT: DAFTAR KURIKULUM & PROGRESS */}
      <aside className="left-column">
        <div className="panel-card">
          <div className="panel-heading" style={{ marginBottom: 8 }}>
            <h2>
              <Trophy size={16} color="#f59e0b" />
              Progress Belajarmu
            </h2>
            <span className="quality-pill gold">
              {completedCount}/{totalCount}
            </span>
          </div>
          <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#fff', marginBottom: 6 }}>
            Peringkat: <span style={{ color: '#fde68a' }}>{rankLabel}</span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${Math.round((completedCount / totalCount) * 100)}%` }}
            />
          </div>
          <div style={{ fontSize: '0.73rem', color: '#94a3b8', marginTop: 6 }}>
            Selesaikan semua 10 pelajaran interaktif untuk menguasai Pin, Fork, Skewer, Gambit, dan Skakmat!
          </div>
        </div>

        <div className="panel-card">
          <div className="panel-heading">
            <h2>
              <BookOpen size={16} color="#38bdf8" />
              Kurikulum Jago Catur
            </h2>
          </div>

          <div className="gambit-list-scroll" style={{ maxHeight: 540 }}>
            {TUTORIAL_CHAPTERS.map((chap) => {
              const chapLessons = TUTORIAL_LESSONS.filter((l) => l.chapter === chap.id);
              return (
                <div key={chap.id} className="tutorial-chapter-block">
                  <div className="tutorial-chapter-title">{chap.title}</div>
                  {chapLessons.map((item) => {
                    const done = completedIds.includes(item.id);
                    const isSel = item.id === lesson.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`gambit-item-card ${isSel ? 'selected' : ''}`}
                        onClick={() => loadLesson(item.id, true)}
                      >
                        <div className="gambit-card-top">
                          <span className="gambit-card-name" style={{ fontSize: '0.82rem' }}>
                            {item.number}. {item.title}
                          </span>
                          {done ? (
                            <CheckCircle2 size={16} color="#10b981" style={{ flexShrink: 0 }} />
                          ) : (
                            <span className="side-tag white">{item.badge}</span>
                          )}
                        </div>
                        <div style={{ fontSize: '0.73rem', color: '#94a3b8' }}>
                          {item.shortDesc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </aside>

      {/* CENTER: PAPAN INTERAKTIF LATIHAN TAKTIK */}
      <section className="center-column">
        <div className="mode-banner">
          <div className="mode-banner-text">
            <strong>
              Pelajaran {lesson.number}/{totalCount} — {lesson.badge}:
            </strong>{' '}
            {lesson.title}
          </div>
          <span className="quality-pill emerald">{lesson.difficulty}</span>
        </div>

        <div
          className={`player-strip ${status !== 'solved' ? 'is-turn' : ''}`}
        >
          <div className="player-identity">
            <div className="player-avatar user">
              <GraduationCap size={18} />
            </div>
            <div>
              <div className="player-name">
                Tantangan Langsung ({lesson.playerColor === 'w' ? 'Main Putih ♔' : 'Main Hitam ♚'})
              </div>
              <div className="player-meta">
                {status === 'solved'
                  ? '✓ Berhasil diselesaikan! Kamu makin jago!'
                  : 'Klik atau seret bidak di papan untuk menjawab tantangan'}
              </div>
            </div>
          </div>
        </div>

        <div className="board-stage-row">
          <ChessBoard
            fen={fen}
            orientation={lesson.playerColor}
            interactive={status !== 'solved'}
            allowedColor={lesson.playerColor}
            lastMove={lastMove}
            arrows={activeArrows}
            showArrows={showArrows || showHint || status === 'solved'}
            boardTheme={boardTheme}
            onMove={handleTutorialMove}
          />
        </div>

        <div className="board-toolbar">
          <div className="toolbar-group">
            <button
              type="button"
              className="tool-btn primary"
              disabled={status === 'solved'}
              onClick={() => {
                setShowHint(true);
                if (voiceAutoEnabled) voiceCoach.speak(lesson.hintText);
              }}
            >
              <Lightbulb size={14} /> Lihat Petunjuk Panah
            </button>
            <button
              type="button"
              className="tool-btn"
              onClick={() => loadLesson(lesson.id, false)}
            >
              <RotateCcw size={14} /> Coba Ulang
            </button>
          </div>
          <div className="toolbar-group">
            <button
              type="button"
              className={`tool-btn ${isSpeaking ? 'primary' : 'emerald'}`}
              onClick={speakLessonBrief}
            >
              {isSpeaking ? <VolumeX size={14} /> : <Volume2 size={14} />}
              {isSpeaking ? 'Hentikan Suara' : 'Bacakan Penjelasan'}
            </button>
            {nextLesson && (
              <button
                type="button"
                className="tool-btn emerald"
                onClick={() => loadLesson(nextLesson.id, true)}
              >
                Lanjut Pelajaran {nextLesson.number} <ArrowRight size={14} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* RIGHT: PENJELASAN MUDAH + TIPS JAGO CATUR */}
      <aside className="right-column">
        <div className={`detector-card ${status === 'solved' ? 'gambit-active' : ''}`}>
          <div className="detector-eyebrow">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={13} />
              {lesson.introTitle}
            </span>
            <span className="side-tag white">{lesson.badge}</span>
          </div>
          <div className="detector-title">{lesson.title}</div>
          <p className="detector-subtitle" style={{ fontSize: '0.86rem', color: '#f1f5f9' }}>
            {lesson.simpleExplanation}
          </p>
          <div className="counter-callout" style={{ marginTop: 12 }}>
            <strong>Cara Melihatnya di Papan:</strong>
            <div style={{ marginTop: 4 }}>{lesson.howToSpot}</div>
          </div>
        </div>

        <div className="coach-speech-card">
          <div className="coach-header-row">
            <span className="coach-badge">
              <GraduationCap size={15} color="#f59e0b" />
              {status === 'solved' ? 'HASIL TANTANGANMU' : 'TUGASMU SEKARANG'}
            </span>
            <button
              type="button"
              className="voice-mini-btn"
              onClick={speakLessonBrief}
              title="Dengarkan penjelasan dengan suara Bahasa Indonesia"
            >
              {isSpeaking ? <VolumeX size={13} /> : <Volume2 size={13} />}
              {isSpeaking ? 'Stop' : 'Suara'}
            </button>
          </div>

          {status === 'solved' ? (
            <>
              <div className="coach-headline" style={{ color: '#6ee7b7' }}>
                {lesson.successHeadline}
              </div>
              <div className="coach-purpose-box" style={{ borderLeftColor: '#10b981' }}>
                {lesson.successExplanation}
              </div>
              {nextLesson && (
                <div style={{ marginTop: 12 }}>
                  <button
                    type="button"
                    className="tool-btn primary"
                    style={{ width: '100%', justifyContent: 'center' }}
                    onClick={() => loadLesson(nextLesson.id, true)}
                  >
                    Lanjut ke Pelajaran {nextLesson.number}: {nextLesson.badge} <ArrowRight size={15} />
                  </button>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="coach-purpose-box">{lesson.taskPrompt}</div>
              {status === 'wrong' && feedbackMsg && (
                <div className="blunder-guard-banner" style={{ marginTop: 10 }}>
                  {feedbackMsg}
                </div>
              )}
              {showHint && (
                <div
                  className="coach-lesson-box"
                  style={{
                    background: 'rgba(245, 158, 11, 0.16)',
                    borderColor: 'rgba(245, 158, 11, 0.5)',
                  }}
                >
                  <strong>💡 Petunjuk GM:</strong> {lesson.hintText}
                </div>
              )}
            </>
          )}

          <div className="coach-lesson-box">
            <strong>🏆 Tips Biar Cepat Jago:</strong> {lesson.proTip}
          </div>
        </div>
      </aside>
    </main>
  );
}
