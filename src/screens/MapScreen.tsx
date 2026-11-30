import React, { useState } from 'react';
import { CheckCircle2, Lock, Skull, Swords } from 'lucide-react';
import type { SaveData, ScreenId, StageConfig } from '../types/game';
import { CHAPTER_0_STAGES } from '../data/catalog';
import { CurrencyBadge, WoodBackButton, WoodSign } from '../components/WoodUI';

interface MapScreenProps {
  saveData: SaveData;
  onNavigate: (screen: ScreenId, shopTab?: 'shop' | 'skins' | 'chests' | 'gems') => void;
  onStartStage: (stage: StageConfig) => void;
}

export const MapScreen: React.FC<MapScreenProps> = ({
  saveData,
  onNavigate,
  onStartStage
}) => {
  // Seleccionar la primera etapa no completada por defecto
  const nextStage =
    CHAPTER_0_STAGES.find((s) => !saveData.clearedStages.includes(`${s.chapter}-${s.stage}`)) ??
    CHAPTER_0_STAGES[CHAPTER_0_STAGES.length - 1];
  const [selectedStage, setSelectedStage] = useState<StageConfig>(nextStage);

  const isStageUnlocked = (stage: StageConfig) => {
    if (stage.stage === 1) return true;
    return saveData.clearedStages.includes(`${stage.chapter}-${stage.stage - 1}`);
  };

  const isStageCleared = (stage: StageConfig) =>
    saveData.clearedStages.includes(`${stage.chapter}-${stage.stage}`);

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#236fd1] via-[#66aaf7] to-[#bfe0ff]">
      {/* Nubes animadas */}
      <svg viewBox="0 0 180 70" className="absolute top-[7%] left-0 w-40 animate-cloud-slow opacity-90 pointer-events-none" style={{ animationDelay: '-14s' }}>
        <ellipse cx="90" cy="48" rx="70" ry="16" fill="rgba(255,255,255,0.88)" />
        <circle cx="52" cy="40" r="22" fill="rgba(255,255,255,0.92)" />
        <circle cx="88" cy="28" r="27" fill="#ffffff" />
        <circle cx="125" cy="39" r="21" fill="rgba(255,255,255,0.92)" />
      </svg>

      {/* Cordillera de montañas detrás */}
      <svg viewBox="0 0 1200 320" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[38%] w-full h-[46%] pointer-events-none">
        <path d="M0,320 L0,190 L170,65 L350,185 L560,40 L790,175 L980,70 L1200,180 L1200,320 Z" fill="#2d5a7b" opacity="0.55" />
        <path d="M128,98 L170,65 L212,98 L190,90 L170,104 L150,90 Z" fill="#e2e8f0" opacity="0.7" />
        <path d="M512,78 L560,40 L610,78 L585,70 L560,84 L535,70 Z" fill="#e2e8f0" opacity="0.7" />
        <path d="M0,320 L0,220 Q230,115 480,205 Q760,95 1040,195 L1200,165 L1200,320 Z" fill="#1e6f3d" opacity="0.82" />
      </svg>

      {/* Colinas del mapa */}
      <div className="absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-b from-[#1a9c25] via-[#137a1c] to-[#0b4f11] rounded-t-[48%_20%] border-t-4 border-[#093d0d]" />

      {/* Barra superior */}
      <div className="relative z-20 flex items-center justify-between px-4 sm:px-6 pt-3 gap-2">
        <div className="flex items-center gap-3">
          <WoodBackButton onClick={() => onNavigate('title')} label="Volver al Menú" />
          <WoodSign title="INITIATION MEADOWS" />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('camp')}
            className="glossy-btn glossy-blue rounded-lg px-3 py-1.5 text-white font-display font-black text-xs sm:text-sm text-outline-sm cursor-pointer"
          >
            CAMPAMENTO
          </button>
          <button
            type="button"
            onClick={() => onNavigate('shop', 'shop')}
            className="glossy-btn glossy-orange rounded-lg px-3 py-1.5 text-white font-display font-black text-xs sm:text-sm text-outline-sm cursor-pointer"
          >
            TIENDA
          </button>
          <CurrencyBadge
            wolfichas={saveData.wolfichas}
            wolfilletes={saveData.wolfilletes}
            compact
          />
        </div>
      </div>

      {/* Contenido principal: Ruta de etapas a la izquierda + Detalle a la derecha */}
      <div className="relative z-20 grid grid-cols-12 gap-3 px-4 sm:px-6 pt-3 pb-4 h-[calc(100%-64px)]">
        {/* Lista/Mapa de 10 etapas */}
        <div className="col-span-7 sm:col-span-8 wood-panel-dark rounded-xl p-3 overflow-y-auto">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {CHAPTER_0_STAGES.map((stage) => {
              const unlocked = isStageUnlocked(stage);
              const cleared = isStageCleared(stage);
              const selected = selectedStage.stage === stage.stage;
              const isBoss = stage.stage === 10;

              return (
                <button
                  key={stage.stage}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => setSelectedStage(stage)}
                  className={`relative rounded-xl p-2.5 flex flex-col items-center justify-between text-center border-2 transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                    selected
                      ? 'bg-amber-700/80 border-yellow-300 ring-2 ring-yellow-300/60 scale-[1.03]'
                      : cleared
                        ? 'bg-emerald-900/70 border-emerald-500 hover:bg-emerald-800/70'
                        : 'bg-amber-950/70 border-amber-800 hover:bg-amber-900/70'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[11px] font-black text-amber-300">
                      0-{stage.stage}
                    </span>
                    {cleared ? (
                      <CheckCircle2 className="w-4 h-4 text-lime-400" />
                    ) : !unlocked ? (
                      <Lock className="w-3.5 h-3.5 text-slate-400" />
                    ) : isBoss ? (
                      <Skull className="w-4 h-4 text-red-400" />
                    ) : null}
                  </div>

                  <span className="font-bold text-white text-xs sm:text-sm leading-tight my-1.5 line-clamp-2">
                    {stage.name}
                  </span>

                  <span className="text-[10px] font-bold text-amber-200/90">
                    +{cleared ? stage.replayCoins : stage.rewardCoins} ¢
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Panel derecho de detalle de etapa */}
        <div className="col-span-5 sm:col-span-4 wood-panel rounded-xl p-3 sm:p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 rounded bg-amber-950/80 text-amber-300 text-xs font-black">
                ETAPA {selectedStage.chapter}-{selectedStage.stage}
              </span>
              <span className="text-xs font-bold text-amber-100">
                Arena: {selectedStage.arenaLengthStuds} studs
              </span>
            </div>

            <h3 className="font-display font-black text-lg sm:text-2xl text-white text-outline-sm mt-2">
              {selectedStage.name}
            </h3>

            <p className="text-amber-100/95 text-xs sm:text-sm mt-1.5 leading-snug">
              {selectedStage.description}
            </p>

            <div className="mt-3 p-2 rounded-lg bg-amber-950/60 border border-amber-900 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-amber-200">Recompensa:</span>
                <span className="font-black text-yellow-300">
                  {isStageCleared(selectedStage)
                    ? `${selectedStage.replayCoins} ¢`
                    : `${selectedStage.rewardCoins} ¢ (Primera vez)`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-amber-200">Base rival:</span>
                <span className="font-bold text-red-300">{selectedStage.enemyBase.maxHp} HP</span>
              </div>
              <div className="flex justify-between">
                <span className="text-amber-200">Tu manada:</span>
                <span className="font-bold text-lime-300">{saveData.loadout.length} lobos listos</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={!isStageUnlocked(selectedStage)}
            onClick={() => onStartStage(selectedStage)}
            className="glossy-btn glossy-red rounded-xl py-2.5 sm:py-3 w-full text-white font-display font-black text-lg sm:text-xl text-outline flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Swords className="w-5 h-5" />
            ¡BATALLA!
          </button>
        </div>
      </div>
    </div>
  );
};
