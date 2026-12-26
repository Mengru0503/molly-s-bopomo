import { SaveState } from '../types';

const STORAGE_KEY = 'bopomofo_forest_save_v1';

function getTodayStr(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export const DEFAULT_SAVE: SaveState = {
  companion: 'fairy',
  companionLevel: 1,
  companionExp: 0,
  sunDew: 3, // Start with 3 dewdrops so the user can test watering right away!
  starCoins: 20, // Start with 20 coins so the user can test Gacha right away!
  plantStage: 0,
  completedStages: [],
  ownedAccessories: [],
  equippedAccessory: null,
  totalMinutesToday: 0,
  lastPlayDate: getTodayStr(),
};

export function loadSave(): SaveState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SAVE, lastPlayDate: getTodayStr() };
    const parsed = JSON.parse(raw) as Partial<SaveState>;
    const today = getTodayStr();
    const isSameDay = parsed.lastPlayDate === today;
    return {
      ...DEFAULT_SAVE,
      ...parsed,
      totalMinutesToday: isSameDay ? parsed.totalMinutesToday ?? 0 : 0,
      lastPlayDate: today,
    };
  } catch {
    return { ...DEFAULT_SAVE, lastPlayDate: getTodayStr() };
  }
}

export function persistSave(state: SaveState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}
