import React from 'react';
import { CompanionId } from '../types';
import { COMPANION_INFO } from '../data/zhuyinData';
import { CompanionIllustration } from './illustrations/Companions';

interface RestReminderModalProps {
  companion: CompanionId;
  minutes: number;
  onClose: () => void;
}

export const RestReminderModal: React.FC<RestReminderModalProps> = ({
  companion,
  minutes,
  onClose,
}) => {
  const info = COMPANION_INFO[companion];
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <CompanionIllustration id={companion} mood="sleepy" size={160} />
        <h2 style={{ margin: 0, fontSize: 24 }}>
          {info.name}打了一個大哈欠！
        </h2>
        <p style={{ margin: 0, color: 'var(--ink-soft)', lineHeight: 1.6, fontSize: 16 }}>
          我們今天已經一起開心地玩了 <strong>{Math.max(minutes, 15)} 分鐘</strong> 囉！
          <br />
          先去喝口水、看看遠方讓眼睛休息一下，小花園會乖乖等你回來喔～
        </p>
        <div style={{ display: 'flex', gap: 12, marginTop: 6 }}>
          <button type="button" className="btn-storybook btn-primary" onClick={onClose}>
            好，我去休息一下！
          </button>
          <button type="button" className="btn-storybook" onClick={onClose}>
            再玩 5 分鐘
          </button>
        </div>
      </div>
    </div>
  );
};
