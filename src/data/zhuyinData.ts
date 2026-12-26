import { AccessoryConfig, IslandConfig, StageConfig, ZhuyinItem } from '../types';

// Official MOE audio index order: 聲母 1..21, 韻母 22..34, 介音 35..37
export const ALL_ZHUYIN: ZhuyinItem[] = [
  // 21 聲母
  { symbol: 'ㄅ', moeIndex: 1, ttsPhonetic: '波', group: 'initial', word: '芭樂', wordZhuyin: 'ㄅㄚ ㄌㄜˋ', vocabKey: 'guava', color: '#8BB174' },
  { symbol: 'ㄆ', moeIndex: 2, ttsPhonetic: '坡', group: 'initial', word: '蘋果', wordZhuyin: 'ㄆㄧㄥˊ ㄍㄨㄛˇ', vocabKey: 'apple', color: '#E07A6B' },
  { symbol: 'ㄇ', moeIndex: 3, ttsPhonetic: '摸', group: 'initial', word: '芒果', wordZhuyin: 'ㄇㄤˊ ㄍㄨㄛˇ', vocabKey: 'mango', color: '#E8B14C' },
  { symbol: 'ㄈ', moeIndex: 4, ttsPhonetic: '佛', group: 'initial', word: '鳳梨', wordZhuyin: 'ㄈㄥˋ ㄌㄧˊ', vocabKey: 'pineapple', color: '#DCA442' },
  { symbol: 'ㄉ', moeIndex: 5, ttsPhonetic: '得', group: 'initial', word: '大象', wordZhuyin: 'ㄉㄚˋ ㄒㄧㄤˋ', vocabKey: 'elephant', color: '#8AA7B8' },
  { symbol: 'ㄊ', moeIndex: 6, ttsPhonetic: '特', group: 'initial', word: '兔子', wordZhuyin: 'ㄊㄨˋ ㄗ˙', vocabKey: 'rabbit', color: '#E29E9C' },
  { symbol: 'ㄋ', moeIndex: 7, ttsPhonetic: '呢', group: 'initial', word: '奶牛', wordZhuyin: 'ㄋㄞˇ ㄋㄧㄡˊ', vocabKey: 'cow', color: '#9C8A7A' },
  { symbol: 'ㄌ', moeIndex: 8, ttsPhonetic: '勒', group: 'initial', word: '老虎', wordZhuyin: 'ㄌㄠˇ ㄏㄨˇ', vocabKey: 'tiger', color: '#E59B56' },
  { symbol: 'ㄍ', moeIndex: 9, ttsPhonetic: '哥', group: 'initial', word: '狗狗', wordZhuyin: 'ㄍㄡˇ ㄍㄡˇ', vocabKey: 'dog', color: '#C69668' },
  { symbol: 'ㄎ', moeIndex: 10, ttsPhonetic: '科', group: 'initial', word: '恐龍', wordZhuyin: 'ㄎㄨㄥˇ ㄌㄨㄥˊ', vocabKey: 'dino', color: '#79A886' },
  { symbol: 'ㄏ', moeIndex: 11, ttsPhonetic: '喝', group: 'initial', word: '蝴蝶', wordZhuyin: 'ㄏㄨˊ ㄉㄧㄝˊ', vocabKey: 'butterfly', color: '#C78EB8' },
  { symbol: 'ㄐ', moeIndex: 12, ttsPhonetic: '基', group: 'initial', word: '積木', wordZhuyin: 'ㄐㄧ ㄇㄨˋ', vocabKey: 'blocks', color: '#7A9EC4' },
  { symbol: 'ㄑ', moeIndex: 13, ttsPhonetic: '欺', group: 'initial', word: '氣球', wordZhuyin: 'ㄑㄧˋ ㄑㄧㄡˊ', vocabKey: 'balloon', color: '#E29E9C' },
  { symbol: 'ㄒ', moeIndex: 14, ttsPhonetic: '希', group: 'initial', word: '西瓜', wordZhuyin: 'ㄒㄧ ㄍㄨㄚ', vocabKey: 'watermelon', color: '#8BB174' },
  { symbol: 'ㄓ', moeIndex: 15, ttsPhonetic: '知', group: 'initial', word: '小豬', wordZhuyin: 'ㄒㄧㄠˇ ㄓㄨ', vocabKey: 'pig', color: '#E8B14C' },
  { symbol: 'ㄔ', moeIndex: 16, ttsPhonetic: '吃', group: 'initial', word: '車子', wordZhuyin: 'ㄔㄜ ㄗ˙', vocabKey: 'car', color: '#E07A6B' },
  { symbol: 'ㄕ', moeIndex: 17, ttsPhonetic: '詩', group: 'initial', word: '獅子', wordZhuyin: 'ㄕ ㄗ˙', vocabKey: 'lion', color: '#E59B56' },
  { symbol: 'ㄖ', moeIndex: 18, ttsPhonetic: '日', group: 'initial', word: '太陽日', wordZhuyin: 'ㄖˋ', vocabKey: 'sun', color: '#E8B14C' },
  { symbol: 'ㄗ', moeIndex: 19, ttsPhonetic: '資', group: 'initial', word: '粽子', wordZhuyin: 'ㄗㄨㄥˋ ㄗ˙', vocabKey: 'zongzi', color: '#79A886' },
  { symbol: 'ㄘ', moeIndex: 20, ttsPhonetic: '雌', group: 'initial', word: '草莓', wordZhuyin: 'ㄘㄠˇ ㄇㄟˊ', vocabKey: 'strawberry', color: '#E07A6B' },
  { symbol: 'ㄙ', moeIndex: 21, ttsPhonetic: '思', group: 'initial', word: '雨傘', wordZhuyin: 'ㄩˇ ㄙㄢˇ', vocabKey: 'umbrella', color: '#7A9EC4' },

  // 3 介音
  { symbol: 'ㄧ', moeIndex: 35, ttsPhonetic: '衣', group: 'medial', word: '衣服', wordZhuyin: 'ㄧ ㄈㄨˊ', vocabKey: 'shirt', color: '#79A886' },
  { symbol: 'ㄨ', moeIndex: 36, ttsPhonetic: '屋', group: 'medial', word: '烏龜', wordZhuyin: 'ㄨ ㄍㄨㄟ', vocabKey: 'turtle', color: '#7A9EC4' },
  { symbol: 'ㄩ', moeIndex: 37, ttsPhonetic: '迂', group: 'medial', word: '小魚', wordZhuyin: 'ㄒㄧㄠˇ ㄩˊ', vocabKey: 'fish', color: '#C78EB8' },

  // 13 韻母
  { symbol: 'ㄚ', moeIndex: 22, ttsPhonetic: '啊', group: 'final', word: '鴨子', wordZhuyin: 'ㄧㄚ ㄗ˙', vocabKey: 'duck', color: '#E8B14C' },
  { symbol: 'ㄛ', moeIndex: 23, ttsPhonetic: '喔', group: 'final', word: '喔喔雞', wordZhuyin: 'ㄛ ㄛ ㄐㄧ', vocabKey: 'chick', color: '#E59B56' },
  { symbol: 'ㄜ', moeIndex: 24, ttsPhonetic: '鵝', group: 'final', word: '白鵝', wordZhuyin: 'ㄅㄞˊ ㄜˊ', vocabKey: 'duck', color: '#8AA7B8' },
  { symbol: 'ㄝ', moeIndex: 25, ttsPhonetic: '耶', group: 'final', word: '葉子', wordZhuyin: 'ㄧㄝˋ ㄗ˙', vocabKey: 'leaf', color: '#79A886' },
  { symbol: 'ㄞ', moeIndex: 26, ttsPhonetic: '哀', group: 'final', word: '愛心', wordZhuyin: 'ㄞˋ ㄒㄧㄣ', vocabKey: 'heart', color: '#E07A6B' },
  { symbol: 'ㄟ', moeIndex: 27, ttsPhonetic: '欸', group: 'final', word: '杯子', wordZhuyin: 'ㄅㄟ ㄗ˙', vocabKey: 'cup', color: '#7A9EC4' },
  { symbol: 'ㄠ', moeIndex: 28, ttsPhonetic: '熬', group: 'final', word: '貓咪', wordZhuyin: 'ㄇㄠ ㄇㄧ', vocabKey: 'cat', color: '#C69668' },
  { symbol: 'ㄡ', moeIndex: 29, ttsPhonetic: '歐', group: 'final', word: '海鷗', wordZhuyin: 'ㄏㄞˇ ㄡ', vocabKey: 'bird', color: '#8AA7B8' },
  { symbol: 'ㄢ', moeIndex: 30, ttsPhonetic: '安', group: 'final', word: '高山', wordZhuyin: 'ㄍㄠ ㄕㄢ', vocabKey: 'mountain', color: '#79A886' },
  { symbol: 'ㄣ', moeIndex: 31, ttsPhonetic: '恩', group: 'final', word: '大門', wordZhuyin: 'ㄉㄚˋ ㄇㄣˊ', vocabKey: 'house', color: '#C69668' },
  { symbol: 'ㄤ', moeIndex: 32, ttsPhonetic: '昂', group: 'final', word: '糖果', wordZhuyin: 'ㄊㄤˊ ㄍㄨㄛˇ', vocabKey: 'candy', color: '#E29E9C' },
  { symbol: 'ㄥ', moeIndex: 33, ttsPhonetic: '鞥', group: 'final', word: '蜜蜂', wordZhuyin: 'ㄇㄧˋ ㄈㄥ', vocabKey: 'bee', color: '#E8B14C' },
  { symbol: 'ㄦ', moeIndex: 34, ttsPhonetic: '兒', group: 'final', word: '耳朵', wordZhuyin: 'ㄦˇ ㄉㄨㄛ˙', vocabKey: 'rabbit', color: '#E29E9C' },
];

