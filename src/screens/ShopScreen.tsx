import React, { useState } from 'react';
import {
  Check,
  Crosshair,
  Hammer,
  Pickaxe,
  Shield,
  ShoppingBag,
  Sparkles,
  Star,
  Users,
  Zap
} from 'lucide-react';
import type { SaveData, ScreenId, ShopTab, UnitDB } from '../types/game';
import { ALLY_UNIT_ORDER } from '../data/units';
import { SHOP_CATALOG, WOLF_SKINS } from '../data/catalog';
import { WolfIllustration } from '../components/WolfIllustration';
import { CurrencyBadge, WoodBackButton } from '../components/WoodUI';

interface ShopScreenProps {
  saveData: SaveData;
  unitDB: UnitDB;
  initialTab?: ShopTab;
  onNavigate: (screen: ScreenId) => void;
  onBuyUpgrade: (upgradeId: string) => void;
  onBuyOrEquipSkin: (unitId: string, skinId: string) => void;
  onUseWhistle: () => void;
  onExchangeCurrency: (pack: 'coins_small' | 'coins_large' | 'whistles') => void;
}

const UPGRADE_ICONS: Record<string, { icon: React.ReactNode; bg: string }> = {
  strongerGenerator: { icon: <Pickaxe className="w-5 h-5 text-amber-200" />, bg: 'bg-amber-700' },
  bagCapacity: { icon: <ShoppingBag className="w-5 h-5 text-yellow-200" />, bg: 'bg-yellow-700' },
  budgetBoost: { icon: <Zap className="w-5 h-5 text-sky-200" />, bg: 'bg-sky-700' },
  extraMiners: { icon: <Users className="w-5 h-5 text-lime-200" />, bg: 'bg-emerald-700' },
  statueArmor: { icon: <Shield className="w-5 h-5 text-cyan-200" />, bg: 'bg-cyan-700' },
  ballistaTower: { icon: <Crosshair className="w-5 h-5 text-orange-200" />, bg: 'bg-orange-700' },
  hammerTower: { icon: <Hammer className="w-5 h-5 text-red-200" />, bg: 'bg-rose-800' },
  investorGenerator: { icon: <Sparkles className="w-5 h-5 text-purple-200" />, bg: 'bg-purple-700' },
  nextGenGenerator: { icon: <Zap className="w-5 h-5 text-indigo-200" />, bg: 'bg-indigo-700' }
};

