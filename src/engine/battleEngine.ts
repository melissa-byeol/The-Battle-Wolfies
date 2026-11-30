import { WOLF_SKINS } from '../data/catalog';
import { getAllyStatsAtLevel } from '../data/units';
import { audioService } from '../services/audio';
import type { BattleResult, SaveData, StageConfig, UnitDB } from '../types/game';
import { createEnemyUnitInstance, spawnEnemyUnit, updateEnemyAIDirector } from './aiDirector';
import { emitSparks, updateMinerBehavior } from './minerSystem';
import {
  BATTLE_VIEW_WIDTH,
  RANGE_TO_PX,
  STUD_TO_PX,
  type BattleState,
  type BattleUnit,
  type OreVein
} from './types';

export { BATTLE_VIEW_WIDTH, type BattleState, type BattleUnit } from './types';
export { renderBattleCanvas } from './battleRenderer';

let uidCounter = 1;
const nextUid = () => `u_${uidCounter++}`;

function createAllyMiner(
  unitDB: UnitDB,
  saveData: SaveData,
  startX: number,
  laneY: number
): BattleUnit {
  const def = unitDB.allies['lobito_obrero'];
  const lv = saveData.unitLevels['lobito_obrero'] ?? 1;
  const stats = getAllyStatsAtLevel(def, lv);
  const skinId = saveData.equippedSkins['lobito_obrero'] ?? 'classic';
  const skin = WOLF_SKINS.find((s) => s.id === skinId) ?? WOLF_SKINS[0];

  return {
    uid: nextUid(),
    id: 'lobito_obrero',
    name: def.name,
    faction: 'ALLY',
    color: skin.id === 'classic' ? '#fef3c7' : skin.color,
    accentColor: skin.accentColor,
    scale: def.scale ?? 1,
    x: startX,
    y: laneY,
    hp: Math.round(stats.hp * (skin.hpMult ?? 1)),
    maxHp: Math.round(stats.hp * (skin.hpMult ?? 1)),
    atk: 0,
    armor: stats.armor + (skin.armorBonus ?? 0),
    resistance: stats.resistance,
    speed: stats.speed * (skin.speedMult ?? 1),
    range: stats.range,
    reload: stats.reload,
    lifeSteal: 0,
    isBoss: false,
    isStructure: false,
    attackTimer: 0.2,
    stunTimer: 0,
    restTimer: 0,
    slowTimer: 0,
    walkPhase: Math.random() * Math.PI * 2,
    attackAnim: 0,
    hitFlash: 0,
    facing: 1,
    traits: def.traits ?? [],
    antiTraits: [],
    knockbackImmune: false,
    stunImmune: false,
    hasEnraged: false,
    attackCount: 0,
    minerState: 'to_ore',
    mineProgress: 0,
    carryingGold: 0
  };
}