export const ZHUYIN_MAP: Record<string, ZhuyinItem> = Object.fromEntries(
  ALL_ZHUYIN.map((item) => [item.symbol, item])
);

export const ISLANDS: IslandConfig[] = [
  {
    id: 1,
    title: '果園小鎮',
    subtitle: '認識全部 37 個注音好朋友',
    pedagogy: '階段 1：生活圖像認讀（9 關，完整涵蓋 37 符號）',
    unlockCoins: 0,
    accentColor: '#5EC794',
  },
  {
    id: 2,
    title: '彩虹山丘',
    subtitle: '跟著小夥伴溜聲調滑梯',
    pedagogy: '階段 2：一聲、二聲、三聲、四聲與輕聲聽辨',
    unlockCoins: 15,
    accentColor: '#F59A45',
  },
  {
    id: 3,
    title: '魔法烘焙屋',
    subtitle: '把兩個注音變成美味點心',
    pedagogy: '階段 3：聲母＋韻母直接雙拼合成',
    unlockCoins: 35,
    accentColor: '#F37694',
  },
  {
    id: 4,
    title: '星空樂園',
    subtitle: '解鎖結合韻的秘密星光',
    pedagogy: '階段 4：ㄧ ㄨ ㄩ 結合韻與三拼預習',
    unlockCoins: 60,
    accentColor: '#55BCE8',
  },
];

