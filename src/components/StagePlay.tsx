import React, { useEffect, useMemo, useState } from 'react';
import { CompanionId, StageConfig } from '../types';
import { ZHUYIN_MAP } from '../data/zhuyinData';
import { CompanionIllustration } from './illustrations/Companions';
import {
  BackIcon,
  BopomofoStarBadge,
  CelebrationConfetti,
  SpeakerIcon,
  StarCoinIcon,
  SunDewIcon,
  VocabIllustration,
} from './illustrations/StorybookIcons';
import {
  playCorrectChime,
  playGentleRetry,
  playSoftTap,
  playSparkleFanfare,
  speakText,
  speakZhuyin,
} from '../utils/audio';

interface StagePlayProps {
  stage: StageConfig;
  companion: CompanionId;
  onExit: () => void;
  onGoGarden: () => void;
  onComplete: (dew: number, coins: number, stageId: string) => void;
}

interface QuizQuestion {
  targetSymbol: string;
  mode: 'listen' | 'picture';
  options: string[];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const StagePlay: React.FC<StagePlayProps> = ({
  stage,
  companion,
  onExit,
  onGoGarden,
  onComplete,
}) => {
  const [phase, setPhase] = useState<'warmup' | 'quiz' | 'celebrate'>('warmup');
  const [visitedWarmup, setVisitedWarmup] = useState<string[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [wrongSymbol, setWrongSymbol] = useState<string | null>(null);

  const stageSymbols = stage.symbols || [];

  const questions: QuizQuestion[] = useMemo(() => {
    const s = stage.symbols || [];
    const listenOrder = shuffle(s).slice(0, Math.min(3, s.length));
    const picOrder = shuffle(s).slice(0, Math.min(3, s.length));
    const list: QuizQuestion[] = [
      ...listenOrder.map((sym) => ({
        targetSymbol: sym,
        mode: 'listen' as const,
        options: shuffle(s),
      })),
      ...picOrder.map((sym) => ({
        targetSymbol: sym,
        mode: 'picture' as const,
        options: shuffle(s),
      })),
    ];
    return list;
  }, [stage]);

  const currentQ = questions[qIndex];

  useEffect(() => {
    if (phase === 'quiz' && currentQ) {
      const item = ZHUYIN_MAP[currentQ.targetSymbol];
      const timer = setTimeout(() => {
        if (currentQ.mode === 'listen') {
          speakZhuyin(currentQ.targetSymbol, false);
        } else if (item.word) {
          speakText(`${item.word}，是哪一個注音呢？`, 0.88);
        }
      }, 280);
      return () => clearTimeout(timer);
    }
  }, [phase, qIndex, currentQ]);

  const handleWarmupTap = (sym: string) => {
    playSoftTap();
    speakZhuyin(sym, true);
    if (!visitedWarmup.includes(sym)) {
      setVisitedWarmup((prev) => [...prev, sym]);
    }
  };

  const handleReplayPrompt = () => {
    if (!currentQ) return;
    const item = ZHUYIN_MAP[currentQ.targetSymbol];
    if (currentQ.mode === 'listen') {
      speakZhuyin(currentQ.targetSymbol, false);
    } else if (item.word) {
      speakText(`${item.word}，${item.ttsPhonetic}`, 0.85);
    }
  };

  const handleOptionClick = (sym: string) => {
    if (picked) return;
    if (sym === currentQ.targetSymbol) {
      setPicked(sym);
      playCorrectChime();
      speakZhuyin(sym, true);
      setTimeout(() => {
        setPicked(null);
        setWrongSymbol(null);
        if (qIndex + 1 < questions.length) {
          setQIndex((prev) => prev + 1);
        } else {
          playSparkleFanfare();
          setPhase('celebrate');
          onComplete(stage.rewardDew, stage.rewardCoins, stage.id);
        }
      }, 1150);
    } else {
      setWrongSymbol(sym);
      playGentleRetry();
      speakZhuyin(sym, false);
      setTimeout(() => setWrongSymbol(null), 500);
    }
  };

  return (
    <div className="screen-content">
      <header className="top-bar">
        <div className="hud-group">
          <button
            type="button"
            className="btn-storybook"
            style={{ padding: '8px 16px', minHeight: 46 }}
            onClick={() => {
              playSoftTap();
              onExit();
            }}
          >
            <BackIcon size={20} />
            離開關卡
          </button>
          <h1 className="page-title">{stage.title}</h1>
        </div>

        <div className="hud-pill">
          {phase === 'warmup'
            ? '微暖身：點點卡片聽聲音'
            : phase === 'quiz'
            ? `闖關進度 ${qIndex + 1} / ${questions.length}`
            : '過關成功！'}
        </div>
      </header>

      {/* PHASE 1: 30-Second Warmup */}
      {phase === 'warmup' && (
        <main className="play-container">
          <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--ink-soft)' }}>
            先點點這 {stageSymbols.length} 張繪本卡片，聽聽看它們怎麼唸！
          </div>

          <div
            className="warmup-grid"
            style={{ gridTemplateColumns: `repeat(${stageSymbols.length}, minmax(0, 1fr))` }}
          >
            {stageSymbols.map((sym) => {
              const item = ZHUYIN_MAP[sym];
              const isVisited = visitedWarmup.includes(sym);
              return (
                <button
                  key={sym}
                  type="button"
                  className={`warmup-card ${isVisited ? 'visited' : ''}`}
                  onClick={() => handleWarmupTap(sym)}
                >
                  <VocabIllustration vocabKey={item.vocabKey} size={84} />
                  <BopomofoStarBadge symbol={item.symbol} color={item.color} size={86} active={isVisited} />
                  <div
                    style={{
                      background: '#ffffff',
                      padding: '4px 14px',
                      borderRadius: 999,
                      boxShadow: '0 3px 10px rgba(109,116,199,0.12)',
                      fontSize: 18,
                      fontWeight: 900,
                      color: 'var(--ink)',
                    }}
                  >
                    {item.word}
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-soft)', fontWeight: 700 }}>{item.wordZhuyin}</div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="btn-storybook btn-primary"
            onClick={() => {
              playSoftTap();
              setPhase('quiz');
            }}
          >
            我聽完囉，開始闖關！
          </button>
        </main>
      )}

      {/* PHASE 2: Interactive Quiz */}
      {phase === 'quiz' && currentQ && (
        <main className="play-container">
          <div className="quiz-prompt-box">
            {currentQ.mode === 'picture' ? (
              <VocabIllustration
                vocabKey={ZHUYIN_MAP[currentQ.targetSymbol].vocabKey}
                size={96}
              />
            ) : (
              <CompanionIllustration id={companion} mood="happy" size={96} />
            )}

            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: 22, fontWeight: 900 }}>
                {currentQ.mode === 'listen'
                  ? '聽聽看，這是哪一個注音呢？'
                  : `「${ZHUYIN_MAP[currentQ.targetSymbol].word}」開頭是哪一個注音？`}
              </div>
              <button
                type="button"
                className="btn-storybook btn-honey"
                style={{ marginTop: 10, padding: '8px 18px', minHeight: 44, fontSize: 16 }}
                onClick={handleReplayPrompt}
              >
                <SpeakerIcon size={22} />
                再聽一次聲音
              </button>
            </div>
          </div>

          <div
            className="quiz-options"
            style={{ gridTemplateColumns: `repeat(${currentQ.options.length}, minmax(0, 1fr))` }}
          >
            {currentQ.options.map((sym) => {
              const item = ZHUYIN_MAP[sym];
              const isCorrect = picked === sym;
              const isWrong = wrongSymbol === sym;
              return (
                <button
                  key={sym}
                  type="button"
                  aria-label={sym}
                  className={`quiz-option-btn ${isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`}
                  onClick={() => handleOptionClick(sym)}
                >
                  <BopomofoStarBadge
                    symbol={sym}
                    color={item.color}
                    size={104}
                    active={isCorrect}
                  />
                </button>
              );
            })}
          </div>
        </main>
      )}

      {/* PHASE 3: Celebration */}
      {phase === 'celebrate' && (
        <main className="play-container">
          <CelebrationConfetti />
          <CompanionIllustration id={companion} mood="happy" size={185} />
          <h2 style={{ margin: 0, fontSize: 30, fontWeight: 900 }}>太棒了！闖關成功！</h2>
          <div style={{ display: 'flex', gap: 16 }}>
            <div className="hud-pill" style={{ fontSize: 20, padding: '10px 20px' }}>
              <SunDewIcon size={28} /> +{stage.rewardDew} 陽光露珠
            </div>
            <div className="hud-pill" style={{ fontSize: 20, padding: '10px 20px' }}>
              <StarCoinIcon size={28} /> +{stage.rewardCoins} 星星果幣
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button
              type="button"
              className="btn-storybook btn-primary"
              onClick={() => {
                playSoftTap();
                onGoGarden();
              }}
            >
              帶著露珠回花園澆水！
            </button>
            <button
              type="button"
              className="btn-storybook"
              onClick={() => {
                playSoftTap();
                onExit();
              }}
            >
              回地圖選下一關
            </button>
          </div>
        </main>
      )}
    </div>
  );
};
