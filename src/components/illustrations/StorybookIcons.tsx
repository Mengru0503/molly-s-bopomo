import React from 'react';
import { AccessoryId } from '../../types';

const INK = '#4C518C';

interface IconProps {
  size?: number;
  className?: string;
}

/* 小黑啤 BEELU 招牌：蓬鬆飽滿五角星注音徽章（任何注音都不會超出邊緣） */
export const BopomofoStarBadge: React.FC<{
  symbol: string;
  color?: string;
  size?: number;
  active?: boolean;
}> = ({ symbol, color = '#F58EC9', size = 104, active = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 110 110"
    style={{
      filter: active
        ? 'drop-shadow(0 0 14px rgba(255,255,255,0.98)) drop-shadow(0 6px 12px rgba(243,118,184,0.34))'
        : 'drop-shadow(0 0 10px rgba(255,255,255,0.92)) drop-shadow(0 5px 8px rgba(109,116,199,0.2))',
    }}
  >
    {/* Plump cushion-style 5-point star with generous center area */}
    <path
      d="M 55 5 C 63 5, 70 23, 77 27 C 85 31, 103 31, 105 39 C 107 47, 92 61, 90 69 C 88 77, 95 95, 88 100 C 81 105, 63 94, 55 94 C 47 94, 29 105, 22 100 C 15 95, 22 77, 20 69 C 18 61, 3 47, 5 39 C 7 31, 25 31, 33 27 C 40 23, 47 5, 55 5 Z"
      fill={active ? '#FBE165' : color}
      stroke="#FFFFFF"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <text
      x="55"
      y="67"
      textAnchor="middle"
      fontSize="35"
      fontWeight="900"
      fill={active ? '#4C518C' : '#FFFFFF'}
      style={{ fontFamily: 'Zen Maru Gothic, Noto Sans TC, sans-serif' }}
    >
      {symbol}
    </text>
  </svg>
);

export const IslandEmblem: React.FC<{ islandId: number; size?: number }> = ({
  islandId,
  size = 56,
}) => {
  if (islandId === 1) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64">
        <circle cx="32" cy="36" r="20" fill="#F27262" />
        <ellipse cx="24" cy="30" rx="4" ry="7" transform="rotate(-18 24 30)" fill="#FFC8C2" opacity="0.7" />
        <path d="M 32 16 Q 34 8 38 7" fill="none" stroke="#8C6248" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 35 12 C 46 6, 52 15, 38 18 Z" fill="#5EC794" />
      </svg>
    );
  }
  if (islandId === 2) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64">
        <path d="M 10 46 A 22 22 0 0 1 54 46" fill="none" stroke="#F37694" strokeWidth="7" strokeLinecap="round" />
        <path d="M 17 46 A 15 15 0 0 1 47 46" fill="none" stroke="#FBE165" strokeWidth="7" strokeLinecap="round" />
        <path d="M 24 46 A 8 8 0 0 1 40 46" fill="none" stroke="#69CFE0" strokeWidth="7" strokeLinecap="round" />
      </svg>
    );
  }
  if (islandId === 3) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64">
        <path d="M 10 24 L 54 24 C 52 44, 42 54, 32 54 C 22 54, 12 44, 10 24 Z" fill="#F7C95B" />
        <ellipse cx="32" cy="24" rx="22" ry="6" fill="#FFF7DF" />
        <circle cx="24" cy="15" r="5" fill="#F58EC9" />
        <circle cx="38" cy="14" r="4.5" fill="#7AD4A6" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <path
        d="M 32 6 L 38 22 L 55 24 L 42 35 L 46 52 L 32 43 L 18 52 L 22 35 L 9 24 L 26 22 Z"
        fill="#FBE165"
      />
      <circle cx="50" cy="12" r="4" fill="#9EE0F8" />
      <circle cx="14" cy="14" r="3" fill="#F58EC9" />
    </svg>
  );
};

export const CelebrationConfetti: React.FC = () => (
  <div className="confetti-layer" aria-hidden="true">
    {[
      { left: '12%', delay: '0s', color: '#F58EC9', size: 18 },
      { left: '24%', delay: '0.2s', color: '#FBE165', size: 22 },
      { left: '38%', delay: '0.1s', color: '#69CFE0', size: 16 },
      { left: '52%', delay: '0.35s', color: '#7AD4A6', size: 20 },
      { left: '66%', delay: '0.15s', color: '#F58EC9', size: 22 },
      { left: '78%', delay: '0.25s', color: '#FBE165', size: 18 },
      { left: '88%', delay: '0.05s', color: '#9B97E5', size: 20 },
    ].map((p, idx) => (
      <svg
        key={idx}
        width={p.size}
        height={p.size}
        viewBox="0 0 24 24"
        className="confetti-star"
        style={{ left: p.left, animationDelay: p.delay }}
      >
        <path
          d="M 12 2 L 14.8 8.5 L 22 9.2 L 16.5 14 L 18.2 21 L 12 17.4 L 5.8 21 L 7.5 14 L 2 9.2 L 9.2 8.5 Z"
          fill={p.color}
        />
      </svg>
    ))}
  </div>
);

