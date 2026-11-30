import type { StatKey, UnitDB, UnitDefinition } from '../types/game';

export const STAT_ICONS_DIR = '/stat-icons/';

export const DEFAULT_STAT_ICONS: Record<StatKey, string> = {
  hp: 'health-icon.png',
  atk: 'damage-icon.png',
  armor: 'armor-icon.png',
  resistance: 'resistance-icon.png',
  speed: 'speed-icon.png',
  range: 'range-icon.png',
  reload: 'reload-icon.png',
  dcd: 'deploy-cooldown-icon.png',
  cost: 'cost-icon.png'
};

export const ALLY_UNIT_ORDER = [
  'lobito',
  'lobito_obrero',
  'lobito_espadachin',
  'lobito_resortero',
  'lobito_bateador',
  'lobito_vagabundo',
  'lobito_primitivo',
  'lobita_daga_agil',
  'lobito_katana',
  'lobito_dodgeball',
  'lobo_alfa_guardian'
] as const;

const UNIT_PATHS: {
  allies: Record<string, string>;
  enemies: Record<string, string>;
} = {
  allies: {
    lobito: '/units/allies/lobito.json',
    lobito_obrero: '/units/allies/lobito_obrero.json',
    lobito_espadachin: '/units/allies/lobito_espadachin.json',
    lobito_resortero: '/units/allies/lobito_resortero.json',
    lobito_bateador: '/units/allies/lobito_bateador.json',
    lobito_vagabundo: '/units/allies/lobito_vagabundo.json',
    lobito_primitivo: '/units/allies/lobito_primitivo.json',
    lobita_daga_agil: '/units/allies/lobita_daga_agil.json',
    lobito_katana: '/units/allies/lobito_katana.json',
    lobito_dodgeball: '/units/allies/lobito_dodgeball.json'
  },
  enemies: {
    lobito: '/units/enemies/lobito.json',
    lobito_obrero: '/units/enemies/lobito_obrero.json',
    lobito_espadachin: '/units/enemies/lobito_espadachin.json',
    lobito_resortero: '/units/enemies/lobito_resortero.json',
    cachorrito_travieso: '/units/enemies/cachorrito_travieso.json',
    lobito_dodgeball: '/units/enemies/lobito_dodgeball.json',
    lobita_daga_agil: '/units/enemies/lobita_daga_agil.json',
    lobito_katana: '/units/enemies/lobito_katana.json',
    kitsunito_ninja: '/units/enemies/kitsunito_ninja.json',
    lobito_espadachin_dual: '/units/enemies/lobito_espadachin_dual.json',
    steelfang: '/units/enemies/steelfang.json'
  }
};

