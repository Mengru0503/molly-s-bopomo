import React, { useEffect, useMemo, useState } from 'react';
import { CompanionId, StageConfig } from '../types';
import { ZHUYIN_MAP } from '../data/zhuyinData';
import { CompanionIllustration } from './illustrations/Companions';
import {
  BackIcon,
  BopomofoStarBadge,
  CelebrationConfetti,
  MagicBowlIcon,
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

interface BlendStagePlayProps {
  stage: StageConfig;
  companion: CompanionId;
  onExit: () => void;
  onGoGarden: () => void;
  onComplete: (dew: number, coins: number, stageId: string) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const BlendStagePlay: React.FC<BlendStagePlayProps> = ({
  stage,
  companion,
  onExit,
  onGoGarden,
  onComplete,
}) => {
  const items = stage.blendItems || [];
  const [qIndex, setQIndex] = useState(0);
  const [solved, setSolved] = useState(false);
  const [wrongSym, setWrongSym] = useState<string | null>(null);
  const [celebrate, setCelebrate] = useState(false);

  const current = items[qIndex];
  const answerSym = current ? current.parts[current.missingSlot] : '';

  const options = useMemo(() => {
    if (!current) return [];
    return shuffle([current.parts[current.missingSlot], ...current.distractors]);
  }, [current]);

  useEffect(() => {
    if (!celebrate && current) {
      const t = setTimeout(() => {
        speakText(`我們來拼出，${current.word}`, 0.88);
      }, 300);
      return () => clearTimeout(t);
    }
  }, [qIndex, celebrate, current]);

  const handlePick = (sym: string) => {
    if (solved || !current) return;
    if (sym === answerSym) {
      setSolved(true);
      playCorrectChime();
      speakText(`魔法成功！${current.word}`, 0.9);
      setTimeout(() => {
        setSolved(false);
        setWrongSym(null);
        if (qIndex + 1 < items.length) {
          setQIndex((prev) => prev + 1);
        } else {
          playSparkleFanfare();
          setCelebrate(true);
          onComplete(stage.rewardDew, stage.rewardCoins, stage.id);
        }
      }, 1450);
    } else {
      setWrongSym(sym);
      playGentleRetry();
      speakZhuyin(sym, false);
      setTimeout(() => setWrongSym(null), 500);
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
          {celebrate ? '魔法完成！' : `魔法合成 ${qIndex + 1} / ${items.length}`}
        </div>
      </header>

      {!celebrate && current ? (
        <main className="play-container">
          {/* Magic Blending Bowl Prompt */}
          <div className="quiz-prompt-box" style={{ gap: 26 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <VocabIllustration vocabKey={current.vocabKey} size={90} />
              <div style={{ fontSize: 22, fontWeight: 900 }}>{current.word}</div>
              <div style={{ fontSize: 13, color: 'var(--ink-soft)' }}>{current.hint}</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              {/* Slot 0 + Slot 1 -> Result */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {[0, 1].map((slot) => {
                  const isMissing = slot === current.missingSlot;
                  const sym = current.parts[slot];
                  const showSym = !isMissing || solved;
                  return (
                    <React.Fragment key={slot}>
                      <div
                        style={{
                          width: 78,
                          height: 78,
                          borderRadius: 22,
                          border: isMissing && !solved ? '3px dashed var(--berry)' : '3px solid var(--ink)',
                          background: solved
                            ? 'var(--sage-light)'
                            : isMissing
                            ? 'var(--berry-light)'
                            : 'var(--paper-cream)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 44,
                          fontWeight: 900,
                          color: showSym ? ZHUYIN_MAP[sym]?.color || 'var(--ink)' : 'var(--berry)',
                        }}
                      >
                        {showSym ? sym : '?'}
                      </div>
                      {slot === 0 && (
                        <span style={{ fontSize: 28, fontWeight: 900, color: 'var(--ink-soft)' }}>+</span>
                      )}
                    </React.Fragment>
                  );
                })}
                <span style={{ fontSize: 28, fontWeight: 900, color: 'var(--ink-soft)' }}>=</span>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <MagicBowlIcon size={96} />
                  {solved && (
                    <span style={{ fontSize: 18, fontWeight: 900, color: 'var(--sage-dark)' }}>
                      {current.resultZhuyin}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                className="btn-storybook btn-honey"
                style={{ padding: '7px 16px', minHeight: 40, fontSize: 15 }}
                onClick={() => speakText(current.word, 0.85)}
              >
                <SpeakerIcon size={20} />
                聽「{current.word}」怎麼唸
              </button>
            </div>
          </div>

          {/* Choice Tiles */}
          <div className="quiz-options">
            {options.map((sym) => {
              const isCorrect = solved && sym === answerSym;
              const isWrong = wrongSym === sym;
              return (
                <button
                  key={sym}
                  type="button"
                  aria-label={sym}
                  className={`quiz-option-btn ${isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`}
                  onClick={() => handlePick(sym)}
                >
                  <BopomofoStarBadge
                    symbol={sym}
                    color={ZHUYIN_MAP[sym]?.color || '#F58EC9'}
                    size={102}
                    active={isCorrect}
                  />
                </button>
              );
            })}
          </div>
        </main>
      ) : (
        <main className="play-container">
          <CelebrationConfetti />
          <CompanionIllustration id={companion} mood="happy" size={185} />
          <h2 style={{ margin: 0, fontSize: 30, fontWeight: 900 }}>魔法拼讀大成功！</h2>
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
