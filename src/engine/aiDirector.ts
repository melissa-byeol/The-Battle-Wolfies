import { audioService } from '../services/audio';
import type { BattleState, BattleUnit } from './types';

export type UnitUidFactory = () => string;

export function createEnemyUnitInstance(
  state: BattleState,
  unitId: string,
  nextUid: UnitUidFactory
): BattleUnit | null {
  const def = state.unitDB.enemies[unitId];
  if (!def) return null;

  const activeEnemies = state.enemies.filter((u) => u.hp > 0);
  if (activeEnemies.length >= state.stage.fieldLimits.maxEnemiesInField) return null;

  const perLimit = state.stage.fieldLimits.perUnitLimit?.[unitId];
  if (typeof perLimit === 'number') {
    const countOfType = activeEnemies.filter((u) => u.id === unitId).length;
    if (countOfType >= perLimit) return null;
  }

  const stageDiffMult = 1 + (state.stage.stage - 1) * 0.08;
  const mult = state.stage.enemyMultiplier * stageDiffMult;
  const hp = Math.max(12, Math.round(def.stats.hp * mult));
  const atk = unitId === 'lobito_obrero' ? 0 : Math.max(3, Math.round(def.stats.atk * mult));

  const enemyBodyColor =
    unitId === 'lobo_chaman_oscuro'
      ? '#4c1d95'
      : def.isBoss
        ? '#3b0712'
        : '#991b1b';

  return {
    uid: nextUid(),
    id: def.id,
    name: def.name,
    faction: 'ENEMY',
    color: enemyBodyColor,
    accentColor: def.isBoss ? '#facc15' : unitId === 'lobo_chaman_oscuro' ? '#c084fc' : '#f87171',
    scale: def.scale ?? 1,
    x: state.enemyBaseX - 42,
    y: state.laneY,
    hp,
    maxHp: hp,
    atk,
    armor: def.stats.armor,
    resistance: def.stats.resistance,
    speed: def.stats.speed,
    range: def.stats.range,
    reload: def.stats.reload,
    lifeSteal: 0,
    isBoss: Boolean(def.isBoss),
    isStructure: false,
    attackTimer: 0.3,
    stunTimer: 0,
    restTimer: 0,
    slowTimer: 0,
    walkPhase: Math.random() * Math.PI * 2,
    attackAnim: 0,
    hitFlash: 0,
    facing: -1,
    traits: def.traits ?? [],
    antiTraits: def.antiTraits ?? [],
    antiTraitBonus: def.antiTraitBonus,
    knockbackImmune: Boolean(def.knockbackImmune || def.immunities?.knockback),
    stunImmune: Boolean(def.immunities?.stun),
    projectile: def.projectile,
    lowHpBurstSkill: def.lowHpBurstSkill,
    steelfangKit: def.steelfangKit,
    hasEnraged: false,
    attackCount: 0,
    minerState: 'to_ore',
    mineProgress: 0,
    carryingGold: 0
  };
}

export function spawnEnemyUnit(
  state: BattleState,
  unitId: string,
  nextUid: UnitUidFactory,
  logMsg?: string
): boolean {
  const enemy = createEnemyUnitInstance(state, unitId, nextUid);
  if (!enemy) return false;

  state.enemies.push(enemy);
  if (enemy.isBoss) {
    audioService.playSfx('boss');
    // Transición progresiva a música de Jefe al aparecer un Boss / Mini-Jefe
    const bossTrack = enemy.id === 'steelfang' ? 'steelfang_battle1' : 'hardstage';
    audioService.playTrack(bossTrack, 1400);
  }
  if (logMsg) {
    state.bannerText = logMsg;
    state.bannerTimer = 2.8;
  }
  return true;
}

