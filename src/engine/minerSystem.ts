import { audioService } from '../services/audio';
import type { BattleState, BattleUnit } from './types';

export function emitSparks(
  state: BattleState,
  x: number,
  y: number,
  color: string,
  count = 6
): void {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const spd = 45 + Math.random() * 90;
    state.sparks.push({
      x,
      y,
      vx: Math.cos(angle) * spd,
      vy: Math.sin(angle) * spd - 35,
      color,
      size: 2 + Math.random() * 2.5,
      life: 0.28 + Math.random() * 0.2
    });
  }
}

/**
 * Comportamiento de minería para Lobitos Obreros de ambos bandos.
 * Los mineros NO pueden defenderse ni atacar.
 * La energía solo se suma al entregar el oro en la base.
 */
export function updateMinerBehavior(state: BattleState, unit: BattleUnit, dt: number): boolean {
  if (unit.id !== 'lobito_obrero') return false;

  const isAlly = unit.faction === 'ALLY';
  const ownBaseX = isAlly ? state.allyBaseX + 38 : state.enemyBaseX - 38;
  const speedMult = isAlly ? state.minerSpeedBonus : 1.0;

  // En postura Retirada, el minero corre a resguardarse en su base
  if (isAlly && state.stance === 'retreat') {
    const dx = ownBaseX - unit.x;
    if (Math.abs(dx) > 12) {
      unit.facing = dx > 0 ? 1 : -1;
      unit.x += unit.facing * unit.speed * 18 * speedMult * dt;
      unit.walkPhase += dt * 10;
    }
    return true;
  }

  // Entregando oro en la base
  if (unit.minerState === 'to_base') {
    const dx = ownBaseX - unit.x;
    if (Math.abs(dx) > 14) {
      unit.facing = dx > 0 ? 1 : -1;
      unit.x += unit.facing * unit.speed * 17 * speedMult * dt;
      unit.walkPhase += dt * 9;
    } else {
      if (unit.carryingGold > 0) {
        if (isAlly) {
          state.energy = Math.min(state.maxEnergy, state.energy + unit.carryingGold);
          state.packHowlCharge = Math.min(100, state.packHowlCharge + 8);
          state.floatingTexts.push({
            x: ownBaseX,
            y: state.laneY - 78,
            text: `+${unit.carryingGold} ⚡`,
            color: '#fde047',
            life: 1.0
          });
        } else {
          state.enemyEnergy = Math.min(600, state.enemyEnergy + unit.carryingGold);
        }
        unit.carryingGold = 0;
      }
      unit.minerState = 'to_ore';
    }
    return true;
  }

  // Buscar vetas disponibles: primero en su lado; si se agotan, cruza al otro lado
  const ownVeins = state.oreVeins.filter((v) => v.isAllySide === isAlly && v.remainingGold > 0);
  const allVeins = state.oreVeins.filter((v) => v.remainingGold > 0);
  const pool = ownVeins.length > 0 ? ownVeins : allVeins;

  if (pool.length === 0) {
    const dx = ownBaseX - unit.x;
    if (Math.abs(dx) > 20) {
      unit.facing = dx > 0 ? 1 : -1;
      unit.x += unit.facing * unit.speed * 14 * dt;
      unit.walkPhase += dt * 8;
    }
    return true;
  }

  let targetVein = pool[0];
  let bestDist = Math.abs(targetVein.x - unit.x);
  for (const v of pool) {
    const d = Math.abs(v.x - unit.x);
    if (d < bestDist) {
      bestDist = d;
      targetVein = v;
    }
  }

  if (unit.minerState === 'to_ore') {
    const dx = targetVein.x - unit.x;
    if (Math.abs(dx) > 16) {
      unit.facing = dx > 0 ? 1 : -1;
      unit.x += unit.facing * unit.speed * 18 * speedMult * dt;
      unit.walkPhase += dt * 10;
    } else {
      unit.minerState = 'mining';
      unit.mineProgress = 0;
    }
  } else if (unit.minerState === 'mining') {
    unit.facing = targetVein.x >= unit.x ? 1 : -1;
    unit.mineProgress += dt * speedMult;

    if (Math.floor((unit.mineProgress - dt * speedMult) * 1.7) !== Math.floor(unit.mineProgress * 1.7)) {
      unit.attackAnim = 0.28;
      emitSparks(state, targetVein.x, state.laneY - 16, '#fde047', 5);
      if (isAlly) audioService.playSfx('mine');
    }

    if (unit.mineProgress >= 2.1) {
      const baseYield = isAlly ? 35 + state.minerYieldBonus : 35;
      const amount = Math.min(baseYield, targetVein.remainingGold);
      targetVein.remainingGold -= amount;
      unit.carryingGold = amount;
      unit.minerState = 'to_base';
    }
  }

  return true;
}