export const ALL_STAGES: StageConfig[] = [
  // === ISLAND 1: 37 Symbols across 9 cozy life themes ===
  {
    id: 'i1-fruit',
    islandId: 1,
    mode: 'recognize',
    title: '水果小攤',
    subtitle: 'ㄅ ㄆ ㄇ ㄈ',
    symbols: ['ㄅ', 'ㄆ', 'ㄇ', 'ㄈ'],
    rewardDew: 3,
    rewardCoins: 10,
  },
  {
    id: 'i1-animal',
    islandId: 1,
    mode: 'recognize',
    title: '森林動物',
    subtitle: 'ㄉ ㄊ ㄋ ㄌ',
    symbols: ['ㄉ', 'ㄊ', 'ㄋ', 'ㄌ'],
    rewardDew: 2,
    rewardCoins: 10,
  },
  {
    id: 'i1-park',
    islandId: 1,
    mode: 'recognize',
    title: '公園散步',
    subtitle: 'ㄍ ㄎ ㄏ ㄐ',
    symbols: ['ㄍ', 'ㄎ', 'ㄏ', 'ㄐ'],
    rewardDew: 2,
    rewardCoins: 12,
  },
  {
    id: 'i1-sunny',
    islandId: 1,
    mode: 'recognize',
    title: '晴天小徑',
    subtitle: 'ㄑ ㄒ ㄓ ㄔ',
    symbols: ['ㄑ', 'ㄒ', 'ㄓ', 'ㄔ'],
    rewardDew: 2,
    rewardCoins: 12,
  },
  {
    id: 'i1-bay',
    islandId: 1,
    mode: 'recognize',
    title: '泡泡海灣',
    subtitle: 'ㄕ ㄖ ㄗ ㄘ ㄙ',
    symbols: ['ㄕ', 'ㄖ', 'ㄗ', 'ㄘ', 'ㄙ'],
    rewardDew: 3,
    rewardCoins: 14,
  },
  {
    id: 'i1-medial',
    islandId: 1,
    mode: 'recognize',
    title: '魔法三寶',
    subtitle: 'ㄧ ㄨ ㄩ',
    symbols: ['ㄧ', 'ㄨ', 'ㄩ'],
    rewardDew: 2,
    rewardCoins: 10,
  },
  {
    id: 'i1-vowel1',
    islandId: 1,
    mode: 'recognize',
    title: '韻母花園',
    subtitle: 'ㄚ ㄛ ㄜ ㄝ',
    symbols: ['ㄚ', 'ㄛ', 'ㄜ', 'ㄝ'],
    rewardDew: 2,
    rewardCoins: 12,
  },
  {
    id: 'i1-vowel2',
    islandId: 1,
    mode: 'recognize',
    title: '彩虹小路',
    subtitle: 'ㄞ ㄟ ㄠ ㄡ',
    symbols: ['ㄞ', 'ㄟ', 'ㄠ', 'ㄡ'],
    rewardDew: 2,
    rewardCoins: 12,
  },
  {
    id: 'i1-vowel3',
    islandId: 1,
    mode: 'recognize',
    title: '星星野餐',
    subtitle: 'ㄢ ㄣ ㄤ ㄥ ㄦ',
    symbols: ['ㄢ', 'ㄣ', 'ㄤ', 'ㄥ', 'ㄦ'],
    rewardDew: 3,
    rewardCoins: 15,
  },

  // === ISLAND 2: Tone Slides (四聲＋輕聲) ===
  {
    id: 'i2-tone1',
    islandId: 2,
    mode: 'tone',
    title: '聲調滑梯入門',
    subtitle: '一聲、二聲、三聲、四聲',
    toneItems: [
      { word: '數字八', baseZhuyin: 'ㄅㄚ', fullZhuyin: 'ㄅㄚ', tone: 1, ttsPrompt: '八，一聲八' },
      { word: '拔蘿蔔', baseZhuyin: 'ㄅㄚ', fullZhuyin: 'ㄅㄚˊ', tone: 2, ttsPrompt: '拔，拔蘿蔔的拔' },
      { word: '一把傘', baseZhuyin: 'ㄅㄚ', fullZhuyin: 'ㄅㄚˇ', tone: 3, ttsPrompt: '把，一把傘的把' },
      { word: '好爸爸', baseZhuyin: 'ㄅㄚ', fullZhuyin: 'ㄅㄚˋ', tone: 4, ttsPrompt: '爸，爸爸的爸' },
      { word: '好媽媽', baseZhuyin: 'ㄇㄚ', fullZhuyin: 'ㄇㄚ', tone: 1, ttsPrompt: '媽，媽媽的媽' },
      { word: '小馬兒', baseZhuyin: 'ㄇㄚ', fullZhuyin: 'ㄇㄚˇ', tone: 3, ttsPrompt: '馬，小馬的馬' },
    ],
    rewardDew: 3,
    rewardCoins: 15,
  },
  {
    id: 'i2-tone2',
    islandId: 2,
    mode: 'tone',
    title: '動物聲調派對',
    subtitle: '聽動物名字找聲調',
    toneItems: [
      { word: '小貓咪', baseZhuyin: 'ㄇㄠ', fullZhuyin: 'ㄇㄠ', tone: 1, ttsPrompt: '貓，小貓咪的貓' },
      { word: '小綿羊', baseZhuyin: 'ㄧㄤ', fullZhuyin: 'ㄧㄤˊ', tone: 2, ttsPrompt: '羊，小綿羊的羊' },
      { word: '小狗狗', baseZhuyin: 'ㄍㄡ', fullZhuyin: 'ㄍㄡˇ', tone: 3, ttsPrompt: '狗，小狗狗的狗' },
      { word: '小白兔', baseZhuyin: 'ㄊㄨ', fullZhuyin: 'ㄊㄨˋ', tone: 4, ttsPrompt: '兔，小白兔的兔' },
      { word: '小青蛙', baseZhuyin: 'ㄨㄚ', fullZhuyin: 'ㄨㄚ', tone: 1, ttsPrompt: '蛙，小青蛙的蛙' },
      { word: '大象', baseZhuyin: 'ㄉㄚ', fullZhuyin: 'ㄉㄚˋ', tone: 4, ttsPrompt: '大，大象的大' },
    ],
    rewardDew: 3,
    rewardCoins: 16,
  },
  {
    id: 'i2-tone3',
    islandId: 2,
    mode: 'tone',
    title: '輕聲小泡泡',
    subtitle: '四聲＋可愛輕聲挑戰',
    toneItems: [
      { word: '兔子（子）', baseZhuyin: 'ㄗ', fullZhuyin: 'ㄗ˙', tone: 5, ttsPrompt: '兔子的子，輕輕唸，子' },
      { word: '小花朵', baseZhuyin: 'ㄏㄨㄚ', fullZhuyin: 'ㄏㄨㄚ', tone: 1, ttsPrompt: '花，小花朵的花' },
      { word: '爸爸（第二個爸）', baseZhuyin: 'ㄅㄚ', fullZhuyin: 'ㄅㄚ˙', tone: 5, ttsPrompt: '爸爸的第二個字，輕輕唸' },
      { word: '小海龜', baseZhuyin: 'ㄍㄨㄟ', fullZhuyin: 'ㄍㄨㄟ', tone: 1, ttsPrompt: '龜，海龜的龜' },
      { word: '白雲朵', baseZhuyin: 'ㄩㄣ', fullZhuyin: 'ㄩㄣˊ', tone: 2, ttsPrompt: '雲，白雲的雲' },
      { word: '太陽下山', baseZhuyin: 'ㄒㄧㄚ', fullZhuyin: 'ㄒㄧㄚˋ', tone: 4, ttsPrompt: '下，下山的下' },
    ],
    rewardDew: 3,
    rewardCoins: 18,
  },

  // === ISLAND 3: Direct 2-Part Blending (魔法烘焙屋) ===
  {
    id: 'i3-blend1',
    islandId: 3,
    mode: 'blend',
    title: '水果點心坊',
    subtitle: 'ㄅㄚ、ㄆㄚ、ㄇㄚ、ㄈㄚ',
    blendItems: [
      { parts: ['ㄅ', 'ㄚ'], resultZhuyin: 'ㄅㄚ', word: '芭樂', hint: '綠色脆脆的水果', vocabKey: 'guava', distractors: ['ㄛ', 'ㄨ', 'ㄧ'], missingSlot: 1 },
      { parts: ['ㄇ', 'ㄚ'], resultZhuyin: 'ㄇㄚ', word: '媽媽', hint: '最愛我的家人', vocabKey: 'heart', distractors: ['ㄅ', 'ㄉ', 'ㄍ'], missingSlot: 0 },
      { parts: ['ㄆ', 'ㄛ'], resultZhuyin: 'ㄆㄛ', word: '山坡', hint: '高高斜斜的小山坡', vocabKey: 'mountain', distractors: ['ㄚ', 'ㄧ', 'ㄢ'], missingSlot: 1 },
      { parts: ['ㄈ', 'ㄚ'], resultZhuyin: 'ㄈㄚ', word: '發芽', hint: '小種子長出嫩芽', vocabKey: 'leaf', distractors: ['ㄊ', 'ㄋ', 'ㄌ'], missingSlot: 0 },
    ],
    rewardDew: 3,
    rewardCoins: 18,
  },
  {
    id: 'i3-blend2',
    islandId: 3,
    mode: 'blend',
    title: '動物烘焙課',
    subtitle: 'ㄇㄠ、ㄍㄡ、ㄊㄨ、ㄓㄨ',
    blendItems: [
      { parts: ['ㄇ', 'ㄠ'], resultZhuyin: 'ㄇㄠ', word: '貓咪', hint: '喵喵叫的小動物', vocabKey: 'cat', distractors: ['ㄚ', 'ㄧ', 'ㄣ'], missingSlot: 1 },
      { parts: ['ㄍ', 'ㄡ'], resultZhuyin: 'ㄍㄡˇ', word: '狗狗', hint: '汪汪叫的好朋友', vocabKey: 'dog', distractors: ['ㄅ', 'ㄆ', 'ㄈ'], missingSlot: 0 },
      { parts: ['ㄊ', 'ㄨ'], resultZhuyin: 'ㄊㄨˋ', word: '兔子', hint: '長耳朵愛跳跳', vocabKey: 'rabbit', distractors: ['ㄚ', 'ㄠ', 'ㄤ'], missingSlot: 1 },
      { parts: ['ㄓ', 'ㄨ'], resultZhuyin: 'ㄓㄨ', word: '小豬', hint: '粉紅圓圓的鼻子', vocabKey: 'pig', distractors: ['ㄉ', 'ㄋ', 'ㄌ'], missingSlot: 0 },
    ],
    rewardDew: 3,
    rewardCoins: 20,
  },
  {
    id: 'i3-blend3',
    islandId: 3,
    mode: 'blend',
    title: '溫暖早餐桌',
    subtitle: 'ㄅㄟ、ㄇㄧ、ㄉㄢ、ㄊㄤ',
    blendItems: [
      { parts: ['ㄅ', 'ㄟ'], resultZhuyin: 'ㄅㄟ', word: '杯子', hint: '裝溫開水喝水用', vocabKey: 'cup', distractors: ['ㄚ', 'ㄨ', 'ㄦ'], missingSlot: 1 },
      { parts: ['ㄊ', 'ㄤ'], resultZhuyin: 'ㄊㄤˊ', word: '糖果', hint: '甜甜的小點心', vocabKey: 'candy', distractors: ['ㄅ', 'ㄇ', 'ㄈ'], missingSlot: 0 },
      { parts: ['ㄏ', 'ㄨ'], resultZhuyin: 'ㄏㄨˊ', word: '蝴蝶', hint: '有漂亮翅膀會飛', vocabKey: 'butterfly', distractors: ['ㄚ', 'ㄛ', 'ㄞ'], missingSlot: 1 },
      { parts: ['ㄈ', 'ㄥ'], resultZhuyin: 'ㄈㄥ', word: '蜜蜂', hint: '嗡嗡嗡採花蜜', vocabKey: 'bee', distractors: ['ㄍ', 'ㄎ', 'ㄐ'], missingSlot: 0 },
    ],
    rewardDew: 4,
    rewardCoins: 22,
  },

  // === ISLAND 4: Combined Rhymes (星空樂園：結合韻預習) ===
  {
    id: 'i4-combo1',
    islandId: 4,
    mode: 'combo',
    title: 'ㄧ 家族星光',
    subtitle: 'ㄧㄚ、ㄧㄝ、ㄧㄠ、ㄧㄤ',
    blendItems: [
      { parts: ['ㄧ', 'ㄚ'], resultZhuyin: 'ㄧㄚ', word: '鴨子', hint: '呱呱叫愛游泳', vocabKey: 'duck', distractors: ['ㄛ', 'ㄨ', 'ㄣ'], missingSlot: 1 },
      { parts: ['ㄧ', 'ㄝ'], resultZhuyin: 'ㄧㄝˋ', word: '葉子', hint: '長在樹枝上綠綠的', vocabKey: 'leaf', distractors: ['ㄨ', 'ㄩ', 'ㄅ'], missingSlot: 0 },
      { parts: ['ㄧ', 'ㄤ'], resultZhuyin: 'ㄧㄤˊ', word: '太陽', hint: '白天照亮小森林', vocabKey: 'sun', distractors: ['ㄚ', 'ㄞ', 'ㄡ'], missingSlot: 1 },
      { parts: ['ㄧ', 'ㄠ'], resultZhuyin: 'ㄧㄠˊ', word: '搖籃', hint: '輕輕搖呀搖', vocabKey: 'heart', distractors: ['ㄛ', 'ㄜ', 'ㄣ'], missingSlot: 1 },
    ],
    rewardDew: 4,
    rewardCoins: 22,
  },
  {
    id: 'i4-combo2',
    islandId: 4,
    mode: 'combo',
    title: 'ㄨ 家族星光',
    subtitle: 'ㄨㄚ、ㄨㄛ、ㄨㄟ、ㄨㄢ',
    blendItems: [
      { parts: ['ㄨ', 'ㄚ'], resultZhuyin: 'ㄨㄚ', word: '西瓜', hint: '夏天多汁的大水果', vocabKey: 'watermelon', distractors: ['ㄛ', 'ㄝ', 'ㄥ'], missingSlot: 1 },
      { parts: ['ㄨ', 'ㄟ'], resultZhuyin: 'ㄨㄟ', word: '烏龜', hint: '背著殼慢慢走', vocabKey: 'turtle', distractors: ['ㄧ', 'ㄩ', 'ㄇ'], missingSlot: 0 },
      { parts: ['ㄨ', 'ㄛ'], resultZhuyin: 'ㄨㄛ', word: '鳥窩', hint: '小鳥溫暖的家', vocabKey: 'bird', distractors: ['ㄚ', 'ㄞ', 'ㄢ'], missingSlot: 1 },
      { parts: ['ㄨ', 'ㄢ'], resultZhuyin: 'ㄨㄢˇ', word: '小碗', hint: '吃飯用的碗', vocabKey: 'cup', distractors: ['ㄛ', 'ㄠ', 'ㄥ'], missingSlot: 1 },
    ],
    rewardDew: 4,
    rewardCoins: 24,
  },
  {
    id: 'i4-combo3',
    islandId: 4,
    mode: 'combo',
    title: 'ㄩ 家族星光',
    subtitle: 'ㄩㄝ、ㄩㄢ、ㄩㄣ、ㄩㄥ',
    blendItems: [
      { parts: ['ㄩ', 'ㄝ'], resultZhuyin: 'ㄩㄝˋ', word: '月亮', hint: '晚上掛在天空彎彎的', vocabKey: 'sun', distractors: ['ㄚ', 'ㄛ', 'ㄤ'], missingSlot: 1 },
      { parts: ['ㄩ', 'ㄣ'], resultZhuyin: 'ㄩㄣˊ', word: '白雲', hint: '天空軟綿綿像棉花糖', vocabKey: 'balloon', distractors: ['ㄧ', 'ㄨ', 'ㄉ'], missingSlot: 0 },
      { parts: ['ㄩ', 'ㄢ'], resultZhuyin: 'ㄩㄢˊ', word: '花園', hint: '種滿魔法花草的地方', vocabKey: 'leaf', distractors: ['ㄝ', 'ㄠ', 'ㄥ'], missingSlot: 1 },
      { parts: ['ㄩ', 'ㄥ'], resultZhuyin: 'ㄩㄥˇ', word: '游泳', hint: '小魚在水裡游呀游', vocabKey: 'fish', distractors: ['ㄚ', 'ㄟ', 'ㄢ'], missingSlot: 1 },
    ],
    rewardDew: 5,
    rewardCoins: 28,
  },
];