export const SunDewIcon: React.FC<IconProps> = ({ size = 28, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" className={className}>
    <path
      d="M 18 4 C 18 4, 29 15, 29 22 C 29 28.5, 24 33, 18 33 C 12 33, 7 28.5, 7 22 C 7 15, 18 4, 18 4 Z"
      fill="#69CFE0"
    />
    <path d="M 13 21 C 13 18, 15 15, 16.5 13" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.9" />
  </svg>
);

export const StarCoinIcon: React.FC<IconProps> = ({ size = 28, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" className={className}>
    <circle cx="18" cy="18" r="14.5" fill="#FBE165" />
    <circle cx="18" cy="18" r="11" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeDasharray="3 2" opacity="0.85" />
    <path
      d="M 18 9.5 L 20.6 15 L 26.5 15.8 L 22.2 19.8 L 23.2 25.5 L 18 22.6 L 12.8 25.5 L 13.8 19.8 L 9.5 15.8 L 15.4 15 Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const MapIcon: React.FC<IconProps> = ({ size = 36, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 44 44" className={className}>
    <path d="M 6 11 L 16 7 L 28 11 L 38 7 L 38 33 L 28 37 L 16 33 L 6 37 Z" fill="#F8EED8" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    <line x1="16" y1="7" x2="16" y2="33" stroke={INK} strokeWidth="1.6" strokeDasharray="3 3" />
    <line x1="28" y1="11" x2="28" y2="37" stroke={INK} strokeWidth="1.6" strokeDasharray="3 3" />
    <path d="M 11 26 Q 19 19 25 24 T 34 17" fill="none" stroke="#D97C75" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="3 3" />
    <circle cx="33" cy="17" r="3" fill="#7FA37C" stroke={INK} strokeWidth="1.6" />
  </svg>
);

export const FreePlayIcon: React.FC<IconProps> = ({ size = 36, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 44 44" className={className}>
    <rect x="7" y="9" width="14" height="14" rx="4" fill="#F6C8BE" stroke={INK} strokeWidth="2.2" />
    <rect x="23" y="9" width="14" height="14" rx="4" fill="#CBE0BC" stroke={INK} strokeWidth="2.2" />
    <rect x="7" y="25" width="14" height="12" rx="4" fill="#F8DF9C" stroke={INK} strokeWidth="2.2" />
    <rect x="23" y="25" width="14" height="12" rx="4" fill="#C4DFEB" stroke={INK} strokeWidth="2.2" />
    <text x="14" y="19" textAnchor="middle" fontSize="10" fontWeight="900" fill={INK}>ㄅ</text>
    <text x="30" y="19" textAnchor="middle" fontSize="10" fontWeight="900" fill={INK}>ㄆ</text>
    <text x="14" y="34" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={INK}>ㄇ</text>
    <text x="30" y="34" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={INK}>ㄈ</text>
  </svg>
);

export const GachaIcon: React.FC<IconProps> = ({ size = 36, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 44 44" className={className}>
    <circle cx="22" cy="17" r="11" fill="#FFFDF6" stroke={INK} strokeWidth="2.2" />
    <circle cx="18" cy="18" r="3.5" fill="#F2A29B" stroke={INK} strokeWidth="1.4" />
    <circle cx="25" cy="19" r="3.5" fill="#F4C764" stroke={INK} strokeWidth="1.4" />
    <circle cx="22" cy="13" r="3.2" fill="#9EC694" stroke={INK} strokeWidth="1.4" />
    <rect x="12" y="26" width="20" height="13" rx="4" fill="#E38A83" stroke={INK} strokeWidth="2.2" />
    <circle cx="22" cy="32.5" r="3.2" fill="#F8EED8" stroke={INK} strokeWidth="1.6" />
    <line x1="20" y1="32.5" x2="24" y2="32.5" stroke={INK} strokeWidth="1.6" />
  </svg>
);

export const GramophoneIcon: React.FC<IconProps> = ({ size = 36, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 44 44" className={className}>
    <path d="M 18 24 C 18 14, 28 8, 34 10 C 37 13, 35 21, 24 23 Z" fill="#F0C46B" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    <ellipse cx="33" cy="14" rx="3" ry="5" transform="rotate(-20 33 14)" fill="#DC9F44" stroke={INK} strokeWidth="1.8" />
    <rect x="9" y="28" width="24" height="10" rx="3" fill="#C99464" stroke={INK} strokeWidth="2.2" />
    <line x1="12" y1="26" x2="29" y2="26" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="21" cy="33" r="2.2" fill="#F8EED8" />
  </svg>
);

export const WateringCanIcon: React.FC<IconProps> = ({ size = 30, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" className={className}>
    <path d="M 10 18 L 10 31 Q 10 34 13 34 L 25 34 Q 28 34 28 31 L 28 18 Z" fill="#8CC7D8" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M 10 21 C 4 21, 4 30, 10 30" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M 13 18 C 13 10, 25 10, 25 18" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M 28 24 L 36 16 L 38 19 L 28 29 Z" fill="#8CC7D8" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export const SpeakerIcon: React.FC<IconProps> = ({ size = 26, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" className={className}>
    <path d="M 7 14 L 13 14 L 21 8 L 21 28 L 13 22 L 7 22 Z" fill="#F4C764" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M 25 13 Q 29 18 25 23" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M 28 9 Q 34 18 28 27" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
  </svg>
);

export const BackIcon: React.FC<IconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" className={className}>
    <path d="M 20 7 L 10 16 L 20 25" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const LockIcon: React.FC<IconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" className={className}>
    <path d="M 11 14 L 11 10 C 11 6.5, 21 6.5, 21 10 L 21 14" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    <rect x="8" y="14" width="16" height="13" rx="3.5" fill="#E8D7BE" stroke={INK} strokeWidth="2.2" />
    <circle cx="16" cy="20" r="2" fill={INK} />
  </svg>
);

export const RestMoonIcon: React.FC<IconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" className={className}>
    <path
      d="M 22 20 C 16 20, 12 16, 12 10 C 12 8.2, 12.6 6.6, 13.5 5.2 C 8.5 6.4, 5 10.8, 5 16 C 5 22, 10 27, 16 27 C 21 27, 25.2 23.6, 26.5 19 C 25.1 19.6, 23.6 20, 22 20 Z"
      fill="#F5D37B"
      stroke={INK}
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export const CheckLeafIcon: React.FC<IconProps> = ({ size = 22, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" className={className}>
    <circle cx="16" cy="16" r="12" fill="#8BB174" stroke={INK} strokeWidth="2" />
    <path d="M 10 16 L 14.5 20.5 L 22 12" fill="none" stroke="#FFFDF6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const MagicPlantSvg: React.FC<{
  stage: 0 | 1 | 2 | 3;
  watering?: boolean;
  onHarvest?: () => void;
}> = ({ stage, watering = false, onHarvest }) => {
  return (
    <div className="plant-wrapper" onClick={stage === 3 ? onHarvest : undefined}>
      <svg width="215" height="205" viewBox="0 0 210 205" className={stage === 3 ? 'plant-ripe-pulse' : ''}>
        {/* Soft glowing pastel halo behind plant */}
        <circle cx="105" cy="112" r="76" fill="#FFFDF4" opacity="0.72" />

        {/* Lineless cozy pastel mound */}
        <ellipse cx="105" cy="176" rx="70" ry="18" fill="#BCEAE0" />
        <ellipse cx="105" cy="170" rx="54" ry="11" fill="#D4A67C" />

        {/* Stage 0: Sleeping little magic seed with dreamy Zzz sparkles */}
        {stage === 0 && (
          <g>
            <ellipse cx="105" cy="161" rx="18" ry="13" fill="#F7C95B" />
            <ellipse cx="99" cy="156" rx="5" ry="3" fill="#FFF6C9" opacity="0.8" />
            <path d="M 96 163 Q 105 157 114 163" fill="none" stroke="#D99B38" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="80" cy="126" r="5" fill="#FBE165" opacity="0.7" />
            <circle cx="132" cy="118" r="4" fill="#F8C8EC" opacity="0.8" />
            <path d="M 105 112 L 108 104 L 111 112 L 119 115 L 111 118 L 108 126 L 105 118 L 97 115 Z" fill="#FBE165" />
          </g>
        )}

        {/* Stage 1: Tender mint sprout (lineless) */}
        {stage === 1 && (
          <g className="plant-sway">
            <path d="M 105 168 Q 104 136 105 120" fill="none" stroke="#5EC794" strokeWidth="7" strokeLinecap="round" />
            <path d="M 105 128 C 78 104, 64 126, 98 138 Z" fill="#89D8A8" />
            <path d="M 105 124 C 132 100, 146 122, 112 134 Z" fill="#5EC794" />
          </g>
        )}

        {/* Stage 2: Blooming candy-pink flower bush (lineless) */}
        {stage === 2 && (
          <g className="plant-sway">
            <path d="M 105 168 C 105 128, 102 102, 105 82" fill="none" stroke="#5EC794" strokeWidth="8" strokeLinecap="round" />
            <path d="M 104 142 C 68 118, 56 144, 96 150 Z" fill="#7AD4A6" />
            <path d="M 106 136 C 142 112, 154 138, 114 144 Z" fill="#98E2BA" />
            <path d="M 104 114 C 72 94, 70 118, 98 122 Z" fill="#98E2BA" />
            <path d="M 106 108 C 138 88, 140 112, 112 116 Z" fill="#5EC794" />
            {[0, 72, 144, 216, 288].map((deg) => (
              <circle
                key={deg}
                cx={105 + Math.cos((deg * Math.PI) / 180) * 14}
                cy={76 + Math.sin((deg * Math.PI) / 180) * 14}
                r="11.5"
                fill="#F8A8D4"
              />
            ))}
            <circle cx="105" cy="76" r="9.5" fill="#FBE165" />
          </g>
        )}

        {/* Stage 3: Full candy-pastel fruit tree with glowing magic berries (lineless) */}
        {stage === 3 && (
          <g className="plant-sway">
            <path d="M 105 170 L 105 116" stroke="#C99464" strokeWidth="13" strokeLinecap="round" />
            <circle cx="105" cy="96" r="48" fill="#7AD4A6" />
            <circle cx="71" cy="112" r="34" fill="#98E2BA" />
            <circle cx="139" cy="112" r="34" fill="#5EC794" />
            <circle cx="105" cy="70" r="32" fill="#A9EBC7" />

            {[
              { x: 80, y: 102, fill: '#F37694' },
              { x: 112, y: 76, fill: '#FBE165' },
              { x: 132, y: 112, fill: '#F58EC9' },
            ].map((f, i) => (
              <g key={i} className="fruit-glow">
                <circle cx={f.x} cy={f.y} r="14" fill={f.fill} />
                <circle cx={f.x - 4} cy={f.y - 4} r="3.8" fill="#FFFFFF" opacity="0.85" />
                <path d={`M ${f.x} ${f.y - 14} Q ${f.x + 5} ${f.y - 21} ${f.x + 9} ${f.y - 17}`} fill="none" stroke="#3DA374" strokeWidth="3" strokeLinecap="round" />
              </g>
            ))}

            <path d="M 50 70 L 53 62 L 56 70 L 64 73 L 56 76 L 53 84 L 50 76 L 42 73 Z" fill="#FBE165" />
            <path d="M 156 74 L 158 68 L 160 74 L 166 76 L 160 78 L 158 84 L 156 78 L 150 76 Z" fill="#FBE165" />
          </g>
        )}

        {/* Watering droplets animation */}
        {watering && (
          <g className="water-drops">
            <circle cx="88" cy="54" r="6" fill="#69CFE0" />
            <circle cx="106" cy="40" r="7" fill="#69CFE0" />
            <circle cx="122" cy="56" r="5.5" fill="#69CFE0" />
          </g>
        )}
      </svg>
    </div>
  );
};

export const VocabIllustration: React.FC<{ vocabKey?: string; size?: number }> = ({
  vocabKey,
  size = 96,
}) => {
  switch (vocabKey) {
    case 'guava':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <circle cx="50" cy="56" r="30" fill="#9BC37A" stroke={INK} strokeWidth="2.8" />
          <path d="M 50 26 L 52 16" stroke="#7A5A3E" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 52 22 C 66 12, 74 22, 56 28 Z" fill="#7FA37C" stroke={INK} strokeWidth="2" />
          <circle cx="39" cy="46" r="5" fill="#D4E8BE" opacity="0.8" />
        </svg>
      );
    case 'apple':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <path d="M 50 32 C 34 22, 18 36, 22 58 C 26 78, 42 86, 50 80 C 58 86, 74 78, 78 58 C 82 36, 66 22, 50 32 Z" fill="#E37B72" stroke={INK} strokeWidth="2.8" />
          <path d="M 50 31 Q 52 18 56 16" fill="none" stroke="#7A5A3E" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 54 22 C 66 14, 74 24, 57 28 Z" fill="#8BB174" stroke={INK} strokeWidth="2" />
          <ellipse cx="36" cy="48" rx="4.5" ry="8" transform="rotate(-18 36 48)" fill="#FAD6D2" opacity="0.7" />
        </svg>
      );
    case 'mango':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <path d="M 54 22 C 74 26, 80 54, 66 74 C 54 88, 30 86, 26 68 C 22 50, 34 20, 54 22 Z" fill="#F2BE54" stroke={INK} strokeWidth="2.8" />
          <path d="M 52 22 L 54 14" stroke="#7A5A3E" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M 54 18 C 68 12, 74 22, 58 24 Z" fill="#8BB174" stroke={INK} strokeWidth="2" />
          <ellipse cx="42" cy="46" rx="5" ry="9" transform="rotate(14 42 46)" fill="#FFF2C6" opacity="0.7" />
        </svg>
      );
    case 'pineapple':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <path d="M 50 34 L 38 14 L 48 24 L 52 10 L 56 24 L 66 14 L 54 34 Z" fill="#7FA37C" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="30" y="34" width="40" height="50" rx="18" fill="#E8B34A" stroke={INK} strokeWidth="2.8" />
          <path d="M 35 48 L 65 64 M 35 64 L 65 48 M 40 38 L 62 76 M 60 38 L 38 76" stroke="#B87E2A" strokeWidth="1.8" opacity="0.65" />
        </svg>
      );
    case 'elephant':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <ellipse cx="26" cy="52" rx="14" ry="20" fill="#A5BDC9" stroke={INK} strokeWidth="2.5" />
          <ellipse cx="74" cy="52" rx="14" ry="20" fill="#A5BDC9" stroke={INK} strokeWidth="2.5" />
          <circle cx="50" cy="50" r="24" fill="#B5CBD6" stroke={INK} strokeWidth="2.6" />
          <path d="M 46 58 C 46 76, 56 86, 66 80" fill="none" stroke="#B5CBD6" strokeWidth="11" strokeLinecap="round" />
          <path d="M 46 58 C 46 76, 56 86, 66 80" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="42" cy="46" r="3" fill={INK} />
          <circle cx="58" cy="46" r="3" fill={INK} />
          <ellipse cx="36" cy="54" rx="4" ry="2.5" fill="#F2A49F" opacity="0.6" />
          <ellipse cx="64" cy="54" rx="4" ry="2.5" fill="#F2A49F" opacity="0.6" />
        </svg>
      );
    case 'rabbit':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <ellipse cx="38" cy="28" rx="8" ry="20" fill="#FFFDF8" stroke={INK} strokeWidth="2.5" />
          <ellipse cx="38" cy="28" rx="4" ry="13" fill="#F6C4BE" />
          <ellipse cx="62" cy="28" rx="8" ry="20" fill="#FFFDF8" stroke={INK} strokeWidth="2.5" />
          <ellipse cx="62" cy="28" rx="4" ry="13" fill="#F6C4BE" />
          <circle cx="50" cy="60" r="24" fill="#FFFDF8" stroke={INK} strokeWidth="2.6" />
          <circle cx="42" cy="57" r="3" fill={INK} />
          <circle cx="58" cy="57" r="3" fill={INK} />
          <ellipse cx="50" cy="63" rx="3" ry="2" fill="#E8928B" />
          <path d="M 46 67 Q 50 71 54 67" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'cow':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <ellipse cx="26" cy="42" rx="10" ry="6" transform="rotate(-20 26 42)" fill="#FFFDF8" stroke={INK} strokeWidth="2.4" />
          <ellipse cx="74" cy="42" rx="10" ry="6" transform="rotate(20 74 42)" fill="#FFFDF8" stroke={INK} strokeWidth="2.4" />
          <rect x="26" y="30" width="48" height="48" rx="20" fill="#FFFDF8" stroke={INK} strokeWidth="2.6" />
          <path d="M 30 34 C 42 32, 46 44, 34 48 Z" fill="#6E5B4E" />
          <ellipse cx="50" cy="64" rx="18" ry="12" fill="#F6C8BE" stroke={INK} strokeWidth="2.2" />
          <circle cx="44" cy="63" r="2.2" fill={INK} />
          <circle cx="56" cy="63" r="2.2" fill={INK} />
          <circle cx="40" cy="48" r="3" fill={INK} />
          <circle cx="60" cy="48" r="3" fill={INK} />
        </svg>
      );
    case 'tiger':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <circle cx="30" cy="34" r="10" fill="#F0AA58" stroke={INK} strokeWidth="2.5" />
          <circle cx="70" cy="34" r="10" fill="#F0AA58" stroke={INK} strokeWidth="2.5" />
          <circle cx="50" cy="54" r="26" fill="#F0AA58" stroke={INK} strokeWidth="2.6" />
          <path d="M 50 28 L 50 38 M 42 30 L 44 37 M 58 30 L 56 37" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="50" cy="62" rx="12" ry="9" fill="#FFF7E6" />
          <circle cx="41" cy="52" r="3" fill={INK} />
          <circle cx="59" cy="52" r="3" fill={INK} />
          <polygon points="47,58 53,58 50,62" fill={INK} />
          <path d="M 45 65 Q 50 69 55 65" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'dog':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <ellipse cx="26" cy="52" rx="9" ry="18" transform="rotate(14 26 52)" fill="#B5835A" stroke={INK} strokeWidth="2.5" />
          <ellipse cx="74" cy="52" rx="9" ry="18" transform="rotate(-14 74 52)" fill="#B5835A" stroke={INK} strokeWidth="2.5" />
          <circle cx="50" cy="52" r="24" fill="#DBA979" stroke={INK} strokeWidth="2.6" />
          <ellipse cx="50" cy="60" rx="12" ry="9" fill="#FFF7E8" />
          <circle cx="41" cy="49" r="3" fill={INK} />
          <circle cx="59" cy="49" r="3" fill={INK} />
          <ellipse cx="50" cy="57" rx="4" ry="3" fill={INK} />
          <path d="M 45 63 Q 50 68 55 63" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'dino':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <path d="M 38 22 L 44 28 L 36 34 L 42 42 L 34 48" fill="#F2BE54" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d="M 42 26 C 64 24, 76 34, 74 48 C 72 56, 62 56, 58 58 L 58 76 C 58 82, 42 82, 42 76 L 42 66 C 32 68, 22 76, 20 68 C 24 60, 34 54, 40 48 Z" fill="#8BB174" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="62" cy="39" r="3" fill={INK} />
          <path d="M 62 48 Q 68 50 72 47" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'butterfly':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <ellipse cx="32" cy="42" rx="18" ry="15" transform="rotate(-18 32 42)" fill="#E4A8C7" stroke={INK} strokeWidth="2.4" />
          <ellipse cx="68" cy="42" rx="18" ry="15" transform="rotate(18 68 42)" fill="#E4A8C7" stroke={INK} strokeWidth="2.4" />
          <ellipse cx="35" cy="64" rx="13" ry="11" transform="rotate(14 35 64)" fill="#F5CA7B" stroke={INK} strokeWidth="2.4" />
          <ellipse cx="65" cy="64" rx="13" ry="11" transform="rotate(-14 65 64)" fill="#F5CA7B" stroke={INK} strokeWidth="2.4" />
          <rect x="46" y="34" width="8" height="36" rx="4" fill="#6E5B4E" />
          <path d="M 48 34 Q 42 22 38 24 M 52 34 Q 58 22 62 24" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'blocks':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <rect x="20" y="52" width="28" height="28" rx="4" fill="#F2A29B" stroke={INK} strokeWidth="2.5" />
          <rect x="52" y="52" width="28" height="28" rx="4" fill="#9BC387" stroke={INK} strokeWidth="2.5" />
          <polygon points="50,20 72,50 28,50" fill="#F4C764" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );
    case 'balloon':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <ellipse cx="50" cy="42" rx="24" ry="28" fill="#E89490" stroke={INK} strokeWidth="2.6" />
          <polygon points="46,70 54,70 50,76" fill="#E89490" stroke={INK} strokeWidth="2" />
          <path d="M 50 76 Q 44 84 52 92" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="40" cy="34" rx="4.5" ry="9" transform="rotate(-18 40 34)" fill="#FFF5F3" opacity="0.7" />
        </svg>
      );
    case 'watermelon':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <path d="M 16 42 A 34 34 0 0 0 84 42 Z" fill="#7EA66B" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M 22 42 A 28 28 0 0 0 78 42 Z" fill="#E47A74" stroke={INK} strokeWidth="2" />
          <circle cx="38" cy="52" r="2.2" fill={INK} />
          <circle cx="50" cy="58" r="2.2" fill={INK} />
          <circle cx="62" cy="52" r="2.2" fill={INK} />
        </svg>
      );
    case 'pig':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <ellipse cx="30" cy="32" rx="10" ry="8" transform="rotate(-24 30 32)" fill="#F6BFC0" stroke={INK} strokeWidth="2.4" />
          <ellipse cx="70" cy="32" rx="10" ry="8" transform="rotate(24 70 32)" fill="#F6BFC0" stroke={INK} strokeWidth="2.4" />
          <circle cx="50" cy="54" r="26" fill="#FAD2D2" stroke={INK} strokeWidth="2.6" />
          <ellipse cx="50" cy="60" rx="11" ry="8" fill="#F29E9D" stroke={INK} strokeWidth="2.2" />
          <circle cx="46" cy="60" r="2" fill={INK} />
          <circle cx="54" cy="60" r="2" fill={INK} />
          <circle cx="40" cy="48" r="3" fill={INK} />
          <circle cx="60" cy="48" r="3" fill={INK} />
        </svg>
      );
    case 'car':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <path d="M 22 52 L 32 32 L 68 32 L 78 52 Z" fill="#E8948B" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="16" y="50" width="68" height="22" rx="8" fill="#E37B72" stroke={INK} strokeWidth="2.6" />
          <rect x="35" y="37" width="30" height="13" rx="3" fill="#E4F2F6" stroke={INK} strokeWidth="2" />
          <circle cx="32" cy="74" r="9" fill="#6E5B4E" stroke={INK} strokeWidth="2.2" />
          <circle cx="32" cy="74" r="4" fill="#F8EED8" />
          <circle cx="68" cy="74" r="9" fill="#6E5B4E" stroke={INK} strokeWidth="2.2" />
          <circle cx="68" cy="74" r="4" fill="#F8EED8" />
        </svg>
      );
    case 'lion':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => (
            <circle
              key={deg}
              cx={50 + Math.cos((deg * Math.PI) / 180) * 26}
              cy={52 + Math.sin((deg * Math.PI) / 180) * 26}
              r="10"
              fill="#D48B45"
              stroke={INK}
              strokeWidth="2"
            />
          ))}
          <circle cx="50" cy="52" r="22" fill="#F5C97B" stroke={INK} strokeWidth="2.4" />
          <circle cx="42" cy="49" r="3" fill={INK} />
          <circle cx="58" cy="49" r="3" fill={INK} />
          <polygon points="47,55 53,55 50,59" fill={INK} />
          <path d="M 45 62 Q 50 66 55 62" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'sun':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1={50 + Math.cos((deg * Math.PI) / 180) * 28}
              y1={50 + Math.sin((deg * Math.PI) / 180) * 28}
              x2={50 + Math.cos((deg * Math.PI) / 180) * 38}
              y2={50 + Math.sin((deg * Math.PI) / 180) * 38}
              stroke="#E8B14C"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          ))}
          <circle cx="50" cy="50" r="22" fill="#F7CE68" stroke={INK} strokeWidth="2.5" />
          <circle cx="43" cy="48" r="2.5" fill={INK} />
          <circle cx="57" cy="48" r="2.5" fill={INK} />
          <path d="M 45 55 Q 50 59 55 55" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'zongzi':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <path d="M 50 20 L 82 74 Q 50 82 18 74 Z" fill="#8BB174" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M 32 54 Q 50 60 68 54" fill="none" stroke="#D49B54" strokeWidth="4" strokeLinecap="round" />
          <path d="M 50 24 L 50 76" fill="none" stroke="#6E996B" strokeWidth="2" strokeDasharray="4 4" />
        </svg>
      );
    case 'strawberry':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <path d="M 28 38 C 26 24, 74 24, 72 38 C 70 64, 58 84, 50 84 C 42 84, 30 64, 28 38 Z" fill="#E47A74" stroke={INK} strokeWidth="2.6" />
          <path d="M 36 30 L 50 20 L 64 30 L 50 36 Z" fill="#7FA37C" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="40" cy="48" r="2" fill="#FCE5A8" />
          <circle cx="58" cy="48" r="2" fill="#FCE5A8" />
          <circle cx="50" cy="60" r="2" fill="#FCE5A8" />
          <circle cx="43" cy="68" r="2" fill="#FCE5A8" />
          <circle cx="57" cy="68" r="2" fill="#FCE5A8" />
        </svg>
      );
    case 'umbrella':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <path d="M 18 52 C 18 24, 82 24, 82 52 Q 70 46 62 52 Q 50 46 38 52 Q 28 46 18 52 Z" fill="#8CC7D8" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M 50 50 L 50 78 C 50 86, 40 86, 40 79" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );
    case 'shirt':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <path d="M 32 24 L 68 24 L 84 42 L 72 52 L 66 44 L 66 80 L 34 80 L 34 44 L 28 52 L 16 42 Z" fill="#A6C799" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M 41 24 Q 50 34 59 24" fill="none" stroke={INK} strokeWidth="2.4" />
        </svg>
      );
    case 'turtle':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <circle cx="76" cy="54" r="10" fill="#9BC387" stroke={INK} strokeWidth="2.4" />
          <circle cx="79" cy="52" r="2.2" fill={INK} />
          <path d="M 22 64 C 22 34, 68 34, 68 64 Z" fill="#7EA66B" stroke={INK} strokeWidth="2.6" />
          <rect x="28" y="64" width="10" height="12" rx="4" fill="#9BC387" stroke={INK} strokeWidth="2.2" />
          <rect x="54" y="64" width="10" height="12" rx="4" fill="#9BC387" stroke={INK} strokeWidth="2.2" />
        </svg>
      );
    case 'fish':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <polygon points="68,50 86,34 86,66" fill="#C78EB8" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <ellipse cx="46" cy="50" rx="26" ry="18" fill="#E4A8C7" stroke={INK} strokeWidth="2.6" />
          <circle cx="33" cy="46" r="3" fill={INK} />
          <path d="M 46 42 Q 52 50 46 58" fill="none" stroke="#FFFDF6" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'duck':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <ellipse cx="52" cy="64" rx="24" ry="16" fill="#F5D37B" stroke={INK} strokeWidth="2.5" />
          <circle cx="40" cy="42" r="15" fill="#F5D37B" stroke={INK} strokeWidth="2.5" />
          <ellipse cx="24" cy="45" rx="8" ry="4.5" fill="#E59B56" stroke={INK} strokeWidth="2.2" />
          <circle cx="36" cy="39" r="2.8" fill={INK} />
        </svg>
      );
    case 'chick':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <circle cx="50" cy="54" r="24" fill="#F7DC79" stroke={INK} strokeWidth="2.6" />
          <polygon points="46,56 54,56 50,64" fill="#E59B56" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="41" cy="48" r="3" fill={INK} />
          <circle cx="59" cy="48" r="3" fill={INK} />
          <path d="M 50 30 Q 46 22 42 24 M 50 30 Q 54 22 58 24" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'leaf':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <path d="M 22 76 C 22 36, 54 18, 80 22 C 80 56, 60 80, 22 76 Z" fill="#8BB174" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M 22 76 Q 48 52 72 28" fill="none" stroke="#5F825C" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'heart':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <path d="M 50 80 C 20 62, 16 34, 34 26 C 44 22, 50 32, 50 34 C 50 32, 56 22, 66 26 C 84 34, 80 62, 50 80 Z" fill="#E88B85" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        </svg>
      );
    case 'cup':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <path d="M 68 40 C 84 40, 84 64, 68 64" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M 26 32 L 68 32 L 64 76 Q 47 82 30 76 Z" fill="#C4DFEB" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M 32 48 L 62 48" stroke="#FFFDF6" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'cat':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <polygon points="28,44 30,22 46,34" fill="#E8B986" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="72,44 70,22 54,34" fill="#E8B986" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="50" cy="56" r="24" fill="#F2CE9F" stroke={INK} strokeWidth="2.6" />
          <circle cx="41" cy="53" r="3" fill={INK} />
          <circle cx="59" cy="53" r="3" fill={INK} />
          <polygon points="48,59 52,59 50,62" fill="#E3867E" />
          <path d="M 24 56 L 34 58 M 24 62 L 34 62 M 76 56 L 66 58 M 76 62 L 66 62" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'bird':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <ellipse cx="52" cy="54" rx="24" ry="18" fill="#A5C7D6" stroke={INK} strokeWidth="2.6" />
          <path d="M 44 54 Q 56 44 68 54" fill="#8BB2C4" stroke={INK} strokeWidth="2" />
          <polygon points="28,50 18,54 28,58" fill="#E8B14C" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="38" cy="48" r="2.8" fill={INK} />
        </svg>
      );
    case 'mountain':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <polygon points="14,78 46,26 78,78" fill="#8BB174" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="44,78 68,40 88,78" fill="#A6C799" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="39,38 46,26 53,38 46,35" fill="#FFFDF8" />
        </svg>
      );
    case 'house':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <rect x="26" y="46" width="48" height="34" rx="4" fill="#F8EED8" stroke={INK} strokeWidth="2.6" />
          <polygon points="18,48 50,20 82,48" fill="#E38A83" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          <rect x="43" y="58" width="14" height="22" rx="3" fill="#C69668" stroke={INK} strokeWidth="2.2" />
        </svg>
      );
    case 'candy':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <polygon points="16,42 32,50 16,64" fill="#F4C764" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="84,42 68,50 84,64" fill="#F4C764" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="50" cy="52" r="19" fill="#F2A29B" stroke={INK} strokeWidth="2.6" />
          <path d="M 38 44 Q 50 52 62 44 M 38 60 Q 50 52 62 60" fill="none" stroke="#FFFDF6" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'bee':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <ellipse cx="44" cy="34" rx="10" ry="14" transform="rotate(-18 44 34)" fill="#E8F6F8" stroke={INK} strokeWidth="2" />
          <ellipse cx="58" cy="34" rx="10" ry="14" transform="rotate(18 58 34)" fill="#E8F6F8" stroke={INK} strokeWidth="2" />
          <ellipse cx="50" cy="56" rx="22" ry="15" fill="#F4C764" stroke={INK} strokeWidth="2.6" />
          <line x1="46" y1="42" x2="46" y2="70" stroke={INK} strokeWidth="4" />
          <line x1="58" y1="43" x2="58" y2="69" stroke={INK} strokeWidth="4" />
          <circle cx="35" cy="53" r="2.6" fill={INK} />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="30" fill="#F4C764" stroke={INK} strokeWidth="2.5" />
        </svg>
      );
  }
};

