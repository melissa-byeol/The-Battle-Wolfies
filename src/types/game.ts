export type Faction = 'ALLY' | 'ENEMY';

export type ScreenId = 'title' | 'map' | 'camp' | 'shop' | 'battle';

export type ShopTab = 'shop' | 'skins' | 'chests' | 'gems';

export type TacticalStance = 'retreat' | 'defend' | 'attack';

export type GraphicsQuality = 'low' | 'medium' | 'high' | 'rtx';

export interface GameSettings {
  musicEnabled: boolean;
  musicVolume: number;
  sfxEnabled: boolean;
  sfxVolume: number;
  graphicsQuality: GraphicsQuality;
}

export type StatKey =
  | 'hp'
  | 'atk'
  | 'armor'
  | 'resistance'
  | 'speed'
  | 'range'
  | 'reload'
  | 'dcd'
  | 'cost';

export interface UnitStats {
  hp: number;
  atk: number;
  armor: number;
  resistance: number;
  speed: number;
  range: number;
  reload: number;
  dcd?: number;
  cost?: number;
}

export interface ProjectileConfig {
  type: string;
  speedPx: number;
  radius: number;
  color: string;
  arcHeight?: number;
  burstCount?: number;
  burstInterval?: number;
  knockbackStuds?: number;
}

export interface WallSkillConfig {
  wallId: string;
  wallName: string;
  everyAttacks: number;
  startCharged?: boolean;
  hpMultiplier: number;
  durationSeconds: number;
}

export interface DaggerDashSkillConfig {
  everyAttacks: number;
  dashStuds: number;
  damageMultiplier: number;
  stunSeconds?: number;
}

export interface LowHpBurstSkillConfig {
  hpThresholdRatio: number;
  damageMultiplier: number;
  radiusStuds: number;
}

export interface SteelfangKitConfig {
  restSeconds: number;
  backflipStuds: number;
  airSlashTravelStuds: number;
  airSlashDamageMultiplier: number;
  airSlashKnockbackStuds: number;
  enrageHpThresholdRatio: number;
  enrageReload: number;
  enrageRestSeconds: number;
  enrageSummons: Array<{ unitId: string; count: number }>;
}

export interface UnitDefinition {
  id: string;
  name: string;
  faction: Faction;
  color: string;
  scale?: number;
  isBoss?: boolean;
  traits?: string[];
  antiTraits?: string[];
  antiTraitBonus?: {
    dmgMultiplier: number;
    defenseMultiplier: number;
  };
  unlockMethod?: 'normal_whistle' | 'stage' | 'free';
  unlockRequirement?: {
    stageCleared: string;
    cost: number;
    currency?: 'wolfichas' | 'wolfilletes';
  };
  stats: UnitStats;
  level10?: { hp: number; atk: number };
  projectile?: ProjectileConfig;
  wallSkill?: WallSkillConfig;
  daggerDashSkill?: DaggerDashSkillConfig;
  lowHpBurstSkill?: LowHpBurstSkillConfig;
  steelfangKit?: SteelfangKitConfig;
  immunities?: {
    stun?: boolean;
    knockback?: boolean;
    freeze?: boolean;
  };
  knockbackImmune?: boolean;
  icons?: Partial<Record<StatKey, string>>;
  description?: string;
  weaponLabel?: string;
}

export interface UnitDB {
  allies: Record<string, UnitDefinition>;
  enemies: Record<string, UnitDefinition>;
}

export interface WolfSkin {
  id: string;
  name: string;
  color: string;
  accentColor: string;
  costWolfilletes: number;
  bonuses: string[];
  hpMult?: number;
  atkMult?: number;
  speedMult?: number;
  lifeSteal?: number;
  armorBonus?: number;
}

export interface StageSpawnEvent {
  at: number;
  unitId: string;
  count?: number;
  spawnOnce?: boolean;
  dialogue?: string;
  shout?: string;
  logMsg?: string;
}

export interface StageConfig {
  chapter: number;
  stage: number;
  name: string;
  theme?: 'meadow' | 'last_sunset' | 'initiation_woodhouse';
  trackKey?: string;
  arenaLengthStuds: number;
  description: string;
  rewardCoins: number;
  replayCoins: number;
  unlockReward?: string;
  shopUnlockAvailable?: string;
  firstClearExtras?: {
    normalWhistles?: number;
    wolfilletes?: number;
    unlockFifthSlot?: boolean;
  };
  enemyMultiplier: number;
  enemyBase: { hp: number; maxHp: number };
  allyBase: { hp: number; maxHp: number };
  fieldLimits: {
    maxEnemiesInField: number;
    perUnitLimit: Record<string, number>;
  };
  spawns:
    | {
        mode: 'loop';
        interval: number;
        unitId: string;
      }
    | {
        mode: 'pattern';
        loop: boolean;
        cycleDuration: number;
        events: StageSpawnEvent[];
      };
}

export interface ShopUpgradesState {
  strongerGeneratorLevel: number;
  bagCapacityLevel: number;
  budgetBoostLevel: number;
  extraMinersLevel: number;
  ballistaTower: boolean;
  investorGenerator: boolean;
  hammerTower: boolean;
  nextGenGenerator: boolean;
  statueArmorLevel: number;
}

export interface SaveData {
  wolfichas: number;
  normalWhistles: number;
  wolfilletes: number;
  maxLoadoutSlots: number;
  unlockedAllies: string[];
  loadout: string[];
  unitLevels: Record<string, number>;
  unlockedSkins: Record<string, string[]>;
  equippedSkins: Record<string, string>;
  shopUpgrades: ShopUpgradesState;
  clearedStages: string[];
  dailyStreak: number;
  lastDailyClaimDate: string | null;
  settings: GameSettings;
}

export interface BattleResult {
  victory: boolean;
  stage: StageConfig;
  rewardsText: string[];
  durationSeconds: number;
  enemiesDefeated: number;
}
