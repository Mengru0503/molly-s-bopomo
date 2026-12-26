import React, { useEffect, useState } from 'react';
import { AccessoryId, CompanionId, SaveState, ScreenId, StageConfig } from './types';
import { loadSave, persistSave } from './utils/storage';
import { WelcomeGate } from './components/WelcomeGate';
import { GardenHome } from './components/GardenHome';
import { AdventureMap } from './components/AdventureMap';
import { StagePlay } from './components/StagePlay';
import { ToneStagePlay } from './components/ToneStagePlay';
import { BlendStagePlay } from './components/BlendStagePlay';
import { FreePlayWall } from './components/FreePlayWall';
import { GachaHouse } from './components/GachaHouse';
import { MusicCorner } from './components/MusicCorner';
import { RestReminderModal } from './components/RestReminderModal';

export const App: React.FC = () => {
  const [save, setSave] = useState<SaveState>(() => loadSave());
  const [screen, setScreen] = useState<ScreenId>('welcome');
  const [activeStage, setActiveStage] = useState<StageConfig | null>(null);
  const [showRestModal, setShowRestModal] = useState(false);

  // Persist save to localStorage automatically (100% offline-safe!)
  useEffect(() => {
    persistSave(save);
  }, [save]);

  // Gentle 1-minute play timer -> soft reminder at 18 minutes
  useEffect(() => {
    if (screen === 'welcome') return;
    const id = window.setInterval(() => {
      setSave((prev) => {
        const nextMin = prev.totalMinutesToday + 1;
        if (nextMin === 18) {
          setShowRestModal(true);
        }
        return { ...prev, totalMinutesToday: nextMin };
      });
    }, 60_000);
    return () => window.clearInterval(id);
  }, [screen]);

  const handleSelectCompanion = (companion: CompanionId) => {
    setSave((prev) => ({ ...prev, companion }));
  };

  const handleWaterPlant = () => {
    setSave((prev) => {
      if (prev.sunDew <= 0 || prev.plantStage >= 3) return prev;
      return {
        ...prev,
        sunDew: prev.sunDew - 1,
        plantStage: (prev.plantStage + 1) as 0 | 1 | 2 | 3,
      };
    });
  };

  const handleHarvestAndFeed = () => {
    setSave((prev) => {
      if (prev.plantStage < 3) return prev;
      const nextExp = prev.companionExp + 1;
      const leveledUp = nextExp >= 3;
      return {
        ...prev,
        plantStage: 0,
        companionLevel: leveledUp ? prev.companionLevel + 1 : prev.companionLevel,
        companionExp: leveledUp ? 0 : nextExp,
        starCoins: prev.starCoins + 5, // Bonus coins for caring for companion!
      };
    });
  };

  const handleStageComplete = (dew: number, coins: number, stageId: string) => {
    setSave((prev) => ({
      ...prev,
      sunDew: prev.sunDew + dew,
      starCoins: prev.starCoins + coins,
      completedStages: prev.completedStages.includes(stageId)
        ? prev.completedStages
        : [...prev.completedStages, stageId],
    }));
  };

  const handleSpinGacha = (wonId: AccessoryId, cost: number) => {
    setSave((prev) => ({
      ...prev,
      starCoins: Math.max(0, prev.starCoins - cost),
      ownedAccessories: prev.ownedAccessories.includes(wonId)
        ? prev.ownedAccessories
        : [...prev.ownedAccessories, wonId],
      equippedAccessory: wonId,
    }));
  };

  const handleEquipAccessory = (id: AccessoryId | null) => {
    setSave((prev) => ({ ...prev, equippedAccessory: id }));
  };

  return (
    <div className="storybook-shell">
      {/* 小黑啤 BEELU 主視覺：粉彩彩虹波浪 × 蓬鬆白雲 × 發光四角星 */}
      <svg
        className="storybook-hills"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="beeluArc1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F8C8EC" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#FDE6C4" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#9EE0F8" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="beeluArc2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D6C6F8" stopOpacity="0.52" />
            <stop offset="50%" stopColor="#BCEAE0" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#F8C8EC" stopOpacity="0.52" />
          </linearGradient>
        </defs>

        {/* Sweeping pastel rainbow bands */}
        <path
          fill="url(#beeluArc1)"
          d="M0,180 C340,60 660,260 1020,140 C1230,70 1360,120 1440,100 L1440,340 C1180,260 880,410 520,310 C260,240 120,310 0,290 Z"
        />
        <path
          fill="url(#beeluArc2)"
          d="M0,560 C320,460 640,640 1020,520 C1240,450 1360,510 1440,490 L1440,900 L0,900 Z"
        />

        {/* Puffy scalloped white cloud floor */}
        <g fill="#FFFFFF" opacity="0.88">
          <circle cx="90" cy="880" r="115" />
          <circle cx="245" cy="865" r="105" />
          <circle cx="410" cy="890" r="120" />
          <circle cx="590" cy="870" r="110" />
          <circle cx="770" cy="888" r="125" />
          <circle cx="960" cy="865" r="112" />
          <circle cx="1140" cy="885" r="118" />
          <circle cx="1325" cy="868" r="120" />
        </g>

        {/* Floating glowing 4-point star sparkles */}
        <g className="twinkle" fill="#FFF7C2">
          <path d="M 110 110 L 116 94 L 122 110 L 138 116 L 122 122 L 116 138 L 110 122 L 94 116 Z" />
          <path d="M 1310 145 L 1315 131 L 1320 145 L 1334 150 L 1320 155 L 1315 169 L 1310 155 L 1296 150 Z" />
          <path d="M 730 78 L 734 66 L 738 78 L 750 82 L 738 86 L 734 98 L 730 86 L 718 82 Z" />
          <circle cx="290" cy="180" r="6" fill="#FFFFFF" opacity="0.8" />
          <circle cx="1150" cy="210" r="7" fill="#FFFFFF" opacity="0.8" />
        </g>
      </svg>

      {screen === 'welcome' && (
        <WelcomeGate
          selectedCompanion={save.companion}
          onSelectCompanion={handleSelectCompanion}
          onEnter={() => setScreen('garden')}
        />
      )}

      {screen === 'garden' && (
        <GardenHome
          save={save}
          onNavigate={setScreen}
          onSwitchCompanion={handleSelectCompanion}
          onWaterPlant={handleWaterPlant}
          onHarvestAndFeed={handleHarvestAndFeed}
          onPreviewRest={() => setShowRestModal(true)}
        />
      )}

      {screen === 'map' && (
        <AdventureMap
          save={save}
          onBack={() => setScreen('garden')}
          onStartStage={(stage) => {
            setActiveStage(stage);
            setScreen('play');
          }}
        />
      )}

      {screen === 'play' && activeStage && activeStage.mode === 'recognize' && (
        <StagePlay
          stage={activeStage}
          companion={save.companion}
          onExit={() => setScreen('map')}
          onGoGarden={() => setScreen('garden')}
          onComplete={handleStageComplete}
        />
      )}

      {screen === 'play' && activeStage && activeStage.mode === 'tone' && (
        <ToneStagePlay
          stage={activeStage}
          companion={save.companion}
          onExit={() => setScreen('map')}
          onGoGarden={() => setScreen('garden')}
          onComplete={handleStageComplete}
        />
      )}

      {screen === 'play' &&
        activeStage &&
        (activeStage.mode === 'blend' || activeStage.mode === 'combo') && (
          <BlendStagePlay
            stage={activeStage}
            companion={save.companion}
            onExit={() => setScreen('map')}
            onGoGarden={() => setScreen('garden')}
            onComplete={handleStageComplete}
          />
        )}

      {screen === 'freeplay' && (
        <FreePlayWall onBack={() => setScreen('garden')} />
      )}

      {screen === 'gacha' && (
        <GachaHouse
          save={save}
          onBack={() => setScreen('garden')}
          onSpinGacha={handleSpinGacha}
          onEquipAccessory={handleEquipAccessory}
        />
      )}

      {screen === 'music' && (
        <MusicCorner onBack={() => setScreen('garden')} />
      )}

      {showRestModal && (
        <RestReminderModal
          companion={save.companion}
          minutes={save.totalMinutesToday}
          onClose={() => setShowRestModal(false)}
        />
      )}
    </div>
  );
};

export default App;