export const ShopScreen: React.FC<ShopScreenProps> = ({
  saveData,
  unitDB,
  initialTab = 'shop',
  onNavigate,
  onBuyUpgrade,
  onBuyOrEquipSkin,
  onUseWhistle,
  onExchangeCurrency
}) => {
  const [activeTab, setActiveTab] = useState<ShopTab>(initialTab);
  const [selectedUnitId, setSelectedUnitId] = useState<string>('lobito');
  const [selectedSkinId, setSelectedSkinId] = useState<string>(
    saveData.equippedSkins['lobito'] ?? 'classic'
  );
  const [selectedUpgradeId, setSelectedUpgradeId] = useState<string>('strongerGenerator');

  const selectedUnit = unitDB.allies[selectedUnitId];
  const selectedSkin = WOLF_SKINS.find((s) => s.id === selectedSkinId) ?? WOLF_SKINS[0];
  const unlockedSkinsForUnit = saveData.unlockedSkins[selectedUnitId] ?? ['classic'];
  const equippedSkinForUnit = saveData.equippedSkins[selectedUnitId] ?? 'classic';
  const isSkinUnlocked = unlockedSkinsForUnit.includes(selectedSkin.id);
  const isSkinEquipped = equippedSkinForUnit === selectedSkin.id;

  const shopItems = Object.values(SHOP_CATALOG);
  const selectedUpgrade = SHOP_CATALOG[selectedUpgradeId] ?? shopItems[0];

  const getUpgradeLevel = (id: string) => {
    if (id === 'strongerGenerator') return saveData.shopUpgrades.strongerGeneratorLevel;
    if (id === 'bagCapacity') return saveData.shopUpgrades.bagCapacityLevel;
    if (id === 'budgetBoost') return saveData.shopUpgrades.budgetBoostLevel;
    if (id === 'extraMiners') return saveData.shopUpgrades.extraMinersLevel ?? 0;
    if (id === 'statueArmor') return saveData.shopUpgrades.statueArmorLevel;
    return 0;
  };

  const isUpgradeOwned = (id: string) => {
    if (id === 'ballistaTower') return saveData.shopUpgrades.ballistaTower;
    if (id === 'hammerTower') return saveData.shopUpgrades.hammerTower;
    if (id === 'investorGenerator') return saveData.shopUpgrades.investorGenerator;
    if (id === 'nextGenGenerator') return saveData.shopUpgrades.nextGenGenerator;
    return false;
  };

  const renderUpgradeBuyButton = (item: typeof selectedUpgrade) => {
    const maxLvl = item.maxLevel;
    const lvl = getUpgradeLevel(item.id);
    const owned = !maxLvl && isUpgradeOwned(item.id);
    const maxed = Boolean(maxLvl && lvl >= maxLvl);
    const cost = item.getCost ? item.getCost(lvl) : item.cost ?? 0;
    const balance = item.currency === 'wolfilletes' ? saveData.wolfilletes : saveData.wolfichas;

    return (
      <button
        type="button"
        disabled={owned || maxed || balance < cost}
        onClick={() => onBuyUpgrade(item.id)}
        className="glossy-btn glossy-green rounded-lg px-4 py-1.5 text-white font-black text-xs sm:text-sm cursor-pointer disabled:opacity-50"
      >
        {owned
          ? '✓ Adquirido'
          : maxed
            ? 'NIVEL MÁX'
            : `Comprar (${cost} ${item.currency === 'wolfilletes' ? '◆' : '¢'})`}
      </button>
    );
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#2f78de] via-[#6eadf8] to-[#c4e3ff]">
      {/* Nubes esponjosas animadas */}
      <svg viewBox="0 0 180 70" className="absolute top-[7%] left-0 w-36 animate-cloud-slow opacity-90 pointer-events-none" style={{ animationDelay: '-10s' }}>
        <ellipse cx="90" cy="48" rx="70" ry="16" fill="rgba(255,255,255,0.88)" />
        <circle cx="52" cy="40" r="22" fill="rgba(255,255,255,0.92)" />
        <circle cx="88" cy="28" r="27" fill="#ffffff" />
        <circle cx="125" cy="39" r="21" fill="rgba(255,255,255,0.92)" />
      </svg>
      <svg viewBox="0 0 180 70" className="absolute top-[15%] left-0 w-28 animate-cloud-med opacity-80 pointer-events-none" style={{ animationDelay: '-25s' }}>
        <ellipse cx="90" cy="48" rx="70" ry="16" fill="rgba(255,255,255,0.88)" />
        <circle cx="52" cy="40" r="22" fill="rgba(255,255,255,0.92)" />
        <circle cx="88" cy="28" r="27" fill="#ffffff" />
        <circle cx="125" cy="39" r="21" fill="rgba(255,255,255,0.92)" />
      </svg>

      {/* Cerros + Bosque de pinos detrás */}
      <svg viewBox="0 0 1200 220" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[62%] w-full h-[24%] pointer-events-none">
        <path d="M0,220 L0,130 L160,45 L330,135 L520,35 L730,130 L920,50 L1100,125 L1200,85 L1200,220 Z" fill="#1b5e3a" opacity="0.55" />
        <path d="M0,220 L0,145 Q240,65 500,135 Q780,55 1060,130 L1200,110 L1200,220 Z" fill="#15803d" opacity="0.85" />
        {[120, 260, 440, 680, 910, 1070].map((px, i) => (
          <g key={i} transform={`translate(${px}, 168) scale(0.8)`}>
            <polygon points="-22,0 0,-42 22,0" fill="#0d4a26" />
            <polygon points="-16,-22 0,-62 16,-22" fill="#14532d" />
          </g>
        ))}
      </svg>

      {/* Pradera del Mercado del Bosque */}
      <div className="absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-b from-[#15a329] via-[#0e821c] to-[#085210] rounded-t-[60%_22%] border-t-4 border-[#064a0e]" />

      {/* Banderines festivos de mercado arriba a los lados */}
      <div className="hidden md:flex absolute top-14 left-6 gap-2 pointer-events-none opacity-90">
        {['bg-amber-400', 'bg-red-500', 'bg-sky-400', 'bg-amber-400'].map((c, i) => (
          <span key={i} className={`w-4 h-5 ${c} rounded-b-full border border-slate-900 shadow`} />
        ))}
      </div>
      <div className="hidden md:flex absolute top-14 right-6 gap-2 pointer-events-none opacity-90">
        {['bg-amber-400', 'bg-sky-400', 'bg-red-500', 'bg-amber-400'].map((c, i) => (
          <span key={i} className={`w-4 h-5 ${c} rounded-b-full border border-slate-900 shadow`} />
        ))}
      </div>

      {/* Barra superior: Volver + 4 Pestañas + Divisas */}
      <div className="relative z-20 flex items-center justify-between px-3 sm:px-6 pt-2.5 gap-2">
        <WoodBackButton onClick={() => onNavigate('camp')} label="Volver al Campamento" />

        <div className="wood-panel rounded-lg p-1 flex items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={() => setActiveTab('shop')}
            className={`glossy-btn glossy-orange rounded px-2.5 sm:px-4 py-1 font-display font-black text-xs sm:text-base text-white text-outline-sm cursor-pointer ${
              activeTab === 'shop' ? 'ring-2 ring-white scale-105' : 'opacity-85'
            }`}
          >
            TIENDA
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('skins')}
            className={`glossy-btn glossy-yellow rounded px-2.5 sm:px-4 py-1 font-display font-black text-xs sm:text-base text-amber-50 text-outline-sm cursor-pointer ${
              activeTab === 'skins' ? 'ring-2 ring-white scale-105' : 'opacity-85'
            }`}
          >
            ASPECTOS
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('chests')}
            className={`glossy-btn glossy-green rounded px-2.5 sm:px-4 py-1 font-display font-black text-xs sm:text-base text-white text-outline-sm cursor-pointer ${
              activeTab === 'chests' ? 'ring-2 ring-white scale-105' : 'opacity-85'
            }`}
          >
            SILBATOS
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('gems')}
            className={`glossy-btn glossy-purple rounded px-2.5 sm:px-4 py-1 font-display font-black text-xs sm:text-base text-white text-outline-sm cursor-pointer ${
              activeTab === 'gems' ? 'ring-2 ring-white scale-105' : 'opacity-85'
            }`}
          >
            DIVISAS
          </button>
        </div>

        <CurrencyBadge
          wolfichas={saveData.wolfichas}
          wolfilletes={saveData.wolfilletes}
          normalWhistles={saveData.normalWhistles}
        />
      </div>

      {/* Fila de lobos sobre la colina */}
      <div className="relative z-10 flex items-end justify-center gap-2 sm:gap-5 px-4 mt-1 h-[24%]">
        {ALLY_UNIT_ORDER.slice(0, 8).map((id) => {
          const isSelected = selectedUnitId === id;
          const skinId = saveData.equippedSkins[id] ?? 'classic';
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                setSelectedUnitId(id);
                setSelectedSkinId(saveData.equippedSkins[id] ?? 'classic');
              }}
              className="relative flex flex-col items-center cursor-pointer transition hover:scale-105"
            >
              <WolfIllustration
                unitId={id}
                skinId={skinId}
                className="w-11 h-13 sm:w-15 sm:h-18 drop-shadow-[0_6px_6px_rgba(0,0,0,0.4)]"
              />
              {isSelected && (
                <Star className="w-5 h-5 text-yellow-300 fill-yellow-300 -mt-2 drop-shadow-[0_0_8px_#fde047]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Zona inferior: Panel del Mercado del Bosque (Sin huecos vacíos!) + Tarjeta Silbatos */}
      <div className="relative z-20 flex items-stretch justify-center gap-3 px-4 sm:px-8 pb-3 h-[58%]">
        <div className="wood-panel-dark rounded-xl flex-1 max-w-4xl p-3 flex flex-col justify-between overflow-hidden">
          {activeTab === 'shop' && selectedUpgrade && (
            <div className="grid grid-cols-12 gap-3 h-full">
              {/* Izquierda: Cuadrícula visual de todos los ítems con iconos y barras */}
              <div className="col-span-7 grid grid-cols-3 gap-1.5 overflow-y-auto pr-1">
                {shopItems.map((item) => {
                  const active = selectedUpgrade.id === item.id;
                  const meta = UPGRADE_ICONS[item.id] ?? {
                    icon: <Sparkles className="w-5 h-5 text-amber-200" />,
                    bg: 'bg-amber-800'
                  };
                  const maxLvl = item.maxLevel;
                  const lvl = getUpgradeLevel(item.id);
                  const owned = !maxLvl && isUpgradeOwned(item.id);
                  const cost = item.getCost ? item.getCost(lvl) : item.cost ?? 0;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedUpgradeId(item.id)}
                      className={`rounded-lg p-2 border-2 flex flex-col items-center justify-between text-center cursor-pointer transition ${
                        active
                          ? 'bg-amber-800/85 border-yellow-300 ring-1 ring-yellow-300'
                          : 'bg-amber-950/75 border-amber-900 hover:bg-amber-900/70'
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-lg ${meta.bg} border border-black/40 flex items-center justify-center shadow`}>
                        {meta.icon}
                      </div>
                      <span className="text-[11px] font-bold text-amber-100 leading-tight mt-1 line-clamp-1">
                        {item.name}
                      </span>
                      {maxLvl ? (
                        <div className="flex gap-0.5 mt-1">
                          {Array.from({ length: maxLvl }).map((_, i) => (
                            <span
                              key={i}
                              className={`w-2.5 h-1.5 rounded-sm ${i < lvl ? 'bg-lime-400' : 'bg-slate-700'}`}
                            />
                          ))}
                        </div>
                      ) : (
                        <span className={`text-[10px] font-black mt-1 ${owned ? 'text-lime-400' : 'text-fuchsia-300'}`}>
                          {owned ? '✓ LISTO' : `◆ ${cost}`}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Derecha: Tarjeta detallada del ítem seleccionado */}
              <div className="col-span-5 wood-panel rounded-xl p-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-11 h-11 rounded-xl ${
                        (UPGRADE_ICONS[selectedUpgrade.id] ?? { bg: 'bg-amber-800' }).bg
                      } border-2 border-amber-950 flex items-center justify-center shadow-lg shrink-0`}
                    >
                      {(UPGRADE_ICONS[selectedUpgrade.id] ?? { icon: <Sparkles className="w-6 h-6" /> }).icon}
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-amber-300 font-bold block">
                        {selectedUpgrade.category === 'tower'
                          ? 'Torreta de Fortaleza'
                          : selectedUpgrade.category === 'generator'
                            ? 'Equipo Minero'
                            : 'Mejora de Manada'}
                      </span>
                      <h4 className="font-display font-black text-sm sm:text-base text-white text-outline-sm leading-tight">
                        {selectedUpgrade.name}
                      </h4>
                    </div>
                  </div>

                  <p className="text-lime-300 text-xs font-black mt-2">{selectedUpgrade.shortBonus}</p>
                  <p className="text-amber-100/95 text-xs mt-1 leading-relaxed">{selectedUpgrade.desc}</p>
                </div>

                <div className="pt-2 border-t border-amber-900/60 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-amber-200">
                    {selectedUpgrade.maxLevel
                      ? `Nivel ${getUpgradeLevel(selectedUpgrade.id)}/${selectedUpgrade.maxLevel}`
                      : isUpgradeOwned(selectedUpgrade.id)
                        ? 'Equipado'
                        : 'Único'}
                  </span>
                  {renderUpgradeBuyButton(selectedUpgrade)}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'skins' && selectedUnit && (
            <>
              <div className="grid grid-cols-12 gap-3 items-center flex-1">
                <div className="col-span-3 flex flex-col items-center text-center border-r border-amber-900/60 pr-2">
                  <span className="font-display font-black text-amber-300 text-xs sm:text-base text-outline-sm uppercase">
                    {selectedUnit.name}
                  </span>
                  <span className="text-[11px] text-amber-200/80 mt-0.5">
                    {selectedUnit.weaponLabel ?? 'Guerrero'}
                  </span>
                </div>

                <div className="col-span-4 bg-gradient-to-b from-slate-700 to-slate-900 border-2 border-amber-900/80 rounded-xl h-full max-h-32 flex flex-col items-center justify-center p-2 shadow-inner">
                  <WolfIllustration
                    unitId={selectedUnit.id}
                    skinId={selectedSkin.id}
                    className="w-20 h-24 sm:w-24 sm:h-28"
                  />
                </div>

                <div className="col-span-5 flex flex-col justify-between h-full py-1 pl-1">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display font-black text-lg sm:text-2xl text-white text-outline-sm">
                        {selectedSkin.name}
                      </h4>
                      {isSkinEquipped ? (
                        <span className="text-lime-400 text-xs font-bold flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> Equipado
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={!isSkinUnlocked && saveData.wolfilletes < selectedSkin.costWolfilletes}
                          onClick={() => onBuyOrEquipSkin(selectedUnit.id, selectedSkin.id)}
                          className="glossy-btn glossy-green rounded px-3 py-0.5 text-white text-xs font-black cursor-pointer disabled:opacity-50"
                        >
                          {isSkinUnlocked ? 'Equipar' : `Comprar ${selectedSkin.costWolfilletes} ◆`}
                        </button>
                      )}
                    </div>
                    <ul className="mt-1.5 space-y-0.5">
                      {selectedSkin.bonuses.map((b, i) => (
                        <li key={i} className="text-lime-400 text-xs sm:text-sm font-semibold">
                          + {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="wood-panel rounded-lg p-1.5 mt-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
                {WOLF_SKINS.map((skin) => {
                  const unlocked = unlockedSkinsForUnit.includes(skin.id);
                  const equipped = equippedSkinForUnit === skin.id;
                  const active = selectedSkin.id === skin.id;
                  return (
                    <button
                      key={skin.id}
                      type="button"
                      onClick={() => setSelectedSkinId(skin.id)}
                      className={`shrink-0 flex items-center gap-2 px-2.5 py-1 rounded-md border-2 cursor-pointer transition ${
                        active
                          ? 'bg-amber-800/80 border-yellow-300'
                          : 'bg-amber-950/60 border-amber-900 hover:bg-amber-900/60'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full border-2"
                        style={{ backgroundColor: skin.color, borderColor: skin.accentColor }}
                      />
                      <span className="text-xs font-bold text-amber-100">{skin.name}</span>
                      {equipped ? (
                        <Check className="w-4 h-4 text-lime-400" />
                      ) : !unlocked ? (
                        <span className="px-1.5 py-0.2 rounded bg-purple-700 text-[10px] font-black text-white">
                          ◆ {skin.costWolfilletes}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {activeTab === 'chests' && (
            <div className="flex flex-col items-center justify-center h-full text-center gap-3">
              <Sparkles className="w-10 h-10 text-amber-300 animate-pulse" />
              <h4 className="font-display font-black text-xl sm:text-2xl text-amber-200 text-outline-sm">
                Silbatos de Invocación
              </h4>
              <p className="text-amber-100 text-xs sm:text-sm max-w-md">
                Usa tus Silbatos Normales para invocar lobos especiales como{' '}
                <strong>Lobito Vagabundo</strong>, <strong>Lobito Bateador</strong> o{' '}
                <strong>Lobito Primitivo</strong>.
              </p>
              <button
                type="button"
                disabled={saveData.normalWhistles <= 0}
                onClick={onUseWhistle}
                className="glossy-btn glossy-green rounded-xl px-6 py-2.5 text-white font-display font-black text-base text-outline-sm disabled:opacity-50 cursor-pointer"
              >
                Invocar con 1 Silbato ({saveData.normalWhistles} disponibles)
              </button>
            </div>
          )}

          {activeTab === 'gems' && (
            <div className="flex flex-col justify-between h-full">
              <div className="text-center">
                <h4 className="font-display font-black text-lg sm:text-xl text-fuchsia-200 text-outline-sm">
                  Casa de Cambio de la Manada
                </h4>
                <p className="text-amber-100/90 text-xs mt-0.5">
                  Intercambia tus Wolfilletes ◆ ganados en batalla por Wolfichas ¢ o Silbatos ♪.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5 my-auto">
                <div className="wood-panel rounded-lg p-2.5 flex flex-col items-center text-center gap-1.5">
                  <span className="text-xs font-black text-amber-200">Bolsa de Wolfichas</span>
                  <span className="text-lg font-black text-yellow-300 text-outline-sm">+600 ¢</span>
                  <button
                    type="button"
                    disabled={saveData.wolfilletes < 20}
                    onClick={() => onExchangeCurrency('coins_small')}
                    className="glossy-btn glossy-purple rounded-lg w-full py-1 text-white font-black text-xs cursor-pointer disabled:opacity-45"
                  >
                    20 ◆
                  </button>
                </div>

                <div className="wood-panel rounded-lg p-2.5 flex flex-col items-center text-center gap-1.5">
                  <span className="text-xs font-black text-amber-200">Cofre de Wolfichas</span>
                  <span className="text-lg font-black text-yellow-300 text-outline-sm">+2,000 ¢</span>
                  <button
                    type="button"
                    disabled={saveData.wolfilletes < 60}
                    onClick={() => onExchangeCurrency('coins_large')}
                    className="glossy-btn glossy-purple rounded-lg w-full py-1 text-white font-black text-xs cursor-pointer disabled:opacity-45"
                  >
                    60 ◆
                  </button>
                </div>

                <div className="wood-panel rounded-lg p-2.5 flex flex-col items-center text-center gap-1.5">
                  <span className="text-xs font-black text-emerald-200">Silbato Normal</span>
                  <span className="text-lg font-black text-emerald-300 text-outline-sm">+1 ♪</span>
                  <button
                    type="button"
                    disabled={saveData.wolfilletes < 35}
                    onClick={() => onExchangeCurrency('whistles')}
                    className="glossy-btn glossy-green rounded-lg w-full py-1 text-white font-black text-xs cursor-pointer disabled:opacity-45"
                  >
                    35 ◆
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Tarjeta vertical derecha */}
        <div className="wood-panel rounded-xl w-32 sm:w-40 p-2.5 flex flex-col items-center justify-between text-center shrink-0">
          <span className="text-[11px] font-bold text-amber-200 uppercase">Invocación</span>
          <div className="w-16 h-16 rounded-full bg-amber-300/20 border-2 border-amber-400 flex items-center justify-center shadow-[0_0_16px_rgba(251,191,36,0.4)]">
            <span className="text-3xl">🎺</span>
          </div>
          <div>
            <p className="font-black text-white text-sm text-outline-sm">
              {saveData.normalWhistles} Silbatos
            </p>
          </div>
          <button
            type="button"
            disabled={saveData.normalWhistles <= 0}
            onClick={onUseWhistle}
            className="glossy-btn glossy-purple rounded-lg w-full py-1.5 text-white font-black text-xs cursor-pointer disabled:opacity-50"
          >
            INVOCAR
          </button>
        </div>
      </div>
    </div>
  );
};
