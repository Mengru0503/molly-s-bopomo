import React from 'react';
import { AccessoryId, CompanionId, CompanionMood } from '../../types';

interface CompanionProps {
  id: CompanionId;
  mood?: CompanionMood;
  accessory?: AccessoryId | null;
  className?: string;
  size?: number;
}

/* 小黑啤 BEELU 風格：無黑框純幾何粉彩向量 × 柔光白暈 */
const EYE_COLOR = '#3B3F6E';

const FaceExpression: React.FC<{ mood: CompanionMood }> = ({ mood }) => {
  return (
    <g>
      {/* Plump candy-pink circular cheeks */}
      <circle cx="76" cy="107" r="7.5" fill="#F99DC5" opacity="0.62" />
      <circle cx="124" cy="107" r="7.5" fill="#F99DC5" opacity="0.62" />

      {/* Eyes */}
      {mood === 'sleepy' ? (
        <g stroke={EYE_COLOR} strokeWidth="3.2" strokeLinecap="round" fill="none">
          <path d="M 79 97 Q 85 103 91 97" />
          <path d="M 109 97 Q 115 103 121 97" />
        </g>
      ) : mood === 'happy' || mood === 'eating' ? (
        <g stroke={EYE_COLOR} strokeWidth="3.4" strokeLinecap="round" fill="none">
          <path d="M 79 99 Q 85 90 91 99" />
          <path d="M 109 99 Q 115 90 121 99" />
        </g>
      ) : (
        <g>
          <circle cx="85" cy="96" r="5.2" fill={EYE_COLOR} />
          <circle cx="83.2" cy="94" r="1.9" fill="#FFFFFF" />
          <circle cx="115" cy="96" r="5.2" fill={EYE_COLOR} />
          <circle cx="113.2" cy="94" r="1.9" fill="#FFFFFF" />
        </g>
      )}

      {/* Mouth */}
      {mood === 'eating' ? (
        <ellipse cx="100" cy="111" rx="7" ry="6" fill="#F37694" />
      ) : mood === 'sleepy' ? (
        <circle cx="100" cy="111" r="3.4" fill="#F37694" opacity="0.85" />
      ) : mood === 'happy' ? (
        <path d="M 91 107 Q 100 119 109 107 Z" fill="#F37694" />
      ) : (
        <path
          d="M 94 109 Q 100 115 106 109"
          fill="none"
          stroke={EYE_COLOR}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}
    </g>
  );
};

const EquippedAccessoryOverlay: React.FC<{ accessory?: AccessoryId | null }> = ({ accessory }) => {
  if (!accessory) return null;

  switch (accessory) {
    case 'flower_crown':
      return (
        <g transform="translate(0, -4)">
          <path d="M 66 66 Q 100 53 134 66" fill="none" stroke="#6BD19D" strokeWidth="5.5" strokeLinecap="round" />
          {[
            { cx: 76, cy: 61, c: '#FFFFFF' },
            { cx: 92, cy: 57, c: '#F8B6DC' },
            { cx: 108, cy: 57, c: '#FFFFFF' },
            { cx: 124, cy: 61, c: '#FBE165' },
          ].map((f, i) => (
            <g key={i}>
              <circle cx={f.cx} cy={f.cy} r="7.5" fill={f.c} />
              <circle cx={f.cx} cy={f.cy} r="3" fill="#F7B343" />
            </g>
          ))}
        </g>
      );
    case 'strawberry_beret':
      return (
        <g transform="translate(2, -6)">
          <path d="M 64 68 C 65 40, 135 38, 137 66 C 118 73, 82 73, 64 68 Z" fill="#F37694" />
          <circle cx="84" cy="56" r="2" fill="#FFF3B0" />
          <circle cx="100" cy="51" r="2" fill="#FFF3B0" />
          <circle cx="116" cy="56" r="2" fill="#FFF3B0" />
          <circle cx="94" cy="63" r="2" fill="#FFF3B0" />
          <circle cx="110" cy="63" r="2" fill="#FFF3B0" />
          <path d="M 100 44 L 94 36 M 100 44 L 106 36 M 100 44 L 100 34" stroke="#5EC794" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case 'ribbon_bow':
      return (
        <g transform="translate(22, 4) rotate(14 100 58)">
          <path d="M 100 58 L 82 47 Q 77 58 82 69 Z" fill="#F58EC9" />
          <path d="M 100 58 L 118 47 Q 123 58 118 69 Z" fill="#F58EC9" />
          <circle cx="100" cy="58" r="5.5" fill="#FBE165" />
        </g>
      );
    case 'sunflower_clip':
      return (
        <g transform="translate(128, 66)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse key={deg} cx="0" cy="-9.5" rx="4" ry="6.8" fill="#FBE165" transform={`rotate(${deg})`} />
          ))}
          <circle cx="0" cy="0" r="6" fill="#F29B4B" />
        </g>
      );
    case 'star_wand':
      return (
        <g transform="translate(148, 128) rotate(12)">
          <line x1="0" y1="8" x2="0" y2="52" stroke="#F8B6DC" strokeWidth="6" strokeLinecap="round" />
          <path
            d="M 0 -15 L 5 -4 L 17 -2 L 8 6 L 10.5 17 L 0 11.5 L -10.5 17 L -8 6 L -17 -2 L -5 -4 Z"
            fill="#FBE165"
          />
          <circle cx="-13" cy="-14" r="2.6" fill="#FFFFFF" />
          <circle cx="15" cy="-11" r="2.2" fill="#9EE0F8" />
        </g>
      );
    case 'leaf_cape':
      return (
        <g>
          <path d="M 74 134 C 52 148, 50 176, 68 184 C 80 176, 88 158, 86 138 Z" fill="#7AD4A6" />
          <path d="M 126 134 C 148 148, 150 176, 132 184 C 120 176, 112 158, 114 138 Z" fill="#7AD4A6" />
          <circle cx="100" cy="138" r="5.5" fill="#FBE165" />
        </g>
      );
    default:
      return null;
  }
};

