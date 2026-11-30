import React, { useEffect, useRef, useState } from 'react';
import { Castle, Moon, Pause, Play, Shield, Swords, Users, Zap, RefreshCw } from 'lucide-react';
import type { BattleResult, SaveData, StageConfig, TacticalStance, UnitDB } from '../types/game';
import {
  BATTLE_VIEW_WIDTH,
  createInitialBattleState,
  deployAllyUnit,
  renderBattleCanvas,
  selectAllyUnitAtScreenX,
  stepBattleSimulation,
  triggerControlledSkill,
  triggerPackHowl,
  upgradeBagInBattle,
  type BattleState
} from '../engine/battleEngine';
import { WolfIllustration } from '../components/WolfIllustration';
import { audioService } from '../services/audio';

interface BattleScreenProps {
  stage: StageConfig;
  unitDB: UnitDB;
  saveData: SaveData;
  onFinishBattle: (result: BattleResult) => void;
  onRetreat: () => void;
  onOpenSettings: () => void;
}

interface HudSnapshot {
  energy: number;
  maxEnergy: number;
  bagLevel: number;
  maxBagLevel: number;
  bagUpgradeCost: number;
  allyCount: number;
  popCap: number;
  stance: TacticalStance;
  allyBaseHp: number;
  allyBaseMaxHp: number;
  enemyBaseHp: number;
  enemyBaseMaxHp: number;
  cooldowns: Record<string, number>;
  skillCooldown: number;
  packHowlCharge: number;
  packHowlActive: boolean;
  packHowlUsed: boolean;
  packSynergyActive: boolean;
  bannerText: string | null;
  paused: boolean;
}

