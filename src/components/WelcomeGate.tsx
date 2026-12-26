import React from 'react';
import { CompanionId } from '../types';
import { COMPANION_INFO } from '../data/zhuyinData';
import { CompanionIllustration } from './illustrations/Companions';
import { BopomofoStarBadge } from './illustrations/StorybookIcons';
import { playSoftTap, speakText, unlockAudio } from '../utils/audio';

interface WelcomeGateProps {
  selectedCompanion: CompanionId;
  onSelectCompanion: (id: CompanionId) => void;
  onEnter: () => void;
}

const COMPANIONS: CompanionId[] = ['fairy', 'princess', 'mermaid'];

export const WelcomeGate: React.FC<WelcomeGateProps> = ({
  selectedCompanion,
  onSelectCompanion,
  onEnter,
}) => {
  const handlePick = (id: CompanionId) => {
    unlockAudio();
    playSoftTap();
    onSelectCompanion(id);
    speakText(`我是${COMPANION_INFO[id].title}${COMPANION_INFO[id].name}`, 0.92);
  };

  const handleEnter = () => {
    unlockAudio();
    playSoftTap();
    onEnter();
  };

  return (
    <div className="welcome-layout">
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: 4 }}>
          <BopomofoStarBadge symbol="ㄅ" color="#F58EC9" size={62} />
          <BopomofoStarBadge symbol="ㄆ" color="#FBE165" size={62} active />
          <BopomofoStarBadge symbol="ㄇ" color="#69CFE0" size={62} />
          <h1 className="welcome-title" style={{ marginLeft: 8 }}>小森林</h1>
        </div>
        <p className="welcome-subtitle">
          先選一位陪你一起澆花、闖關的小夥伴（之後隨時可以切換喔！）
        </p>
      </div>

      <div className="companion-picker-row">
        {COMPANIONS.map((id) => {
          const info = COMPANION_INFO[id];
          const isSelected = selectedCompanion === id;
          return (
            <button
              key={id}
              type="button"
              className={`companion-card ${isSelected ? 'selected' : ''}`}
              onClick={() => handlePick(id)}
            >
              <CompanionIllustration
                id={id}
                mood={isSelected ? 'happy' : 'idle'}
                size={155}
              />
              <div className="companion-card-name">{info.name}</div>
              <div className="companion-card-role">{info.title}</div>
            </button>
          );
        })}
      </div>

      <button type="button" className="btn-storybook btn-primary" onClick={handleEnter}>
        打開繪本，進入森林花園
      </button>
    </div>
  );
};
