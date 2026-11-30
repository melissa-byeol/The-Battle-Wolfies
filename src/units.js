const WolfiesUnits = (() => {
  const STAT_ICONS_DIR = 'stat-icons/';

  const DEFAULT_STAT_ICONS = {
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

  const UNIT_PATHS = {
    allies: {
      lobito: 'units/allies/lobito.json',
      lobito_obrero: 'units/allies/lobito_obrero.json',
      lobito_espadachin: 'units/allies/lobito_espadachin.json',
      lobito_resortero: 'units/allies/lobito_resortero.json',
      lobito_bateador: 'units/allies/lobito_bateador.json',
      lobito_vagabundo: 'units/allies/lobito_vagabundo.json',
      lobito_primitivo: 'units/allies/lobito_primitivo.json',
      lobita_daga_agil: 'units/allies/lobita_daga_agil.json',
      lobito_katana: 'units/allies/lobito_katana.json',
      lobito_dodgeball: 'units/allies/lobito_dodgeball.json'
    },
    enemies: {
      lobito: 'units/enemies/lobito.json',
      lobito_obrero: 'units/enemies/lobito_obrero.json',
      lobito_espadachin: 'units/enemies/lobito_espadachin.json',
      lobito_resortero: 'units/enemies/lobito_resortero.json',
      cachorrito_travieso: 'units/enemies/cachorrito_travieso.json',
      lobito_dodgeball: 'units/enemies/lobito_dodgeball.json',
      lobita_daga_agil: 'units/enemies/lobita_daga_agil.json',
      lobito_katana: 'units/enemies/lobito_katana.json',
      kitsunito_ninja: 'units/enemies/kitsunito_ninja.json',
      lobito_espadachin_dual: 'units/enemies/lobito_espadachin_dual.json',
      steelfang: 'units/enemies/steelfang.json'
    }
  };

  const FALLBACK_UNITS = {
    allies: {
      lobito: {
        id: 'lobito',
        name: 'Lobito',
        faction: 'ALLY',
        color: '#FDFDFD',
        stats: { hp: 50, atk: 10, armor: 0, resistance: 0, speed: 4, range: 3, reload: 2.0, dcd: 3.0, cost: 50 },
        level10: { hp: 250, atk: 45 },
        icons: { ...DEFAULT_STAT_ICONS },
        description: 'Explorador ágil de la manada. Rápido, económico e ideal para presionar al Lobito Obrero.'
      },
      lobito_obrero: {
        id: 'lobito_obrero',
        name: 'Lobito Obrero',
        faction: 'ALLY',
        color: '#F59E0B',
        unlockRequirement: { stageCleared: '0-2', cost: 0 },
        stats: { hp: 30, atk: 4, armor: 0, resistance: 0, speed: 3, range: 4, reload: 4.0, dcd: 4.0, cost: 100 },
        level10: { hp: 180, atk: 14 },
        wallSkill: {
          wallId: 'pared_concreto',
          wallName: 'Pared de Concreto',
          everyAttacks: 3,
          startCharged: true,
          hpMultiplier: 3,
          durationSeconds: 11.0
        },
        icons: { ...DEFAULT_STAT_ICONS },
        description: 'Construye una Pared de Concreto (x3 HP, 11s) cada 3 golpes. Arranca con la carga lista.'
      },
      lobito_espadachin: {
        id: 'lobito_espadachin',
        name: 'Lobito Espadachín',
        faction: 'ALLY',
        color: '#DE6294',
        antiTraits: ['red'],
        antiTraitBonus: {
          dmgMultiplier: 1.5,
          defenseMultiplier: 1.25
        },
        unlockRequirement: { stageCleared: '0-3', cost: 750 },
        stats: { hp: 70, atk: 15, armor: 0, resistance: 0, speed: 4, range: 5, reload: 1.0, dcd: 5.0, cost: 150 },
        level10: { hp: 310, atk: 55 },
        icons: { ...DEFAULT_STAT_ICONS },
        description: 'Duelista veloz anti-Rojos con alcance medio (5) y ataques cada 1s. Ideal para limpiar enjambres y enemigos Rojos.'
      },
      lobito_resortero: {
        id: 'lobito_resortero',
        name: 'Lobito Resortero',
        faction: 'ALLY',
        color: '#67C8F5',
        unlockRequirement: { stageCleared: '0-4', cost: 1200 },
        projectile: {
          type: 'pelotita',
          speedPx: 480,
          radius: 4,
          color: '#67C8F5'
        },
        stats: { hp: 40, atk: 8, armor: 0, resistance: 0, speed: 4, range: 12, reload: 0.5, dcd: 6.0, cost: 200 },
        level10: { hp: 190, atk: 32 },
        icons: { ...DEFAULT_STAT_ICONS },
        description: 'Artillero de largo alcance (12). Lanza pelotitas cada 0.5s desde la retaguardia.'
      },
      lobito_bateador: {
        id: 'lobito_bateador',
        name: 'Lobito Bateador',
        faction: 'ALLY',
        rarity: 'Especial',
        color: '#14B8A6',
        unlockMethod: 'normal_whistle',
        antiTraits: ['angel'],
        antiTraitBonus: {
          dmgMultiplier: 1.5,
          defenseMultiplier: 1.25
        },
        knockbackImmune: true,
        batFrenzyVsKnockbackImmune: {
          enabled: true,
          frenzyReload: 0.5,
          aoeRadiusPx: 48,
          aoeDamageMultiplier: 0.5
        },
        stats: { hp: 70, atk: 15, armor: 0, resistance: 0, speed: 4, range: 5, reload: 1.5, dcd: 9.0, cost: 300 },
        level10: { hp: 320, atk: 65 },
        icons: { ...DEFAULT_STAT_ICONS },
        description: 'Bateador teal anti-ángeles e inmune al knockback. Contra enemigos inmunes acelera su recarga a 0.5s y golpea en área (x0.5 DMG) a los cercanos.'
      },
      lobito_vagabundo: {
        id: 'lobito_vagabundo',
        name: 'Lobito Vagabundo',
        faction: 'ALLY',
        rarity: 'Común',
        color: '#DEDBD8',
        spotsColor: '#59514C',
        scale: 0.78,
        antiTraits: ['zombie'],
        antiZombieMode: 'normal_damage_no_revive',
        cannotBecomeZombie: true,
        stats: { hp: 30, atk: 5, armor: 0, resistance: -0.2, speed: 6, range: 2, reload: 0.75, dcd: 1.5, cost: 30 },
        level10: { hp: 135, atk: 20 },
        icons: { ...DEFAULT_STAT_ICONS },
        description: 'Común anti-zombis: recibe daño normal de zombis y no revive como zombi, pero tiene -20% Resistance, Rango 2 y tamaño intermedio.'
      },
      lobito_primitivo: {
        id: 'lobito_primitivo',
        name: 'Lobito Primitivo',
        faction: 'ALLY',
        rarity: 'Especial',
        color: '#DFE3D3',
        scale: 1.5,
        walkStyle: 'gorilla',
        antiTraits: ['red'],
        antiTraitBonus: {
          dmgMultiplier: 1.5,
          defenseMultiplier: 1.25
        },
        stunOnHit: {
          enabled: true,
          durationSeconds: 0.5
        },
        aoeStuds: {
          width: 2,
          height: 2,
          dmgMultiplier: 1.0
        },
        immunities: {
          stun: true,
          knockback: true,
          freeze: true
        },
        knockbackImmune: true,
        stats: { hp: 120, atk: 15, armor: 10, resistance: 0, speed: 9, range: 4, reload: 3.0, dcd: 15.0, cost: 540 },
        level10: { hp: 540, atk: 60 },
        icons: { ...DEFAULT_STAT_ICONS },
        description: 'Tamaño x1.5, caminata tipo gorila, anti-Rojos (outline rojo), AoE de 2x2 studs que stunea 0.5s e inmune a stun, knockback y freeze.'
      },
      lobita_daga_agil: {
        id: 'lobita_daga_agil',
        name: 'Lobita Daga Ágil',
        faction: 'ALLY',
        color: '#8074E7',
        unlockRequirement: {
          stageCleared: '0-7',
          currency: 'wolfilletes',
          cost: 50
        },
        daggerDashSkill: {
          everyAttacks: 10,
          startCharged: true,
          jumpStuds: 10,
          damageMultiplier: 3.0
        },
        stats: { hp: 40, atk: 10, armor: 0, resistance: 0, speed: 5, range: 4, reload: 1.0, dcd: 5.0, cost: 180 },
        level10: { hp: 185, atk: 42 },
        icons: { ...DEFAULT_STAT_ICONS },
        description: 'Al atacar por primera vez y cada 10 golpes, salta 10 studs adelante e impacta con x3 DMG si hay un enemigo en el aterrizaje.'
      },
      lobito_katana: {
        id: 'lobito_katana',
        name: 'Lobito Katana',
        faction: 'ALLY',
        color: '#F43F5E',
        antiTraits: ['dark'],
        antiTraitBonus: {
          dmgMultiplier: 1.5,
          defenseMultiplier: 1.25
        },
        unlockRequirement: {
          stageCleared: '0-10',
          currency: 'wolfilletes',
          cost: 100
        },
        stats: { hp: 80, atk: 10, armor: 0, resistance: 0, speed: 6, range: 4, reload: 1.0, dcd: 7.0, cost: 240 },
        level10: { hp: 360, atk: 45 },
        icons: { ...DEFAULT_STAT_ICONS },
        description: 'Espadachín veloz (Speed 6) de corte preciso (Rango 4, Reload 1s) y anti-Oscuros. Se habilita tras superar la Stage 10 por 100 Wolfilletes.'
      },
      lobito_dodgeball: {
        id: 'lobito_dodgeball',
        name: 'Lobito Dodgeball',
        faction: 'ALLY',
        color: '#FB7185',
        unlockRequirement: {
          stageCleared: '0-6',
          currency: 'wolfichas',
          cost: 2500
        },
        knockbackOnHit: {
          enabled: true,
          distancePx: 18
        },
        projectile: {
          type: 'dodgeball',
          speedPx: 440,
          radius: 6,
          color: '#FB7185'
        },
        stats: { hp: 80, atk: 20, armor: 0, resistance: 0, speed: 2, range: 15, reload: 3.0, dcd: 8.0, cost: 300 },
        level10: { hp: 360, atk: 85 },
        icons: { ...DEFAULT_STAT_ICONS },
        description: 'Artillero de largo alcance (15) con pelotazos que aplican knockback. Se habilita tras superar la Stage 6 por 2500 Wolfichas.'
      }
    },
    enemies: {
      lobito: {
        id: 'lobito',
        name: 'Lobito',
        faction: 'ENEMY',
        traits: [],
        color: '#E2E8F0',
        chapter0Multiplier: 0.5,
        stats: { hp: 50, atk: 10, armor: 0, resistance: 0, speed: 4, range: 3, reload: 2.0, dcd: 3.0, cost: 50 },
        icons: { ...DEFAULT_STAT_ICONS }
      },
      lobito_obrero: {
        id: 'lobito_obrero',
        name: 'Lobito Obrero',
        faction: 'ENEMY',
        traits: [],
        color: '#F59E0B',
        chapter0Multiplier: 0.5,
        stats: { hp: 30, atk: 4, armor: 0, resistance: 0, speed: 3, range: 4, reload: 4.0, dcd: 4.0, cost: 100 },
        wallSkill: {
          wallId: 'pared_concreto',
          wallName: 'Pared de Concreto',
          everyAttacks: 3,
          startCharged: true,
          hpMultiplier: 3,
          durationSeconds: 11.0
        },
        icons: { ...DEFAULT_STAT_ICONS }
      },
      lobito_espadachin: {
        id: 'lobito_espadachin',
        name: 'Lobito Espadachín',
        faction: 'ENEMY',
        traits: [],
        color: '#DE6294',
        chapter0Multiplier: 0.5,
        stats: { hp: 70, atk: 15, armor: 0, resistance: 0, speed: 4, range: 5, reload: 1.0, dcd: 5.0, cost: 150 },
        icons: { ...DEFAULT_STAT_ICONS }
      },
      lobito_resortero: {
        id: 'lobito_resortero',
        name: 'Lobito Resortero',
        faction: 'ENEMY',
        traits: [],
        color: '#67C8F5',
        chapter0Multiplier: 0.5,
        projectile: {
          type: 'pelotita',
          speedPx: 480,
          radius: 4,
          color: '#67C8F5'
        },
        stats: { hp: 40, atk: 8, armor: 0, resistance: 0, speed: 4, range: 12, reload: 0.5, dcd: 6.0, cost: 200 },
        icons: { ...DEFAULT_STAT_ICONS }
      },
      cachorrito_travieso: {
        id: 'cachorrito_travieso',
        name: 'Cachorrito Travieso',
        faction: 'ENEMY',
        traits: [],
        color: '#FFF7F0',
        scale: 0.68,
        chapter0Multiplier: 0.5,
        stats: { hp: 20, atk: 4, armor: 0, resistance: 0, speed: 8, range: 2, reload: 0.4, dcd: 1.0, cost: 20 },
        icons: { ...DEFAULT_STAT_ICONS }
      },
      lobito_dodgeball: {
        id: 'lobito_dodgeball',
        name: 'Lobito Dodgeball',
        faction: 'ENEMY',
        traits: [],
        color: '#FB7185',
        chapter0Multiplier: 0.5,
        knockbackOnHit: {
          enabled: true,
          distancePx: 18
        },
        projectile: {
          type: 'dodgeball',
          speedPx: 440,
          radius: 6,
          color: '#FB7185'
        },
        stats: { hp: 80, atk: 20, armor: 0, resistance: 0, speed: 2, range: 15, reload: 3.0, dcd: 8.0, cost: 300 },
        icons: { ...DEFAULT_STAT_ICONS }
      },
      lobita_daga_agil: {
        id: 'lobita_daga_agil',
        name: 'Lobita Daga Ágil',
        faction: 'ENEMY',
        traits: [],
        color: '#8074E7',
        chapter0Multiplier: 0.5,
        daggerDashSkill: {
          everyAttacks: 10,
          startCharged: true,
          jumpStuds: 10,
          damageMultiplier: 3.0
        },
        stats: { hp: 40, atk: 10, armor: 0, resistance: 0, speed: 5, range: 4, reload: 1.0, dcd: 5.0, cost: 180 },
        icons: { ...DEFAULT_STAT_ICONS }
      },
      lobito_katana: {
        id: 'lobito_katana',
        name: 'Lobito Katana',
        faction: 'ENEMY',
        traits: [],
        color: '#F43F5E',
        chapter0Multiplier: 0.5,
        stats: { hp: 80, atk: 10, armor: 0, resistance: 0, speed: 6, range: 4, reload: 1.0, dcd: 7.0, cost: 240 },
        icons: { ...DEFAULT_STAT_ICONS }
      },
      kitsunito_ninja: {
        id: 'kitsunito_ninja',
        name: 'Kitsunito Ninja',
        faction: 'ENEMY',
        traits: ['red'],
        color: '#EF4444',
        chapter0Multiplier: 0.5,
        projectile: {
          type: 'shuriken',
          speedPx: 520,
          radius: 5,
          color: '#F87171',
          burstCount: 3,
          burstInterval: 0.1
        },
        lowHpBurstSkill: {
          hpThresholdRatio: 0.5,
          atkMultiplier: 1.5,
          blastForwardStuds: 5,
          blastBackwardStuds: 5,
          blastDamageMultiplier: 3.0
        },
        stats: { hp: 100, atk: 5, armor: 0, resistance: 0, speed: 6, range: 9, reload: 1.0 },
        icons: { ...DEFAULT_STAT_ICONS }
      },
      lobito_espadachin_dual: {
        id: 'lobito_espadachin_dual',
        name: 'Lobito Espadachín Dual',
        faction: 'ENEMY',
        enemyExclusive: true,
        traits: [],
        color: '#EC4899',
        chapter0Multiplier: 0.5,
        immunities: {
          stun: true,
          knockback: true,
          freeze: false
        },
        knockbackImmune: true,
        stats: { hp: 300, atk: 20, armor: 0, resistance: 0, speed: 2, range: 5, reload: 0.75 },
        icons: { ...DEFAULT_STAT_ICONS }
      },
      steelfang: {
        id: 'steelfang',
        name: 'Steelfang',
        faction: 'ENEMY',
        isBoss: true,
        traits: [],
        color: '#64748B',
        scale: 1.35,
        chapter0Multiplier: 1.0,
        immunities: {
          stun: true,
          knockback: true,
          freeze: false
        },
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
        stats: { hp: 1000, atk: 50, armor: 0, resistance: 0, speed: 2, range: 5, reload: 1.0 },
        icons: { ...DEFAULT_STAT_ICONS }
      }
    }
  };

  const factions = Object.keys(UNIT_PATHS);

  async function readUnit(id, path, fallback, signal) {
    const response = await fetch(path, { signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const unit = await response.json();
    if (unit?.id !== id || typeof unit.name !== 'string' || !unit.name.trim() ||
      !unit.stats || typeof unit.stats !== 'object' || Array.isArray(unit.stats)) {
      throw new Error('Definición de unidad incompleta');
    }

    const stats = { ...fallback.stats, ...unit.stats };
    if (!['hp', 'atk', 'speed', 'range', 'reload'].every((key) => Number.isFinite(stats[key])) ||
      (fallback.faction === 'ALLY' && !['dcd', 'cost'].every((key) => Number.isFinite(stats[key])))) {
      throw new Error('Estadísticas de unidad inválidas');
    }

    return {
      ...fallback,
      ...unit,
      stats,
      icons: { ...(fallback.icons || DEFAULT_STAT_ICONS), ...unit.icons }
    };
  }

  async function load() {
    const catalog = structuredClone(FALLBACK_UNITS);
    if (location.protocol === 'file:') return { catalog, fallbackCount: 0 };

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    try {
      const tasks = factions.flatMap((faction) => Object.entries(UNIT_PATHS[faction]).map(async ([id, path]) => {
        try {
          catalog[faction][id] = await readUnit(id, path, catalog[faction][id], controller.signal);
          return true;
        } catch (error) {
          console.warn(`Se usó la unidad de respaldo para ${path}.`, error.message);
          return false;
        }
      }));
      const results = await Promise.all(tasks);
      return { catalog, fallbackCount: results.filter((loaded) => !loaded).length };
    } finally {
      clearTimeout(timeout);
    }
  }

  return { STAT_ICONS_DIR, DEFAULT_STAT_ICONS, load };
})();