export const BattleScreen: React.FC<BattleScreenProps> = ({
  stage,
  unitDB,
  saveData,
  onFinishBattle,
  onRetreat,
  onOpenSettings
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef<BattleState | null>(null);
  const [hud, setHud] = useState<HudSnapshot | null>(null);
  const [joyOffset, setJoyOffset] = useState(0);
  const joyDragRef = useRef<{ active: boolean; startX: number }>({ active: false, startX: 0 });
  const camDragRef = useRef<{ active: boolean; startX: number; startCamX: number; moved: boolean }>({
    active: false,
    startX: 0,
    startCamX: 0,
    moved: false
  });

  // Sincronizar ajustes (ej. Calidad Gráfica RTX) en vivo sin reiniciar la partida
  useEffect(() => {
    if (stateRef.current) {
      stateRef.current.saveData = saveData;
    }
    const canvas = canvasRef.current;
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      const q = saveData.settings?.graphicsQuality ?? 'high';
      const maxDpr = q === 'low' ? 0.85 : q === 'medium' ? 1.25 : q === 'rtx' ? 2.25 : 1.75;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
    }
  }, [saveData]);

  useEffect(() => {
    const battleState = createInitialBattleState(stage, unitDB, saveData);
    stateRef.current = battleState;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const q = stateRef.current?.saveData.settings?.graphicsQuality ?? 'high';
      const maxDpr = q === 'low' ? 0.85 : q === 'medium' ? 1.25 : q === 'rtx' ? 2.25 : 1.75;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
    };
    resize();
    window.addEventListener('resize', resize);

    const onKeyDown = (e: KeyboardEvent) => {
      if (!stateRef.current) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        stateRef.current.playerMoveInput = -1;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        stateRef.current.playerMoveInput = 1;
      } else if (e.key === ' ') {
        triggerControlledSkill(stateRef.current);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (!stateRef.current) return;
      if (['ArrowLeft', 'ArrowRight', 'a', 'A', 'd', 'D'].includes(e.key)) {
        stateRef.current.playerMoveInput = 0;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    let rafId = 0;
    let lastTime = performance.now();
    let hudTick = 0;

    const loop = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      const s = stateRef.current;
      if (s) {
        const result = stepBattleSimulation(s, dt);
        renderBattleCanvas(canvas, s);

        hudTick += dt;
        if (hudTick >= 0.08 || result) {
          hudTick = 0;
          setHud({
            energy: Math.floor(s.energy),
            maxEnergy: s.maxEnergy,
            bagLevel: s.bagLevel,
            maxBagLevel: s.maxBagLevel,
            bagUpgradeCost: s.bagUpgradeCost,
            allyCount: s.allies.filter((u) => !u.isStructure && u.hp > 0).length,
            popCap: s.populationCap,
            stance: s.stance,
            allyBaseHp: s.allyBase.hp,
            allyBaseMaxHp: s.allyBase.maxHp,
            enemyBaseHp: s.enemyBase.hp,
            enemyBaseMaxHp: s.enemyBase.maxHp,
            cooldowns: { ...s.deployCooldowns },
            skillCooldown: s.playerSkillCooldown,
            packHowlCharge: Math.floor(s.packHowlCharge),
            packHowlActive: s.packHowlActiveTimer > 0,
            packHowlUsed: s.packHowlUsed,
            packSynergyActive: s.packSynergyActive,
            bannerText: s.bannerText,
            paused: s.paused
          });
        }

        if (result) {
          audioService.playSfx(result.victory ? 'victory' : 'defeat');
          onFinishBattle(result);
          return;
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, unitDB, onFinishBattle]);

  const setStance = (stance: TacticalStance) => {
    if (!stateRef.current) return;
    stateRef.current.stance = stance;
    audioService.playSfx('click');
  };

  const togglePause = () => {
    if (!stateRef.current) return;
    stateRef.current.paused = !stateRef.current.paused;
    audioService.playSfx('click');
  };

  const cycleControlledWolf = () => {
    const s = stateRef.current;
    if (!s || s.allies.length === 0) return;
    const alive = s.allies.filter((u) => !u.isStructure && u.hp > 0);
    if (alive.length === 0) return;
    const idx = alive.findIndex((u) => u.uid === s.controlledUnitUid);
    s.controlledUnitUid = alive[(idx + 1) % alive.length].uid;
    audioService.playSfx('click');
  };

  const handleDeploy = (unitId: string) => {
    if (!stateRef.current) return;
    if (deployAllyUnit(stateRef.current, unitId)) {
      audioService.playSfx('deploy');
    }
  };

  const handleBagUpgrade = () => {
    if (!stateRef.current) return;
    if (upgradeBagInBattle(stateRef.current)) {
      audioService.playSfx('upgrade');
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      {/* Canvas 2D de batalla (arrastrar para cámara libre, tap en lobo para seguir/controlar) */}
      <canvas
        ref={canvasRef}
        className="w-full h-full block touch-none cursor-grab active:cursor-grabbing"
        onPointerDown={(e) => {
          const s = stateRef.current;
          if (!s) return;
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          camDragRef.current = {
            active: true,
            startX: e.clientX,
            startCamX: s.cameraX,
            moved: false
          };
        }}
        onPointerMove={(e) => {
          const s = stateRef.current;
          if (!s || !camDragRef.current.active) return;
          const dx = e.clientX - camDragRef.current.startX;
          if (Math.abs(dx) > 6) {
            camDragRef.current.moved = true;
            s.controlledUnitUid = null;
          }
          const rect = e.currentTarget.getBoundingClientRect();
          const worldPerPx = BATTLE_VIEW_WIDTH / Math.max(1, rect.width);
          const maxCam = Math.max(0, s.logicalWidth - BATTLE_VIEW_WIDTH);
          s.cameraX = Math.max(0, Math.min(maxCam, camDragRef.current.startCamX - dx * worldPerPx));
        }}
        onPointerUp={(e) => {
          const s = stateRef.current;
          if (!s) return;
          const wasClick = !camDragRef.current.moved;
          camDragRef.current.active = false;
          if (wasClick) {
            const rect = e.currentTarget.getBoundingClientRect();
            const relX = (e.clientX - rect.left) / Math.max(1, rect.width);
            const worldX = s.cameraX + relX * BATTLE_VIEW_WIDTH;
            selectAllyUnitAtScreenX(s, worldX);
          }
        }}
        onPointerCancel={() => {
          camDragRef.current.active = false;
        }}
      />

      {/* HUD Superior Izquierdo: Botones circulares dorados (máx 7 lobos equipados) */}
      <div className="absolute top-2 left-2 sm:left-3 z-20 flex flex-col items-start gap-2">
        <div className="flex flex-wrap items-start gap-1.5 max-w-[66vw]">
          {saveData.loadout
            .filter((unitId) => saveData.unlockedAllies.includes(unitId))
            .slice(0, 7)
            .map((unitId) => {
            const unit = unitDB.allies[unitId];
            if (!unit) return null;
            const cost = unit.stats.cost ?? 50;
            const cd = hud?.cooldowns[unitId] ?? 0;
            const canAfford = (hud?.energy ?? 0) >= cost && cd <= 0;
            const skinId = saveData.equippedSkins[unitId] ?? 'classic';

            return (
              <button
                key={unitId}
                type="button"
                disabled={!canAfford}
                onClick={() => handleDeploy(unitId)}
                className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-full border-3 flex flex-col items-center justify-center shadow-lg transition cursor-pointer ${
                  canAfford
                    ? 'bg-gradient-to-b from-[#fde047] to-[#eab308] border-[#78350f] hover:scale-105 active:scale-95'
                    : 'bg-gradient-to-b from-[#a16207] to-[#713f12] border-[#451a03] opacity-70'
                }`}
              >
                <WolfIllustration unitId={unitId} skinId={skinId} className="w-7 h-7 sm:w-8 sm:h-8 -mt-1" />
                <span className="text-[10px] font-black text-slate-950 leading-none -mt-1">
                  {cost}
                </span>
                {cd > 0 && (
                  <span className="absolute inset-0 rounded-full bg-black/65 flex items-center justify-center text-white font-black text-xs">
                    {cd.toFixed(1)}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Botones de Bolsa + Aullido Lunar */}
        {hud && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={hud.bagLevel >= hud.maxBagLevel || hud.energy < hud.bagUpgradeCost}
              onClick={handleBagUpgrade}
              title="Mejorar Bolsa y Pico Minero"
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-b from-[#fde047] to-[#eab308] border-3 border-[#78350f] shadow-lg flex flex-col items-center justify-center cursor-pointer disabled:opacity-55 hover:scale-105"
            >
              <Zap className="w-4 h-4 text-slate-950 fill-slate-950" />
              <span className="text-[9px] font-black text-slate-950 leading-none">
                {hud.bagLevel >= hud.maxBagLevel ? 'MAX' : hud.bagUpgradeCost}
              </span>
            </button>

            {!hud.packHowlUsed && (
              <button
                type="button"
                disabled={hud.packHowlCharge < 100 || hud.packHowlActive}
                onClick={() => stateRef.current && triggerPackHowl(stateRef.current)}
                title="Aullido Lunar (1 uso por partida: +35% Velocidad y +25% Daño)"
                className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full border-3 shadow-lg flex flex-col items-center justify-center cursor-pointer transition ${
                  hud.packHowlActive
                    ? 'bg-sky-400 border-white animate-pulse text-slate-950'
                    : hud.packHowlCharge >= 100
                      ? 'bg-gradient-to-b from-sky-400 to-blue-700 border-sky-200 text-white hover:scale-110 shadow-[0_0_12px_#38bdf8]'
                      : 'bg-slate-800/85 border-slate-600 text-sky-200 opacity-80'
                }`}
              >
                <Moon className="w-4 h-4" />
                <span className="text-[9px] font-black leading-none">
                  {hud.packHowlActive ? 'ON' : `${hud.packHowlCharge}%`}
                </span>
              </button>
            )}

            {hud.packSynergyActive && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-600/90 border border-emerald-300 text-[10px] font-black text-white shadow">
                Instinto +10%
              </span>
            )}
          </div>
        )}
      </div>

      {/* Banner central de eventos / jefe */}
      {hud?.bannerText && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
          <div className="wood-panel px-4 py-1 rounded-full">
            <span className="font-display font-black text-xs sm:text-sm text-amber-200 text-outline-sm">
              {hud.bannerText}
            </span>
          </div>
        </div>
      )}

      {/* HUD Superior Derecho: Energía/Población + Dial de esquina de madera (Imágenes 4 y 5) */}
      <div className="absolute top-0 right-0 z-20 flex items-start">
        {/* Placa de Energía y Población */}
        {hud && (
          <div className="wood-panel rounded-bl-xl px-3 py-1.5 mt-1 mr-[-14px] pr-6 flex flex-col gap-0.5">
            <div className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
              <span className="font-black text-white text-xs sm:text-sm tabular-nums text-outline-sm">
                {hud.energy}/{hud.maxEnergy}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-sky-300" />
              <span className="font-black text-white text-xs sm:text-sm tabular-nums text-outline-sm">
                {hud.allyCount}/{hud.popCap}
              </span>
            </div>
          </div>
        )}

        {/* Dial en cuarto de círculo de madera */}
        <div className="relative w-32 h-28 sm:w-36 sm:h-32 wood-panel rounded-bl-[100%] border-t-0 border-r-0 shadow-2xl">
          {/* Botón Pausa en la esquina superior derecha */}
          <button
            type="button"
            onClick={togglePause}
            aria-label="Pausa"
            className="absolute top-2 right-2 w-8 h-8 rounded-full bg-amber-950/80 border-2 border-amber-700 flex items-center justify-center text-amber-200 hover:brightness-125 cursor-pointer"
          >
            {hud?.paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>

          {/* Postura: Retirada / Guarida */}
          <button
            type="button"
            onClick={() => setStance('retreat')}
            title="Retirada a la Estatua"
            className={`absolute top-2 left-4 w-9 h-9 rounded-full border-2 flex items-center justify-center cursor-pointer transition ${
              hud?.stance === 'retreat'
                ? 'bg-yellow-400 border-white text-slate-950 scale-110 shadow-[0_0_10px_#fde047]'
                : 'bg-amber-900/80 border-amber-700 text-amber-200'
            }`}
          >
            <Castle className="w-4 h-4" />
          </button>

          {/* Postura: Defensa */}
          <button
            type="button"
            onClick={() => setStance('defend')}
            title="Defender Base"
            className={`absolute top-11 left-10 w-9 h-9 rounded-full border-2 flex items-center justify-center cursor-pointer transition ${
              hud?.stance === 'defend'
                ? 'bg-yellow-400 border-white text-slate-950 scale-110 shadow-[0_0_10px_#fde047]'
                : 'bg-amber-900/80 border-amber-700 text-amber-200'
            }`}
          >
            <Shield className="w-4 h-4" />
          </button>

          {/* Postura: Ataque */}
          <button
            type="button"
            onClick={() => setStance('attack')}
            title="Atacar!"
            className={`absolute bottom-2 right-3 w-9 h-9 rounded-full border-2 flex items-center justify-center cursor-pointer transition ${
              hud?.stance === 'attack'
                ? 'bg-yellow-400 border-white text-slate-950 scale-110 shadow-[0_0_10px_#fde047]'
                : 'bg-amber-900/80 border-amber-700 text-amber-200'
            }`}
          >
            <Swords className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Controles táctiles inferiores (Joystick izquierdo + Botones de acción derechos - Imagen 5) */}
      <div className="absolute bottom-3 left-4 z-20 flex items-center gap-2">
        <div
          className="w-20 h-20 rounded-full border-2 border-white/40 bg-black/25 backdrop-blur-[1px] flex items-center justify-center touch-none"
          onPointerDown={(e) => {
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
            joyDragRef.current = { active: true, startX: e.clientX };
          }}
          onPointerMove={(e) => {
            if (!joyDragRef.current.active || !stateRef.current) return;
            const dx = Math.max(-24, Math.min(24, e.clientX - joyDragRef.current.startX));
            setJoyOffset(dx);
            stateRef.current.playerMoveInput = dx / 24;
          }}
          onPointerUp={() => {
            joyDragRef.current.active = false;
            setJoyOffset(0);
            if (stateRef.current) stateRef.current.playerMoveInput = 0;
          }}
          onPointerCancel={() => {
            joyDragRef.current.active = false;
            setJoyOffset(0);
            if (stateRef.current) stateRef.current.playerMoveInput = 0;
          }}
        >
          <div
            className="w-9 h-9 rounded-full bg-white/70 border-2 border-white shadow"
            style={{ transform: `translateX(${joyOffset}px)` }}
          />
        </div>
      </div>

      <div className="absolute bottom-3 right-4 z-20 flex items-center gap-3">
        <button
          type="button"
          onClick={cycleControlledWolf}
          title="Cambiar lobo controlado"
          className="w-13 h-13 rounded-full border-2 border-white/50 bg-black/35 text-white flex items-center justify-center active:scale-95 cursor-pointer"
        >
          <RefreshCw className="w-6 h-6" />
        </button>

        <button
          type="button"
          disabled={(hud?.skillCooldown ?? 0) > 0}
          onClick={() => stateRef.current && triggerControlledSkill(stateRef.current)}
          title="Ataque especial del lobo controlado"
          className="relative w-15 h-15 rounded-full border-2 border-yellow-300/80 bg-black/45 text-yellow-300 flex items-center justify-center active:scale-95 disabled:opacity-50 cursor-pointer"
        >
          <Swords className="w-7 h-7" />
          {(hud?.skillCooldown ?? 0) > 0 && (
            <span className="absolute inset-0 rounded-full bg-black/70 flex items-center justify-center text-white text-xs font-black">
              {hud?.skillCooldown.toFixed(1)}
            </span>
          )}
        </button>
      </div>

      {/* Overlay de Pausa */}
      {hud?.paused && (
        <div className="absolute inset-0 z-30 bg-black/65 flex items-center justify-center">
          <div className="wood-panel-dark rounded-2xl p-6 w-72 text-center flex flex-col gap-3">
            <h3 className="font-display font-black text-2xl text-amber-300 text-outline-sm">
              PAUSA
            </h3>
            <button
              type="button"
              onClick={togglePause}
              className="glossy-btn glossy-green rounded-xl py-2 text-white font-black cursor-pointer"
            >
              Continuar
            </button>
            <button
              type="button"
              onClick={onOpenSettings}
              className="glossy-btn glossy-blue rounded-xl py-2 text-white font-black cursor-pointer"
            >
              Ajustes & Gráficos
            </button>
            <button
              type="button"
              onClick={onRetreat}
              className="glossy-btn glossy-red rounded-xl py-2 text-white font-black cursor-pointer"
            >
              Retirarse al Mapa
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
