import React, { useState } from 'react';
import { AccessoryId, SaveState } from '../types';
import { ACCESSORIES, COMPANION_INFO } from '../data/zhuyinData';
import { CompanionIllustration } from './illustrations/Companions';
import {
  AccessoryIcon,
  BackIcon,
  GachaIcon,
  LockIcon,
  StarCoinIcon,
} from './illustrations/StorybookIcons';
import { playSoftTap, playSparkleFanfare, speakText } from '../utils/audio';

interface GachaHouseProps {
  save: SaveState;
  onBack: () => void;
  onSpinGacha: (wonId: AccessoryId, cost: number) => void;
  onEquipAccessory: (id: AccessoryId | null) => void;
}

const SPIN_COST = 10;

export const GachaHouse: React.FC<GachaHouseProps> = ({
  save,
  onBack,
  onSpinGacha,
  onEquipAccessory,
}) => {
  const [spinning, setSpinning] = useState(false);
  const [justWon, setJustWon] = useState<AccessoryId | null>(null);

  const unowned = ACCESSORIES.filter((a) => !save.ownedAccessories.includes(a.id));
  const allCollected = unowned.length === 0;
  const canSpin = save.starCoins >= SPIN_COST && !allCollected && !spinning;

  const handleSpin = () => {
    if (!canSpin) return;
    playSoftTap();
    setSpinning(true);
    setJustWon(null);

    setTimeout(() => {
      const prize = unowned[Math.floor(Math.random() * unowned.length)];
      playSparkleFanfare();
      onSpinGacha(prize.id, SPIN_COST);
      setJustWon(prize.id);
      setSpinning(false);
      speakText(`恭喜抽到，${prize.name}！`, 0.92);
    }, 900);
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
              onBack();
            }}
          >
            <BackIcon size={20} />
            回花園
          </button>
          <h1 className="page-title">繪本扭蛋小屋</h1>
        </div>

        <div className="hud-pill">
          <StarCoinIcon size={24} />
          <span>果幣 {save.starCoins}</span>
        </div>
      </header>

      <div className="gacha-layout">
        {/* Left: Gacha Machine + Live Companion Preview */}
        <section className="gacha-machine-panel">
          <CompanionIllustration
            id={save.companion}
            mood={justWon ? 'happy' : 'idle'}
            accessory={save.equippedAccessory}
            size={180}
          />

          {justWon ? (
            <div style={{ fontSize: 18, fontWeight: 900, color: 'var(--sage-dark)' }}>
              抽到新配件：{ACCESSORIES.find((a) => a.id === justWon)?.name}！
            </div>
          ) : (
            <div style={{ fontSize: 15, color: 'var(--ink-soft)', textAlign: 'center' }}>
              幫 {COMPANION_INFO[save.companion].name} 抽可愛的森林配件吧！（保證不重複）
            </div>
          )}

          <button
            type="button"
            className="btn-storybook btn-berry"
            onClick={handleSpin}
            disabled={!canSpin}
          >
            <GachaIcon size={28} />
            {allCollected
              ? '配件全部收集完成囉！'
              : spinning
              ? '咕嚕咕嚕轉扭蛋中...'
              : `轉一次扭蛋（${SPIN_COST} 果幣）`}
          </button>
        </section>

        {/* Right: Wardrobe Collection */}
        <section className="stage-panel" style={{ height: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 20, fontWeight: 900 }}>
              我的配件圖鑑（{save.ownedAccessories.length} / {ACCESSORIES.length}）
            </span>
            {save.equippedAccessory && (
              <button
                type="button"
                className="btn-storybook"
                style={{ padding: '4px 12px', minHeight: 36, fontSize: 14 }}
                onClick={() => {
                  playSoftTap();
                  onEquipAccessory(null);
                }}
              >
                先拿下來
              </button>
            )}
          </div>

          <div className="wardrobe-grid">
            {ACCESSORIES.map((acc) => {
              const owned = save.ownedAccessories.includes(acc.id);
              const equipped = save.equippedAccessory === acc.id;
              return (
                <button
                  key={acc.id}
                  type="button"
                  className={`wardrobe-card ${owned ? 'owned' : 'locked'} ${equipped ? 'equipped' : ''}`}
                  onClick={() => {
                    if (!owned) return;
                    playSoftTap();
                    onEquipAccessory(equipped ? null : acc.id);
                  }}
                >
                  {owned ? <AccessoryIcon id={acc.id} size={52} /> : <LockIcon size={40} />}
                  <div style={{ fontSize: 15, fontWeight: 800 }}>
                    {owned ? acc.name : '未解鎖'}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--ink-soft)' }}>
                    {equipped ? '穿戴中' : owned ? '點我戴上' : '去轉扭蛋'}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
