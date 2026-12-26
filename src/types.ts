export type CompanionId = 'fairy' | 'princess' | 'mermaid';

export type CompanionMood = 'idle' | 'happy' | 'eating' | 'sleepy';

export type ScreenId =
  | 'welcome'
  | 'garden'
  | 'map'
  | 'play'
  | 'freeplay'
  | 'gacha'
  | 'music';

export type AccessoryId =
  | 'flower_crown'
  | 'strawberry_beret'
  | 'ribbon_bow'
  | 'sunflower_clip'
  | 'star_wand'
  | 'leaf_cape';

export type StageMode = 'recognize' | 'tone' | 'blend' | 'combo';

export type ToneNumber = 1 | 2 | 3 | 4 | 5; // 5 = 輕聲

export interface ZhuyinItem {
  symbol: string;
  moeIndex: number; // 1..37 matching official MOE F1.WAV..F37.WAV
  ttsPhonetic: string;
  group: 'initial' | 'medial' | 'final';
  word: string;
  wordZhuyin: string;
  vocabKey?: string;
  color: string;
}

export interface ToneQuestionItem {
  word: string;
  baseZhuyin: string;
  fullZhuyin: string;
  tone: ToneNumber;
  ttsPrompt: string;
}

export interface BlendQuestionItem {
  parts: [string, string]; // e.g. ['ㄅ', 'ㄚ'] or ['ㄧ', 'ㄢ']
  resultZhuyin: string;
  word: string;
  hint: string;
  vocabKey?: string;
  distractors: string[]; // wrong choices for the missing part
  missingSlot: 0 | 1; // which slot the child fills
}

export interface StageConfig {
  id: string;
  islandId: number;
  mode: StageMode;
  title: string;
  subtitle: string;
  symbols?: string[];
  toneItems?: ToneQuestionItem[];
  blendItems?: BlendQuestionItem[];
  rewardDew: number;
  rewardCoins: number;
}

export interface IslandConfig {
  id: number;
  title: string;
  subtitle: string;
  pedagogy: string;
  unlockCoins: number;
  accentColor: string;
}

export interface AccessoryConfig {
  id: AccessoryId;
  name: string;
  description: string;
  rarity: 'common' | 'rare';
}

export interface SaveState {
  companion: CompanionId;
  companionLevel: number;
  companionExp: number;
  sunDew: number;
  starCoins: number;
  plantStage: 0 | 1 | 2 | 3;
  completedStages: string[];
  ownedAccessories: AccessoryId[];
  equippedAccessory: AccessoryId | null;
  totalMinutesToday: number;
  lastPlayDate: string;
}
