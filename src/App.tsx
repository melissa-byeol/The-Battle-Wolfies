import React, { useCallback, useEffect, useState } from 'react';
import { OrientationGuard } from './components/OrientationGuard';
import { WoodModal } from './components/WoodUI';
import { WolfIllustration } from './components/WolfIllustration';
import { DAILY_REWARDS, NORMAL_WHISTLE_POOL, SHOP_CATALOG, WOLF_SKINS } from './data/catalog';
import { ALLY_UNIT_ORDER, getUpgradeCost, loadUnitDatabase } from './data/units';
import { audioService } from './services/audio';
import { loadSave, writeSave } from './services/save';
import { TitleScreen } from './screens/TitleScreen';
import { MapScreen } from './screens/MapScreen';
import { CampScreen } from './screens/CampScreen';
import { ShopScreen } from './screens/ShopScreen';
import { BattleScreen } from './screens/BattleScreen';
import type {
  BattleResult,
  GameSettings,
  SaveData,
  ScreenId,
  ShopTab,
  StageConfig,
  UnitDB
} from './types/game';

function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const App: React.FC = () => {
  const [unitDB, setUnitDB] = useState<UnitDB | null>(null);
  const [saveData, setSaveData] = useState<SaveData>(() => loadSave());
  const [screen, setScreen] = useState<ScreenId>('title');
  const [shopTab, setShopTab] = useState<ShopTab>('skins');
  const [activeStage, setActiveStage] = useState<StageConfig | null>(null);
  const [audioEnabled, setAudioEnabled] = useState(() => saveData.settings.musicEnabled);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [modalState, setModalState] = useState<{
    open: boolean;
    title: string;
    content: React.ReactNode;
  }>({ open: false, title: '', content: null });

  const [battleResult, setBattleResult] = useState<BattleResult | null>(null);

  useEffect(() => {
    audioService.applySettings(saveData.settings);
  }, [saveData.settings]);

  useEffect(() => {
    loadUnitDatabase().then(setUnitDB);
    const unlock = () => {
      audioService.unlockOnFirstGesture();
      window.removeEventListener('pointerdown', unlock);
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    return () => window.removeEventListener('pointerdown', unlock);
  }, []);

  const updateSave = useCallback((updater: (prev: SaveData) => SaveData) => {
    setSaveData((prev) => {
      const next = updater(prev);
      writeSave(next);
      return next;
    });
  }, []);

  const handleNavigate = useCallback((nextScreen: ScreenId, nextShopTab?: ShopTab) => {
    audioService.playSfx('click');
    if (nextShopTab) setShopTab(nextShopTab);
    setScreen(nextScreen);
    if (nextScreen === 'camp' || nextScreen === 'shop') {
      audioService.playTrack('outside_the_woodhouse', 1100);
    } else if (nextScreen === 'title' || nextScreen === 'map') {
      audioService.playTrack('menu', 1100);
    }
  }, []);

  const handleToggleAudio = () => {
    const enabled = audioService.toggle();
    setAudioEnabled(enabled);
    updateSave((prev) => ({
      ...prev,
      settings: { ...prev.settings, musicEnabled: enabled }
    }));
  };

  const updateSettings = (patch: Partial<GameSettings>) => {
    updateSave((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch }
    }));
    if (typeof patch.musicEnabled === 'boolean') {
      setAudioEnabled(patch.musicEnabled);
    }
  };

  const canClaimDaily = saveData.lastDailyClaimDate !== getLocalDateKey();

  const handleOpenDaily = () => {
    audioService.playSfx('click');
    if (!canClaimDaily) {
      setModalState({
        open: true,
        title: `Recompensa Diaria (${saveData.dailyStreak}/7)`,
        content: (
          <div className="space-y-2">
            <p className="text-amber-200">Ya reclamaste la recompensa de hoy. ¡Vuelve mañana!</p>
            <div className="grid grid-cols-1 gap-1 text-xs">
              {DAILY_REWARDS.map((r) => (
                <div
                  key={r.day}
                  className={`flex justify-between px-2 py-1 rounded ${
                    r.day === saveData.dailyStreak ? 'bg-emerald-800/70 font-bold' : 'bg-amber-950/60'
                  }`}
                >
                  <span>Día {r.day}</span>
                  <span>
                    +{r.wolfilletes} ◆ · +{r.normalWhistles} Silbato(s)
                  </span>
                </div>
              ))}
            </div>
          </div>
        )
      });
      return;
    }

    const nextDay = saveData.dailyStreak >= DAILY_REWARDS.length ? 1 : saveData.dailyStreak + 1;
    const reward = DAILY_REWARDS[nextDay - 1];
    updateSave((prev) => ({
      ...prev,
      dailyStreak: reward.day,
      lastDailyClaimDate: getLocalDateKey(),
      wolfilletes: prev.wolfilletes + reward.wolfilletes,
      normalWhistles: prev.normalWhistles + reward.normalWhistles
    }));
    audioService.playSfx('upgrade');

    setModalState({
      open: true,
      title: `¡Recompensa Día ${reward.day}/7!`,
      content: (
        <div className="text-center space-y-2">
          <p className="text-lg font-bold text-lime-300">
            +{reward.wolfilletes} Wolfilletes ◆ y +{reward.normalWhistles} Silbato(s)
          </p>
          <p className="text-xs text-amber-200">¡Sigue conectándote cada día para completar la racha!</p>
        </div>
      )
    });
  };

  const handleOpenBestiary = () => {
    if (!unitDB) return;
    audioService.playSfx('click');
    setModalState({
      open: true,
      title: 'Guía de la Manada',
      content: (
        <div className="space-y-2">
          {ALLY_UNIT_ORDER.map((id) => {
            const u = unitDB.allies[id];
            if (!u) return null;
            return (
              <div key={id} className="flex items-center gap-3 p-2 rounded bg-amber-950/60 border border-amber-900">
                <WolfIllustration unitId={id} className="w-10 h-12 shrink-0" />
                <div className="text-xs">
                  <p className="font-bold text-amber-300">{u.name}</p>
                  <p className="text-amber-100/90">{u.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      )
    });
  };

  const handleUpgradeUnit = (unitId: string) => {
    const lv = saveData.unitLevels[unitId] ?? 1;
    if (lv >= 10) return;
    const cost = getUpgradeCost(lv);
    if (saveData.wolfichas < cost) return;
    audioService.playSfx('upgrade');
    updateSave((prev) => ({
      ...prev,
      wolfichas: prev.wolfichas - cost,
      unitLevels: { ...prev.unitLevels, [unitId]: lv + 1 }
    }));
  };

  const handleToggleLoadout = (unitId: string) => {
    audioService.playSfx('click');
    updateSave((prev) => {
      const exists = prev.loadout.includes(unitId);
      if (exists) {
        if (prev.loadout.length <= 1) return prev;
        return { ...prev, loadout: prev.loadout.filter((id) => id !== unitId) };
      }
      if (prev.loadout.length >= prev.maxLoadoutSlots) return prev;
      return { ...prev, loadout: [...prev.loadout, unitId] };
    });
  };

  const handleUnlockUnit = (unitId: string) => {
    if (!unitDB) return;
    const unit = unitDB.allies[unitId];
    if (!unit?.unlockRequirement) return;
    const currency = unit.unlockRequirement.currency ?? 'wolfichas';
    const cost = unit.unlockRequirement.cost;

    if (currency === 'wolfilletes' && saveData.wolfilletes < cost) return;
    if (currency === 'wolfichas' && saveData.wolfichas < cost) return;

    audioService.playSfx('upgrade');
    updateSave((prev) => {
      const nextUnlocked = [...new Set([...prev.unlockedAllies, unitId])];
      const nextLoadout = prev.loadout.includes(unitId)
        ? prev.loadout
        : prev.loadout.length < prev.maxLoadoutSlots
          ? [...prev.loadout, unitId]
          : [...prev.loadout.slice(0, prev.maxLoadoutSlots - 1), unitId];
      return {
        ...prev,
        wolfichas: currency === 'wolfichas' ? prev.wolfichas - cost : prev.wolfichas,
        wolfilletes: currency === 'wolfilletes' ? prev.wolfilletes - cost : prev.wolfilletes,
        unlockedAllies: nextUnlocked,
        loadout: nextLoadout
      };
    });
  };

  const handleUpgradeStatue = () => {
    const lvl = saveData.shopUpgrades.statueArmorLevel ?? 0;
    const max = SHOP_CATALOG.statueArmor.maxLevel ?? 5;
    const cost = SHOP_CATALOG.statueArmor.getCost!(lvl);
    if (lvl >= max || saveData.wolfichas < cost) return;
    audioService.playSfx('upgrade');
    updateSave((prev) => ({
      ...prev,
      wolfichas: prev.wolfichas - cost,
      shopUpgrades: { ...prev.shopUpgrades, statueArmorLevel: lvl + 1 }
    }));
  };

  const handleBuyUpgrade = (upgradeId: string) => {
    const item = SHOP_CATALOG[upgradeId];
    if (!item) return;

    updateSave((prev) => {
      const upg = { ...prev.shopUpgrades };
      let cost = item.cost ?? 0;

      if (upgradeId === 'strongerGenerator') {
        if (upg.strongerGeneratorLevel >= (item.maxLevel ?? 5)) return prev;
        cost = item.getCost!(upg.strongerGeneratorLevel);
        if (prev.wolfichas < cost) return prev;
        upg.strongerGeneratorLevel += 1;
        return { ...prev, wolfichas: prev.wolfichas - cost, shopUpgrades: upg };
      }
      if (upgradeId === 'bagCapacity') {
        if (upg.bagCapacityLevel >= (item.maxLevel ?? 5)) return prev;
        cost = item.getCost!(upg.bagCapacityLevel);
        if (prev.wolfichas < cost) return prev;
        upg.bagCapacityLevel += 1;
        return { ...prev, wolfichas: prev.wolfichas - cost, shopUpgrades: upg };
      }
      if (upgradeId === 'budgetBoost') {
        if (upg.budgetBoostLevel >= (item.maxLevel ?? 5)) return prev;
        cost = item.getCost!(upg.budgetBoostLevel);
        if (prev.wolfichas < cost) return prev;
        upg.budgetBoostLevel += 1;
        audioService.playSfx('upgrade');
        return { ...prev, wolfichas: prev.wolfichas - cost, shopUpgrades: upg };
      }
      if (upgradeId === 'extraMiners') {
        if ((upg.extraMinersLevel ?? 0) >= (item.maxLevel ?? 2)) return prev;
        cost = item.getCost!(upg.extraMinersLevel ?? 0);
        if (prev.wolfichas < cost) return prev;
        upg.extraMinersLevel = (upg.extraMinersLevel ?? 0) + 1;
        audioService.playSfx('upgrade');
        return { ...prev, wolfichas: prev.wolfichas - cost, shopUpgrades: upg };
      }
      if (upgradeId === 'statueArmor') {
        if (upg.statueArmorLevel >= (item.maxLevel ?? 5)) return prev;
        cost = item.getCost!(upg.statueArmorLevel);
        if (prev.wolfichas < cost) return prev;
        upg.statueArmorLevel += 1;
        return { ...prev, wolfichas: prev.wolfichas - cost, shopUpgrades: upg };
      }

      if (prev.wolfilletes < cost) return prev;
      if (upgradeId === 'ballistaTower' && !upg.ballistaTower) upg.ballistaTower = true;
      else if (upgradeId === 'hammerTower' && !upg.hammerTower) upg.hammerTower = true;
      else if (upgradeId === 'investorGenerator' && !upg.investorGenerator) upg.investorGenerator = true;
      else if (upgradeId === 'nextGenGenerator' && !upg.nextGenGenerator) upg.nextGenGenerator = true;
      else return prev;

      audioService.playSfx('upgrade');
      return { ...prev, wolfilletes: prev.wolfilletes - cost, shopUpgrades: upg };
    });
  };

  const handleBuyOrEquipSkin = (unitId: string, skinId: string) => {
    const skin = WOLF_SKINS.find((s) => s.id === skinId);
    if (!skin) return;
    const unlocked = saveData.unlockedSkins[unitId] ?? ['classic'];

    if (unlocked.includes(skinId)) {
      audioService.playSfx('click');
      updateSave((prev) => ({
        ...prev,
        equippedSkins: { ...prev.equippedSkins, [unitId]: skinId }
      }));
      return;
    }

    if (saveData.wolfilletes < skin.costWolfilletes) return;
    audioService.playSfx('upgrade');
    updateSave((prev) => ({
      ...prev,
      wolfilletes: prev.wolfilletes - skin.costWolfilletes,
      unlockedSkins: {
        ...prev.unlockedSkins,
        [unitId]: [...new Set([...(prev.unlockedSkins[unitId] ?? ['classic']), skinId])]
      },
      equippedSkins: { ...prev.equippedSkins, [unitId]: skinId }
    }));
  };

  const handleUseWhistle = () => {
    if (!unitDB || saveData.normalWhistles <= 0) return;
    const totalWeight = NORMAL_WHISTLE_POOL.reduce((acc, e) => acc + e.weight, 0);
    let roll = Math.random() * totalWeight;
    let wonId = NORMAL_WHISTLE_POOL[0].unitId;
    for (const entry of NORMAL_WHISTLE_POOL) {
      roll -= entry.weight;
      if (roll <= 0) {
        wonId = entry.unitId;
        break;
      }
    }

    const wonUnit = unitDB.allies[wonId];
    const alreadyOwned = saveData.unlockedAllies.includes(wonId);
    audioService.playSfx('upgrade');

    updateSave((prev) => {
      const nextLoadout =
        !alreadyOwned && !prev.loadout.includes(wonId)
          ? prev.loadout.length < prev.maxLoadoutSlots
            ? [...prev.loadout, wonId]
            : [...prev.loadout.slice(0, prev.maxLoadoutSlots - 1), wonId]
          : prev.loadout;
      return {
        ...prev,
        normalWhistles: prev.normalWhistles - 1,
        wolfichas: alreadyOwned ? prev.wolfichas + 300 : prev.wolfichas,
        unlockedAllies: [...new Set([...prev.unlockedAllies, wonId])],
        loadout: nextLoadout
      };
    });

    setModalState({
      open: true,
      title: '¡Invocación con Silbato!',
      content: (
        <div className="flex flex-col items-center text-center gap-2">
          <WolfIllustration unitId={wonId} className="w-24 h-28" />
          <h4 className="font-display font-black text-xl text-amber-300">{wonUnit?.name}</h4>
          <p className="text-xs text-amber-100">
            {alreadyOwned
              ? 'Ya tenías este lobo, recibiste +300 Wolfichas ¢ de bono.'
              : '¡Nuevo lobo desbloqueado y listo para equipar en el Campamento!'}
          </p>
        </div>
      )
    });
  };

  const handleStartStage = (stage: StageConfig) => {
    audioService.playSfx('click');
    setBattleResult(null);
    setActiveStage(stage);
    setScreen('battle');
    const battleTrack =
      stage.trackKey ?? (stage.stage >= 8 ? 'hardstage' : 'menu');
    audioService.playTrack(battleTrack, 1200);
  };

  const handleFinishBattle = useCallback(
    (result: BattleResult) => {
      const stageKey = `${result.stage.chapter}-${result.stage.stage}`;
      const rewardsText: string[] = [];

      if (result.victory) {
        const firstClear = !saveData.clearedStages.includes(stageKey);
        const coins = firstClear ? result.stage.rewardCoins : result.stage.replayCoins;
        rewardsText.push(`+${coins} Wolfichas ¢`);

        updateSave((prev) => {
          const nextCleared = [...new Set([...prev.clearedStages, stageKey])];
          let nextWhistles = prev.normalWhistles;
          let nextBills = prev.wolfilletes;
          let nextSlots = prev.maxLoadoutSlots;
          const nextUnlocked = [...prev.unlockedAllies];

          if (firstClear && result.stage.firstClearExtras) {
            if (result.stage.firstClearExtras.normalWhistles) {
              nextWhistles += result.stage.firstClearExtras.normalWhistles;
              rewardsText.push(`+${result.stage.firstClearExtras.normalWhistles} Silbato(s)`);
            }
            if (result.stage.firstClearExtras.wolfilletes) {
              nextBills += result.stage.firstClearExtras.wolfilletes;
              rewardsText.push(`+${result.stage.firstClearExtras.wolfilletes} Wolfilletes ◆`);
            }
            if (result.stage.firstClearExtras.unlockFifthSlot) {
              nextSlots = 7;
              rewardsText.push('¡Equipo de Manada completo (7 espacios) listo!');
            }
          }

          if (firstClear && result.stage.unlockReward && !nextUnlocked.includes(result.stage.unlockReward)) {
            nextUnlocked.push(result.stage.unlockReward);
            rewardsText.push(`¡${unitDB?.allies[result.stage.unlockReward]?.name ?? result.stage.unlockReward} desbloqueado!`);
          }

          return {
            ...prev,
            wolfichas: prev.wolfichas + coins,
            normalWhistles: nextWhistles,
            wolfilletes: nextBills,
            maxLoadoutSlots: nextSlots,
            unlockedAllies: nextUnlocked,
            clearedStages: nextCleared
          };
        });
      }

      setBattleResult({ ...result, rewardsText });
    },
    [saveData.clearedStages, unitDB, updateSave]
  );

  if (!unitDB) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#120b05] text-amber-200 font-display text-xl">
        Reuniendo a la manada...
      </div>
    );
  }

  return (
    <OrientationGuard>
      {screen === 'title' && (
        <TitleScreen
          onNavigate={handleNavigate}
          onOpenDaily={handleOpenDaily}
          onOpenBestiary={handleOpenBestiary}
          onOpenSettings={() => {
            audioService.playSfx('click');
            setSettingsOpen(true);
          }}
          audioEnabled={audioEnabled}
          onToggleAudio={handleToggleAudio}
          canClaimDaily={canClaimDaily}
          clearedCount={saveData.clearedStages.length}
        />
      )}

      {screen === 'map' && (
        <MapScreen
          saveData={saveData}
          onNavigate={handleNavigate}
          onStartStage={handleStartStage}
        />
      )}

      {screen === 'camp' && (
        <CampScreen
          saveData={saveData}
          unitDB={unitDB}
          onNavigate={handleNavigate}
          onUpgradeUnit={handleUpgradeUnit}
          onToggleLoadout={handleToggleLoadout}
          onUnlockUnit={handleUnlockUnit}
          onUpgradeStatue={handleUpgradeStatue}
        />
      )}

      {screen === 'shop' && (
        <ShopScreen
          saveData={saveData}
          unitDB={unitDB}
          initialTab={shopTab}
          onNavigate={handleNavigate}
          onBuyUpgrade={handleBuyUpgrade}
          onBuyOrEquipSkin={handleBuyOrEquipSkin}
          onUseWhistle={handleUseWhistle}
          onExchangeCurrency={(pack) => {
            updateSave((prev) => {
              if (pack === 'coins_small' && prev.wolfilletes >= 20) {
                audioService.playSfx('upgrade');
                return { ...prev, wolfilletes: prev.wolfilletes - 20, wolfichas: prev.wolfichas + 600 };
              }
              if (pack === 'coins_large' && prev.wolfilletes >= 60) {
                audioService.playSfx('upgrade');
                return { ...prev, wolfilletes: prev.wolfilletes - 60, wolfichas: prev.wolfichas + 2000 };
              }
              if (pack === 'whistles' && prev.wolfilletes >= 35) {
                audioService.playSfx('upgrade');
                return { ...prev, wolfilletes: prev.wolfilletes - 35, normalWhistles: prev.normalWhistles + 1 };
              }
              return prev;
            });
          }}
        />
      )}

      {screen === 'battle' && activeStage && (
        <BattleScreen
          stage={activeStage}
          unitDB={unitDB}
          saveData={saveData}
          onFinishBattle={handleFinishBattle}
          onOpenSettings={() => {
            audioService.playSfx('click');
            setSettingsOpen(true);
          }}
          onRetreat={() => {
            setBattleResult(null);
            handleNavigate('map');
          }}
        />
      )}

      {/* Modal general */}
      <WoodModal
        open={modalState.open}
        title={modalState.title}
        onClose={() => setModalState((m) => ({ ...m, open: false }))}
      >
        {modalState.content}
      </WoodModal>

      {/* Modal de Ajustes (Música, SFX y Calidad Gráfica / RTX) */}
      <WoodModal
        open={settingsOpen}
        title="Ajustes del Juego"
        onClose={() => setSettingsOpen(false)}
      >
        <div className="space-y-4">
          <div className="bg-amber-950/60 border border-amber-800 rounded-lg p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-200">Música (OST)</span>
              <button
                type="button"
                onClick={() => updateSettings({ musicEnabled: !saveData.settings.musicEnabled })}
                className={`px-3 py-1 rounded-md text-xs font-black cursor-pointer ${
                  saveData.settings.musicEnabled ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-300'
                }`}
              >
                {saveData.settings.musicEnabled ? 'ACTIVADA' : 'DESACTIVADA'}
              </button>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-amber-300 w-16">Volumen</span>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(saveData.settings.musicVolume * 100)}
                onChange={(e) => updateSettings({ musicVolume: Number(e.target.value) / 100 })}
                className="flex-1 accent-amber-400 cursor-pointer"
              />
              <span className="text-xs font-bold w-10 text-right">
                {Math.round(saveData.settings.musicVolume * 100)}%
              </span>
            </div>
          </div>

          <div className="bg-amber-950/60 border border-amber-800 rounded-lg p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-200">Efectos de Sonido (SFX)</span>
              <button
                type="button"
                onClick={() => updateSettings({ sfxEnabled: !saveData.settings.sfxEnabled })}
                className={`px-3 py-1 rounded-md text-xs font-black cursor-pointer ${
                  saveData.settings.sfxEnabled ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-300'
                }`}
              >
                {saveData.settings.sfxEnabled ? 'ACTIVADOS' : 'DESACTIVADOS'}
              </button>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-amber-300 w-16">Volumen</span>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(saveData.settings.sfxVolume * 100)}
                onChange={(e) => updateSettings({ sfxVolume: Number(e.target.value) / 100 })}
                className="flex-1 accent-amber-400 cursor-pointer"
              />
              <span className="text-xs font-bold w-10 text-right">
                {Math.round(saveData.settings.sfxVolume * 100)}%
              </span>
            </div>
          </div>

          <div className="bg-amber-950/60 border border-amber-800 rounded-lg p-3 flex items-center justify-between">
            <div>
              <p className="font-bold text-amber-200">Calidad Gráfica</p>
              <p className="text-[11px] text-amber-300/90">
                Iluminación volumétrica, sombras direccionales y brillos activos.
              </p>
            </div>
            <span className="px-3 py-1 rounded-lg text-xs font-black bg-gradient-to-b from-cyan-500 to-blue-700 border border-cyan-200 text-white shadow-[0_0_12px_rgba(34,211,238,0.5)]">
              ULTRA
            </span>
          </div>
        </div>
      </WoodModal>

      {/* Modal de resultado de batalla */}
      <WoodModal
        open={Boolean(battleResult)}
        title={battleResult?.victory ? '¡VICTORIA DE LA MANADA!' : 'DERROTA'}
        onClose={() => {
          setBattleResult(null);
          handleNavigate('map');
        }}
      >
        {battleResult && (
          <div className="space-y-3 text-center">
            <p className="text-amber-100">
              {battleResult.victory
                ? `Conquistaste ${battleResult.stage.name} en ${battleResult.durationSeconds}s.`
                : 'Tu estatua fue derribada. ¡Mejora tus lobos en el Campamento e inténtalo de nuevo!'}
            </p>
            {battleResult.rewardsText.length > 0 && (
              <div className="bg-amber-950/70 border border-amber-800 rounded-lg p-2.5 space-y-1">
                {battleResult.rewardsText.map((txt, i) => (
                  <p key={i} className="text-lime-300 font-bold text-sm">
                    {txt}
                  </p>
                ))}
              </div>
            )}
            <div className="flex justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setBattleResult(null);
                  handleNavigate('camp');
                }}
                className="glossy-btn glossy-blue rounded-xl px-4 py-2 text-white font-black text-sm cursor-pointer"
              >
                Ir al Campamento
              </button>
              <button
                type="button"
                onClick={() => {
                  setBattleResult(null);
                  handleNavigate('map');
                }}
                className="glossy-btn glossy-green rounded-xl px-5 py-2 text-white font-black text-sm cursor-pointer"
              >
                Continuar
              </button>
            </div>
          </div>
        )}
      </WoodModal>
    </OrientationGuard>
  );
};

export default App;