export const CompanionIllustration: React.FC<CompanionProps> = ({
  id,
  mood = 'idle',
  accessory = null,
  className = '',
  size = 220,
}) => {
  const moodClass =
    mood === 'happy'
      ? 'companion-bounce'
      : mood === 'eating'
      ? 'companion-eat'
      : mood === 'sleepy'
      ? 'companion-sleepy'
      : 'companion-float';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 220"
      className={`${moodClass} ${className}`}
      role="img"
      aria-label={id}
    >
      <defs>
        <radialGradient id="beeluHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="beeluFairyWing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#B8F0E5" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="beeluMermaidTail" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7FD8DF" />
          <stop offset="100%" stopColor="#55BCE8" />
        </linearGradient>
      </defs>

      {/* Luminous white halo behind character (Beelu MV signature) */}
      <circle cx="100" cy="116" r="88" fill="url(#beeluHalo)" />

      {/* Soft pastel shadow */}
      <ellipse cx="100" cy="204" rx="44" ry="8" fill="#8B8EE0" opacity="0.16" />

      {/* === 1. FOREST FAIRY (露露) — Lineless Flat Geometric Candy Vector === */}
      {id === 'fairy' && (
        <g>
          {/* Glowing pastel mint gossamer wings */}
          <g className="fairy-wings">
            <path d="M 88 134 C 38 96, 18 128, 40 154 C 56 170, 82 158, 88 144 Z" fill="url(#beeluFairyWing)" />
            <path d="M 112 134 C 162 96, 182 128, 160 154 C 144 170, 118 158, 112 144 Z" fill="url(#beeluFairyWing)" />
            <path d="M 86 148 C 54 156, 50 180, 70 184 C 80 186, 88 168, 90 156 Z" fill="#DDF8F2" />
            <path d="M 114 148 C 146 156, 150 180, 130 184 C 120 186, 112 168, 110 156 Z" fill="#DDF8F2" />
          </g>

          {/* Back hair (warm cocoa) */}
          <path d="M 60 96 C 56 54, 144 54, 140 96 C 144 122, 134 136, 124 136 L 76 136 C 66 136, 56 122, 60 96 Z" fill="#7D5A50" />

          {/* Legs */}
          <path d="M 89 178 L 89 194" stroke="#FFE3D0" strokeWidth="9" strokeLinecap="round" />
          <path d="M 111 178 L 111 194" stroke="#FFE3D0" strokeWidth="9" strokeLinecap="round" />
          <ellipse cx="88" cy="197" rx="8.5" ry="5.5" fill="#5EC794" />
          <ellipse cx="112" cy="197" rx="8.5" ry="5.5" fill="#5EC794" />

          {/* Mint leaf-petal dress */}
          <path d="M 80 132 L 120 132 L 136 181 Q 118 190 108 179 Q 100 190 92 179 Q 82 190 64 181 Z" fill="#7AD4A6" />
          <path d="M 82 145 Q 100 153 118 145" fill="none" stroke="#FBE165" strokeWidth="5" strokeLinecap="round" />

          {/* Clean lineless arms */}
          <path d="M 80 138 Q 66 150 72 160" fill="none" stroke="#FFE3D0" strokeWidth="9" strokeLinecap="round" />
          <path d="M 120 138 Q 134 150 128 160" fill="none" stroke="#FFE3D0" strokeWidth="9" strokeLinecap="round" />

          {/* Rounded geometric head + elf ears */}
          <path d="M 65 95 L 55 89 L 66 104 Z" fill="#FFE3D0" />
          <path d="M 135 95 L 145 89 L 134 104 Z" fill="#FFE3D0" />
          <circle cx="100" cy="96" r="36" fill="#FFE3D0" />

          {/* Front bangs cleanly covering top */}
          <path
            d="M 63 92 C 64 48, 136 48, 137 92 C 126 80, 116 86, 108 77 C 100 86, 90 78, 82 86 C 74 82, 68 88, 63 92 Z"
            fill="#7D5A50"
          />

          {/* Default sprout */}
          {!accessory && (
            <g>
              <path d="M 100 60 Q 99 50 100 46" stroke="#5EC794" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M 100 49 C 89 40, 84 52, 98 54 Z" fill="#7AD4A6" />
              <path d="M 100 48 C 111 39, 116 51, 102 53 Z" fill="#A6E8C2" />
            </g>
          )}

          <FaceExpression mood={mood} />
          <EquippedAccessoryOverlay accessory={accessory} />
        </g>
      )}

      {/* === 2. MEADOW PRINCESS (朵朵) — Candy Yellow & Bubblegum Pink === */}
      {id === 'princess' && (
        <g>
          {/* Flowing sunny-blonde hair */}
          <path d="M 56 98 C 52 52, 148 52, 144 98 C 150 136, 140 158, 126 156 L 74 156 C 60 158, 50 136, 56 98 Z" fill="#F7C95B" />

          {/* Shoes */}
          <ellipse cx="88" cy="197" rx="9" ry="5.5" fill="#F37694" />
          <ellipse cx="112" cy="197" rx="9" ry="5.5" fill="#F37694" />

          {/* Puffy candy-pink gown */}
          <path d="M 80 132 L 120 132 C 136 154, 144 185, 140 193 Q 120 200 100 193 Q 80 200 60 193 C 56 185, 64 154, 80 132 Z" fill="#F8A1CA" />
          <path d="M 87 134 L 113 134 L 122 188 Q 111 194 100 188 Q 89 194 78 188 Z" fill="#FFF7FB" />
          <path d="M 80 146 Q 100 153 120 146" fill="none" stroke="#F37694" strokeWidth="6" strokeLinecap="round" />

          {/* Arms & puffy sleeves */}
          <path d="M 71 147 Q 65 157 73 163" fill="none" stroke="#FFE3D0" strokeWidth="8.5" strokeLinecap="round" />
          <path d="M 129 147 Q 135 157 127 163" fill="none" stroke="#FFE3D0" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="75" cy="140" r="11" fill="#F8A1CA" />
          <circle cx="125" cy="140" r="11" fill="#F8A1CA" />

          {/* Head */}
          <circle cx="100" cy="96" r="36" fill="#FFE3D0" />

          {/* Front bangs */}
          <path d="M 63 92 C 64 48, 136 48, 137 92 C 126 80, 114 78, 102 84 C 90 76, 76 80, 63 92 Z" fill="#F7C95B" />

          {/* Default golden star crown */}
          {!accessory && (
            <path d="M 84 62 L 87 44 L 95 54 L 100 42 L 105 54 L 113 44 L 116 62 Z" fill="#FBE165" />
          )}

          <FaceExpression mood={mood} />
          <EquippedAccessoryOverlay accessory={accessory} />
        </g>
      )}

      {/* === 3. BUBBLE MERMAID (珊珊) — Coral Pink & Sky Aqua === */}
      {id === 'mermaid' && (
        <g>
          {/* Glowing bubbles */}
          <circle cx="46" cy="76" r="8" fill="#FFFFFF" opacity="0.72" />
          <circle cx="154" cy="92" r="5.5" fill="#FFFFFF" opacity="0.75" />
          <circle cx="144" cy="62" r="4" fill="#9EE0F8" opacity="0.85" />

          {/* Flowing coral-pink hair */}
          <path d="M 54 96 C 52 52, 148 52, 146 96 C 154 130, 144 154, 128 158 L 72 158 C 56 154, 46 130, 54 96 Z" fill="#F48A9E" />

          {/* Aqua mermaid tail */}
          <path d="M 81 152 C 79 177, 92 194, 115 196 C 129 198, 135 190, 127 179 C 119 172, 119 160, 119 152 Z" fill="url(#beeluMermaidTail)" />
          <path d="M 125 186 C 144 173, 156 180, 148 193 C 154 204, 137 210, 125 195 Z" fill="#A2EDE0" />
          <path d="M 90 166 Q 96 171 102 166" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
          <path d="M 102 166 Q 108 171 114 166" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
          <path d="M 96 177 Q 102 182 108 177" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />

          {/* Torso + butter-yellow shell top */}
          <rect x="82" y="130" width="36" height="24" rx="6" fill="#FFE3D0" />
          <path d="M 82 138 Q 91 131 100 139 Q 109 131 118 138 L 117 150 Q 100 155 83 150 Z" fill="#FBE165" />

          {/* Clean lineless arms */}
          <path d="M 81 136 Q 66 146 72 158" fill="none" stroke="#FFE3D0" strokeWidth="8.5" strokeLinecap="round" />
          <path d="M 119 136 Q 134 146 128 158" fill="none" stroke="#FFE3D0" strokeWidth="8.5" strokeLinecap="round" />

          {/* Head */}
          <circle cx="100" cy="96" r="36" fill="#FFE3D0" />

          {/* Front bangs */}
          <path d="M 63 92 C 64 48, 136 48, 137 92 C 125 82, 114 78, 100 84 C 86 78, 74 82, 63 92 Z" fill="#F48A9E" />

          {/* Default pastel pearl shell hairclip */}
          {!accessory && (
            <g transform="translate(124, 69) rotate(18)">
              <path d="M -10 4 C -10 -7, 10 -7, 10 4 L 6 9 L -6 9 Z" fill="#FBE165" />
              <circle cx="0" cy="5" r="3" fill="#FFFFFF" />
            </g>
          )}

          <FaceExpression mood={mood} />
          <EquippedAccessoryOverlay accessory={accessory} />
        </g>
      )}
    </svg>
  );
};