export function createInitialBattleState(
  stage: StageConfig,
  unitDB: UnitDB,
  saveData: SaveData
): BattleState {
  const arenaPx = Math.max(1360, stage.arenaLengthStuds * STUD_TO_PX);
  const allyBaseX = 140;
  const enemyBaseX = allyBaseX + arenaPx;
  const logicalWidth = enemyBaseX + 160;
  const laneY = 330;

  const upg = saveData.shopUpgrades;
  const statueBonus = 1 + (upg.statueArmorLevel ?? 0) * 0.15 + (upg.hammerTower ? 0.5 : 0);
  const allyMaxHp = Math.round(stage.allyBase.maxHp * statueBonus);

  const stageDiffMult = 1 + (stage.stage - 1) * 0.08;
  const enemyBaseHp = Math.round(stage.enemyBase.hp * stageDiffMult);

  const maxBagLevel = upg.investorGenerator ? 6 : 4;
  const maxEnergy = 300 + upg.bagCapacityLevel * 100;
  const startEnergy = 110 + upg.budgetBoostLevel * 45;

  // Vetas de oro abundantes y duraderas en ambos lados
  const oreVeins: OreVein[] = [
    { id: 'v1', x: allyBaseX + 95, y: laneY, isAllySide: true, remainingGold: 300, maxGold: 300, shimmerPhase: 0 },
    { id: 'v2', x: allyBaseX + 148, y: laneY, isAllySide: true, remainingGold: 300, maxGold: 300, shimmerPhase: 1.2 },
    { id: 'v3', x: allyBaseX + 201, y: laneY, isAllySide: true, remainingGold: 300, maxGold: 300, shimmerPhase: 2.4 },
    { id: 'v4', x: allyBaseX + 254, y: laneY, isAllySide: true, remainingGold: 300, maxGold: 300, shimmerPhase: 3.1 },
    { id: 'e1', x: enemyBaseX - 105, y: laneY, isAllySide: false, remainingGold: 300, maxGold: 300, shimmerPhase: 0.7 },
    { id: 'e2', x: enemyBaseX - 160, y: laneY, isAllySide: false, remainingGold: 300, maxGold: 300, shimmerPhase: 1.9 },
    { id: 'e3', x: enemyBaseX - 215, y: laneY, isAllySide: false, remainingGold: 300, maxGold: 300, shimmerPhase: 2.9 }
  ];

  const starterMinersCount = 1 + (upg.extraMinersLevel ?? 0);
  const starterMiners = Array.from({ length: starterMinersCount }, (_, idx) =>
    createAllyMiner(unitDB, saveData, allyBaseX + 44 + idx * 18, laneY)
  );

  const state: BattleState = {
    stage,
    unitDB,
    saveData,
    logicalWidth,
    laneY,
    allyBaseX,
    enemyBaseX,
    allyBase: { hp: allyMaxHp, maxHp: allyMaxHp },
    enemyBase: { hp: enemyBaseHp, maxHp: enemyBaseHp },
    oreVeins,
    energy: Math.min(maxEnergy, startEnergy),
    maxEnergy,
    bagLevel: 1,
    maxBagLevel,
    bagUpgradeCost: 160,
    minerSpeedBonus: upg.nextGenGenerator ? 1.4 : 1.0,
    minerYieldBonus: upg.strongerGeneratorLevel * 10,
    populationCap: 40,
    stance: 'attack',
    enemyStance: 'attack',
    enemyEnergy: 70 + stage.stage * 10,
    graceTimer: 15.0,
    aiDecisionTimer: 1.6,
    loopTimer: 0,
    cycleTimer: 0,
    triggeredInCycle: new Set(),
    permanentlyTriggered: new Set(),
    allies: starterMiners,
    enemies: [],
    projectiles: [],
    floatingTexts: [],
    slashEffects: [],
    sparks: [],
    dashTrails: [],
    deployCooldowns: {},
    controlledUnitUid: null,
    playerMoveInput: 0,
    playerSkillCooldown: 0,
    packHowlCharge: 35,
    packHowlActiveTimer: 0,
    packHowlUsed: false,
    packSynergyActive: false,
    ballistaTimer: 12,
    hammerTimer: 8,
    elapsed: 0,
    enemiesDefeated: 0,
    paused: false,
    finished: false,
    bannerText: `Etapa ${stage.chapter}-${stage.stage}: ${stage.name}`,
    bannerTimer: 2.4,
    cameraX: 0
  };

  // Minero inicial del equipo enemigo
  const enemyMiner = createEnemyUnitInstance(state, 'lobito_obrero', nextUid);
  if (enemyMiner) state.enemies.push(enemyMiner);

  return state;
}

export function selectAllyUnitAtScreenX(state: BattleState, worldX: number): boolean {
  let closest: BattleUnit | null = null;
  let minDist = 36;
  for (const u of state.allies) {
    if (u.hp <= 0 || u.isStructure) continue;
    const d = Math.abs(u.x - worldX);
    if (d < minDist) {
      minDist = d;
      closest = u;
    }
  }
  state.controlledUnitUid = closest ? closest.uid : null;
  return Boolean(closest);
}

export function triggerPackHowl(state: BattleState): boolean {
  if (state.packHowlUsed || state.packHowlCharge < 100 || state.packHowlActiveTimer > 0) return false;
  state.packHowlUsed = true;
  state.packHowlCharge = 0;
  state.packHowlActiveTimer = 6.0;
  audioService.playSfx('howl');
  state.bannerText = '🌙 ¡AULLIDO LUNAR! (+35% Vel / +25% Daño)';
  state.bannerTimer = 2.4;
  return true;
}