export const FALLBACK_UNITS: UnitDB = {
  allies: {
    lobito: {
      id: 'lobito',
      name: 'Lobito',
      faction: 'ALLY',
      color: '#FDFDFD',
      weaponLabel: 'Garras',
      stats: { hp: 50, atk: 10, armor: 0, resistance: 0, speed: 4, range: 3, reload: 2.0, dcd: 3.0, cost: 50 },
      level10: { hp: 250, atk: 45 },
      icons: { ...DEFAULT_STAT_ICONS },
      description: 'Explorador ágil de la manada. Rápido, económico e ideal para presionar al inicio.'
    },
    lobito_obrero: {
      id: 'lobito_obrero',
      name: 'Lobito Obrero',
      faction: 'ALLY',
      color: '#F59E0B',
      weaponLabel: 'Pico Minero',
      unlockRequirement: { stageCleared: '0-2', cost: 0 },
      stats: { hp: 40, atk: 0, armor: 0, resistance: 0, speed: 3.5, range: 3, reload: 2.0, dcd: 3.0, cost: 75 },
      level10: { hp: 85, atk: 0 },
      wallSkill: {
        wallId: 'pared_concreto',
        wallName: 'Pared de Concreto',
        everyAttacks: 3,
        startCharged: true,
        hpMultiplier: 3,
        durationSeconds: 11.0
      },
      icons: { ...DEFAULT_STAT_ICONS },
      description: 'Recolecta cristales cerca de la base y levanta una Pared de Concreto (x3 HP, 11s).'
    },
    lobito_espadachin: {
      id: 'lobito_espadachin',
      name: 'Lobito Espadachín',
      faction: 'ALLY',
      color: '#DE6294',
      weaponLabel: 'Espada',
      antiTraits: ['red'],
      antiTraitBonus: { dmgMultiplier: 1.5, defenseMultiplier: 1.25 },
      unlockRequirement: { stageCleared: '0-3', cost: 750, currency: 'wolfichas' },
      stats: { hp: 70, atk: 15, armor: 0, resistance: 0, speed: 4, range: 5, reload: 1.0, dcd: 5.0, cost: 150 },
      level10: { hp: 310, atk: 55 },
      icons: { ...DEFAULT_STAT_ICONS },
      description: 'Duelista veloz anti-Rojos con alcance medio y ataques cada 1s.'
    },
    lobito_resortero: {
      id: 'lobito_resortero',
      name: 'Lobito Resortero',
      faction: 'ALLY',
      color: '#67C8F5',
      weaponLabel: 'Resortera',
      unlockRequirement: { stageCleared: '0-4', cost: 1200, currency: 'wolfichas' },
      projectile: { type: 'pelotita', speedPx: 480, radius: 4, color: '#67C8F5' },
      stats: { hp: 40, atk: 8, armor: 0, resistance: 0, speed: 4, range: 12, reload: 0.5, dcd: 6.0, cost: 200 },
      level10: { hp: 190, atk: 32 },
      icons: { ...DEFAULT_STAT_ICONS },
      description: 'Artillero de largo alcance. Dispara pelotitas cada 0.5s desde la retaguardia.'
    },
    lobito_bateador: {
      id: 'lobito_bateador',
      name: 'Lobito Bateador',
      faction: 'ALLY',
      color: '#14B8A6',
      weaponLabel: 'Bate',
      unlockMethod: 'normal_whistle',
      antiTraits: ['angel'],
      antiTraitBonus: { dmgMultiplier: 1.5, defenseMultiplier: 1.25 },
      knockbackImmune: true,
      stats: { hp: 70, atk: 15, armor: 0, resistance: 0, speed: 4, range: 5, reload: 1.5, dcd: 9.0, cost: 300 },
      level10: { hp: 320, atk: 65 },
      icons: { ...DEFAULT_STAT_ICONS },
      description: 'Bateador inmune al knockback. Acelera contra enemigos pesados y golpea en área.'
    },
    lobito_vagabundo: {
      id: 'lobito_vagabundo',
      name: 'Lobito Vagabundo',
      faction: 'ALLY',
      color: '#DEDBD8',
      weaponLabel: 'Garrote',
      scale: 0.78,
      unlockMethod: 'normal_whistle',
      antiTraits: ['zombie'],
      stats: { hp: 30, atk: 5, armor: 0, resistance: -0.2, speed: 6, range: 2, reload: 0.75, dcd: 1.5, cost: 30 },
      level10: { hp: 135, atk: 20 },
      icons: { ...DEFAULT_STAT_ICONS },
      description: 'Explorador ultrabarato (30 energía) de despliegue casi instantáneo.'
    },
    lobito_primitivo: {
      id: 'lobito_primitivo',
      name: 'Lobito Primitivo',
      faction: 'ALLY',
      color: '#DFE3D3',
      weaponLabel: 'Puño Salvaje',
      scale: 1.5,
      unlockMethod: 'normal_whistle',
      antiTraits: ['red'],
      antiTraitBonus: { dmgMultiplier: 1.5, defenseMultiplier: 1.25 },
      immunities: { stun: true, knockback: true, freeze: true },
      knockbackImmune: true,
      stats: { hp: 120, atk: 15, armor: 10, resistance: 0, speed: 9, range: 4, reload: 3.0, dcd: 15.0, cost: 540 },
      level10: { hp: 540, atk: 60 },
      icons: { ...DEFAULT_STAT_ICONS },
      description: 'Coloso de 1.5x tamaño que aturde en área, con alta armadura e inmunidades.'
    },
    lobita_daga_agil: {
      id: 'lobita_daga_agil',
      name: 'Lobita Daga Ágil',
      faction: 'ALLY',
      color: '#8074E7',
      weaponLabel: 'Dagas',
      unlockRequirement: { stageCleared: '0-7', currency: 'wolfilletes', cost: 50 },
      daggerDashSkill: { everyAttacks: 10, dashStuds: 10, damageMultiplier: 3.0 },
      stats: { hp: 40, atk: 10, armor: 0, resistance: 0, speed: 5, range: 4, reload: 1.0, dcd: 5.0, cost: 180 },
      level10: { hp: 185, atk: 42 },
      icons: { ...DEFAULT_STAT_ICONS },
      description: 'Asesina ágil que salta hacia el enemigo e impacta con x3 DMG.'
    },
    lobito_katana: {
      id: 'lobito_katana',
      name: 'Lobito Katana',
      faction: 'ALLY',
      color: '#F43F5E',
      weaponLabel: 'Katana',
      antiTraits: ['dark'],
      antiTraitBonus: { dmgMultiplier: 1.5, defenseMultiplier: 1.25 },
      unlockRequirement: { stageCleared: '0-10', currency: 'wolfilletes', cost: 100 },
      stats: { hp: 80, atk: 10, armor: 0, resistance: 0, speed: 6, range: 4, reload: 1.0, dcd: 7.0, cost: 240 },
      level10: { hp: 360, atk: 45 },
      icons: { ...DEFAULT_STAT_ICONS },
      description: 'Maestro de la katana anti-Oscuros con gran velocidad y corte preciso.'
    },
    lobito_dodgeball: {
      id: 'lobito_dodgeball',
      name: 'Lobito Dodgeball',
      faction: 'ALLY',
      color: '#FB7185',
      weaponLabel: 'Balón',
      unlockRequirement: { stageCleared: '0-6', currency: 'wolfichas', cost: 2500 },
      projectile: { type: 'dodgeball', speedPx: 440, radius: 6, color: '#FB7185', knockbackStuds: 2 },
      stats: { hp: 80, atk: 20, armor: 0, resistance: 0, speed: 2, range: 15, reload: 3.0, dcd: 8.0, cost: 300 },
      level10: { hp: 360, atk: 85 },
      icons: { ...DEFAULT_STAT_ICONS },
      description: 'Artillero pesado de largo alcance cuyos pelotazos empujan a los enemigos.'
    },
    lobo_alfa_guardian: {
      id: 'lobo_alfa_guardian',
      name: 'Alfa Guardián',
      faction: 'ALLY',
      color: '#e0f2fe',
      weaponLabel: 'Martillo Lunar',
      scale: 1.55,
      isBoss: true,
      unlockRequirement: { stageCleared: '0-2', currency: 'wolfichas', cost: 1200 },
      immunities: { stun: true, knockback: true, freeze: true },
      knockbackImmune: true,
      stats: { hp: 320, atk: 42, armor: 8, resistance: 0.2, speed: 3, range: 5, reload: 1.8, dcd: 18.0, cost: 420 },
      level10: { hp: 1100, atk: 145 },
      icons: { ...DEFAULT_STAT_ICONS },
      description: 'Coloso aliado con armadura lunar. Inmune a empuje/aturdimiento; lidera la carga contra jefes.'
    }
  },
  enemies: {
    lobito: {
      id: 'lobito',
      name: 'Lobito Rival',
      faction: 'ENEMY',
      color: '#E11D48',
      stats: { hp: 50, atk: 10, armor: 0, resistance: 0, speed: 4, range: 3, reload: 2.0 }
    },
    lobito_obrero: {
      id: 'lobito_obrero',
      name: 'Obrero Rival',
      faction: 'ENEMY',
      color: '#D97706',
      stats: { hp: 30, atk: 4, armor: 0, resistance: 0, speed: 3, range: 4, reload: 4.0 },
      wallSkill: { wallId: 'pared_concreto', wallName: 'Pared de Concreto', everyAttacks: 3, startCharged: true, hpMultiplier: 3, durationSeconds: 11 }
    },
    lobito_espadachin: {
      id: 'lobito_espadachin',
      name: 'Espadachín Rival',
      faction: 'ENEMY',
      color: '#BE123C',
      stats: { hp: 70, atk: 15, armor: 0, resistance: 0, speed: 4, range: 5, reload: 1.0 }
    },
    lobito_resortero: {
      id: 'lobito_resortero',
      name: 'Resortero Rival',
      faction: 'ENEMY',
      color: '#0284C7',
      projectile: { type: 'pelotita', speedPx: 460, radius: 4, color: '#38BDF8' },
      stats: { hp: 40, atk: 8, armor: 0, resistance: 0, speed: 4, range: 12, reload: 0.6 }
    },
    cachorrito_travieso: {
      id: 'cachorrito_travieso',
      name: 'Cachorrito Travieso',
      faction: 'ENEMY',
      color: '#FB923C',
      scale: 0.72,
      stats: { hp: 25, atk: 6, armor: 0, resistance: 0, speed: 7, range: 2, reload: 0.8 }
    },
    lobito_dodgeball: {
      id: 'lobito_dodgeball',
      name: 'Dodgeball Rival',
      faction: 'ENEMY',
      color: '#F43F5E',
      projectile: { type: 'dodgeball', speedPx: 420, radius: 6, color: '#F43F5E', knockbackStuds: 2 },
      stats: { hp: 80, atk: 20, armor: 0, resistance: 0, speed: 2, range: 15, reload: 3.0 }
    },
    lobita_daga_agil: {
      id: 'lobita_daga_agil',
      name: 'Daga Ágil Rival',
      faction: 'ENEMY',
      color: '#7C3AED',
      daggerDashSkill: { everyAttacks: 10, dashStuds: 10, damageMultiplier: 3.0 },
      stats: { hp: 40, atk: 10, armor: 0, resistance: 0, speed: 5, range: 4, reload: 1.0 }
    },
    lobito_katana: {
      id: 'lobito_katana',
      name: 'Katana Rival',
      faction: 'ENEMY',
      color: '#E11D48',
      stats: { hp: 80, atk: 10, armor: 0, resistance: 0, speed: 6, range: 4, reload: 1.0 }
    },
    kitsunito_ninja: {
      id: 'kitsunito_ninja',
      name: 'Kitsunito Ninja',
      faction: 'ENEMY',
      color: '#EF4444',
      traits: ['red'],
      stats: { hp: 90, atk: 18, armor: 0, resistance: 0, speed: 7, range: 5, reload: 0.9 }
    },
    lobito_espadachin_dual: {
      id: 'lobito_espadachin_dual',
      name: 'Espadachín Dual',
      faction: 'ENEMY',
      color: '#9F1239',
      stats: { hp: 140, atk: 24, armor: 2, resistance: 0, speed: 5, range: 5, reload: 0.8 }
    },
    steelfang: {
      id: 'steelfang',
      name: 'Steelfang',
      faction: 'ENEMY',
      isBoss: true,
      color: '#64748B',
      scale: 1.45,
      immunities: { stun: true, knockback: true, freeze: false },
      knockbackImmune: true,
      steelfangKit: {
        restSeconds: 5.0,
        backflipStuds: 10,
        airSlashTravelStuds: 30,
        airSlashDamageMultiplier: 0.45,
        airSlashKnockbackStuds: 4,
        enrageHpThresholdRatio: 0.2,
        enrageReload: 0.5,
        enrageRestSeconds: 2.0,
        enrageSummons: [
          { unitId: 'lobito_espadachin_dual', count: 2 },
          { unitId: 'kitsunito_ninja', count: 2 }
        ]
      },
      stats: { hp: 1000, atk: 50, armor: 0, resistance: 0, speed: 2, range: 5, reload: 1.0 }
    },
    cachorrito_explosivo: {
      id: 'cachorrito_explosivo',
      name: 'Cachorrito Explosivo',
      faction: 'ENEMY',
      color: '#991b1b',
      scale: 0.8,
      lowHpBurstSkill: { hpThresholdRatio: 0.99, damageMultiplier: 3.0, radiusStuds: 4 },
      stats: { hp: 35, atk: 28, armor: 0, resistance: 0, speed: 8, range: 2, reload: 1.0 }
    },
    lobo_chaman_oscuro: {
      id: 'lobo_chaman_oscuro',
      name: 'Lobo Chamán Oscuro',
      faction: 'ENEMY',
      color: '#581c87',
      scale: 1.15,
      projectile: { type: 'shadow_orb', speedPx: 360, radius: 7, color: '#a855f7' },
      stats: { hp: 110, atk: 18, armor: 2, resistance: 0.2, speed: 3, range: 13, reload: 2.1 }
    },
    lobo_berserker: {
      id: 'lobo_berserker',
      name: 'Lobo Berserker',
      faction: 'ENEMY',
      isBoss: true,
      color: '#7f1d1d',
      scale: 1.5,
      immunities: { stun: true, knockback: true },
      knockbackImmune: true,
      stats: { hp: 380, atk: 36, armor: 6, resistance: 0.15, speed: 2.5, range: 5, reload: 1.6 }
    }
  }
};

