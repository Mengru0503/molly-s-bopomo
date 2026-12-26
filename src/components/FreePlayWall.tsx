import React, { useState } from 'react';
import { ALL_ZHUYIN } from '../data/zhuyinData';
import { BackIcon, SpeakerIcon } from './illustrations/StorybookIcons';
import { playSoftTap, speakZhuyin } from '../utils/audio';

interface FreePlayWallProps {
  onBack: () => void;
}

export const FreePlayWall: React.FC<FreePlayWallProps> = ({ onBack }) => {
  const [activeSym, setActiveSym] = useState<string | null>(null);

  const initials = ALL_ZHUYIN.filter((z) => z.group === 'initial');
  const medials = ALL_ZHUYIN.filter((z) => z.group === 'medial');
  const finals = ALL_ZHUYIN.filter((z) => z.group === 'final');

  const handleTap = (symbol: string) => {
    setActiveSym(symbol);
    speakZhuyin(symbol, true);
    setTimeout(() => {
      setActiveSym((prev) => (prev === symbol ? null : prev));
    }, 600);
  };

  const renderGroup = (title: string, items: typeof ALL_ZHUYIN) => (
    <div>
      <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--ink-soft)', marginBottom: 8 }}>
        {title}
      </div>
      <div className="zhuyin-wall-grid">
        {items.map((item) => (
          <button
            key={item.symbol}
            type="button"
            className={`zhuyin-tile ${activeSym === item.symbol ? 'active-speaking' : ''}`}
            onClick={() => handleTap(item.symbol)}
          >
            <span style={{ fontSize: 34, fontWeight: 900, color: item.color, lineHeight: 1.1 }}>
              {item.symbol}
            </span>
            {item.word && (
              <span style={{ fontSize: 11.5, color: 'var(--ink-soft)', fontWeight: 700 }}>
                {item.word}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );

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
              onBack();
            }}
          >
            <BackIcon size={20} />
            回花園
          </button>
          <h1 className="page-title">自由玩：37 注音發音牆</h1>
        </div>

        <div className="hud-pill">
          <SpeakerIcon size={20} />
          <span>免解鎖，點哪個唸哪個！</span>
        </div>
      </header>

      <div className="freeplay-scroll">
        {renderGroup('聲母（21 個）', initials)}
        {renderGroup('介音（3 個）', medials)}
        {renderGroup('韻母（13 個）', finals)}
        <div
          style={{
            fontSize: 12,
            color: 'var(--ink-soft)',
            textAlign: 'center',
            padding: '6px 0 12px',
          }}
        >
          標準注音讀音來源：中華民國教育部《國語注音符號手冊》（CC BY 4.0 開放授權）
        </div>
      </div>
    </div>
  );
};