export function deployAllyUnit(state: BattleState, unitId: string): boolean {
  if (state.finished || state.paused) return false;
  const def = state.unitDB.allies[unitId];
  if (!def) return false;

  if ((state.deployCooldowns[unitId] ?? 0) > 0) return false;
  const cost = def.stats.cost ?? 50;
  if (state.energy < cost) return false;

  const aliveAllies = state.allies.filter((u) => !u.isStructure && u.hp > 0).length;
  if (aliveAllies >= state.populationCap) return false;

  state.energy -= cost;
  state.deployCooldowns[unitId] = def.stats.dcd ?? 3;

  if (unitId === 'lobito_obrero') {
    state.allies.push(createAllyMiner(state.unitDB, state.saveData, state.allyBaseX + 42, state.laneY));
    return true;
  }

  const lv = state.saveData.unitLevels[unitId] ?? 1;
  const baseStats = getAllyStatsAtLevel(def, lv);
  const skinId = state.saveData.equippedSkins[unitId] ?? 'classic';
  const skin = WOLF_SKINS.find((s) => s.id === skinId) ?? WOLF_SKINS[0];

  const unit: BattleUnit = {
    uid: nextUid(),
    id: def.id,
    name: def.name,
    faction: 'ALLY',
    color: skin.id === 'classic' ? '#f8fafc' : skin.color,
    accentColor: skin.accentColor,
    scale: def.scale ?? 1,
    x: state.allyBaseX + 42,
    y: state.laneY,
    hp: Math.round(baseStats.hp * (skin.hpMult ?? 1)),
    maxHp: Math.round(baseStats.hp * (skin.hpMult ?? 1)),
    atk: Math.round(baseStats.atk * (skin.atkMult ?? 1)),
    armor: baseStats.armor + (skin.armorBonus ?? 0),
    resistance: baseStats.resistance,
    speed: baseStats.speed * (skin.speedMult ?? 1),
    range: baseStats.range,
    reload: baseStats.reload,
    lifeSteal: skin.lifeSteal ?? 0,
    isBoss: Boolean(def.isBoss),
    isStructure: false,
    attackTimer: 0.2,
    stunTimer: 0,
    restTimer: 0,
    slowTimer: 0,
    walkPhase: Math.random() * Math.PI * 2,
    attackAnim: 0,
    hitFlash: 0,
    facing: 1,
    traits: def.traits ?? [],
    antiTraits: def.antiTraits ?? [],
    antiTraitBonus: def.antiTraitBonus,
    knockbackImmune: Boolean(def.knockbackImmune || def.immunities?.knockback),
    stunImmune: Boolean(def.immunities?.stun),
    projectile: def.projectile,
    steelfangKit: def.steelfangKit,
    hasEnraged: false,
    attackCount: 0,
    minerState: 'to_ore',
    mineProgress: 0,
    carryingGold: 0
  };

  state.allies.push(unit);
  return true;
}

export function upgradeBagInBattle(state: BattleState): boolean {
  if (state.bagLevel >= state.maxBagLevel || state.energy < state.bagUpgradeCost) return false;
  state.energy -= state.bagUpgradeCost;
  state.bagLevel += 1;
  state.maxEnergy += 120;
  state.minerYieldBonus += 6;
  state.minerSpeedBonus += 0.08;
  state.bagUpgradeCost += 140;
  state.floatingTexts.push({
    x: state.allyBaseX + 20,
    y: state.laneY - 115,
    text: `Bolsa Nv.${state.bagLevel}/${state.maxBagLevel}!`,
    color: '#fde047',
    life: 1.1
  });
  return true;
}

