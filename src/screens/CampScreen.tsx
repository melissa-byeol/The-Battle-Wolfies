import React, { useState } from 'react';
import { ArrowUpCircle, Check, Lock } from 'lucide-react';
import type { SaveData, ScreenId, UnitDB } from '../types/game';
import { ALLY_UNIT_ORDER, getAllyStatsAtLevel, getUpgradeCost } from '../data/units';
import { SHOP_CATALOG } from '../data/catalog';
import { WolfIllustration } from '../components/WolfIllustration';
import { WoodBackButton, WoodSign } from '../components/WoodUI';

interface CampScreenProps {
  saveData: SaveData;
  unitDB: UnitDB;
  onNavigate: (screen: ScreenId, shopTab?: 'shop' | 'skins' | 'chests' | 'gems') => void;
  onUpgradeUnit: (unitId: string) => void;
  onToggleLoadout: (unitId: string) => void;
  onUnlockUnit: (unitId: string) => void;
  onUpgradeStatue: () => void;
}

export const CampScreen: React.FC<CampScreenProps> = ({
  saveData,
  unitDB,
  onNavigate,
  onUpgradeUnit,
  onToggleLoadout,
  onUnlockUnit,
  onUpgradeStatue
}) => {
  const [selectedId, setSelectedId] = useState<string>('lobito');

  const isStatueSelected = selectedId === 'statue';
  const selectedUnit = !isStatueSelected ? unitDB.allies[selectedId] : null;
  const isUnlocked = selectedUnit ? saveData.unlockedAllies.includes(selectedUnit.id) : false;
  const inLoadout = selectedUnit ? saveData.loadout.includes(selectedUnit.id) : false;
  const unitLevel = selectedUnit ? saveData.unitLevels[selectedUnit.id] ?? 1 : 1;
  const unitStats = selectedUnit ? getAllyStatsAtLevel(selectedUnit, unitLevel) : null;
  const upgradeCost = getUpgradeCost(unitLevel);

  const statueLvl = saveData.shopUpgrades.statueArmorLevel ?? 0;
  const statueMax = SHOP_CATALOG.statueArmor.maxLevel ?? 5;
  const statueCost = SHOP_CATALOG.statueArmor.getCost!(statueLvl);

  const canBuyUnlock = (() => {
    if (!selectedUnit || isUnlocked || !selectedUnit.unlockRequirement) return false;
    const cleared = saveData.clearedStages.includes(selectedUnit.unlockRequirement.stageCleared);
    const currency = selectedUnit.unlockRequirement.currency ?? 'wolfichas';
    const balance = currency === 'wolfilletes' ? saveData.wolfilletes : saveData.wolfichas;
    return cleared && balance >= selectedUnit.unlockRequirement.cost;
  })();

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#040b18] via-[#0c1d3a] to-[#17365e]">
      {/* Aurora nocturna suave */}
      <div className="absolute -top-12 left-[15%] w-[60%] h-36 bg-gradient-to-r from-emerald-500/10 via-cyan-400/20 to-indigo-500/10 blur-3xl rotate-[-6deg] pointer-events-none" />

      {/* Luna creciente con halo */}
      <div className="absolute top-[7%] right-[26%] w-14 h-14 rounded-full bg-amber-100 shadow-[0_0_32px_rgba(254,243,199,0.7)] pointer-events-none">
        <div className="absolute -top-1 -right-1 w-11 h-11 rounded-full bg-[#09152b]" />
      </div>

      {/* Estrellas nocturnas */}
      <div className="absolute inset-0 pointer-events-none opacity-85">
        {[
          'top-[8%] left-[14%]',
          'top-[14%] left-[44%]',
          'top-[6%] left-[62%]',
          'top-[18%] left-[29%]',
          'top-[22%] left-[52%]',
          'top-[12%] right-[12%]',
          'top-[26%] left-[10%]',
          'top-[10%] left-[82%]',
          'top-[24%] left-[72%]',
          'top-[15%] left-[37%]'
        ].map((pos, idx) => (
          <span key={idx} className={`absolute ${pos} w-1 h-1 rounded-full bg-white animate-pulse`} />
        ))}
      </div>

      {/* Cerros nocturnos variados y bosque de pinos */}
      <svg
        viewBox="0 0 1200 320"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-[38%] w-full h-[38%] pointer-events-none"
      >
        <path
          d="M0,320 L0,190 L160,65 L350,185 L590,50 L820,175 L1030,68 L1200,155 L1200,320 Z"
          fill="#0a2832"
          opacity="0.72"
        />
        <path
          d="M0,320 L0,205 Q210,95 450,190 Q720,75 990,182 L1200,160 L1200,320 Z"
          fill="#0a3b22"
          opacity="0.9"
        />
        {/* Atalaya lejana iluminada en el cerro derecho */}
        <rect x="920" y="138" width="18" height="42" fill="#1e293b" />
        <polygon points="914,138 929,122 944,138" fill="#334155" />
        <rect x="926" y="144" width="6" height="8" fill="#fbbf24" />
        {[40, 100, 155, 390, 460, 740, 810, 1055, 1125, 1175].map((px, i) => (
          <g key={i} transform={`translate(${px}, ${i % 2 === 0 ? 228 : 238}) scale(${i % 3 === 0 ? 1.1 : 0.82})`}>
            <polygon points="-24,0 0,-46 24,0" fill="#052e16" />
            <polygon points="-18,-24 0,-68 18,-24" fill="#064e3b" />
            <polygon points="-13,-44 0,-84 13,-44" fill="#047857" opacity="0.65" />
          </g>
        ))}
      </svg>

      {/* Colina verde nocturna con sendero de piedras */}
      <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-b from-[#168f1c] via-[#0d6e12] to-[#064209] rounded-t-[55%_24%] border-t-4 border-[#053607]" />

      {/* Faroles cálidos y armero en el borde izquierdo/derecho */}
      <svg viewBox="0 0 120 150" className="hidden sm:block absolute left-[4%] bottom-[32%] w-20 h-28 pointer-events-none z-10">
        <rect x="20" y="30" width="7" height="115" fill="#451a03" />
        <rect x="20" y="30" width="32" height="6" fill="#451a03" />
        <circle cx="48" cy="48" r="16" fill="rgba(253, 224, 71, 0.25)" />
        <rect x="42" y="40" width="12" height="16" rx="2" fill="#fde047" stroke="#78350f" strokeWidth="2" />
      </svg>

      {/* Claro del Campamento: Tiendas, Fogata viva, Barriles, Tótem, Armero y Muñeco */}
      <button
        type="button"
        onClick={() => onNavigate('shop', 'shop')}
        className="absolute left-[13%] sm:left-[18%] bottom-[37%] group cursor-pointer z-10 flex items-end gap-2"
        title="Ir al Mercado de la Manada"
      >
        <svg viewBox="0 0 360 135" className="w-60 h-24 sm:w-84 sm:h-34 drop-shadow-2xl group-hover:scale-[1.03] transition">
          {/* Tienda secundaria */}
          <polygon points="155,35 116,105 194,105" fill="#2d4c5e" stroke="#0f172a" strokeWidth="3" />
          <polygon points="155,38 144,105 166,105" fill="#facc15" opacity="0.85" />
          {/* Tienda principal con banderín */}
          <line x1="76" y1="2" x2="76" y2="18" stroke="#78350f" strokeWidth="3" />
          <polygon points="76,3 96,9 76,15" fill="#ef4444" />
          <polygon points="76,14 14,110 138,110" fill="#3a6073" stroke="#0f172a" strokeWidth="3.5" />
          <polygon points="76,18 52,110 100,110" fill="#fde047" />
          <polygon points="76,62 57,110 95,110" fill="#f59e0b" />

          {/* Fogata viva con halo y troncos */}
          <circle cx="128" cy="100" r="24" fill="rgba(251, 146, 60, 0.28)" />
          <rect x="114" y="106" width="28" height="6" rx="2" fill="#451a03" />
          <polygon points="118,108 128,82 138,108" fill="#ea580c" />
          <polygon points="122,108 128,89 134,108" fill="#fbbf24" />
          <circle cx="123" cy="78" r="2" fill="#fde047" />
          <circle cx="133" cy="74" r="1.5" fill="#fb923c" />

          {/* Cajas y barriles */}
          <rect x="182" y="88" width="22" height="22" rx="3" fill="#92400e" stroke="#281404" strokeWidth="2.5" />
          <line x1="182" y1="95" x2="204" y2="95" stroke="#451a03" strokeWidth="2" />
          <rect x="206" y="92" width="18" height="18" rx="2" fill="#78350f" stroke="#281404" strokeWidth="2" />

          {/* Tótem tallado */}
          <rect x="234" y="46" width="14" height="64" rx="3" fill="#57534e" stroke="#1c1917" strokeWidth="2.5" />
          <circle cx="241" cy="54" r="9" fill="#78716c" stroke="#1c1917" strokeWidth="2" />
          <circle cx="238" cy="53" r="1.8" fill="#38bdf8" />
          <circle cx="244" cy="53" r="1.8" fill="#38bdf8" />

          {/* Muñeco de entrenamiento */}
          <rect x="276" y="54" width="7" height="56" fill="#78350f" stroke="#281404" strokeWidth="2" />
          <rect x="258" y="65" width="42" height="8" rx="3" fill="#92400e" stroke="#281404" strokeWidth="2" />
          <circle cx="279.5" cy="48" r="11" fill="#eab308" stroke="#78350f" strokeWidth="2.5" />
          <path d="M274,45 L284,52 M284,45 L274,52" stroke="#78350f" strokeWidth="2" />

          {/* Armero con espadas y escudo */}
          <rect x="314" y="70" width="32" height="5" fill="#5c3411" />
          <rect x="316" y="70" width="5" height="40" fill="#5c3411" />
          <rect x="339" y="70" width="5" height="40" fill="#5c3411" />
          <line x1="322" y1="54" x2="322" y2="95" stroke="#e2e8f0" strokeWidth="3" />
          <circle cx="334" cy="84" r="8" fill="#b91c1c" stroke="#facc15" strokeWidth="2" />
        </svg>

        <div className="wood-panel px-2.5 py-0.5 rounded -ml-20 mb-3 rotate-[-4deg] inline-block shadow-lg">
          <span className="font-display font-black text-amber-300 text-xs sm:text-sm text-outline-sm">
            TIENDA
          </span>
        </div>
      </button>

      {/* Barra superior */}
      <div className="relative z-20 flex items-start justify-between px-4 sm:px-6 pt-3">
        <div className="flex items-center gap-3">
          <WoodBackButton onClick={() => onNavigate('map')} label="Volver al Mapa" />
          <WoodSign title="CAMPAMENTO" />
        </div>

        <div className="flex items-center gap-2">
          <div className="wood-panel rounded-lg px-2.5 py-1.5 hidden sm:flex items-center gap-1.5">
            <span className="text-xs font-bold text-emerald-300">
              Manada: {saveData.loadout.length}/7
            </span>
          </div>
          <div className="wood-panel rounded-lg px-3 py-1.5 flex items-center gap-2">
            <ArrowUpCircle className="w-5 h-5 text-lime-400" />
            <span className="font-bold text-amber-100 text-outline-sm text-sm sm:text-base tabular-nums">
              {saveData.wolfichas.toLocaleString()} ¢
            </span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="glossy-btn glossy-red rounded-lg px-4 sm:px-6 py-1.5 font-display font-black text-white text-lg sm:text-xl text-outline cursor-pointer hover:brightness-110"
          >
            LISTO
          </button>
        </div>
      </div>

      {/* Panel derecho de información, mejora y barra rápida de 7 espacios */}
      <div className="relative z-20 flex justify-end px-3 sm:px-6 mt-1.5">
        <div className="w-[300px] sm:w-[410px] flex flex-col items-end gap-1.5">
          {/* Tira visual de los 7 espacios activos en batalla */}
          <div className="wood-panel rounded-lg px-2 py-1 w-full flex items-center justify-between gap-1">
            <span className="text-[10px] font-black text-amber-200 uppercase shrink-0">
              Manada ({saveData.loadout.length}/7)
            </span>
            <div className="flex items-center gap-1">
              {Array.from({ length: 7 }).map((_, idx) => {
                const slotId = saveData.loadout[idx];
                const slotSkin = slotId ? saveData.equippedSkins[slotId] ?? 'classic' : 'classic';
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => slotId && setSelectedId(slotId)}
                    title={slotId ? unitDB.allies[slotId]?.name : 'Espacio libre'}
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-md border flex items-center justify-center transition ${
                      slotId
                        ? selectedId === slotId
                          ? 'bg-amber-700 border-yellow-300 cursor-pointer scale-105'
                          : 'bg-amber-950/90 border-amber-700 cursor-pointer hover:border-amber-400'
                        : 'bg-black/35 border-amber-950/70'
                    }`}
                  >
                    {slotId ? (
                      <WolfIllustration unitId={slotId} skinId={slotSkin} className="w-6 h-6" />
                    ) : (
                      <span className="text-[10px] text-amber-800 font-bold">{idx + 1}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="wood-panel-dark rounded-lg p-2.5 sm:p-3 w-full">
            {isStatueSelected ? (
              <>
                <h3 className="font-bold text-amber-300 text-sm sm:text-base">
                  Torre del Lobo Alfa (Nv. {statueLvl}/{statueMax})
                </h3>
                <p className="text-amber-100/90 text-xs mt-1 leading-snug">
                  {SHOP_CATALOG.statueArmor.desc}
                </p>
                <p className="text-lime-300 text-xs font-bold mt-1.5">
                  Bono actual: +{statueLvl * 15}% HP de fortaleza
                </p>
              </>
            ) : selectedUnit && unitStats ? (
              <>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-amber-300 text-sm sm:text-base truncate">
                    {selectedUnit.name}{' '}
                    {isUnlocked && <span className="text-lime-300 text-xs">Nv.{unitLevel}/10</span>}
                  </h3>
                  {isUnlocked && (
                    <button
                      type="button"
                      onClick={() => onToggleLoadout(selectedUnit.id)}
                      className={`px-2 py-0.5 rounded text-[11px] font-bold border cursor-pointer ${
                        inLoadout
                          ? 'bg-emerald-700 border-emerald-400 text-white'
                          : 'bg-slate-800 border-slate-500 text-slate-200 hover:bg-slate-700'
                      }`}
                    >
                      {inLoadout
                        ? '✓ En manada'
                        : `+ Equipar (${saveData.loadout.length}/${saveData.maxLoadoutSlots})`}
                    </button>
                  )}
                </div>

                <p className="text-amber-100/90 text-[11px] sm:text-xs mt-1 leading-snug">
                  {selectedUnit.description}
                </p>

                <div className="grid grid-cols-4 gap-1 mt-2 text-[11px] text-amber-200 font-semibold">
                  <span>❤️ {unitStats.hp}</span>
                  <span>⚔️ {unitStats.atk}</span>
                  <span>⚡ {unitStats.cost ?? 50}</span>
                  <span>🎯 {unitStats.range}</span>
                </div>
              </>
            ) : null}
          </div>

          <div className="mt-1.5 mr-1">
            {isStatueSelected ? (
              <button
                type="button"
                disabled={statueLvl >= statueMax || saveData.wolfichas < statueCost}
                onClick={onUpgradeStatue}
                className="glossy-btn glossy-green rounded-lg px-4 py-1 text-white font-display font-black text-sm sm:text-base text-outline-sm disabled:opacity-50 cursor-pointer"
              >
                {statueLvl >= statueMax ? 'MÁXIMO' : `Mejorar (${statueCost} ¢)`}
              </button>
            ) : selectedUnit && isUnlocked ? (
              <button
                type="button"
                disabled={unitLevel >= 10 || saveData.wolfichas < upgradeCost}
                onClick={() => onUpgradeUnit(selectedUnit.id)}
                className="glossy-btn glossy-green rounded-lg px-4 py-1 text-white font-display font-black text-sm sm:text-base text-outline-sm disabled:opacity-50 cursor-pointer"
              >
                {unitLevel >= 10 ? 'NIVEL MÁX' : `Mejorar (${upgradeCost} ¢)`}
              </button>
            ) : selectedUnit?.unlockMethod === 'normal_whistle' ? (
              <button
                type="button"
                onClick={() => onNavigate('shop', 'chests')}
                className="glossy-btn glossy-orange rounded-lg px-4 py-1 text-white font-bold text-xs sm:text-sm text-outline-sm cursor-pointer"
              >
                Obtener con Silbato
              </button>
            ) : selectedUnit?.unlockRequirement ? (
              <button
                type="button"
                disabled={!canBuyUnlock}
                onClick={() => onUnlockUnit(selectedUnit.id)}
                className="glossy-btn glossy-yellow rounded-lg px-4 py-1 text-slate-950 font-black text-xs sm:text-sm disabled:opacity-50 cursor-pointer"
              >
                {saveData.clearedStages.includes(selectedUnit.unlockRequirement.stageCleared)
                  ? `Reclutar (${selectedUnit.unlockRequirement.cost} ${
                      selectedUnit.unlockRequirement.currency === 'wolfilletes' ? '◆' : '¢'
                    })`
                  : `Requiere Etapa ${selectedUnit.unlockRequirement.stageCleared}`}
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* Zona inferior: Torre Lunar con antorchas + Fila de lobos */}
      <div className="absolute inset-x-0 bottom-2 sm:bottom-4 z-20 px-3 sm:px-6 flex items-end justify-between gap-2">
        <button
          type="button"
          onClick={() => setSelectedId('statue')}
          className={`relative flex flex-col items-center shrink-0 cursor-pointer transition ${
            isStatueSelected ? 'scale-105' : 'hover:scale-105'
          }`}
        >
          <div className="flex flex-col gap-1 mb-1">
            {Array.from({ length: 3 }).map((_, idx) => (
              <span
                key={idx}
                className={`w-6 h-5 rounded border-2 border-amber-950 ${
                  statueLvl > idx * 1.5 ? 'bg-blue-500' : 'bg-amber-950/80'
                }`}
              />
            ))}
          </div>
          <svg viewBox="0 0 120 120" className="w-20 h-22 sm:w-26 sm:h-30 drop-shadow-xl">
            {/* Antorcha izquierda y derecha con brillo */}
            <circle cx="14" cy="54" r="10" fill="rgba(251, 146, 60, 0.35)" />
            <rect x="12" y="60" width="4" height="36" fill="#78350f" />
            <polygon points="10,60 14,46 18,60" fill="#fbbf24" />
            <circle cx="106" cy="54" r="10" fill="rgba(251, 146, 60, 0.35)" />
            <rect x="104" y="60" width="4" height="36" fill="#78350f" />
            <polygon points="102,60 106,46 110,60" fill="#fbbf24" />

            {/* Torre de piedra */}
            <rect x="34" y="42" width="52" height="54" rx="4" fill="#64748b" stroke="#1e293b" strokeWidth="3" />
            <rect x="30" y="34" width="16" height="12" fill="#94a3b8" stroke="#1e293b" strokeWidth="2.5" />
            <rect x="52" y="34" width="16" height="12" fill="#94a3b8" stroke="#1e293b" strokeWidth="2.5" />
            <rect x="74" y="34" width="16" height="12" fill="#94a3b8" stroke="#1e293b" strokeWidth="2.5" />
            <polygon points="46,24 51,8 59,22" fill="#cbd5e1" stroke="#1e293b" strokeWidth="2.5" />
            <polygon points="61,22 69,8 74,24" fill="#cbd5e1" stroke="#1e293b" strokeWidth="2.5" />
            <circle cx="60" cy="28" r="11" fill="#cbd5e1" stroke="#1e293b" strokeWidth="2.5" />
            <polygon points="48,18 54,7 60,16 66,7 72,18" fill="#facc15" stroke="#78350f" strokeWidth="2" />
            <path d="M50,96 L50,74 Q60,64 70,74 L70,96 Z" fill="#1e293b" />
            <polygon points="20,114 30,94 90,94 100,114" fill="#475569" stroke="#1e293b" strokeWidth="3" />
          </svg>
          {isStatueSelected && (
            <span className="w-3 h-3 rounded-full bg-yellow-300 shadow-[0_0_10px_#fde047] -mt-1" />
          )}
        </button>

        {/* Pedestales de lobos */}
        <div className="flex items-end gap-2 sm:gap-4 overflow-x-auto no-scrollbar pb-1 px-2">
          {ALLY_UNIT_ORDER.map((id) => {
            const unit = unitDB.allies[id];
            if (!unit) return null;
            const unlocked = saveData.unlockedAllies.includes(id);
            const equipped = saveData.loadout.includes(id);
            const lv = saveData.unitLevels[id] ?? 1;
            const selected = selectedId === id;
            const skinId = saveData.equippedSkins[id] ?? 'classic';

            return (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedId(id)}
                className={`relative flex flex-col items-center shrink-0 cursor-pointer transition ${
                  selected ? 'scale-105' : 'hover:scale-105 opacity-95'
                }`}
              >
                {equipped && (
                  <span className="mb-0.5 px-1.5 py-0.2 rounded-full bg-emerald-500 text-slate-950 text-[9px] font-black flex items-center gap-0.5 shadow">
                    <Check className="w-2.5 h-2.5" /> EN MANADA
                  </span>
                )}

                <div className="relative">
                  <WolfIllustration
                    unitId={id}
                    skinId={skinId}
                    className={`w-14 h-16 sm:w-18 sm:h-22 ${!unlocked ? 'opacity-40 grayscale' : ''}`}
                  />
                  {!unlocked && (
                    <Lock className="w-5 h-5 text-amber-300 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow" />
                  )}
                </div>

                <div className="w-14 sm:w-16 h-4 bg-gradient-to-b from-slate-400 to-slate-600 border-2 border-slate-800 rounded-t-md -mt-2 shadow" />

                <div className="w-12 h-3 bg-amber-950/90 border border-amber-800 rounded-sm mt-1 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-600 to-cyan-400"
                    style={{ width: unlocked ? `${(lv / 10) * 100}%` : '0%' }}
                  />
                </div>

                {selected && (
                  <span className="mt-1 px-1.5 rounded bg-yellow-400 text-slate-950 text-[9px] font-black shadow">
                    {unit.name.replace('Lobito ', '').replace('Lobita ', '')}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