const BATTLE_COST_OVERRIDES: Record<string, number> = {
  lobito: 50,
  lobito_obrero: 80,
  lobito_vagabundo: 35,
  lobito_espadachin: 165,
  lobito_resortero: 220,
  lobita_daga_agil: 240,
  lobito_katana: 280,
  lobito_bateador: 320,
  lobito_dodgeball: 350,
  lobito_primitivo: 500,
  lobo_alfa_guardian: 580
};

export async function loadUnitDatabase(): Promise<UnitDB> {
  const db: UnitDB = {
    allies: { ...FALLBACK_UNITS.allies },
    enemies: { ...FALLBACK_UNITS.enemies }
  };

  const fetchEntries = async (faction: 'allies' | 'enemies', paths: Record<string, string>) => {
    await Promise.all(
      Object.entries(paths).map(async ([id, url]) => {
        try {
          const res = await fetch(url);
          if (!res.ok) return;
          const json = (await res.json()) as Partial<UnitDefinition>;
          const fallback = db[faction][id];
          const mergedStats = { ...fallback.stats, ...(json.stats ?? {}) };
          if (faction === 'allies' && BATTLE_COST_OVERRIDES[id]) {
            mergedStats.cost = BATTLE_COST_OVERRIDES[id];
          }
          db[faction][id] = {
            ...fallback,
            ...json,
            stats: mergedStats,
            icons: { ...fallback.icons, ...(json.icons ?? {}) }
          };
        } catch {
          // Fallback already populated
        }
      })
    );
  };

  await Promise.all([
    fetchEntries('allies', UNIT_PATHS.allies),
    fetchEntries('enemies', UNIT_PATHS.enemies)
  ]);

  // Asegurar costos balanceados incluso si falla el fetch
  for (const [id, cost] of Object.entries(BATTLE_COST_OVERRIDES)) {
    if (db.allies[id]) {
      db.allies[id].stats = { ...db.allies[id].stats, cost };
    }
  }

  return db;
}

export function getAllyStatsAtLevel(unit: UnitDefinition, level: number) {
  const lv = Math.max(1, Math.min(10, level));
  // Crecimiento balanceado (+12% HP y +10% ATK por nivel) para evitar vidas desorbitadas
  const hpMult = 1 + (lv - 1) * 0.12;
  const atkMult = 1 + (lv - 1) * 0.1;

  return {
    ...unit.stats,
    hp: Math.round(unit.stats.hp * hpMult),
    atk: Math.round(unit.stats.atk * atkMult)
  };
}

export function getUpgradeCost(currentLevel: number): number {
  return 100 + currentLevel * 75;
}

export function getStatIconSrc(unit: UnitDefinition | undefined, statKey: StatKey): string {
  const fileName = unit?.icons?.[statKey];
  const valid = typeof fileName === 'string' && /^(?:\/?stat-icons\/)?[\w-]+\.png$/i.test(fileName);
  const icon = valid ? fileName : DEFAULT_STAT_ICONS[statKey];
  if (icon.startsWith('/')) return icon;
  return icon.startsWith('stat-icons/') ? `/${icon}` : `${STAT_ICONS_DIR}${icon}`;
}
