import React, { useEffect, useRef, useState } from 'react';
import { ALL_ZHUYIN, FEATURED_SONG } from '../data/zhuyinData';
import { BackIcon, BopomofoStarBadge, GramophoneIcon, SpeakerIcon } from './illustrations/StorybookIcons';
import { playSoftTap, speakZhuyin } from '../utils/audio';

interface MusicCornerProps {
  onBack: () => void;
}

export const MusicCorner: React.FC<MusicCornerProps> = ({ onBack }) => {
  const [chanting, setChanting] = useState(false);
  const [chantIdx, setChantIdx] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!chanting) {
      if (timerRef.current) window.clearInterval(timerRef.current);
      return;
    }

    speakZhuyin(ALL_ZHUYIN[chantIdx].symbol, false);
    timerRef.current = window.setInterval(() => {
      setChantIdx((prev) => {
        const next = (prev + 1) % ALL_ZHUYIN.length;
        speakZhuyin(ALL_ZHUYIN[next].symbol, false);
        return next;
      });
    }, 1250);

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [chanting]);

  const currentSymbol = ALL_ZHUYIN[chantIdx];
  const embedSrc = `https://www.youtube-nocookie.com/embed/${FEATURED_SONG.youtubeId}?rel=0&loop=1&playlist=${FEATURED_SONG.youtubeId}`;

  return (
    <div className="screen-content">
      <header className="top-bar">
        <div className="hud-group">
          <button
            type="button"
            className="btn-storybook"
            style={{ padding: '8px 16px', minHeight: 46 }}
            onClick={() => {
              setChanting(false);
              playSoftTap();
              onBack();
            }}
          >
            <BackIcon size={20} />
            回花園
          </button>
          <h1 className="page-title">森林音樂留聲機</h1>
        </div>
      </header>

      <div className="music-layout" style={{ gridTemplateColumns: '1.35fr 0.85fr' }}>
        {/* Left: Embedded Beelu Bopomofo MV */}
        <section className="music-panel" style={{ justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 900 }}>{FEATURED_SONG.title}</div>
            <div style={{ fontSize: 13.5, color: 'var(--sage-dark)', fontWeight: 700, marginTop: 2 }}>
              {FEATURED_SONG.creator} · 支援單曲循環播放（需連網）
            </div>
          </div>

          <div
            style={{
              width: '100%',
              flex: 1,
              minHeight: 240,
              borderRadius: 20,
              overflow: 'hidden',
              border: '2.5px solid var(--ink)',
              background: '#2c2520',
            }}
          >
            <iframe
              width="100%"
              height="100%"
              src={embedSrc}
              title={FEATURED_SONG.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ border: 0, display: 'block' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, color: 'var(--ink-soft)' }}>
            <span>{FEATURED_SONG.description}</span>
            <a
              href={FEATURED_SONG.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--sage-dark)', fontWeight: 700, flexShrink: 0, marginLeft: 10 }}
            >
              在 YouTube 開啟
            </a>
          </div>
        </section>

        {/* Right: 100% Offline 37-Zhuyin Auto-Chanting Card */}
        <section className="music-panel" style={{ alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <GramophoneIcon size={56} />
          <div style={{ fontSize: 19, fontWeight: 900 }}>離線注音點唱卡</div>
          <div style={{ fontSize: 13, color: 'var(--ink-soft)' }}>
            沒網路時也能循環輪播 37 個注音！
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '4px 0',
              gap: 6,
            }}
          >
            <BopomofoStarBadge
              symbol={currentSymbol.symbol}
              color={currentSymbol.color}
              size={136}
              active={chanting}
            />
            <span style={{ fontSize: 13.5, color: 'var(--ink-soft)', fontWeight: 800 }}>
              第 {chantIdx + 1} / {ALL_ZHUYIN.length} 個
            </span>
          </div>

          <button
            type="button"
            className={`btn-storybook ${chanting ? 'btn-berry' : 'btn-primary'}`}
            style={{ fontSize: 16, padding: '10px 18px' }}
            onClick={() => {
              playSoftTap();
              setChanting((prev) => !prev);
            }}
          >
            <SpeakerIcon size={20} />
            {chanting ? '暫停循環點唱' : '開始循環唸注音'}
          </button>
        </section>
      </div>
    </div>
  );
};