export function triggerControlledSkill(state: BattleState): boolean {
  if (state.playerSkillCooldown > 0 || !state.controlledUnitUid) return false;
  const unit = state.allies.find((u) => u.uid === state.controlledUnitUid && u.hp > 0);
  if (!unit || unit.id === 'lobito_obrero') return false;

  state.playerSkillCooldown = 3.5;
  unit.attackAnim = 0.4;

  // Habilidad especial específica por clase
  if (unit.projectile) {
    // Artilleros (Resortero / Dodgeball): Ráfaga triple
    audioService.playSfx('shoot');
    for (let i = 0; i < 3; i++) {
      state.projectiles.push({
        x: unit.x + unit.facing * (14 + i * 10),
        y: unit.y - 26 - i * 4,
        startX: unit.x,
        targetX: unit.x + unit.facing * 260,
        vx: unit.facing * unit.projectile.speedPx * 1.15,
        arcHeight: 16 + i * 8,
        progress: 0,
        totalDist: 260,
        damage: Math.round(unit.atk * 1.15),
        radius: unit.projectile.radius + 1,
        color: '#fde047',
        isAlly: true,
        knockbackPx: 14
      });
    }
    return true;
  }

  if (unit.id === 'lobo_alfa_guardian' || unit.id === 'lobito_primitivo') {
    // Colosos: Onda sísmica AoE + Aturdimiento
    audioService.playSfx('tower');
    state.slashEffects.push({
      x: unit.x + unit.facing * 24,
      y: unit.y - 20,
      dir: unit.facing,
      color: unit.id === 'lobo_alfa_guardian' ? '#38bdf8' : '#a3e635',
      life: 0.35,
      maxLife: 0.35,
      radius: 48
    });
    for (const foe of state.enemies) {
      if (foe.hp > 0 && Math.abs(foe.x - unit.x) <= 88) {
        const dmg = Math.round(unit.atk * 1.9);
        foe.hp -= dmg;
        foe.hitFlash = 0.2;
        if (!foe.stunImmune) foe.stunTimer = Math.max(foe.stunTimer, 1.2);
        emitSparks(state, foe.x, foe.y - 24, '#38bdf8', 9);
        state.floatingTexts.push({ x: foe.x, y: foe.y - 50, text: `💥 -${dmg}`, color: '#38bdf8', life: 0.9 });
        if (foe.hp <= 0) onEnemyKilled(state, foe);
      }
    }
    return true;
  }

  // Guerreros ágiles: Embestida con corte crítico
  audioService.playSfx('slash');
  const oldX = unit.x;
  unit.x = Math.min(state.enemyBaseX - 24, Math.max(state.allyBaseX + 24, unit.x + 62 * unit.facing));
  state.dashTrails.push({ x1: oldX, x2: unit.x, y: unit.y - 24, color: '#fde047', life: 0.35 });
  state.slashEffects.push({
    x: unit.x + unit.facing * 20,
    y: unit.y - 26,
    dir: unit.facing,
    color: '#fde047',
    life: 0.28,
    maxLife: 0.28,
    radius: 34
  });

  let hitAny = false;
  for (const foe of state.enemies) {
    if (foe.hp <= 0) continue;
    if (Math.abs(foe.x - unit.x) <= 64) {
      const dmg = Math.round(unit.atk * 2.1);
      foe.hp -= dmg;
      foe.hitFlash = 0.15;
      if (!foe.knockbackImmune) foe.x = Math.min(state.enemyBaseX - 20, foe.x + 26 * unit.facing);
      emitSparks(state, foe.x, foe.y - 26, '#fde047', 8);
      state.floatingTexts.push({ x: foe.x, y: foe.y - 48, text: `⚡ -${dmg}`, color: '#fde047', life: 0.9 });
      if (foe.hp <= 0) onEnemyKilled(state, foe);
      hitAny = true;
    }
  }

  if (!hitAny && Math.abs(state.enemyBaseX - unit.x) <= 84) {
    const dmg = Math.round(unit.atk * 1.6);
    state.enemyBase.hp = Math.max(0, state.enemyBase.hp - dmg);
    emitSparks(state, state.enemyBaseX, state.laneY - 40, '#fde047', 8);
    state.floatingTexts.push({ x: state.enemyBaseX, y: state.laneY - 90, text: `⚡ -${dmg}`, color: '#fde047', life: 0.9 });
  }
  return true;
}

function onEnemyKilled(state: BattleState, foe: BattleUnit) {
  state.enemiesDefeated += 1;
  const bounty = foe.isBoss ? 35 : 10;
  state.energy = Math.min(state.maxEnergy, state.energy + bounty);
  state.packHowlCharge = Math.min(100, state.packHowlCharge + (foe.isBoss ? 25 : 8));
  state.floatingTexts.push({ x: foe.x, y: foe.y - 58, text: `+${bounty} ⚡`, color: '#fde047', life: 0.85 });
}

