import type { GameSettings, SaveData, ShopUpgradesState } from '../types/game';

const SAVE_KEY = 'battle_wolfies_save_v7';

export const defaultSettings = (): GameSettings => ({
  musicEnabled: true,
  musicVolume: 0.45,
  sfxEnabled: true,
  sfxVolume: 0.75,
  graphicsQuality: 'rtx'
});

export const defaultShopUpgrades = (): ShopUpgradesState => ({
  strongerGeneratorLevel: 0,
  bagCapacityLevel: 0,
  budgetBoostLevel: 0,
  extraMinersLevel: 0,
  ballistaTower: false,
  investorGenerator: false,
  hammerTower: false,
  nextGenGenerator: false,
  statueArmorLevel: 0
});

export const defaultSave = (): SaveData => ({
  wolfichas: 350,
  normalWhistles: 1,
  wolfilletes: 25,
  maxLoadoutSlots: 7,
  unlockedAllies: ['lobito', 'lobito_obrero'],
  loadout: ['lobito', 'lobito_obrero'],
  unitLevels: {
    lobito: 1,
    lobito_obrero: 1,
    lobito_espadachin: 1,
    lobito_resortero: 1,
    lobito_bateador: 1,
    lobito_vagabundo: 1,
    lobito_primitivo: 1,
    lobita_daga_agil: 1,
    lobito_katana: 1,
    lobito_dodgeball: 1,
    lobo_alfa_guardian: 1
  },
  unlockedSkins: {
    lobito: ['classic']
  },
  equippedSkins: {},
  shopUpgrades: defaultShopUpgrades(),
  clearedStages: [],
  dailyStreak: 0,
  lastDailyClaimDate: null,
  settings: defaultSettings()
});

export function loadSave(): SaveData {
  const defaults = defaultSave();
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    const unlocked = [...new Set(['lobito', 'lobito_obrero', ...(Array.isArray(parsed.unlockedAllies) ? parsed.unlockedAllies : [])])];
    const rawLoadout = Array.isArray(parsed.loadout) && parsed.loadout.length > 0 ? parsed.loadout : defaults.loadout;
    let validLoadout = [...new Set(rawLoadout.filter((id) => unlocked.includes(id)))].slice(0, 7);
    if (parsed.maxLoadoutSlots !== 7) {
      for (const id of unlocked) {
        if (validLoadout.length >= 7) break;
        if (!validLoadout.includes(id)) validLoadout.push(id);
      }
    }
    return {
      ...defaults,
      ...parsed,
      maxLoadoutSlots: 7,
      unlockedAllies: unlocked,
      loadout: validLoadout.length > 0 ? validLoadout : ['lobito', 'lobito_obrero'],
      clearedStages: Array.isArray(parsed.clearedStages) ? parsed.clearedStages : defaults.clearedStages,
      unitLevels: { ...defaults.unitLevels, ...(parsed.unitLevels ?? {}) },
      unlockedSkins: { ...defaults.unlockedSkins, ...(parsed.unlockedSkins ?? {}) },
      equippedSkins: { ...defaults.equippedSkins, ...(parsed.equippedSkins ?? {}) },
      shopUpgrades: { ...defaults.shopUpgrades, ...(parsed.shopUpgrades ?? {}) },
      settings: { ...defaults.settings, ...(parsed.settings ?? {}), graphicsQuality: 'rtx' },
      dailyStreak:
        Number.isInteger(parsed.dailyStreak) && (parsed.dailyStreak as number) >= 0 && (parsed.dailyStreak as number) <= 7
          ? (parsed.dailyStreak as number)
          : defaults.dailyStreak,
      lastDailyClaimDate: parsed.lastDailyClaimDate || null
    };
  } catch {
    return defaults;
  }
}

export function writeSave(data: SaveData): boolean {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
