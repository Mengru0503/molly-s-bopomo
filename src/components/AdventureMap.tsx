import React, { useState } from 'react';
import { SaveState, StageConfig } from '../types';
import { ALL_STAGES, ISLANDS } from '../data/zhuyinData';
import {
  BackIcon,
  CheckLeafIcon,
  IslandEmblem,
  LockIcon,
  StarCoinIcon,
  SunDewIcon,
} from './illustrations/StorybookIcons';
import { playSoftTap } from '../utils/audio';

interface AdventureMapProps {
  save: SaveState;
  onBack: () => void;
  onStartStage: (stage: StageConfig) => void;
}

export const AdventureMap: React.FC<AdventureMapProps> = ({
  save,
  onBack,
  onStartStage,
}) => {
  const [selectedIslandId, setSelectedIslandId] = useState<number>(1);
  const [parentUnlockAll, setParentUnlockAll] = useState<boolean>(false);

  const selectedIsland = ISLANDS.find((i) => i.id === selectedIslandId) || ISLANDS[0];
  const islandStages = ALL_STAGES.filter((s) => s.islandId === selectedIsland.id);
  const selectedUnlocked = parentUnlockAll || save.starCoins >= selectedIsland.unlockCoins;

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
          <h1 className="page-title">森林冒險地圖</h1>
        </div>

        <div className="hud-group">
          <button
            type="button"
            className="hud-pill hud-pill-btn"
            style={{
              fontSize: 13.5,
              background: parentUnlockAll ? 'var(--sage-light)' : 'var(--paper-card)',
            }}
            onClick={() => {
              playSoftTap();
              setParentUnlockAll((prev) => !prev);
            }}
          >
            {parentUnlockAll ? '全島試玩：已開啟' : '家長全島試玩'}
          </button>
          <div className="hud-pill">
            <SunDewIcon size={22} />
            <span>{save.sunDew}</span>
          </div>
          <div className="hud-pill">
            <StarCoinIcon size={22} />
            <span>{save.starCoins}</span>
          </div>
        </div>
      </header>

      <div className="map-grid">
        {/* Left: 4 Islands Overview */}
        <div className="island-list">
          {ISLANDS.map((island) => {
            const isUnlocked = parentUnlockAll || save.starCoins >= island.unlockCoins;
            const isSelected = selectedIslandId === island.id;
            const stagesOfIsland = ALL_STAGES.filter((s) => s.islandId === island.id);
            const doneCount = stagesOfIsland.filter((s) =>
              save.completedStages.includes(s.id)
            ).length;

            return (
              <button
                key={island.id}
                type="button"
                className={`island-card ${isSelected ? 'active' : ''} ${!isUnlocked ? 'locked' : ''}`}
                onClick={() => {
                  playSoftTap();
                  setSelectedIslandId(island.id);
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                  }}
                >
                  <span
                    style={{
                      background: island.accentColor,
                      color: '#fffdf8',
                      padding: '4px 12px',
                      borderRadius: 999,
                      fontSize: 13,
                      fontWeight: 800,
                    }}
                  >
                    島嶼 {island.id}
                  </span>
                  {isUnlocked ? (
                    <span style={{ fontSize: 12.5, fontWeight: 800, color: 'var(--sage-dark)' }}>
                      {doneCount} / {stagesOfIsland.length} 關
                    </span>
                  ) : (
                    <LockIcon size={22} />
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left', width: '100%' }}>
                  <IslandEmblem islandId={island.id} size={52} />
                  <div>
                    <div style={{ fontSize: 20, fontWeight: 900, marginBottom: 3 }}>{island.title}</div>
                    <div style={{ fontSize: 13.5, color: 'var(--ink-soft)', fontWeight: 700 }}>{island.subtitle}</div>
                  </div>
                </div>

                <div style={{ fontSize: 12.5, color: 'var(--ink-soft)', textAlign: 'left' }}>
                  {isUnlocked ? (
                    <span style={{ color: 'var(--sage-dark)', fontWeight: 800 }}>已開放冒險！</span>
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <StarCoinIcon size={16} /> 累積 {island.unlockCoins} 果幣解鎖
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Selected Island Stages */}
        <section className="stage-panel">
          <div>
            <div style={{ fontSize: 22, fontWeight: 900 }}>{selectedIsland.title}</div>
            <div style={{ fontSize: 13.5, color: 'var(--ink-soft)', marginTop: 2 }}>
              {selectedIsland.pedagogy}
            </div>
          </div>

          {selectedUnlocked ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {islandStages.map((stage) => {
                const done = save.completedStages.includes(stage.id);
                return (
                  <button
                    key={stage.id}
                    type="button"
                    className="stage-card"
                    onClick={() => {
                      playSoftTap();
                      onStartStage(stage);
                    }}
                  >
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 18, fontWeight: 900 }}>{stage.title}</span>
                        {done && <CheckLeafIcon size={20} />}
                      </div>
                      <div
                        style={{
                          fontSize: 15,
                          letterSpacing: 2,
                          color: 'var(--ink-soft)',
                          marginTop: 3,
                        }}
                      >
                        {stage.subtitle}
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-end',
                        gap: 4,
                        flexShrink: 0,
                      }}
                    >
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          fontSize: 13.5,
                          fontWeight: 700,
                        }}
                      >
                        <SunDewIcon size={17} /> +{stage.rewardDew}
                        <StarCoinIcon size={17} /> +{stage.rewardCoins}
                      </span>
                      <span
                        style={{
                          background: selectedIsland.accentColor,
                          color: '#fffdf8',
                          padding: '5px 14px',
                          borderRadius: 999,
                          fontSize: 13.5,
                          fontWeight: 800,
                        }}
                      >
                        {done ? '再玩一次' : '開始闖關'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                gap: 12,
                padding: 16,
                color: 'var(--ink-soft)',
              }}
            >
              <LockIcon size={44} />
              <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--ink)' }}>
                再收集 {Math.max(0, selectedIsland.unlockCoins - save.starCoins)} 枚星星果幣就能解鎖！
              </div>
              <div style={{ fontSize: 14, lineHeight: 1.6 }}>
                去前面的島嶼闖關或餵小夥伴吃果實都能獲得星星果幣喔！
                <br />
                （家長也可以點右上角「家長全島試玩」搶先檢閱本島關卡）
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