function updateUnitsForFaction(state: BattleState, isAlly: boolean, dt: number): void {
  const units = isAlly ? state.allies : state.enemies;
  const foes = isAlly ? state.enemies : state.allies;
  const foeBase = isAlly ? state.enemyBase : state.allyBase;
  const ownBaseX = isAlly ? state.allyBaseX : state.enemyBaseX;
  const foeBaseX = isAlly ? state.enemyBaseX : state.allyBaseX;
  const stance = isAlly ? state.stance : state.enemyStance;
  const dir: 1 | -1 = isAlly ? 1 : -1;

  const howlSpeedMult = isAlly && state.packHowlActiveTimer > 0 ? 1.35 : 1.0;
  const howlAtkMult = isAlly && state.packHowlActiveTimer > 0 ? 1.25 : 1.0;
  const synergyAtkMult = isAlly && state.packSynergyActive ? 1.1 : 1.0;

  const allyThreateningEnemyBase = !isAlly
    ? foes.find((f) => f.hp > 0 && state.enemyBaseX - f.x < 340)
    : undefined;
  const activeCombatEnemies = !isAlly
    ? units.filter((u) => u.hp > 0 && !u.isStructure && u.id !== 'lobito_obrero')
    : [];

  for (const unit of units) {
    if (unit.hp <= 0) continue;
    if (unit.attackAnim > 0) unit.attackAnim = Math.max(0, unit.attackAnim - dt);
    if (unit.hitFlash > 0) unit.hitFlash = Math.max(0, unit.hitFlash - dt);
    if (unit.slowTimer > 0) unit.slowTimer = Math.max(0, unit.slowTimer - dt);
    if (unit.stunTimer > 0) {
      unit.stunTimer = Math.max(0, unit.stunTimer - dt);
      continue;
    }

    const slowMult = unit.slowTimer > 0 ? 0.65 : 1.0;
    const effSpeed = unit.speed * howlSpeedMult * slowMult;

    if (unit.steelfangKit && !unit.hasEnraged && unit.hp <= unit.maxHp * 0.3) {
      unit.hasEnraged = true;
      unit.reload = unit.steelfangKit.enrageReload;
      audioService.playSfx('boss');
      state.bannerText = '¡Steelfang desata su FURIA FINAL!';
      state.bannerTimer = 2.8;
      for (const s of unit.steelfangKit.enrageSummons) {
        for (let i = 0; i < s.count; i++) {
          spawnEnemyUnit(state, s.unitId, nextUid);
        }
      }
    }

    const isControlled = isAlly && state.controlledUnitUid === unit.uid && Math.abs(state.playerMoveInput) > 0.1;
    if (isControlled) {
      unit.x = Math.max(state.allyBaseX + 24, Math.min(state.enemyBaseX - 24, unit.x + state.playerMoveInput * effSpeed * 20 * dt));
      unit.facing = state.playerMoveInput > 0 ? 1 : -1;
      unit.walkPhase += dt * 12;
      continue;
    }

    if (updateMinerBehavior(state, unit, dt)) continue;

    if (stance === 'retreat') {
      const garrisonX = ownBaseX + dir * 28;
      if (Math.abs(unit.x - garrisonX) > 14) {
        unit.facing = Math.sign(garrisonX - unit.x) as 1 | -1;
        unit.x += unit.facing * effSpeed * 19 * dt;
        unit.walkPhase += dt * 10;
        continue;
      }
    }

    let moveDir: 1 | -1 = dir;
    if (!isAlly && allyThreateningEnemyBase) {
      const myIndex = activeCombatEnemies.findIndex((e) => e.uid === unit.uid);
      const shouldIntercept =
        activeCombatEnemies.length === 1
          ? state.enemyBaseX - allyThreateningEnemyBase.x < 240
          : myIndex % 2 === 0;
      if (shouldIntercept && allyThreateningEnemyBase.x > unit.x + 10) {
        moveDir = 1;
      }
    }

    const rangePx = unit.range * RANGE_TO_PX;
    let target: BattleUnit | null = null;
    let closestDist = Infinity;

    for (const foe of foes) {
      if (foe.hp <= 0) continue;
      const signedDist = (foe.x - unit.x) * moveDir;
      if (signedDist >= -24 && signedDist <= rangePx && signedDist < closestDist) {
        closestDist = signedDist;
        target = foe;
      }
    }

    const distToBase = isAlly ? foeBaseX - unit.x : unit.x - foeBaseX;
    const canHitBase = !target && distToBase <= rangePx;

    if (unit.projectile && target && closestDist < 48 && stance !== 'retreat') {
      const nextX = unit.x - moveDir * effSpeed * 11 * dt;
      if (nextX > state.allyBaseX + 24 && nextX < state.enemyBaseX - 24) {
        unit.x = nextX;
        unit.walkPhase += dt * 8;
      }
    }

    if (target || canHitBase) {
      unit.facing = target ? (target.x >= unit.x ? 1 : -1) : dir;
      unit.attackTimer -= dt;
      if (unit.attackTimer <= 0) {
        unit.attackTimer = unit.reload;
        unit.attackAnim = 0.28;
        unit.attackCount += 1;

        // Cachorrito explosivo estalla al golpear
        if (unit.id === 'cachorrito_explosivo') {
          audioService.playSfx('explosion');
          emitSparks(state, unit.x, unit.y - 20, '#f97316', 14);
          for (const foe of foes) {
            if (foe.hp > 0 && Math.abs(foe.x - unit.x) <= 72) {
              foe.hp -= unit.atk * 2;
              foe.hitFlash = 0.2;
              state.floatingTexts.push({ x: foe.x, y: foe.y - 44, text: `💥 -${unit.atk * 2}`, color: '#fb923c', life: 0.9 });
            }
          }
          if (Math.abs(foeBaseX - unit.x) <= 72) {
            foeBase.hp = Math.max(0, foeBase.hp - unit.atk * 2);
          }
          unit.hp = 0;
          continue;
        }

        // Steelfang (Jefe Final): Cada 3 golpes lanza onda aérea cortante
        if (unit.id === 'steelfang' && unit.attackCount % 3 === 0) {
          audioService.playSfx('slash');
          state.projectiles.push({
            x: unit.x + unit.facing * 20,
            y: unit.y - 28,
            startX: unit.x,
            targetX: unit.x + unit.facing * 320,
            vx: unit.facing * 420,
            arcHeight: 6,
            progress: 0,
            totalDist: 320,
            damage: Math.round(unit.atk * 0.85),
            radius: 10,
            color: '#facc15',
            isAlly,
            knockbackPx: 30
          });
          continue;
        }

        if (unit.projectile) {
          audioService.playSfx('shoot');
          const targetX = target ? target.x : foeBaseX;
          state.projectiles.push({
            x: unit.x + unit.facing * 14,
            y: unit.y - 26,
            startX: unit.x + unit.facing * 14,
            targetX,
            vx: unit.facing * unit.projectile.speedPx,
            arcHeight: unit.projectile.arcHeight ?? 26,
            progress: 0,
            totalDist: Math.max(20, Math.abs(targetX - unit.x)),
            damage: Math.round(unit.atk * howlAtkMult * synergyAtkMult),
            radius: unit.projectile.radius,
            color: unit.projectile.color,
            isAlly,
            knockbackPx: (unit.projectile.knockbackStuds ?? 0) * STUD_TO_PX,
            slowsTarget: unit.id === 'lobo_chaman_oscuro'
          });
        } else if (target) {
          audioService.playSfx('slash');
          let dmg = Math.round(unit.atk * howlAtkMult * synergyAtkMult);
          let slashColor = isAlly ? '#7dd3fc' : '#f87171';
          let slashRadius = 22 * unit.scale;

          // Habilidades únicas por clase en combate automático
          if (unit.id === 'lobita_daga_agil' && unit.attackCount % 4 === 0) {
            const oldX = unit.x;
            unit.x = Math.max(state.allyBaseX + 24, Math.min(state.enemyBaseX - 24, unit.x + unit.facing * 52));
            state.dashTrails.push({ x1: oldX, x2: unit.x, y: unit.y - 22, color: '#a78bfa', life: 0.35 });
            dmg = Math.round(dmg * 2.2);
            slashColor = '#c4b5fd';
            slashRadius = 30;
          } else if (unit.id === 'lobito_katana' && unit.attackCount % 3 === 0) {
            dmg = Math.round(dmg * 1.8);
            slashColor = '#fb7185';
            slashRadius = 32;
          } else if (unit.id === 'lobito_espadachin' && unit.attackCount % 4 === 0) {
            dmg = Math.round(dmg * 1.3);
            if (!target.stunImmune) target.stunTimer = Math.max(target.stunTimer, 0.6);
            if (!target.knockbackImmune) target.x = Math.min(state.enemyBaseX - 24, Math.max(state.allyBaseX + 24, target.x + unit.facing * 20));
          } else if (unit.id === 'lobito_bateador') {
            if (!target.knockbackImmune) target.x = Math.min(state.enemyBaseX - 24, Math.max(state.allyBaseX + 24, target.x + unit.facing * 32));
            for (const other of foes) {
              if (other.uid !== target.uid && other.hp > 0 && Math.abs(other.x - target.x) <= 44) {
                other.hp -= Math.round(dmg * 0.6);
                other.hitFlash = 0.12;
              }
            }
          } else if (unit.id === 'lobito_primitivo' || unit.id === 'lobo_alfa_guardian' || unit.id === 'lobo_berserker') {
            slashRadius = 38;
            slashColor = unit.id === 'lobo_alfa_guardian' ? '#38bdf8' : unit.id === 'lobo_berserker' ? '#ef4444' : '#a3e635';
            const aoeRadius = unit.id === 'lobo_alfa_guardian' ? 75 : 58;
            for (const other of foes) {
              if (other.uid !== target.uid && other.hp > 0 && Math.abs(other.x - target.x) <= aoeRadius) {
                other.hp -= Math.round(dmg * 0.75);
                other.hitFlash = 0.14;
                if (unit.id === 'lobito_primitivo' && !other.stunImmune) other.stunTimer = Math.max(other.stunTimer, 0.7);
              }
            }
            if (unit.id === 'lobo_alfa_guardian') {
              for (const ally of units) {
                if (ally.hp > 0 && Math.abs(ally.x - unit.x) <= 95) {
                  ally.hp = Math.min(ally.maxHp, ally.hp + 10);
                }
              }
            }
          }

          state.slashEffects.push({
            x: unit.x + unit.facing * 18,
            y: unit.y - 24,
            dir: unit.facing,
            color: slashColor,
            life: 0.24,
            maxLife: 0.24,
            radius: slashRadius
          });

          if (unit.antiTraits.length > 0 && target.traits.some((t) => unit.antiTraits.includes(t))) {
            dmg = Math.round(dmg * (unit.antiTraitBonus?.dmgMultiplier ?? 1.5));
          }
          // Bloqueo de escudo del Espadachín
          if (target.id === 'lobito_espadachin') {
            dmg = Math.round(dmg * 0.78);
          }
          const effectiveDmg = Math.max(1, dmg - target.armor);
          target.hp -= effectiveDmg;
          target.hitFlash = 0.14;
          emitSparks(state, target.x, target.y - 24, slashColor, 5);

          if (unit.lifeSteal > 0) {
            unit.hp = Math.min(unit.maxHp, unit.hp + Math.max(1, Math.round(effectiveDmg * unit.lifeSteal)));
          }
          state.floatingTexts.push({ x: target.x, y: target.y - 42, text: `-${effectiveDmg}`, color: isAlly ? '#38bdf8' : '#fb7185', life: 0.75 });
          if (target.hp <= 0 && isAlly) onEnemyKilled(state, target);
        } else if (canHitBase) {
          audioService.playSfx('hit');
          const baseDmg = Math.round(unit.atk * howlAtkMult * synergyAtkMult);
          foeBase.hp = Math.max(0, foeBase.hp - baseDmg);
          emitSparks(state, foeBaseX, state.laneY - 35, '#fbbf24', 5);
          state.floatingTexts.push({ x: foeBaseX, y: state.laneY - 82, text: `-${baseDmg}`, color: isAlly ? '#fde047' : '#ef4444', life: 0.8 });
        }
      }
    } else {
      const holdX = ownBaseX + dir * 210;
      const shouldAdvance =
        moveDir !== dir ||
        stance === 'attack' ||
        (stance === 'defend' && (isAlly ? unit.x < holdX : unit.x > holdX));

      if (shouldAdvance) {
        unit.facing = moveDir;
        unit.x += moveDir * effSpeed * 16 * dt;
        unit.walkPhase += dt * 9.5;
      }
    }
  }
}

