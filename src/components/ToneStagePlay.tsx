import React, { useEffect, useState } from 'react';
import { CompanionId, StageConfig, ToneNumber } from '../types';
import { CompanionIllustration } from './illustrations/Companions';
import {
  BackIcon,
  CelebrationConfetti,
  SpeakerIcon,
  StarCoinIcon,
  SunDewIcon,
  ToneContourSvg,
} from './illustrations/StorybookIcons';
import {
  playCorrectChime,
  playGentleRetry,
  playSoftTap,
  playSparkleFanfare,
  speakText,
} from '../utils/audio';

interface ToneStagePlayProps {
  stage: StageConfig;
  companion: CompanionId;
  onExit: () => void;
  onGoGarden: () => void;
  onComplete: (dew: number, coins: number, stageId: string) => void;
}

const TONE_META: Record<ToneNumber, { label: string; mark: string; desc: string }> = {
  1: { label: '一聲', mark: 'ˉ', desc: '平平走小路' },
  2: { label: '二聲', mark: 'ˊ', desc: '往上爬山坡' },
  3: { label: '三聲', mark: 'ˇ', desc: '微笑小山谷' },
  4: { label: '四聲', mark: 'ˋ', desc: '咻！溜滑梯' },
  5: { label: '輕聲', mark: '˙', desc: '輕輕小泡泡' },
};

export const ToneStagePlay: React.FC<ToneStagePlayProps> = ({
  stage,
  companion,
  onExit,
  onGoGarden,
  onComplete,
}) => {
  const items = stage.toneItems || [];
  const hasLightTone = items.some((i) => i.tone === 5);
  const availableTones: ToneNumber[] = hasLightTone ? [1, 2, 3, 4, 5] : [1, 2, 3, 4];

  const [qIndex, setQIndex] = useState(0);
  const [picked, setPicked] = useState<ToneNumber | null>(null);
  const [wrongTone, setWrongTone] = useState<ToneNumber | null>(null);
  const [celebrate, setCelebrate] = useState(false);

  const current = items[qIndex];

  useEffect(() => {
    if (!celebrate && current) {
      const t = setTimeout(() => {
        speakText(current.ttsPrompt, 0.85);
      }, 300);
      return () => clearTimeout(t);
    }
  }, [qIndex, celebrate, current]);

  const handlePickTone = (tone: ToneNumber) => {
    if (picked || !current) return;
    if (tone === current.tone) {
      setPicked(tone);
      playCorrectChime();
      speakText(`答對了！${TONE_META[tone].label}，${current.word}`, 0.9);
      setTimeout(() => {
        setPicked(null);
        setWrongTone(null);
        if (qIndex + 1 < items.length) {
          setQIndex((prev) => prev + 1);
        } else {
          playSparkleFanfare();
          setCelebrate(true);
          onComplete(stage.rewardDew, stage.rewardCoins, stage.id);
        }
      }, 1250);
    } else {
      setWrongTone(tone);
      playGentleRetry();
      speakText(current.ttsPrompt, 0.82);
      setTimeout(() => setWrongTone(null), 500);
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
          {celebrate ? '過關成功！' : `聲調挑戰 ${qIndex + 1} / ${items.length}`}
        </div>
      </header>

      {!celebrate && current ? (
        <main className="play-container">
          <div className="quiz-prompt-box">
            <CompanionIllustration id={companion} mood="happy" size={92} />
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: 15, color: 'var(--ink-soft)', fontWeight: 700 }}>
                仔細聽聲音，選一條對的聲調滑梯！
              </div>
              <div style={{ fontSize: 28, fontWeight: 900, marginTop: 4 }}>
                {current.word}
                <span style={{ marginLeft: 12, color: 'var(--sage-dark)', fontSize: 24 }}>
                  {picked ? current.fullZhuyin : current.baseZhuyin + ' ?'}
                </span>
              </div>
              <button
                type="button"
                className="btn-storybook btn-honey"
                style={{ marginTop: 10, padding: '8px 16px', minHeight: 42, fontSize: 15 }}
                onClick={() => speakText(current.ttsPrompt, 0.83)}
              >
                <SpeakerIcon size={20} />
                再聽一次聲音
              </button>
            </div>
          </div>

          <div
            className="quiz-options"
            style={{
              gridTemplateColumns: `repeat(${availableTones.length}, minmax(0, 1fr))`,
            }}
          >
            {availableTones.map((tone) => {
              const meta = TONE_META[tone];
              const isCorrect = picked === tone;
              const isWrong = wrongTone === tone;
              return (
                <button
                  key={tone}
                  type="button"
                  className={`quiz-option-btn ${isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`}
                  onClick={() => handlePickTone(tone)}
                >
                  <ToneContourSvg tone={tone} size={78} />
                  <div style={{ fontSize: 21, fontWeight: 900 }}>{meta.label}</div>
                  <div style={{ fontSize: 13, color: 'var(--ink-soft)', fontWeight: 700 }}>
                    {meta.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </main>
      ) : (
        <main className="play-container">
          <CelebrationConfetti />
          <CompanionIllustration id={companion} mood="happy" size={185} />
          <h2 style={{ margin: 0, fontSize: 30, fontWeight: 900 }}>聲調小耳朵超厲害！</h2>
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
