import React, { useState } from 'react';
import { CompanionId, CompanionMood, SaveState, ScreenId } from '../types';
import { COMPANION_INFO } from '../data/zhuyinData';
import { CompanionIllustration } from './illustrations/Companions';
import {
  FreePlayIcon,
  GachaIcon,
  GramophoneIcon,
  MagicPlantSvg,
  MapIcon,
  RestMoonIcon,
  StarCoinIcon,
  SunDewIcon,
  WateringCanIcon,
} from './illustrations/StorybookIcons';
import {
  playSoftTap,
  playSparkleFanfare,
  playWaterDrop,
  speakText,
} from '../utils/audio';

interface GardenHomeProps {
  save: SaveState;
  onNavigate: (screen: ScreenId) => void;
  onSwitchCompanion: (id: CompanionId) => void;
  onWaterPlant: () => void;
  onHarvestAndFeed: () => void;
  onPreviewRest: () => void;
}

const COMPANION_ORDER: CompanionId[] = ['fairy', 'princess', 'mermaid'];

export const GardenHome: React.FC<GardenHomeProps> = ({
  save,
  onNavigate,
  onSwitchCompanion,
  onWaterPlant,
  onHarvestAndFeed,
  onPreviewRest,
}) => {
  const [mood, setMood] = useState<CompanionMood>('idle');
  const [watering, setWatering] = useState(false);
  const [message, setMessage] = useState<string>(COMPANION_INFO[save.companion].greeting);

  const info = COMPANION_INFO[save.companion];

  const handleCompanionTap = () => {
    playSoftTap();
    setMood('happy');
    const lines = [
      `我是${info.name}，我們一起去果園小鎮玩吧！`,
      '澆水讓小樹長出魔法果實，我最喜歡吃果子了！',
      '點下面的「自由玩」，可以聽 37 個注音唱歌喔！',
    ];
    const line = lines[Math.floor(Math.random() * lines.length)];
    setMessage(line);
    speakText(line, 0.92);
    setTimeout(() => setMood('idle'), 1600);
  };

  const handleCycleCompanion = () => {
    playSoftTap();
    const idx = COMPANION_ORDER.indexOf(save.companion);
    const next = COMPANION_ORDER[(idx + 1) % COMPANION_ORDER.length];
    onSwitchCompanion(next);
    setMessage(COMPANION_INFO[next].greeting);
    speakText(`換${COMPANION_INFO[next].title}${COMPANION_INFO[next].name}陪你玩囉！`, 0.92);
  };

  const handleWater = () => {
    if (save.sunDew <= 0 || save.plantStage >= 3) return;
    playWaterDrop();
    setWatering(true);
    setMood('happy');
    onWaterPlant();
    const nextStage = save.plantStage + 1;
    const stageMessages: Record<number, string> = {
      1: '哇！小種子發芽了！再澆水看看吧～',
      2: '開出粉紅小花苞了！就快結出魔法果實囉！',
      3: '魔法果實熟透了！快點一下果樹餵我吃吧！',
    };
    const msg = stageMessages[nextStage] || '小樹長大囉！';
    setMessage(msg);
    speakText(msg, 0.92);
    setTimeout(() => {
      setWatering(false);
      setMood('idle');
    }, 1100);
  };

  const handleHarvest = () => {
    if (save.plantStage < 3) return;
    playSparkleFanfare();
    setMood('eating');
    onHarvestAndFeed();
    const msg = '啊姆啊姆～好好吃的魔法果實！我又長大一點了！';
    setMessage(msg);
    speakText(msg, 0.92);
    setTimeout(() => setMood('idle'), 2000);
  };

  const plantHint =
    save.plantStage === 0
      ? '魔法種子正在睡覺，幫它澆一點陽光露珠吧！'
      : save.plantStage === 1
      ? '嫩芽長出來了！再澆水會開花喔～'
      : save.plantStage === 2
      ? '花朵開好了！再澆一次就能結出果實！'
      : '魔法果實成熟囉！點一下果樹摘下來餵小夥伴！';

  return (
    <div className="screen-content">
      {/* Top Bar */}
      <header className="top-bar">
        <div className="hud-group">
          <div className="hud-pill" title="陽光露珠：用來幫花園澆水">
            <SunDewIcon size={24} />
            <span>露珠 {save.sunDew}</span>
          </div>
          <div className="hud-pill" title="星星果幣：用來解鎖島嶼與轉扭蛋">
            <StarCoinIcon size={24} />
            <span>果幣 {save.starCoins}</span>
          </div>
        </div>

        <div className="hud-group">
          <button
            type="button"
            className="hud-pill hud-pill-btn"
            onClick={handleCycleCompanion}
          >
            切換夥伴：{info.title}
          </button>
          <button
            type="button"
            className="hud-pill hud-pill-btn"
            onClick={() => {
              playSoftTap();
              onPreviewRest();
            }}
            title="預覽 15–20 分鐘溫和休息提醒"
          >
            <RestMoonIcon size={20} />
            <span>今日 {save.totalMinutesToday} 分</span>
          </button>
        </div>
      </header>

      {/* Center Interactive Garden */}
      <main className="garden-stage">
        <section className="garden-companion-zone">
          <div className="speech-bubble">{message}</div>
          <div onClick={handleCompanionTap} style={{ cursor: 'pointer' }}>
            <CompanionIllustration
              id={save.companion}
              mood={mood}
              accessory={save.equippedAccessory}
              size={225}
            />
          </div>
          <div className="companion-level-badge">
            <span>
              {info.name} Lv.{save.companionLevel}
            </span>
            <span className="exp-dots" aria-label="成長進度">
              {[0, 1, 2].map((i) => (
                <span key={i} className={`exp-dot ${i < save.companionExp ? 'filled' : ''}`} />
              ))}
            </span>
          </div>
        </section>

        <section className="garden-plant-zone">
          <MagicPlantSvg
            stage={save.plantStage}
            watering={watering}
            onHarvest={handleHarvest}
          />
          <div className="plant-status-text">{plantHint}</div>

          {save.plantStage < 3 ? (
            <button
              type="button"
              className="btn-storybook btn-sky"
              onClick={handleWater}
              disabled={save.sunDew <= 0}
            >
              <WateringCanIcon size={26} />
              {save.sunDew > 0 ? '澆陽光露珠（消耗 1 滴）' : '露珠用完了，去冒險賺露珠！'}
            </button>
          ) : (
            <button
              type="button"
              className="btn-storybook btn-berry"
              onClick={handleHarvest}
            >
              摘魔法果實餵給 {info.name} 吃！
            </button>
          )}
        </section>
      </main>

      {/* Bottom 4 Storybook Navigation Cards */}
      <nav className="bottom-dock" aria-label="主要功能">
        <button
          type="button"
          className="dock-btn accent-sage"
          onClick={() => {
            playSoftTap();
            onNavigate('map');
          }}
        >
          <MapIcon size={40} />
          <span className="dock-label">
            <span className="dock-title">去冒險</span>
            <span className="dock-sub">闖關賺露珠與果幣</span>
          </span>
        </button>

        <button
          type="button"
          className="dock-btn accent-honey"
          onClick={() => {
            playSoftTap();
            onNavigate('freeplay');
          }}
        >
          <FreePlayIcon size={40} />
          <span className="dock-label">
            <span className="dock-title">自由玩</span>
            <span className="dock-sub">37 注音發音牆</span>
          </span>
        </button>

        <button
          type="button"
          className="dock-btn accent-berry"
          onClick={() => {
            playSoftTap();
            onNavigate('gacha');
          }}
        >
          <GachaIcon size={40} />
          <span className="dock-label">
            <span className="dock-title">扭蛋小屋</span>
            <span className="dock-sub">抽配件幫夥伴換裝</span>
          </span>
        </button>

        <button
          type="button"
          className="dock-btn accent-sky"
          onClick={() => {
            playSoftTap();
            onNavigate('music');
          }}
        >
          <GramophoneIcon size={40} />
          <span className="dock-label">
            <span className="dock-title">音樂留聲機</span>
            <span className="dock-sub">注音童謠磨耳朵</span>
          </span>
        </button>
      </nav>
    </div>
  );
};