export function stepBattleSimulation(state: BattleState, dt: number): BattleResult | null {
  if (state.paused || state.finished) return null;

  const clampedDt = Math.min(dt, 0.05);
  state.elapsed += clampedDt;

  for (const vein of state.oreVeins) vein.shimmerPhase += clampedDt * 3;
  if (state.bannerTimer > 0) {
    state.bannerTimer -= clampedDt;
    if (state.bannerTimer <= 0) state.bannerText = null;
  }
  if (state.playerSkillCooldown > 0) state.playerSkillCooldown = Math.max(0, state.playerSkillCooldown - clampedDt);
  if (state.packHowlActiveTimer > 0) state.packHowlActiveTimer = Math.max(0, state.packHowlActiveTimer - clampedDt);

  // Instinto de Manada: 3+ tipos de lobos aliados distintos vivos
  const distinctTypes = new Set(state.allies.filter((u) => u.hp > 0 && u.id !== 'lobito_obrero').map((u) => u.id));
  state.packSynergyActive = distinctTypes.size >= 3;

  for (const key of Object.keys(state.deployCooldowns)) {
    if (state.deployCooldowns[key] > 0) state.deployCooldowns[key] = Math.max(0, state.deployCooldowns[key] - clampedDt);
  }

  // Torretas
  if (state.saveData.shopUpgrades.ballistaTower) {
    state.ballistaTimer -= clampedDt;
    if (state.ballistaTimer <= 0) {
      state.ballistaTimer = 25;
      const targets = state.enemies.filter((e) => e.hp > 0).slice(0, 3);
      if (targets.length > 0) audioService.playSfx('tower');
      for (const t of targets) {
        t.hp -= 60;
        t.hitFlash = 0.2;
        emitSparks(state, t.x, t.y - 24, '#fbbf24', 7);
        state.floatingTexts.push({ x: t.x, y: t.y - 48, text: '🏹 -60', color: '#fbbf24', life: 0.9 });
        if (t.hp <= 0) onEnemyKilled(state, t);
      }
    }
  }

  if (state.saveData.shopUpgrades.hammerTower) {
    state.hammerTimer -= clampedDt;
    if (state.hammerTimer <= 0) {
      state.hammerTimer = 12;
      const nearby = state.enemies.filter((e) => e.hp > 0 && e.x - state.allyBaseX <= 22 * STUD_TO_PX);
      if (nearby.length > 0) audioService.playSfx('tower');
      for (const e of nearby) {
        e.hp -= 300;
        e.hitFlash = 0.25;
        if (!e.knockbackImmune) e.x = Math.min(state.enemyBaseX - 28, e.x + 18 * STUD_TO_PX);
        emitSparks(state, e.x, e.y - 26, '#f97316', 10);
        state.floatingTexts.push({ x: e.x, y: e.y - 56, text: '🔨 -300', color: '#f97316', life: 1.0 });
        if (e.hp <= 0) onEnemyKilled(state, e);
      }
    }
  }

  updateEnemyAIDirector(state, clampedDt, nextUid);
  updateUnitsForFaction(state, true, clampedDt);
  updateUnitsForFaction(state, false, clampedDt);

  // Proyectiles
  for (let i = state.projectiles.length - 1; i >= 0; i--) {
    const p = state.projectiles[i];
    p.x += p.vx * clampedDt;
    p.progress = Math.min(1, Math.abs(p.x - p.startX) / p.totalDist);
    const targets = p.isAlly ? state.enemies : state.allies;
    const foeBase = p.isAlly ? state.enemyBase : state.allyBase;
    const foeBaseX = p.isAlly ? state.enemyBaseX : state.allyBaseX;

    let hit = false;
    for (const t of targets) {
      if (t.hp <= 0) continue;
      if (Math.abs(p.x - t.x) <= 18) {
        t.hp -= p.damage;
        t.hitFlash = 0.14;
        if (p.slowsTarget) t.slowTimer = 2.0;
        emitSparks(state, t.x, t.y - 22, p.color, 5);
        if (p.knockbackPx > 0 && !t.knockbackImmune) {
          t.x = p.isAlly
            ? Math.min(state.enemyBaseX - 24, t.x + p.knockbackPx)
            : Math.max(state.allyBaseX + 24, t.x - p.knockbackPx);
        }
        state.floatingTexts.push({ x: t.x, y: t.y - 40, text: `-${p.damage}`, color: p.isAlly ? '#38bdf8' : '#fb7185', life: 0.7 });
        if (t.hp <= 0 && p.isAlly) onEnemyKilled(state, t);
        hit = true;
        break;
      }
    }

    if (!hit && Math.abs(p.x - foeBaseX) <= 26) {
      foeBase.hp = Math.max(0, foeBase.hp - p.damage);
      emitSparks(state, foeBaseX, state.laneY - 36, p.color, 5);
      state.floatingTexts.push({ x: foeBaseX, y: state.laneY - 76, text: `-${p.damage}`, color: p.isAlly ? '#fde047' : '#ef4444', life: 0.7 });
      hit = true;
    }

    if (hit || p.x < 0 || p.x > state.logicalWidth) state.projectiles.splice(i, 1);
  }

  state.allies = state.allies.filter((u) => u.hp > 0);
  state.enemies = state.enemies.filter((u) => u.hp > 0);
  if (state.controlledUnitUid && !state.allies.some((u) => u.uid === state.controlledUnitUid)) state.controlledUnitUid = null;

  if (state.controlledUnitUid) {
    const controlled = state.allies.find((u) => u.uid === state.controlledUnitUid);
    if (controlled) {
      const maxCam = Math.max(0, state.logicalWidth - BATTLE_VIEW_WIDTH);
      const targetCam = Math.max(0, Math.min(maxCam, controlled.x - BATTLE_VIEW_WIDTH * 0.42));
      state.cameraX += (targetCam - state.cameraX) * Math.min(1, clampedDt * 5.0);
    }
  }

  state.floatingTexts.forEach((ft) => {
    ft.y -= 28 * clampedDt;
    ft.life -= clampedDt;
  });
  state.floatingTexts = state.floatingTexts.filter((ft) => ft.life > 0);
  state.slashEffects.forEach((s) => (s.life -= clampedDt));
  state.slashEffects = state.slashEffects.filter((s) => s.life > 0);
  state.sparks.forEach((sp) => {
    sp.x += sp.vx * clampedDt;
    sp.y += sp.vy * clampedDt;
    sp.vy += 220 * clampedDt;
    sp.life -= clampedDt;
  });
  state.sparks = state.sparks.filter((sp) => sp.life > 0);
  state.dashTrails.forEach((tr) => (tr.life -= clampedDt));
  state.dashTrails = state.dashTrails.filter((tr) => tr.life > 0);

  if (state.enemyBase.hp <= 0 || state.allyBase.hp <= 0) {
    state.finished = true;
    return {
      victory: state.enemyBase.hp <= 0,
      stage: state.stage,
      rewardsText: [],
      durationSeconds: Math.round(state.elapsed),
      enemiesDefeated: state.enemiesDefeated
    };
  }
  return null;
}
