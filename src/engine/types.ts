import type { Faction, SaveData, StageConfig, TacticalStance, UnitDB, UnitDefinition } from '../types/game';

export const STUD_TO_PX = 22;
export const RANGE_TO_PX = 22;
export const BATTLE_VIEW_WIDTH = 900;

export interface BattleUnit {
  uid: string;
  id: string;
  name: string;
  faction: Faction;
  color: string;
  accentColor: string;
  scale: number;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  atk: number;
  armor: number;
  resistance: number;
  speed: number;
  range: number;
  reload: number;
  lifeSteal: number;
  isBoss: boolean;
  isStructure: boolean;
  ttl?: number;
  attackTimer: number;
  stunTimer: number;
  restTimer: number;
  slowTimer: number;
  walkPhase: number;
  attackAnim: number;
  hitFlash: number;
  facing: 1 | -1;
  traits: string[];
  antiTraits: string[];
  antiTraitBonus?: { dmgMultiplier: number; defenseMultiplier: number };
  knockbackImmune: boolean;
  stunImmune: boolean;
  projectile?: UnitDefinition['projectile'];
  lowHpBurstSkill?: UnitDefinition['lowHpBurstSkill'];
  steelfangKit?: UnitDefinition['steelfangKit'];
  hasEnraged: boolean;
  attackCount: number;
  minerState: 'to_ore' | 'mining' | 'to_base';
  mineProgress: number;
  carryingGold: number;
}

export interface Projectile {
  x: number;
  y: number;
  startX: number;
  targetX: number;
  vx: number;
  arcHeight: number;
  progress: number;
  totalDist: number;
  damage: number;
  radius: number;
  color: string;
  isAlly: boolean;
  knockbackPx: number;
  slowsTarget?: boolean;
}

export interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

export interface SlashEffect {
  x: number;
  y: number;
  dir: 1 | -1;
  color: string;
  life: number;
  maxLife: number;
  radius: number;
}

export interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
}

export interface DashTrail {
  x1: number;
  x2: number;
  y: number;
  color: string;
  life: number;
}

export interface OreVein {
  id: string;
  x: number;
  y: number;
  isAllySide: boolean;
  remainingGold: number;
  maxGold: number;
  shimmerPhase: number;
}

export interface BattleState {
  stage: StageConfig;
  unitDB: UnitDB;
  saveData: SaveData;
  logicalWidth: number;
  laneY: number;
  allyBaseX: number;
  enemyBaseX: number;
  allyBase: { hp: number; maxHp: number };
  enemyBase: { hp: number; maxHp: number };
  oreVeins: OreVein[];
  energy: number;
  maxEnergy: number;
  bagLevel: number;
  maxBagLevel: number;
  bagUpgradeCost: number;
  minerSpeedBonus: number;
  minerYieldBonus: number;
  populationCap: number;
  stance: TacticalStance;
  enemyStance: TacticalStance;
  enemyEnergy: number;
  graceTimer: number;
  aiDecisionTimer: number;
  loopTimer: number;
  cycleTimer: number;
  triggeredInCycle: Set<number>;
  permanentlyTriggered: Set<number>;
  allies: BattleUnit[];
  enemies: BattleUnit[];
  projectiles: Projectile[];
  floatingTexts: FloatingText[];
  slashEffects: SlashEffect[];
  sparks: SparkParticle[];
  dashTrails: DashTrail[];
  deployCooldowns: Record<string, number>;
  controlledUnitUid: string | null;
  playerMoveInput: number;
  playerSkillCooldown: number;
  // Mecánica exclusiva: Aullido Lunar (1 uso por partida) + Instinto de Manada
  packHowlCharge: number; // 0..100
  packHowlActiveTimer: number;
  packHowlUsed: boolean;
  packSynergyActive: boolean;
  ballistaTimer: number;
  hammerTimer: number;
  elapsed: number;
  enemiesDefeated: number;
  paused: boolean;
  finished: boolean;
  bannerText: string | null;
  bannerTimer: number;
  cameraX: number;
}
