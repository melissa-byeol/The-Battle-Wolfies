const WolfiesSave = (() => {
  const SAVE_KEY = 'battle_wolfies_save_v7';

  const defaultShopUpgrades = () => ({
    strongerGeneratorLevel: 0,
    bagCapacityLevel: 0,
    budgetBoostLevel: 0,
    ballistaTower: false,
    investorGenerator: false,
    hammerTower: false,
    nextGenGenerator: false
  });

  const defaultSave = () => ({
    wolfichas: 200,
    normalWhistles: 0,
    wolfilletes: 0,
    maxLoadoutSlots: 4,
    unlockedAllies: ['lobito'],
    loadout: ['lobito'],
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
      lobito_dodgeball: 1
    },
    shopUpgrades: defaultShopUpgrades(),
    clearedStages: [],
    dailyStreak: 0,
    lastDailyClaimDate: null
  });

  function loadSave() {
    const defaults = defaultSave();
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      const unlocked = Array.isArray(parsed.unlockedAllies) ? parsed.unlockedAllies : [];
      return {
        ...defaults,
        ...parsed,
        maxLoadoutSlots: parsed.maxLoadoutSlots === 5 ? 5 : defaults.maxLoadoutSlots,
        unlockedAllies: [...new Set(['lobito', ...unlocked])],
        loadout: Array.isArray(parsed.loadout) ? parsed.loadout : defaults.loadout,
        clearedStages: Array.isArray(parsed.clearedStages) ? parsed.clearedStages : defaults.clearedStages,
        unitLevels: { ...defaults.unitLevels, ...parsed.unitLevels },
        shopUpgrades: { ...defaults.shopUpgrades, ...parsed.shopUpgrades },
        dailyStreak: Number.isInteger(parsed.dailyStreak) && parsed.dailyStreak >= 0 && parsed.dailyStreak <= 7
          ? parsed.dailyStreak
          : defaults.dailyStreak,
        lastDailyClaimDate: parsed.lastDailyClaimDate || null
      };
    } catch {
      return defaults;
    }
  }

  function writeSave(data) {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
      return true;
    } catch {
      return false;
    }
  }

  return { defaultSave, loadSave, writeSave };
})();