export const ToneContourSvg: React.FC<{ tone: 1 | 2 | 3 | 4 | 5; size?: number }> = ({
  tone,
  size = 76,
}) => {
  return (
    <svg width={size} height={size * 0.65} viewBox="0 0 90 58">
      {tone === 1 && (
        <g>
          <path d="M 12 24 L 78 24" fill="none" stroke="#7FA37C" strokeWidth="6" strokeLinecap="round" />
          <circle cx="78" cy="24" r="5" fill="#7FA37C" stroke={INK} strokeWidth="2" />
        </g>
      )}
      {tone === 2 && (
        <g>
          <path d="M 14 44 Q 44 34 76 14" fill="none" stroke="#E59B56" strokeWidth="6" strokeLinecap="round" />
          <circle cx="76" cy="14" r="5" fill="#E59B56" stroke={INK} strokeWidth="2" />
        </g>
      )}
      {tone === 3 && (
        <g>
          <path d="M 12 24 Q 45 54 78 22" fill="none" stroke="#7A9EC4" strokeWidth="6" strokeLinecap="round" />
          <circle cx="78" cy="22" r="5" fill="#7A9EC4" stroke={INK} strokeWidth="2" />
        </g>
      )}
      {tone === 4 && (
        <g>
          <path d="M 14 14 Q 46 28 76 46" fill="none" stroke="#E07A6B" strokeWidth="6" strokeLinecap="round" />
          <circle cx="76" cy="46" r="5" fill="#E07A6B" stroke={INK} strokeWidth="2" />
        </g>
      )}
      {tone === 5 && (
        <g>
          <circle cx="45" cy="28" r="10" fill="#C78EB8" stroke={INK} strokeWidth="2.4" />
          <circle cx="42" cy="24" r="3" fill="#FFFDF8" opacity="0.8" />
        </g>
      )}
    </svg>
  );
};