export const ACCESSORIES: AccessoryConfig[] = [
  {
    id: 'flower_crown',
    name: '雛菊小花環',
    description: '森林清晨採摘的奶油小雛菊',
    rarity: 'common',
  },
  {
    id: 'strawberry_beret',
    name: '草莓貝雷帽',
    description: '散發淡淡果香的手作毛呢帽',
    rarity: 'rare',
  },
  {
    id: 'ribbon_bow',
    name: '蜜桃緞帶結',
    description: '溫柔的手工棉布蝴蝶結',
    rarity: 'common',
  },
  {
    id: 'sunflower_clip',
    name: '向日葵髮夾',
    description: '戴上它就像帶著小太陽出門',
    rarity: 'common',
  },
  {
    id: 'star_wand',
    name: '星光魔法棒',
    description: '輕輕一揮會掉出注音小星星',
    rarity: 'rare',
  },
  {
    id: 'leaf_cape',
    name: '橡果小披風',
    description: '森林裡最溫暖的葉子披肩',
    rarity: 'rare',
  },
];

export const COMPANION_INFO = {
  fairy: {
    id: 'fairy' as const,
    name: '露露',
    title: '森林小精靈',
    greeting: '嗨！我們一起去摘注音果子吧！',
    themeColor: '#7FA37C',
  },
  princess: {
    id: 'princess' as const,
    name: '朵朵',
    title: '花園小公主',
    greeting: '午安！今天想幫花園澆水還是去冒險呢？',
    themeColor: '#E3978F',
  },
  mermaid: {
    id: 'mermaid' as const,
    name: '珊珊',
    title: '泡泡小人魚',
    greeting: '咕嚕嚕～聽聽看泡泡裡藏著哪個注音？',
    themeColor: '#76A8B8',
  },
};

export interface SongEntry {
  id: string;
  title: string;
  creator: string;
  description: string;
  youtubeId: string;
  youtubeUrl: string;
}

export const FEATURED_SONG: SongEntry = {
  id: 'beelu',
  title: 'ㄅㄆㄇㄈㄉㄊㄋㄌㄍ（官方 MV）',
  creator: '小黑啤 BEELU',
  description: '輕快有節奏的動畫注音歌，大班孩子一聽就跟著唱！',
  youtubeId: 'TGapwPPxTDY',
  youtubeUrl: 'https://www.youtube.com/watch?v=TGapwPPxTDY',
};