export function updateEnemyAIDirector(
  state: BattleState,
  dt: number,
  nextUid: UnitUidFactory
): void {
  // Tiempo de gracia oculto (~15s): se rompe si el jugador cruza la mitad del mapa
  const midMapX = (state.allyBaseX + state.enemyBaseX) / 2;
  const playerCrossedMid = state.allies.some((u) => u.hp > 0 && u.x > midMapX);

  if (state.graceTimer > 0) {
    if (playerCrossedMid) {
      state.graceTimer = 0;
    } else {
      state.graceTimer = Math.max(0, state.graceTimer - dt);
      return;
    }
  }

  // Spawns base de la etapa
  const sp = state.stage.spawns;
  if (sp.mode === 'loop') {
    state.loopTimer += dt;
    if (state.loopTimer >= sp.interval) {
      state.loopTimer -= sp.interval;
      spawnEnemyUnit(state, sp.unitId, nextUid);
    }
  } else {
    state.cycleTimer += dt;
    sp.events.forEach((ev, idx) => {
      const done = state.triggeredInCycle.has(idx) || state.permanentlyTriggered.has(idx);
      if (!done && state.cycleTimer >= ev.at) {
        state.triggeredInCycle.add(idx);
        if (ev.spawnOnce) state.permanentlyTriggered.add(idx);
        const count = ev.count ?? 1;
        for (let i = 0; i < count; i++) {
          spawnEnemyUnit(state, ev.unitId, nextUid, i === 0 ? ev.logMsg || ev.dialogue : undefined);
        }
      }
    });
    if (sp.loop && state.cycleTimer >= sp.cycleDuration) {
      state.cycleTimer -= sp.cycleDuration;
      state.triggeredInCycle.clear();
    }
  }

  // Director Táctico Reactivo
  state.aiDecisionTimer -= dt;
  if (state.aiDecisionTimer > 0) return;
  state.aiDecisionTimer = Math.max(1.3, 2.4 - state.stage.stage * 0.1);

  const baseHpRatio = state.enemyBase.hp / state.enemyBase.maxHp;
  const alliesNearEnemyBase = state.allies.filter(
    (u) => u.hp > 0 && state.enemyBaseX - u.x < 270
  ).length;

  state.enemyStance = baseHpRatio < 0.45 || alliesNearEnemyBase >= 2 ? 'defend' : 'attack';

  // Reemplazar minero enemigo si murió y queda oro en su lado
  const enemyMiners = state.enemies.filter((e) => e.hp > 0 && e.id === 'lobito_obrero').length;
  const enemyGoldLeft = state.oreVeins.some((v) => !v.isAllySide && v.remainingGold > 0);
  if (enemyMiners === 0 && enemyGoldLeft && state.enemyEnergy >= 80) {
    if (spawnEnemyUnit(state, 'lobito_obrero', nextUid)) {
      state.enemyEnergy -= 80;
      return;
    }
  }

  // Contra-oleada con unidades exclusivas del enemigo según la etapa
  if (state.enemyEnergy >= 100 && state.stage.stage >= 2) {
    const allyRanged = state.allies.filter((u) => u.hp > 0 && u.range >= 8).length;
    const allyMelee = state.allies.filter((u) => u.hp > 0 && !u.isStructure && u.range < 8).length;

    let counterId = 'lobito';
    if (state.stage.stage >= 8 && state.enemyEnergy >= 260 && Math.random() < 0.4) {
      counterId = 'lobo_berserker';
    } else if (state.stage.stage >= 6 && allyMelee >= 2 && state.enemyEnergy >= 160) {
      counterId = 'lobo_chaman_oscuro';
    } else if (state.stage.stage >= 4 && allyRanged >= 2 && Math.random() < 0.55) {
      counterId = 'cachorrito_explosivo';
    } else if (allyRanged > allyMelee && state.stage.stage >= 4) {
      counterId = 'cachorrito_travieso';
    } else if (allyMelee >= 3 && state.stage.stage >= 4) {
      counterId = 'lobito_resortero';
    } else if (state.stage.stage >= 3) {
      counterId = 'lobito_espadachin';
    }

    const cost = counterId === 'lobo_berserker' ? 240 : counterId === 'lobo_chaman_oscuro' ? 150 : 95;
    if (state.enemyEnergy >= cost && spawnEnemyUnit(state, counterId, nextUid)) {
      state.enemyEnergy -= cost;
    }
  }
}