export const MagicBowlIcon: React.FC<IconProps> = ({ size = 98, className = '' }) => (
  <svg width={size} height={size * 0.78} viewBox="0 0 110 86" className={className}>
    <path d="M 12 30 L 98 30 C 96 64, 78 78, 55 78 C 32 78, 14 64, 12 30 Z" fill="#F7C95B" />
    <ellipse cx="55" cy="30" rx="43" ry="10" fill="#FFF7DF" />
    <path d="M 32 52 Q 55 62 78 52" fill="none" stroke="#F37694" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M 55 4 L 57.5 11 L 64 13 L 57.5 15 L 55 22 L 52.5 15 L 46 13 L 52.5 11 Z" fill="#F58EC9" />
    <circle cx="34" cy="18" r="4" fill="#7AD4A6" />
    <circle cx="76" cy="18" r="3.5" fill="#69CFE0" />
  </svg>
);

export const AccessoryIcon: React.FC<{ id: AccessoryId; size?: number }> = ({ id, size = 56 }) => {
  switch (id) {
    case 'flower_crown':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <path d="M 10 38 Q 32 22 54 38" fill="none" stroke="#6BD19D" strokeWidth="5.5" strokeLinecap="round" />
          {[18, 32, 46].map((x, i) => (
            <g key={i}>
              <circle cx={x} cy={i === 1 ? 28 : 34} r="8.5" fill={i === 1 ? '#F8B6DC' : '#FFFFFF'} />
              <circle cx={x} cy={i === 1 ? 28 : 34} r="3.2" fill="#FBE165" />
            </g>
          ))}
        </svg>
      );
    case 'strawberry_beret':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <path d="M 10 42 C 12 18, 52 18, 54 42 C 42 48, 22 48, 10 42 Z" fill="#F37694" />
          <circle cx="24" cy="34" r="2.2" fill="#FFF3B0" />
          <circle cx="34" cy="29" r="2.2" fill="#FFF3B0" />
          <circle cx="42" cy="35" r="2.2" fill="#FFF3B0" />
          <path d="M 32 22 L 27 14 M 32 22 L 37 14" stroke="#5EC794" strokeWidth="3.8" strokeLinecap="round" />
        </svg>
      );
    case 'ribbon_bow':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <path d="M 32 32 L 12 20 Q 8 32 12 44 Z" fill="#F58EC9" />
          <path d="M 32 32 L 52 20 Q 56 32 52 44 Z" fill="#F58EC9" />
          <circle cx="32" cy="32" r="6.5" fill="#FBE165" />
        </svg>
      );
    case 'sunflower_clip':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <g transform="translate(32, 32)">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <ellipse key={deg} cx="0" cy="-14" rx="5" ry="9.5" fill="#FBE165" transform={`rotate(${deg})`} />
            ))}
            <circle cx="0" cy="0" r="8.5" fill="#F29B4B" />
          </g>
        </svg>
      );
    case 'star_wand':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <line x1="20" y1="52" x2="38" y2="26" stroke="#F8B6DC" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M 40 10 L 43.5 18 L 52 19 L 45.5 24.5 L 47.5 33 L 40 28.5 L 32.5 33 L 34.5 24.5 L 28 19 L 36.5 18 Z" fill="#FBE165" />
        </svg>
      );
    case 'leaf_cape':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <path d="M 32 16 C 14 22, 10 44, 18 50 C 26 48, 30 38, 32 30 C 34 38, 38 48, 46 50 C 54 44, 50 22, 32 16 Z" fill="#7AD4A6" />
          <circle cx="32" cy="20" r="4.8" fill="#FBE165" />
        </svg>
      );
  }
};
