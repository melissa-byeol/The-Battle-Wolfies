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

const STAGE_TRACKS = {
  menu: {
    src: 'menu-ost/initiation_meadows_menu.mp3',
    forcePlay: false
  },
  hardstage: {
    src: 'menu-ost/initiation_meadows_hardstage.mp3',
    forcePlay: true
  },
  outside_the_woodhouse: {
    src: 'menu-ost/outside_the_woodhouse.mp3',
    forcePlay: false
  },
  steelfang_battle1: {
    src: 'menu-ost/come_and_bite_hard_(steelfang_battle1).mp3',
    forcePlay: true
  }
};

const NORMAL_WHISTLE_POOL = [
  { unitId: 'lobito_vagabundo', weight: 60 },
  { unitId: 'lobito_bateador', weight: 25 },
  { unitId: 'lobito_primitivo', weight: 15 }
];

const DAILY_REWARDS = [
  { day: 1, wolfilletes: 25, normalWhistles: 1 },
  { day: 2, wolfilletes: 25, normalWhistles: 1 },
  { day: 3, wolfilletes: 50, normalWhistles: 2 },
  { day: 4, wolfilletes: 50, normalWhistles: 2 },
  { day: 5, wolfilletes: 75, normalWhistles: 2 },
  { day: 6, wolfilletes: 75, normalWhistles: 2 },
  { day: 7, wolfilletes: 100, normalWhistles: 5 }
];

const SHOP_CATALOG = {
  strongerGenerator: {
    id: 'strongerGenerator',
    name: 'Generador Más Potente',
    maxLevel: 5,
    getCost: (lvl) => 350 + lvl * 300,
    currency: 'wolfichas',
    desc: 'Aumenta +3 de energía/s por nivel, pero sube +25 el incremento de coste de cada mejora de bolsa.'
  },
  bagCapacity: {
    id: 'bagCapacity',
    name: 'Capacidad de Bolsa',
    maxLevel: 5,
    getCost: (lvl) => 300 + lvl * 250,
    currency: 'wolfichas',
    desc: 'Aumenta +100 la capacidad máxima de energía de tu bolsa por nivel.'
  },
  budgetBoost: {
    id: 'budgetBoost',
    name: 'Impulso de Presupuesto',
    maxLevel: 5,
    getCost: (lvl) => 400 + lvl * 350,
    currency: 'wolfichas',
    desc: 'Suma +50 de energía inicial al empezar cada batalla por nivel.'
  },
  ballistaTower: {
    id: 'ballistaTower',
    name: 'Torreta Ballestera',
    cost: 100,
    currency: 'wolfilletes',
    desc: 'Cada 30s hace 50 DMG a 3 enemigos al azar (1.er tiro prioriza a un jefe).'
  },
  investorGenerator: {
    id: 'investorGenerator',
    name: 'Generador Inversionista',
    cost: 100,
    currency: 'wolfilletes',
    desc: 'Produce menos al principio (-4 energía/s base), pero permite hasta 10 niveles de bolsa en vez de 5.'
  },
  hammerTower: {
    id: 'hammerTower',
    name: 'Torreta Martillo',
    cost: 250,
    currency: 'wolfilletes',
    desc: 'Cada 12s empuja 20 studs atrás y hace 300 DMG a enemigos a hasta 20 studs de tu base. Tiene x1.5 HP.'
  },
  nextGenGenerator: {
    id: 'nextGenGenerator',
    name: 'Generador De Última Generación',
    cost: 250,
    currency: 'wolfilletes',
    desc: 'Genera x1.5 energía y llega a 7 niveles, pero el DCD entre invocaciones tarda +50%.'
  }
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

const CHAPTER_0_STAGES = [
  {
    chapter: 0,
    stage: 1,
    name: 'Hello World',
    arenaLengthStuds: 40,
    description: 'Tu primera escaramuza en Initiation Meadows. Límite de 3 enemigos.',
    rewardCoins: 1000,
    replayCoins: 300,
    enemyMultiplier: 0.5,
    enemyBase: { hp: 250, maxHp: 250 },
    allyBase: { hp: 250, maxHp: 250 },
    fieldLimits: {
      maxEnemiesInField: 3,
      perUnitLimit: {}
    },
    spawns: {
      mode: 'loop',
      interval: 5.0,
      unitId: 'lobito'
    }
  },
  {
    chapter: 0,
    stage: 2,
    name: 'Concrete Paws',
    arenaLengthStuds: 50,
    description: '5 Lobitos + 1 Lobito Obrero + su Pared de Concreto ocupan exactamente los 7 cupos.',
    rewardCoins: 1500,
    replayCoins: 450,
    unlockReward: 'lobito_obrero',
    enemyMultiplier: 0.5,
    enemyBase: { hp: 350, maxHp: 350 },
    allyBase: { hp: 300, maxHp: 300 },
    fieldLimits: {
      maxEnemiesInField: 7,
      perUnitLimit: {
        lobito: 5,
        lobito_obrero: 1
      }
    },
    spawns: {
      mode: 'pattern',
      loop: true,
      cycleDuration: 12.0,
      events: [
        { at: 4.0, unitId: 'lobito', count: 1 },
        { at: 8.0, unitId: 'lobito', count: 1 },
        { at: 12.0, unitId: 'lobito_obrero', count: 1 }
      ]
    }
  },
  {
    chapter: 0,
    stage: 3,
    name: 'Sharp Claws',
    arenaLengthStuds: 60,
    description: 'Cuidado con el Lobito Espadachín (rango 5, recarga 1s). Al ganar podrás reclutarlo por 750 ¢.',
    rewardCoins: 2000,
    replayCoins: 600,
    shopUnlockAvailable: 'lobito_espadachin',
    enemyMultiplier: 0.5,
    enemyBase: { hp: 450, maxHp: 450 },
    allyBase: { hp: 350, maxHp: 350 },
    fieldLimits: {
      maxEnemiesInField: 6,
      perUnitLimit: {
        lobito_espadachin: 1
      }
    },
    spawns: {
      mode: 'pattern',
      loop: true,
      cycleDuration: 12.0,
      events: [
        { at: 4.0, unitId: 'lobito', count: 1 },
        { at: 8.0, unitId: 'lobito', count: 1 },
        { at: 12.0, unitId: 'lobito_espadachin', count: 1 }
      ]
    }
  },
  {
    chapter: 0,
    stage: 4,
    name: 'Playful Rush',
    arenaLengthStuds: 80,
    description: 'Enjambre veloz de Cachorritos Traviesos y Lobitos Resorteros. Habilita Lobito Resortero (1200 ¢).',
    rewardCoins: 2500,
    replayCoins: 750,
    shopUnlockAvailable: 'lobito_resortero',
    enemyMultiplier: 0.5,
    enemyBase: { hp: 550, maxHp: 550 },
    allyBase: { hp: 400, maxHp: 400 },
    fieldLimits: {
      maxEnemiesInField: 10,
      perUnitLimit: {
        lobito_resortero: 2,
        lobito: 2
      }
    },
    spawns: {
      mode: 'pattern',
      loop: true,
      cycleDuration: 12.0,
      events: [
        { at: 4.0, unitId: 'lobito', count: 1 },
        { at: 6.5, unitId: 'cachorrito_travieso', count: 1 },
        { at: 7.0, unitId: 'cachorrito_travieso', count: 1 },
        {
          at: 9.0,
          unitId: 'cachorrito_travieso',
          count: 1,
          shout: 'Hey, esperenme',
          logMsg: 'Cachorrito Travieso: "¡Hey, esperenme!"'
        },
        { at: 12.0, unitId: 'lobito_resortero', count: 1 }
      ]
    }
  },
  {
    chapter: 0,
    stage: 5,
    name: 'Four Of A Kind',
    arenaLengthStuds: 120,
    description: '¡Alerta del Lobito Oficial! Enemigos al 100% de stats base en una arena larga de 120 studs.',
    rewardCoins: 5000,
    replayCoins: 1500,
    firstClearExtras: {
      normalWhistles: 1,
      wolfilletes: 50,
      unlockFifthSlot: true
    },
    trackKey: 'hardstage',
    enemyMultiplier: 1.0,
    enemyBase: { hp: 750, maxHp: 750 },
    allyBase: { hp: 500, maxHp: 500 },
    fieldLimits: {
      maxEnemiesInField: 6,
      perUnitLimit: {}
    },
    spawns: {
      mode: 'pattern',
      loop: true,
      cycleDuration: 11.5,
      events: [
        { at: 4.0, unitId: 'lobito', count: 1 },
        { at: 6.5, unitId: 'lobito_obrero', count: 1 },
        { at: 9.0, unitId: 'lobito_espadachin', count: 1 },
        { at: 11.5, unitId: 'lobito_resortero', count: 1 }
      ]
    }
  },
  {
    chapter: 0,
    stage: 6,
    name: 'Chaotic Celebration',
    arenaLengthStuds: 100,
    description: 'Avalancha de 5 Cachorritos Traviesos, Resortero y el debut de Lobito Dodgeball. Habilita reclutarlo por 2500 ¢.',
    rewardCoins: 2800,
    replayCoins: 850,
    shopUnlockAvailable: 'lobito_dodgeball',
    enemyMultiplier: 0.5,
    enemyBase: { hp: 650, maxHp: 650 },
    allyBase: { hp: 450, maxHp: 450 },
    fieldLimits: {
      maxEnemiesInField: 12,
      perUnitLimit: {
        lobito_dodgeball: 1
      }
    },
    spawns: {
      mode: 'pattern',
      loop: true,
      cycleDuration: 12.0,
      events: [
        { at: 3.0, unitId: 'cachorrito_travieso', count: 1 },
        { at: 3.2, unitId: 'cachorrito_travieso', count: 1 },
        { at: 3.4, unitId: 'cachorrito_travieso', count: 1 },
        { at: 3.6, unitId: 'cachorrito_travieso', count: 1 },
        { at: 3.8, unitId: 'cachorrito_travieso', count: 1 },
        { at: 4.0, unitId: 'lobito_resortero', count: 1 },
        { at: 4.5, unitId: 'lobito_dodgeball', count: 1 }
      ]
    }
  },
  {
    chapter: 0,
    stage: 7,
    name: 'Knives & Swords',
    arenaLengthStuds: 100,
    description: 'Duelo de filos: Lobitos Espadachines y el debut de Lobita Daga Ágil. Habilita reclutarla por 50 Wolfilletes.',
    rewardCoins: 3200,
    replayCoins: 950,
    firstClearExtras: {
      normalWhistles: 1
    },
    shopUnlockAvailable: 'lobita_daga_agil',
    enemyMultiplier: 0.5,
    enemyBase: { hp: 720, maxHp: 720 },
    allyBase: { hp: 500, maxHp: 500 },
    fieldLimits: {
      maxEnemiesInField: 12,
      perUnitLimit: {
        lobito_espadachin: 5
      }
    },
    spawns: {
      mode: 'pattern',
      loop: true,
      cycleDuration: 22.0,
      events: [
        { at: 4.0, unitId: 'lobito', count: 1 },
        { at: 8.0, unitId: 'lobito_espadachin', count: 1 },
        {
          at: 10.0,
          unitId: 'lobita_daga_agil',
          count: 1,
          logMsg: '¡Lobita Daga Ágil irrumpe en el escenario!'
        },
        { at: 13.0, unitId: 'lobito_espadachin', count: 1 },
        { at: 15.0, unitId: 'lobito_espadachin', count: 1 },
        { at: 19.0, unitId: 'lobito', count: 1 },
        { at: 22.0, unitId: 'lobita_daga_agil', count: 1 }
      ]
    }
  },
  {
    chapter: 0,
    stage: 8,
    name: 'Slashmania',
    arenaLengthStuds: 120,
    description: '¡Tormenta de hojas y el debut del primer enemigo Rojo: Kitsunito Ninja! Enemigos al 80% de stats base.',
    rewardCoins: 3800,
    replayCoins: 1150,
    enemyMultiplier: 0.8,
    enemyBase: { hp: 850, maxHp: 850 },
    allyBase: { hp: 550, maxHp: 550 },
    fieldLimits: {
      maxEnemiesInField: 15,
      perUnitLimit: {
        kitsunito_ninja: 2,
        lobito_espadachin: 4
      }
    },
    spawns: {
      mode: 'pattern',
      loop: true,
      cycleDuration: 14.0,
      events: [
        { at: 3.0, unitId: 'lobito_katana', count: 1 },
        { at: 5.0, unitId: 'lobito_espadachin', count: 1 },
        { at: 6.0, unitId: 'lobito_espadachin', count: 1 },
        {
          at: 9.0,
          unitId: 'kitsunito_ninja',
          count: 1,
          logMsg: '¡Kitsunito Ninja (Rojo) entra en escena!'
        },
        { at: 11.0, unitId: 'lobita_daga_agil', count: 1 },
        { at: 12.0, unitId: 'lobita_daga_agil', count: 1 },
        { at: 14.0, unitId: 'lobito_katana', count: 1 }
      ]
    }
  },
  {
    chapter: 0,
    stage: 9,
    name: 'Last Sunset, Last Trial',
    theme: 'last_sunset',
    trackKey: 'outside_the_woodhouse',
    arenaLengthStuds: 150,
    description: 'El sol cae sobre la pradera en una arena de 150 studs: 100% stats enemigos, hasta 20 en campo, regreso de Cachorritos Traviesos y el debut de Lobito Espadachín Dual.',
    rewardCoins: 4500,
    replayCoins: 1400,
    enemyMultiplier: 1.0,
    enemyBase: { hp: 1000, maxHp: 1000 },
    allyBase: { hp: 600, maxHp: 600 },
    fieldLimits: {
      maxEnemiesInField: 20,
      perUnitLimit: {}
    },
    spawns: {
      mode: 'pattern',
      loop: true,
      cycleDuration: 30.0,
      events: [
        { at: 5.0, unitId: 'lobito_espadachin', count: 1 },
        { at: 6.0, unitId: 'lobito_espadachin', count: 1 },
        { at: 7.0, unitId: 'lobito_espadachin', count: 1 },
        {
          at: 9.0,
          unitId: 'cachorrito_travieso',
          count: 1,
          logMsg: '¡Los Cachorritos Traviesos regresan en manada al atardecer!'
        },
        { at: 9.5, unitId: 'cachorrito_travieso', count: 1 },
        { at: 10.0, unitId: 'cachorrito_travieso', count: 1 },
        { at: 10.5, unitId: 'cachorrito_travieso', count: 1 },
        { at: 11.0, unitId: 'cachorrito_travieso', count: 1 },
        { at: 14.0, unitId: 'lobita_daga_agil', count: 1 },
        { at: 16.0, unitId: 'lobita_daga_agil', count: 1 },
        { at: 19.0, unitId: 'lobito_resortero', count: 1 },
        { at: 20.0, unitId: 'lobito_resortero', count: 1 },
        { at: 23.0, unitId: 'lobito_dodgeball', count: 1 },
        { at: 24.0, unitId: 'lobito_dodgeball', count: 1 },
        {
          at: 30.0,
          unitId: 'lobito_espadachin_dual',
          count: 1,
          logMsg: '¡Lobito Espadachín Dual entra en escena!'
        }
      ]
    }
  },
  {
    chapter: 0,
    stage: 10,
    name: 'Initiation Woodhouse',
    theme: 'initiation_woodhouse',
    trackKey: 'steelfang_battle1',
    arenaLengthStuds: 160,
    description: '¡Batalla final del Chapter 0 en el dojo de Initiation Woodhouse! Steelfang lidera al 125% de stats y al 20% HP convoca refuerzos rompiendo el límite.',
    rewardCoins: 6500,
    replayCoins: 2000,
    firstClearExtras: {
      normalWhistles: 2,
      wolfilletes: 100
    },
    shopUnlockAvailable: 'lobito_katana',
    enemyMultiplier: 1.25,
    enemyBase: { hp: 1500, maxHp: 1500 },
    allyBase: { hp: 700, maxHp: 700 },
    fieldLimits: {
      maxEnemiesInField: 18,
      perUnitLimit: {
        steelfang: 1,
        lobito_espadachin_dual: 2,
        kitsunito_ninja: 2,
        lobito_dodgeball: 2
      }
    },
    spawns: {
      mode: 'pattern',
      loop: true,
      cycleDuration: 30.0,
      events: [
        {
          at: 0.0,
          unitId: 'steelfang',
          count: 1,
          spawnOnce: true,
          dialogue: 'Steelfang: "prepare yourself, grasshopper!!"'
        },
        {
          at: 2.0,
          unitId: 'lobito_espadachin_dual',
          count: 1,
          logMsg: '¡Lobito Espadachín Dual sigue el paso de Steelfang!'
        },
        { at: 4.0, unitId: 'cachorrito_travieso', count: 1 },
        { at: 4.5, unitId: 'cachorrito_travieso', count: 1 },
        { at: 5.0, unitId: 'cachorrito_travieso', count: 1 },
        { at: 5.5, unitId: 'cachorrito_travieso', count: 1 },
        { at: 8.0, unitId: 'lobito_katana', count: 1 },
        { at: 9.5, unitId: 'lobito_katana', count: 1 },
        { at: 11.5, unitId: 'lobita_daga_agil', count: 1 },
        { at: 13.5, unitId: 'lobita_daga_agil', count: 1 },
        { at: 16.5, unitId: 'lobito_resortero', count: 1 },
        { at: 18.0, unitId: 'lobito_resortero', count: 1 },
        { at: 19.5, unitId: 'lobito_resortero', count: 1 },
        { at: 21.0, unitId: 'kitsunito_ninja', count: 1 },
        { at: 25.0, unitId: 'cachorrito_travieso', count: 1 },
        { at: 26.5, unitId: 'cachorrito_travieso', count: 1 },
        { at: 28.0, unitId: 'cachorrito_travieso', count: 1 },
        { at: 30.0, unitId: 'lobito_dodgeball', count: 1 }
      ]
    }
  }
];

const SAVE_KEY = 'battle_wolfies_save_v7';

const defaultShopUpgrades = () => ({
  strongerGeneratorLevel: 0,
  bagCapacityLevel: 0,
  budgetBoostLevel: 0,
  ballistaTower: false,
  investorGenerator: false,
  hammerTower: false,
  nextGenGenerator: false
});

const defaultSave = () => ({
  wolfichas: 200,
  normalWhistles: 0,
  wolfilletes: 0,
  maxLoadoutSlots: 4,
  unlockedAllies: ['lobito'],
  loadout: ['lobito'],
  unitLevels: {
    lobito: 1,
    lobito_obrero: 1,
    lobito_espadachin: 1,
    lobito_resortero: 1,
    lobito_bateador: 1,
    lobito_vagabundo: 1,
    lobito_primitivo: 1,
    lobita_daga_agil: 1,
    lobito_katana: 1,
    lobito_dodgeball: 1
  },
  shopUpgrades: defaultShopUpgrades(),
  clearedStages: [],
  dailyStreak: 0,
  lastDailyClaimDate: null
});

let saveData = loadSave();
let unitDB = { allies: {}, enemies: {} };
let audioEnabled = false;
let currentTrackKey = null;
let currentAudioObj = null;
let sceneAnimId = null;

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaultSave();
    const parsed = JSON.parse(raw);
    return {
      ...defaultSave(),
      ...parsed,
      maxLoadoutSlots: parsed.maxLoadoutSlots || 4,
      unlockedAllies: Array.from(new Set(['lobito', ...(parsed.unlockedAllies || [])])),
      unitLevels: {
        lobito: 1,
        lobito_obrero: 1,
        lobito_espadachin: 1,
        lobito_resortero: 1,
        lobito_bateador: 1,
        lobito_vagabundo: 1,
        lobito_primitivo: 1,
        lobita_daga_agil: 1,
        lobito_katana: 1,
        lobito_dodgeball: 1,
        ...(parsed.unitLevels || {})
      },
      shopUpgrades: {
        ...defaultShopUpgrades(),
        ...(parsed.shopUpgrades || {})
      },
      dailyStreak: Number.isFinite(parsed.dailyStreak) ? parsed.dailyStreak : 0,
      lastDailyClaimDate: parsed.lastDailyClaimDate || null
    };
  } catch (_) {
    return defaultSave();
  }
}

function persistSave() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
  } catch (_) {}
  updateCurrencyUI();
}

// =========================================================
// RECOMPENSAS DIARIAS (CICLO DE 7 DÍAS)
// =========================================================
function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function canClaimDailyReward() {
  return saveData.lastDailyClaimDate !== getLocalDateKey();
}

function getNextDailyReward() {
  const nextDay = saveData.dailyStreak >= DAILY_REWARDS.length ? 1 : saveData.dailyStreak + 1;
  return DAILY_REWARDS[nextDay - 1];
}

function updateDailyBadgeUI() {
  const badge = document.getElementById('daily-badge');
  if (!badge) return;

  const available = canClaimDailyReward();
  if (available) {
    badge.textContent = '!';
    badge.classList.remove('claimed');
  } else {
    badge.textContent = `${saveData.dailyStreak}/7`;
    badge.classList.add('claimed');
  }
}

function openDailyRewardModal(onClose = null) {
  const scheduleSummary = DAILY_REWARDS.map((r) => {
    const marker = r.day === saveData.dailyStreak && !canClaimDailyReward() ? ' [Reclamado hoy]' : '';
    return `Día ${r.day}: ${r.wolfilletes} Wolfilletes + ${r.normalWhistles} Silbato${r.normalWhistles === 1 ? '' : 's'}${marker}`;
  }).join('\n');

  if (!canClaimDailyReward()) {
    showModal(
      `Recompensas Diarias (Día ${saveData.dailyStreak}/7 completado)`,
      `Ya reclamaste la recompensa de hoy.\n\nCalendario semanal:\n${scheduleSummary}`,
      onClose
    );
    return;
  }

  const reward = getNextDailyReward();
  saveData.dailyStreak = reward.day;
  saveData.lastDailyClaimDate = getLocalDateKey();
  saveData.wolfilletes += reward.wolfilletes;
  saveData.normalWhistles += reward.normalWhistles;
  persistSave();

  showModal(
    `¡Recompensa Diaria — Día ${reward.day}/7!`,
    `Recibiste +${reward.wolfilletes} Wolfilletes y +${reward.normalWhistles} Silbato${reward.normalWhistles === 1 ? '' : 's'} Normal${reward.normalWhistles === 1 ? '' : 'es'}.\n\nCalendario semanal:\n${scheduleSummary}`,
    onClose
  );
}

function updateCurrencyUI() {
  document.getElementById('wallet-chapters').textContent = saveData.wolfichas;
  document.getElementById('wallet-hub').textContent = saveData.wolfichas;
  document.getElementById('tickets-chapters').textContent = saveData.normalWhistles;
  document.getElementById('tickets-hub').textContent = saveData.normalWhistles;
  document.getElementById('bills-chapters').textContent = saveData.wolfilletes;
  document.getElementById('bills-hub').textContent = saveData.wolfilletes;

  const invTickets = document.getElementById('inv-tickets');
  const invBills = document.getElementById('inv-bills');
  if (invTickets) invTickets.textContent = saveData.normalWhistles;
  if (invBills) invBills.textContent = saveData.wolfilletes;

  const whistleBtn = document.getElementById('btn-use-whistle');
  if (whistleBtn) {
    whistleBtn.disabled = saveData.normalWhistles <= 0;
  }

  const maxSlotsEl = document.getElementById('max-slots-label');
  if (maxSlotsEl) maxSlotsEl.textContent = saveData.maxLoadoutSlots;

  updateDailyBadgeUI();
}

// =========================================================
// GESTOR DE AUDIO (CON FORCEPLAY PARA ETAPAS INTENSAS / JEFES)
// =========================================================
function playStageTrack(trackKey) {
  const track = STAGE_TRACKS[trackKey];
  if (!track) return;

  if (!track.forcePlay && !audioEnabled) {
    stopCurrentAudio();
    return;
  }

  if (currentTrackKey === trackKey && currentAudioObj && !currentAudioObj.paused) {
    return;
  }

  stopCurrentAudio();

  const audio = new Audio(track.src);
  audio.loop = true;
  currentTrackKey = trackKey;
  currentAudioObj = audio;
  audio.play().catch(() => {});
}

function stopCurrentAudio() {
  if (currentAudioObj) {
    currentAudioObj.pause();
    currentAudioObj.currentTime = 0;
  }
  currentAudioObj = null;
  currentTrackKey = null;
}

function restoreMenuTrackIfEnabled() {
  stopCurrentAudio();
  if (audioEnabled) {
    playStageTrack('menu');
  }
}

// =========================================================
// UTILIDADES DE STATS Y UNIDADES
// =========================================================
function getStatIconSrc(unit, statKey) {
  const fileName = unit?.icons?.[statKey] || DEFAULT_STAT_ICONS[statKey];
  if (!fileName) return '';
  return fileName.startsWith('stat-icons/') || fileName.startsWith('/')
    ? fileName
    : `${STAT_ICONS_DIR}${fileName}`;
}

function renderStatRow(unit, statKey, label, value) {
  const src = getStatIconSrc(unit, statKey);
  return `
    <span class="stat-item">
      <img
        src="${src}"
        alt="${label}"
        class="stat-icon-img"
        onerror="this.style.display='none'"
      />
      ${label}: <strong>${value}</strong>
    </span>
  `;
}

function getAllyStatsAtLevel(unitId, level) {
  const baseUnit = unitDB.allies[unitId];
  const lv = Math.max(1, Math.min(10, level));
  const t = (lv - 1) / 9;
  const lv10Hp = baseUnit.level10?.hp ?? baseUnit.stats.hp * 4;
  const lv10Atk = baseUnit.level10?.atk ?? baseUnit.stats.atk * 3.5;

  return {
    ...baseUnit.stats,
    hp: Math.round(baseUnit.stats.hp + (lv10Hp - baseUnit.stats.hp) * t),
    atk: Math.round(baseUnit.stats.atk + (lv10Atk - baseUnit.stats.atk) * t)
  };
}

function getUpgradeCost(currentLevel) {
  return 100 + currentLevel * 75;
}

function getUnlockInfo(unit) {
  if (unit.unlockMethod === 'normal_whistle') {
    return { canPurchase: false, cost: 0, currency: 'wolfichas', currencyLabel: '¢', stageLabel: 'Silbato Normal 🎫' };
  }
  if (!unit.unlockRequirement) {
    return { canPurchase: true, cost: 0, currency: 'wolfichas', currencyLabel: '¢', stageLabel: '' };
  }
  const reqStage = unit.unlockRequirement.stageCleared;
  const cost = unit.unlockRequirement.cost ?? 0;
  const currency = unit.unlockRequirement.currency || 'wolfichas';
  const currencyLabel = currency === 'wolfilletes' ? 'Wolfilletes' : '¢';
  const stageDone = saveData.clearedStages.includes(reqStage);
  const stageNum = reqStage.split('-')[1] || reqStage;
  return {
    canPurchase: stageDone,
    cost,
    currency,
    currencyLabel,
    stageLabel: `Stage ${stageNum}`
  };
}

function rollNormalWhistleUnit() {
  const totalWeight = NORMAL_WHISTLE_POOL.reduce((acc, item) => acc + item.weight, 0);
  let r = Math.random() * totalWeight;
  for (const entry of NORMAL_WHISTLE_POOL) {
    r -= entry.weight;
    if (r <= 0) {
      return unitDB.allies[entry.unitId] || FALLBACK_UNITS.allies[entry.unitId];
    }
  }
  return unitDB.allies.lobito_vagabundo || FALLBACK_UNITS.allies.lobito_vagabundo;
}

async function loadAllUnits() {
  const statusEl = document.getElementById('load-status');
  try {
    for (const [faction, entries] of Object.entries(UNIT_PATHS)) {
      for (const [id, path] of Object.entries(entries)) {
        const res = await fetch(path);
        if (!res.ok) throw new Error(`HTTP ${res.status} en ${path}`);
        const loaded = await res.json();
        const fallback = FALLBACK_UNITS[faction]?.[id] || {};
        unitDB[faction][id] = {
          ...fallback,
          ...loaded,
          stats: { ...(fallback.stats || {}), ...(loaded.stats || {}) },
          icons: { ...(fallback.icons || DEFAULT_STAT_ICONS), ...(loaded.icons || {}) }
        };
      }
    }
    statusEl.textContent = 'Unidades JSON cargadas correctamente.';
  } catch (err) {
    console.warn('Usando datos embebidos (abre con servidor local para fetch JSON):', err);
    unitDB = JSON.parse(JSON.stringify(FALLBACK_UNITS));
    statusEl.textContent = 'Listo (modo local sin servidor).';
  }
}

// =========================================================
// MODALES Y ANIMACIONES ESPECIALES (SILBATO + SLOTS 4 -> 5)
// =========================================================
function stopSceneAnimation() {
  if (sceneAnimId) {
    cancelAnimationFrame(sceneAnimId);
    sceneAnimId = null;
  }
  const sc = document.getElementById('scene-canvas');
  if (sc) sc.classList.add('hidden');
}

function showModal(title, body, onClose = null) {
  stopSceneAnimation();
  const overlay = document.getElementById('modal-overlay');
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').textContent = body;
  overlay.classList.remove('hidden');

  const btn = document.getElementById('btn-modal-close');
  btn.onclick = () => {
    stopSceneAnimation();
    overlay.classList.add('hidden');
    if (onClose) onClose();
  };
}

function drawRevealedWolfInScene(sctx, unit, bx, by, elapsed) {
  const glowColor =
    unit.id === 'lobito_bateador'
      ? 'rgba(20, 184, 166, 0.45)'
      : unit.id === 'lobito_primitivo'
      ? 'rgba(223, 227, 211, 0.35)'
      : 'rgba(222, 219, 216, 0.35)';

  const grad = sctx.createRadialGradient(bx, by - 25, 8, bx, by - 25, 95);
  grad.addColorStop(0, glowColor);
  grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, sctx.canvas.width, sctx.canvas.height);

  const scale = unit.scale || 1.0;
  const w = 36 * Math.min(1.25, scale);
  const h = 36 * Math.min(1.25, scale);

  sctx.fillStyle = unit.color || '#FDFDFD';
  sctx.strokeStyle = '#090d16';
  sctx.lineWidth = 2.5;
  sctx.beginPath();
  sctx.roundRect(bx - w / 2, by - h, w, h, 8);
  sctx.fill();
  sctx.stroke();

  if (unit.spotsColor) {
    sctx.fillStyle = unit.spotsColor;
    sctx.beginPath();
    sctx.arc(bx - w * 0.18, by - h * 0.45, 5, 0, Math.PI * 2);
    sctx.arc(bx + w * 0.14, by - h * 0.25, 4, 0, Math.PI * 2);
    sctx.fill();
  }

  if (unit.id === 'lobito_bateador') {
    sctx.fillStyle = '#0D9488';
    sctx.beginPath();
    sctx.roundRect(bx - w / 2, by - h - 8, w, 11, [7, 7, 0, 0]);
    sctx.fill();
    sctx.stroke();
    sctx.fillRect(bx + 6, by - h + 1, 18, 4);

    sctx.strokeStyle = '#D97706';
    sctx.lineWidth = 5;
    sctx.lineCap = 'round';
    sctx.beginPath();
    sctx.moveTo(bx + w / 2 - 2, by - 12);
    sctx.lineTo(bx + w / 2 + 22, by - h - 4);
    sctx.stroke();
  } else {
    sctx.fillStyle = unit.color || '#FDFDFD';
    sctx.beginPath();
    sctx.moveTo(bx - 12, by - h);
    sctx.lineTo(bx - 6, by - h - 11);
    sctx.lineTo(bx - 1, by - h);
    sctx.moveTo(bx + 1, by - h);
    sctx.lineTo(bx + 6, by - h - 11);
    sctx.lineTo(bx + 12, by - h);
    sctx.fill();
    sctx.stroke();
  }

  sctx.fillStyle = '#0f172a';
  sctx.beginPath();
  sctx.arc(bx + 7, by - h * 0.56, 3, 0, Math.PI * 2);
  sctx.fill();

  if (unit.walkStyle === 'gorilla') {
    sctx.strokeStyle = '#0f172a';
    sctx.lineWidth = 3;
    sctx.beginPath();
    sctx.moveTo(bx - 2, by - h * 0.72);
    sctx.lineTo(bx + 13, by - h * 0.65);
    sctx.stroke();
  }

  const hop = Math.abs(Math.sin(elapsed * 7)) * 4;
  if (hop > 0) {
    sctx.fillStyle = 'rgba(255,255,255,0.08)';
    sctx.fillRect(bx - 14, by - 2 - hop, 28, 2);
  }
}

function playWhistleSummonScene(wonUnit, extraText, onComplete) {
  stopSceneAnimation();
  const overlay = document.getElementById('modal-overlay');
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body');
  const sc = document.getElementById('scene-canvas');
  const sctx = sc.getContext('2d');

  sc.classList.remove('hidden');
  titleEl.textContent = '¡Soplando el Silbato Normal!';
  bodyEl.textContent = 'Un Lobito llama a un nuevo compañero...';
  overlay.classList.remove('hidden');

  const start = performance.now();

  function renderFrame(now) {
    const elapsed = (now - start) / 1000;
    sctx.clearRect(0, 0, sc.width, sc.height);

    sctx.fillStyle = '#0f172a';
    sctx.fillRect(0, 0, sc.width, sc.height);

    const gy = 168;
    sctx.fillStyle = '#1e293b';
    sctx.fillRect(0, gy, sc.width, sc.height - gy);

    if (elapsed < 1.5) {
      const wx = 120;
      const wy = gy;

      sctx.fillStyle = '#FDFDFD';
      sctx.strokeStyle = '#090d16';
      sctx.lineWidth = 2.5;
      sctx.beginPath();
      sctx.roundRect(wx - 18, wy - 36, 36, 36, 8);
      sctx.fill();
      sctx.stroke();

      sctx.beginPath();
      sctx.moveTo(wx - 13, wy - 36);
      sctx.lineTo(wx - 7, wy - 48);
      sctx.lineTo(wx - 1, wy - 36);
      sctx.moveTo(wx + 1, wy - 36);
      sctx.lineTo(wx + 7, wy - 48);
      sctx.lineTo(wx + 13, wy - 36);
      sctx.fill();
      sctx.stroke();

      sctx.fillStyle = '#0f172a';
      sctx.beginPath();
      sctx.arc(wx + 8, wy - 22, 3, 0, Math.PI * 2);
      sctx.fill();

      sctx.fillStyle = '#94a3b8';
      sctx.fillRect(wx + 18, wy - 20, 14, 7);

      const pulse = 1 + Math.sin(elapsed * 18) * 0.14;
      const sparks = [
        { x: wx + 46, y: wy - 36, rot: -0.2, scale: 1.0 * pulse },
        { x: wx + 66, y: wy - 20, rot: 0.65, scale: 0.85 * pulse }
      ];
      sparks.forEach((sp) => {
        sctx.save();
        sctx.translate(sp.x, sp.y);
        sctx.rotate(sp.rot);
        sctx.scale(sp.scale, sp.scale);
        sctx.fillStyle = '#FEF08A';
        sctx.strokeStyle = '#92400E';
        sctx.lineWidth = 3;
        sctx.lineJoin = 'round';
        sctx.beginPath();
        sctx.moveTo(0, -18);
        sctx.lineTo(11, 14);
        sctx.lineTo(-11, 14);
        sctx.closePath();
        sctx.fill();
        sctx.stroke();
        sctx.restore();
      });
    } else if (elapsed < 2.65) {
      titleEl.textContent = '¡Alguien respondió al llamado!';
      bodyEl.textContent = 'Una silueta aparece en el horizonte...';

      const bx = sc.width / 2;
      const by = gy;
      const s = Math.min(1.35, wonUnit.scale || 1.0);

      sctx.fillStyle = '#020617';
      sctx.strokeStyle = '#38bdf8';
      sctx.lineWidth = 2;
      sctx.beginPath();
      sctx.roundRect(bx - 18 * s, by - 36 * s, 36 * s, 36 * s, 8);
      sctx.fill();
      sctx.stroke();
    } else {
      titleEl.textContent = `GANASTE A "${wonUnit.name}"`;
      bodyEl.textContent = `${wonUnit.description}${extraText ? ' ' + extraText : ''}`;
      drawRevealedWolfInScene(sctx, wonUnit, sc.width / 2, gy, elapsed);
    }

    sceneAnimId = requestAnimationFrame(renderFrame);
  }

  sceneAnimId = requestAnimationFrame(renderFrame);

  const btn = document.getElementById('btn-modal-close');
  btn.onclick = () => {
    stopSceneAnimation();
    overlay.classList.add('hidden');
    if (onComplete) onComplete();
  };
}

function playSlotUpgradeCelebration(onComplete) {
  stopSceneAnimation();
  const overlay = document.getElementById('modal-overlay');
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body');
  const sc = document.getElementById('scene-canvas');
  const sctx = sc.getContext('2d');

  sc.classList.remove('hidden');
  titleEl.textContent = '¡Celebración de la Manada!';
  bodyEl.textContent = '¡Ahora puedes equipar hasta 5 Lobitos en tu Loadout!';
  overlay.classList.remove('hidden');

  const unlockedUnits = saveData.unlockedAllies
    .map((id) => unitDB.allies[id])
    .filter(Boolean);

  const start = performance.now();

  function renderFrame(now) {
    const elapsed = (now - start) / 1000;
    const progress = Math.min(1, elapsed / 2.6);

    sctx.fillStyle = '#0f172a';
    sctx.fillRect(0, 0, sc.width, sc.height);

    sctx.fillStyle = '#cbd5e1';
    sctx.font = 'bold 18px Segoe UI, sans-serif';
    sctx.textAlign = 'center';
    sctx.fillText('Slots maximos:', sc.width / 2, 34);

    const phase = progress < 0.42 ? 'four' : progress < 0.65 ? 'white_four' : 'five';
    const scale =
      phase === 'five'
        ? 1 + Math.max(0, 1 - (progress - 0.65) * 4) * 0.35
        : phase === 'white_four'
        ? 1 + Math.sin(elapsed * 28) * 0.06
        : 1;

    sctx.save();
    sctx.translate(sc.width / 2, 84);
    sctx.scale(scale, scale);
    sctx.font = '900 46px Segoe UI, sans-serif';

    if (phase === 'four') {
      sctx.fillStyle = '#94a3b8';
      sctx.fillText('4', 0, 0);
    } else if (phase === 'white_four') {
      sctx.fillStyle = '#ffffff';
      sctx.shadowColor = '#ffffff';
      sctx.shadowBlur = 14;
      sctx.fillText('4', 0, 0);
    } else {
      sctx.fillStyle = '#4ade80';
      sctx.shadowColor = '#22c55e';
      sctx.shadowBlur = 16;
      sctx.fillText('5', 0, 0);
    }
    sctx.restore();

    const groundY = 175;
    sctx.fillStyle = '#1e293b';
    sctx.fillRect(0, groundY, sc.width, sc.height - groundY);

    const list = unlockedUnits.length > 0 ? unlockedUnits : [{ color: '#FDFDFD' }];
    const spacing = Math.min(60, (sc.width - 50) / Math.max(1, list.length));
    const startX = sc.width / 2 - ((list.length - 1) * spacing) / 2;

    list.forEach((u, idx) => {
      const ux = startX + idx * spacing;
      const jump = Math.abs(Math.sin(elapsed * 6.0 + idx * 0.85)) * 28;
      const uy = groundY - jump;

      sctx.fillStyle = u.color || '#FDFDFD';
      sctx.strokeStyle = '#090d16';
      sctx.lineWidth = 2;
      sctx.beginPath();
      sctx.roundRect(ux - 11, uy - 22, 22, 22, 6);
      sctx.fill();
      sctx.stroke();

      sctx.beginPath();
      sctx.moveTo(ux - 8, uy - 22);
      sctx.lineTo(ux - 4, uy - 30);
      sctx.lineTo(ux - 1, uy - 22);
      sctx.moveTo(ux + 1, uy - 22);
      sctx.lineTo(ux + 5, uy - 30);
      sctx.lineTo(ux + 8, uy - 22);
      sctx.fill();
      sctx.stroke();

      sctx.fillStyle = '#0f172a';
      sctx.beginPath();
      sctx.arc(ux - 3.5, uy - 13, 1.8, 0, Math.PI * 2);
      sctx.arc(ux + 3.5, uy - 13, 1.8, 0, Math.PI * 2);
      sctx.fill();
    });

    sceneAnimId = requestAnimationFrame(renderFrame);
  }

  sceneAnimId = requestAnimationFrame(renderFrame);

  const btn = document.getElementById('btn-modal-close');
  btn.onclick = () => {
    stopSceneAnimation();
    overlay.classList.add('hidden');
    if (onComplete) onComplete();
  };
}

function useNormalWhistle() {
  if (saveData.normalWhistles <= 0) return;

  saveData.normalWhistles -= 1;
  const wonUnit = rollNormalWhistleUnit();
  let extraText = '';

  if (!saveData.unlockedAllies.includes(wonUnit.id)) {
    saveData.unlockedAllies.push(wonUnit.id);
    if (saveData.loadout.length < saveData.maxLoadoutSlots) {
      saveData.loadout.push(wonUnit.id);
    }
    extraText = '¡Desbloqueado en tu Campamento!';
  } else {
    const curLv = saveData.unitLevels[wonUnit.id] || 1;
    if (curLv < 10) {
      saveData.unitLevels[wonUnit.id] = curLv + 1;
      extraText = `Duplicado: subió a Lv.${curLv + 1}.`;
    } else {
      saveData.wolfichas += 750;
      extraText = 'Duplicado al nivel máximo: +750 Wolfichas.';
    }
  }

  persistSave();
  renderCampUnits();
  playWhistleSummonScene(wonUnit, extraText);
}

// =========================================================
// PANTALLAS DEL HUB (MAPA, CAMPAMENTO Y TIENDA)
// =========================================================
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

function showHubSubpanel(panelId) {
  document.querySelectorAll('.hub-subpanel').forEach((p) => p.classList.remove('active'));
  document.getElementById(panelId).classList.add('active');
  if (panelId === 'panel-map') renderStagesList();
  if (panelId === 'panel-camp') renderCampUnits();
  if (panelId === 'panel-shop') {
    updateCurrencyUI();
    renderShopPanel();
  }
}

function renderShopPanel() {
  const container = document.getElementById('shop-upgrades-list');
  if (!container) return;
  container.innerHTML = '';

  const upg = saveData.shopUpgrades;

  const entries = [
    {
      cfg: SHOP_CATALOG.strongerGenerator,
      owned: false,
      level: upg.strongerGeneratorLevel || 0,
      onBuy: (cost) => {
        saveData.wolfichas -= cost;
        upg.strongerGeneratorLevel += 1;
      }
    },
    {
      cfg: SHOP_CATALOG.bagCapacity,
      owned: false,
      level: upg.bagCapacityLevel || 0,
      onBuy: (cost) => {
        saveData.wolfichas -= cost;
        upg.bagCapacityLevel += 1;
      }
    },
    {
      cfg: SHOP_CATALOG.budgetBoost,
      owned: false,
      level: upg.budgetBoostLevel || 0,
      onBuy: (cost) => {
        saveData.wolfichas -= cost;
        upg.budgetBoostLevel += 1;
      }
    },
    {
      cfg: SHOP_CATALOG.ballistaTower,
      owned: Boolean(upg.ballistaTower),
      onBuy: (cost) => {
        saveData.wolfilletes -= cost;
        upg.ballistaTower = true;
      }
    },
    {
      cfg: SHOP_CATALOG.investorGenerator,
      owned: Boolean(upg.investorGenerator),
      onBuy: (cost) => {
        saveData.wolfilletes -= cost;
        upg.investorGenerator = true;
      }
    },
    {
      cfg: SHOP_CATALOG.hammerTower,
      owned: Boolean(upg.hammerTower),
      onBuy: (cost) => {
        saveData.wolfilletes -= cost;
        upg.hammerTower = true;
      }
    },
    {
      cfg: SHOP_CATALOG.nextGenGenerator,
      owned: Boolean(upg.nextGenGenerator),
      onBuy: (cost) => {
        saveData.wolfilletes -= cost;
        upg.nextGenGenerator = true;
      }
    }
  ];

  entries.forEach(({ cfg, owned, level = 0, onBuy }) => {
    const isLeveled = typeof cfg.maxLevel === 'number';
    const maxed = isLeveled ? level >= cfg.maxLevel : owned;
    const cost = isLeveled ? cfg.getCost(level) : cfg.cost;
    const balance = cfg.currency === 'wolfilletes' ? saveData.wolfilletes : saveData.wolfichas;
    const unitLabel = cfg.currency === 'wolfilletes' ? 'Wolfilletes' : '¢';

    const card = document.createElement('div');
    card.className = 'stage-card';
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong>${cfg.name}${isLeveled ? ` (Nv.${level}/${cfg.maxLevel})` : ''}</strong>
        <span>${maxed ? '✅ Adquirido' : `${cost} ${unitLabel}`}</span>
      </div>
      <p style="font-size:0.85rem;color:#94a3b8;">${cfg.desc}</p>
    `;

    const btn = document.createElement('button');
    btn.className = maxed ? 'btn btn-secondary' : 'btn btn-success';
    btn.textContent = maxed ? (isLeveled ? 'Nivel Máximo' : 'Comprado') : `Comprar (${cost} ${unitLabel})`;
    btn.disabled = maxed || balance < cost;
    btn.onclick = () => {
      if (maxed || balance < cost) return;
      onBuy(cost);
      persistSave();
      renderShopPanel();
    };

    card.appendChild(btn);
    container.appendChild(card);
  });
}

function renderStagesList() {
  const container = document.getElementById('stages-list');
  container.innerHTML = '';

  CHAPTER_0_STAGES.forEach((st) => {
    const isCleared = saveData.clearedStages.includes(`0-${st.stage}`);
    const isUnlocked = st.stage === 1 || saveData.clearedStages.includes(`0-${st.stage - 1}`);

    let extraRewardText = '';
    if (st.firstClearExtras) {
      const extras = [];
      if (st.firstClearExtras.normalWhistles) {
        extras.push(`<strong>+${st.firstClearExtras.normalWhistles} Silbato Normal</strong>`);
      }
      if (st.firstClearExtras.wolfilletes) {
        extras.push(`<strong>+${st.firstClearExtras.wolfilletes} Wolfilletes</strong>`);
      }
      if (st.firstClearExtras.unlockFifthSlot) {
        extras.push('<strong>5.º Slot</strong>');
      }
      if (extras.length > 0) {
        extraRewardText += ` + ${extras.join(' + ')}`;
      }
    }

    if (st.unlockReward) {
      extraRewardText += ' + <strong>Lobito Obrero (Gratis)</strong>';
    } else if (st.shopUnlockAvailable === 'lobito_espadachin') {
      extraRewardText += ' + <strong>Habilita Espadachín (750 ¢)</strong>';
    } else if (st.shopUnlockAvailable === 'lobito_resortero') {
      extraRewardText += ' + <strong>Habilita Resortero (1200 ¢)</strong>';
    } else if (st.shopUnlockAvailable === 'lobito_dodgeball') {
      extraRewardText += ' + <strong>Habilita Lobito Dodgeball (2500 ¢)</strong>';
    } else if (st.shopUnlockAvailable === 'lobita_daga_agil') {
      extraRewardText += ' + <strong>Habilita Lobita Daga Ágil (50 Wolfilletes)</strong>';
    } else if (st.shopUnlockAvailable === 'lobito_katana') {
      extraRewardText += ' + <strong>Habilita Lobito Katana (100 Wolfilletes)</strong>';
    }

    const multPct = Math.round((st.enemyMultiplier ?? 0.5) * 100);
    const multBadge = multPct > 50 ? ` • 🔥 ${multPct}% Stats` : '';

    const card = document.createElement('div');
    card.className = 'stage-card';
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong>Stage ${st.stage}: ${st.name}</strong>
        <span>${isCleared ? '✅ Superada' : isUnlocked ? '⚔️ Disponible' : '🔒 Bloqueada'}</span>
      </div>
      <p style="font-size:0.86rem;color:#94a3b8;">${st.description}</p>
      <div style="font-size:0.82rem;color:#cbd5e1;">
        Arena: <strong>${st.arenaLengthStuds} studs</strong> • Max Enemies: <strong>${st.fieldLimits.maxEnemiesInField}</strong>${multBadge}<br />
        1.ª Win: <strong>+${st.rewardCoins} ¢</strong>${extraRewardText} • Replay: <strong>+${st.replayCoins} ¢</strong>
      </div>
    `;

    const btn = document.createElement('button');
    btn.className = isUnlocked ? 'btn btn-primary' : 'btn btn-disabled';
    btn.textContent = isUnlocked ? 'Jugar Etapa' : 'Completa la anterior';
    btn.disabled = !isUnlocked;
    btn.onclick = () => startBattle(st);

    card.appendChild(btn);
    container.appendChild(card);
  });
}

function renderCampUnits() {
  const grid = document.getElementById('camp-units-grid');
  grid.innerHTML = '';
  updateCurrencyUI();

  Object.values(unitDB.allies).forEach((unit) => {
    const isUnlocked = saveData.unlockedAllies.includes(unit.id);
    const isEquipped = saveData.loadout.includes(unit.id);
    const level = saveData.unitLevels[unit.id] || 1;
    const stats = getAllyStatsAtLevel(unit.id, level);
    const upgCost = getUpgradeCost(level);
    const unlockInfo = getUnlockInfo(unit);

    let statusBadge = 'Disponible';
    if (isUnlocked) {
      statusBadge = isEquipped ? '✅ En Loadout' : 'Disponible';
    } else if (unit.unlockMethod === 'normal_whistle') {
      statusBadge = '🎫 Se obtiene con Silbato Normal';
    } else if (unlockInfo.canPurchase && unlockInfo.cost > 0) {
      statusBadge = `🔓 Listo para reclutar (${unlockInfo.cost} ${unlockInfo.currencyLabel})`;
    } else {
      statusBadge = `🔒 Supera ${unlockInfo.stageLabel}`;
    }

    const resDisplay =
      typeof stats.resistance === 'number' && stats.resistance !== 0
        ? `${Math.round(stats.resistance * 100)}%`
        : '0%';

    const card = document.createElement('div');
    card.className = `camp-unit-card ${isEquipped ? 'equipped' : ''} ${!isUnlocked ? 'locked-unit' : ''}`;

    card.innerHTML = `
      <div class="unit-header-row">
        <span class="unit-swatch" style="background:${unit.color}"></span>
        <div>
          <strong>${unit.name}</strong> <small>(Lv.${level}/10)</small>
          <div style="font-size:0.78rem;color:#94a3b8;">${statusBadge}</div>
        </div>
      </div>
      <p style="font-size:0.83rem;color:#cbd5e1;">${unit.description}</p>
      <div class="stats-mini">
        ${renderStatRow(unit, 'hp', 'HP', stats.hp)}
        ${renderStatRow(unit, 'atk', 'ATK', stats.atk)}
        ${renderStatRow(unit, 'speed', 'Speed', stats.speed)}
        ${renderStatRow(unit, 'range', 'Rango', stats.range)}
        ${renderStatRow(unit, 'reload', 'Reload', `${stats.reload}s`)}
        ${renderStatRow(unit, 'dcd', 'DCD', `${stats.dcd}s`)}
        ${renderStatRow(unit, 'cost', 'Coste', `${stats.cost} ¢`)}
        ${renderStatRow(unit, 'armor', 'Armor', stats.armor)}
        ${stats.resistance ? renderStatRow(unit, 'resistance', 'Res', resDisplay) : ''}
      </div>
    `;

    const actions = document.createElement('div');
    actions.className = 'unit-actions-row';

    if (!isUnlocked) {
      if (unlockInfo.canPurchase && unlockInfo.cost > 0) {
        const isBills = unlockInfo.currency === 'wolfilletes';
        const balance = isBills ? saveData.wolfilletes : saveData.wolfichas;

        const buyBtn = document.createElement('button');
        buyBtn.className = 'btn btn-success';
        buyBtn.textContent = `Reclutar (${unlockInfo.cost} ${unlockInfo.currencyLabel})`;
        buyBtn.disabled = balance < unlockInfo.cost;
        buyBtn.onclick = () => {
          const curBal = isBills ? saveData.wolfilletes : saveData.wolfichas;
          if (curBal >= unlockInfo.cost) {
            if (isBills) {
              saveData.wolfilletes -= unlockInfo.cost;
            } else {
              saveData.wolfichas -= unlockInfo.cost;
            }
            saveData.unlockedAllies.push(unit.id);
            if (saveData.loadout.length < saveData.maxLoadoutSlots && !saveData.loadout.includes(unit.id)) {
              saveData.loadout.push(unit.id);
            }
            persistSave();
            renderCampUnits();
            showModal('¡Nuevo aliado reclutado!', `${unit.name} se unió a tu Campamento.`);
          }
        };
        actions.appendChild(buyBtn);
      }
    } else {
      const equipBtn = document.createElement('button');
      equipBtn.className = isEquipped ? 'btn btn-secondary' : 'btn btn-primary';
      equipBtn.textContent = isEquipped ? 'Quitar' : 'Equipar';
      equipBtn.onclick = () => {
        if (isEquipped) {
          if (saveData.loadout.length <= 1) {
            showModal('Loadout mínimo', 'Debes llevar al menos 1 unidad a la batalla.');
            return;
          }
          saveData.loadout = saveData.loadout.filter((id) => id !== unit.id);
        } else {
          if (saveData.loadout.length >= saveData.maxLoadoutSlots) {
            showModal('Loadout lleno', `El máximo actual es de ${saveData.maxLoadoutSlots} unidades por batalla.`);
            return;
          }
          saveData.loadout.push(unit.id);
        }
        persistSave();
        renderCampUnits();
      };

      const lvlBtn = document.createElement('button');
      lvlBtn.className = 'btn btn-wallet';
      if (level >= 10) {
        lvlBtn.textContent = 'MAX Lv.10';
        lvlBtn.disabled = true;
      } else {
        lvlBtn.textContent = `Subir Lv.${level + 1} (${upgCost} ¢)`;
        lvlBtn.disabled = saveData.wolfichas < upgCost;
        lvlBtn.onclick = () => {
          if (saveData.wolfichas >= upgCost && level < 10) {
            saveData.wolfichas -= upgCost;
            saveData.unitLevels[unit.id] = level + 1;
            persistSave();
            renderCampUnits();
          }
        };
      }

      actions.appendChild(equipBtn);
      actions.appendChild(lvlBtn);
    }

    if (actions.children.length > 0) {
      card.appendChild(actions);
    }

    grid.appendChild(card);
  });
}

// =========================================================
// MOTOR DE SIMULACIÓN DE BATALLA CON ZOOM DINÁMICO EN STUDS
// =========================================================
const canvas = document.getElementById('battle-canvas');
const ctx = canvas.getContext('2d');

const REFERENCE_STUDS = 100;
const MIN_ZOOM = 0.78;
const MAX_ZOOM = 1.35;
const STUD_TO_PX = 8.0;
const RANGE_TO_PX = STUD_TO_PX;
const SPEED_TO_PX = 14;

let battle = null;
let animFrameId = null;

function getArenaZoom(stageConfig) {
  const studs = stageConfig.arenaLengthStuds || 60;
  const rawZoom = REFERENCE_STUDS / studs;
  return Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, rawZoom));
}

function setBattleLog(msg) {
  document.getElementById('battle-log').textContent = msg;
}

function getStageEnemyMultiplier(stageConfig, unitDef) {
  if (typeof stageConfig.enemyMultiplier === 'number') {
    return stageConfig.enemyMultiplier;
  }
  if (stageConfig.chapter === 0) {
    return unitDef.chapter0Multiplier ?? 0.5;
  }
  return 1.0;
}

function startBattle(stageConfig) {
  if (animFrameId) cancelAnimationFrame(animFrameId);

  if (stageConfig.trackKey) {
    playStageTrack(stageConfig.trackKey);
  }

  const studs = stageConfig.arenaLengthStuds || 60;
  const zoom = getArenaZoom(stageConfig);
  const logicalWidth = canvas.width / zoom;
  const logicalHeight = canvas.height / zoom;
  const laneY = Math.round(logicalHeight * 0.69);

  const laneSpanPx = studs * STUD_TO_PX;
  const sideMargin = Math.max(65, (logicalWidth - laneSpanPx) / 2);
  const allyBaseX = sideMargin;
  const enemyBaseX = logicalWidth - sideMargin;

  const upg = saveData.shopUpgrades || {};
  const maxWalletLevel = upg.investorGenerator ? 10 : upg.nextGenGenerator ? 7 : 5;
  const startingEnergy = 60 + (upg.budgetBoostLevel || 0) * 50;
  const baseMaxEnergy = 300 + (upg.bagCapacityLevel || 0) * 100;
  const baseEnergyRate =
    (14 + (upg.strongerGeneratorLevel || 0) * 3 - (upg.investorGenerator ? 4 : 0)) *
    (upg.nextGenGenerator ? 1.5 : 1.0);
  const walletCostStep = 40 + (upg.strongerGeneratorLevel || 0) * 25;
  const deployCooldownMult = upg.nextGenGenerator ? 1.5 : 1.0;

  const hammerBaseHp = 450;
  const hammerMaxHp = hammerBaseHp * 1.5;

  const cooldowns = {};
  saveData.loadout.forEach((id) => {
    cooldowns[id] = 0;
  });

  battle = {
    active: true,
    stage: stageConfig,
    studs,
    zoom,
    logicalWidth,
    logicalHeight,
    laneY,
    allyBaseX,
    enemyBaseX,
    elapsed: 0,
    cycleTimer: 0,
    triggeredInCycle: new Set(),
    permanentlyTriggered: new Set(),
    loopTimer: 0,
    lastFrameTime: performance.now(),
    energy: startingEnergy,
    maxEnergy: baseMaxEnergy,
    energyRate: baseEnergyRate,
    walletLevel: 1,
    maxWalletLevel,
    walletUpgradeCost: 50,
    walletCostStep,
    deployCooldownMult,
    ballistaTimer: 30.0,
    hammerTimer: 12.0,
    hasBallistaTower: Boolean(upg.ballistaTower),
    hammerTower: upg.hammerTower
      ? { hp: hammerMaxHp, maxHp: hammerMaxHp, active: true }
      : null,
    allyBase: { ...stageConfig.allyBase },
    enemyBase: { ...stageConfig.enemyBase },
    allies: [],
    enemies: [],
    projectiles: [],
    burstQueue: [],
    airSlashes: [],
    dashTrails: [],
    blastZones: [],
    cooldowns,
    floatingTexts: []
  };

  document.getElementById('battle-stage-title').textContent =
    `Chapter 0 • Stage ${stageConfig.stage}: ${stageConfig.name}`;
  buildDeployBar();
  showScreen('screen-battle');
  setBattleLog(`¡Comienza ${stageConfig.name}! Largo de arena: ${studs} studs.`);

  animFrameId = requestAnimationFrame(battleLoop);
}

function buildDeployBar() {
  const bar = document.getElementById('deploy-bar');
  bar.innerHTML = '';

  saveData.loadout.forEach((unitId) => {
    const unit = unitDB.allies[unitId];
    const lv = saveData.unitLevels[unitId] || 1;
    const stats = getAllyStatsAtLevel(unitId, lv);
    const effectiveDcd = Math.round(stats.dcd * (battle?.deployCooldownMult || 1) * 10) / 10;

    const btn = document.createElement('button');
    btn.className = 'deploy-btn';
    btn.id = `deploy-btn-${unitId}`;
    btn.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;">
        <span class="unit-swatch" style="background:${unit.color};width:14px;height:14px;"></span>
        <strong>${unit.name}</strong>
      </div>
      <div style="font-size:0.82rem;color:#cbd5e1;margin-top:4px;">
        Lv.${lv} • <strong>${stats.cost} ¢</strong> • DCD ${effectiveDcd}s
      </div>
      <div class="cooldown-bar" id="cd-bar-${unitId}"></div>
    `;
    btn.onclick = () => deployAlly(unitId);
    bar.appendChild(btn);
  });
}

function deployAlly(unitId) {
  if (!battle || !battle.active) return;
  const baseDef = unitDB.allies[unitId];
  const lv = saveData.unitLevels[unitId] || 1;
  const stats = getAllyStatsAtLevel(unitId, lv);

  if (battle.cooldowns[unitId] > 0) return;
  if (battle.energy < stats.cost) return;

  battle.energy -= stats.cost;
  battle.cooldowns[unitId] = stats.dcd * (battle.deployCooldownMult || 1.0);

  const instance = createUnitInstance(baseDef, stats, 'ALLY', battle.allyBaseX + 30);
  battle.allies.push(instance);
}

function spawnEnemy(unitId, options = {}) {
  if (!battle || !battle.active) return false;
  const limits = battle.stage.fieldLimits;
  const bypassLimit = Boolean(options.bypassFieldLimit);

  if (!bypassLimit && battle.enemies.length >= limits.maxEnemiesInField) {
    return false;
  }

  const typeLimit = limits.perUnitLimit?.[unitId];
  if (!bypassLimit && typeof typeLimit === 'number') {
    const currentOfType = battle.enemies.filter((e) => e.id === unitId && e.hp > 0).length;
    if (currentOfType >= typeLimit) {
      return false;
    }
  }

  const baseDef = unitDB.enemies[unitId];
  if (!baseDef) return false;

  const mult = getStageEnemyMultiplier(battle.stage, baseDef);
  const scaledStats = {
    ...baseDef.stats,
    hp: Math.round(baseDef.stats.hp * mult * 10) / 10,
    atk: Math.round(baseDef.stats.atk * mult * 10) / 10
  };

  const instance = createUnitInstance(baseDef, scaledStats, 'ENEMY', battle.enemyBaseX - 30);
  battle.enemies.push(instance);

  if (options.dialogue) {
    setBattleLog(options.dialogue);
    addFloatingText(instance.x, battle.laneY - 64, options.dialogue, '#FDE68A', 2.4);
  }
  if (options.shout) {
    addFloatingText(instance.x, battle.laneY - 52, `"${options.shout}"`, '#FFF7F0', 1.6);
  }
  if (options.logMsg && !options.dialogue) {
    setBattleLog(options.logMsg);
  }

  return true;
}

function createUnitInstance(def, stats, faction, startX) {
  const wallSkill = def.wallSkill || null;
  const initialCharge = wallSkill && wallSkill.startCharged ? wallSkill.everyAttacks - 1 : 0;

  const daggerDashSkill = def.daggerDashSkill || null;
  const initialDashCharge =
    daggerDashSkill && daggerDashSkill.startCharged ? daggerDashSkill.everyAttacks - 1 : 0;

  return {
    instanceId: `${def.id}_${Math.random().toString(36).slice(2, 9)}`,
    ownerInstanceId: null,
    id: def.id,
    name: def.name,
    faction,
    isBoss: Boolean(def.isBoss),
    traits: def.traits || [],
    antiTraits: def.antiTraits || [],
    antiTraitBonus: def.antiTraitBonus || { dmgMultiplier: 1.5, defenseMultiplier: 1.25 },
    antiZombieMode: def.antiZombieMode || null,
    cannotBecomeZombie: Boolean(def.cannotBecomeZombie),
    color: def.color,
    spotsColor: def.spotsColor || null,
    scale: def.scale || 1.0,
    walkStyle: def.walkStyle || 'normal',
    projectile: def.projectile || null,
    stunOnHit: def.stunOnHit || null,
    aoeStuds: def.aoeStuds || null,
    daggerDashSkill,
    attackCountSinceDash: initialDashCharge,
    lowHpBurstSkill: def.lowHpBurstSkill || null,
    hasTriggeredLowHpBurst: false,
    steelfangKit: def.steelfangKit || null,
    comboStep: 0,
    restTimer: 0,
    hasEnraged: false,
    immunities: {
      stun: Boolean(def.immunities?.stun),
      knockback: Boolean(def.immunities?.knockback || def.knockbackImmune),
      freeze: Boolean(def.immunities?.freeze)
    },
    knockbackImmune: Boolean(def.knockbackImmune || def.immunities?.knockback),
    knockbackOnHit: def.knockbackOnHit || null,
    batFrenzyVsKnockbackImmune: def.batFrenzyVsKnockbackImmune || null,
    frenzyTargetId: null,
    stunTimer: 0,
    isStructure: false,
    x: startX,
    y: battle.laneY,
    hp: stats.hp,
    maxHp: stats.hp,
    atk: stats.atk,
    armor: stats.armor || 0,
    resistance: stats.resistance || 0,
    speed: stats.speed,
    range: stats.range,
    reload: stats.reload,
    attackTimer: 0.25,
    wallSkill,
    attackCountSinceWall: initialCharge,
    ttl: null
  };
}

function addFloatingText(x, y, text, color = '#fff', life = 0.9) {
  battle.floatingTexts.push({ x, y, text, color, life });
}

function matchesAntiTrait(antiTraits, targetTraits) {
  if (!antiTraits?.length || !targetTraits?.length) return false;
  return antiTraits.some((anti) => {
    if (anti === 'dark' || anti === 'black') {
      return targetTraits.includes('dark') || targetTraits.includes('black');
    }
    return targetTraits.includes(anti);
  });
}

function applyKnockback(target, attackerIsAlly, distancePx = 18) {
  if (!target || target.hp <= 0 || target.isStructure) return false;
  if (target.knockbackImmune || target.immunities?.knockback) return false;

  const pushDir = attackerIsAlly ? 1 : -1;
  const minX = battle.allyBaseX + 20;
  const maxX = battle.enemyBaseX - 20;
  target.x = Math.max(minX, Math.min(maxX, target.x + pushDir * distancePx));
  return true;
}

function applyStun(target, durationSeconds) {
  if (!target || target.hp <= 0 || target.isStructure) return false;
  if (target.immunities?.stun) return false;
  target.stunTimer = Math.max(target.stunTimer || 0, durationSeconds);
  return true;
}

function computeDamageToTarget(attacker, target, baseDamage) {
  if (
    target?.antiZombieMode === 'normal_damage_no_revive' &&
    attacker?.traits?.includes('zombie')
  ) {
    return Math.max(1, Math.round(baseDamage * 10) / 10);
  }

  let dmg = baseDamage;

  if (matchesAntiTrait(attacker?.antiTraits, target?.traits)) {
    dmg *= attacker?.antiTraitBonus?.dmgMultiplier ?? 1.5;
  }

  const res = target?.resistance ?? 0;
  dmg *= Math.max(0, 1 - res);

  let effectiveArmor = target?.armor || 0;
  if (matchesAntiTrait(target?.antiTraits, attacker?.traits)) {
    effectiveArmor *= target?.antiTraitBonus?.defenseMultiplier ?? 1.25;
  }

  const afterArmor = dmg - effectiveArmor;
  if (effectiveArmor > 0 && afterArmor <= 0) {
    return 1;
  }
  return Math.max(1, Math.round(afterArmor * 10) / 10);
}

function checkAndTriggerLowHpBurst(unit, opposingUnits, opposingBase, opposingBaseX, isAlly) {
  const skill = unit.lowHpBurstSkill;
  if (!skill || unit.hasTriggeredLowHpBurst || unit.hp <= 0 || unit.isStructure) return;

  const threshold = skill.hpThresholdRatio ?? 0.5;
  if (unit.hp > unit.maxHp * threshold) return;

  unit.hasTriggeredLowHpBurst = true;
  const preTransformAtk = unit.atk;
  const atkMult = skill.atkMultiplier ?? 1.5;
  unit.atk = Math.round(preTransformAtk * atkMult * 10) / 10;

  const forwardPx = (skill.blastForwardStuds ?? 5) * STUD_TO_PX;
  const backwardPx = (skill.blastBackwardStuds ?? 5) * STUD_TO_PX;
  const blastDmgRaw = preTransformAtk * (skill.blastDamageMultiplier ?? 3.0);

  const minX = isAlly ? unit.x - backwardPx : unit.x - forwardPx;
  const maxX = isAlly ? unit.x + forwardPx : unit.x + backwardPx;

  battle.blastZones.push({
    x1: minX,
    x2: maxX,
    y: unit.y - 12,
    color: '#EF4444',
    life: 0.45
  });

  addFloatingText(unit.x, unit.y - 44, `🔥 ATK x${atkMult}!`, '#FCA5A5', 1.1);

  for (const foe of opposingUnits) {
    if (foe.hp <= 0) continue;
    if (foe.x >= minX && foe.x <= maxX) {
      const dmg = computeDamageToTarget(unit, foe, blastDmgRaw);
      foe.hp = Math.round((foe.hp - dmg) * 10) / 10;
      addFloatingText(foe.x, foe.y - 28, `💥 -${dmg}`, '#F87171', 0.9);
    }
  }

  if (opposingBaseX >= minX && opposingBaseX <= maxX) {
    const baseDmg = Math.max(1, Math.round(blastDmgRaw * 10) / 10);
    opposingBase.hp = Math.max(0, Math.round((opposingBase.hp - baseDmg) * 10) / 10);
    addFloatingText(opposingBaseX, battle.laneY - 78, `💥 -${baseDmg}`, '#FBBF24', 0.9);
  }
}

function applyDamageToUnit(attacker, target, rawDamage, textColor = '#38bdf8', suffix = '') {
  if (!target || target.hp <= 0) return 0;

  const finalDmg = computeDamageToTarget(attacker, target, rawDamage);
  target.hp = Math.round((target.hp - finalDmg) * 10) / 10;
  addFloatingText(target.x, target.y - 28, `-${finalDmg}${suffix}`, textColor);

  if (target.hp > 0 && target.lowHpBurstSkill && !target.hasTriggeredLowHpBurst) {
    const targetIsAlly = target.faction === 'ALLY';
    const opposingUnits = targetIsAlly ? battle.enemies : battle.allies;
    const opposingBase = targetIsAlly ? battle.enemyBase : battle.allyBase;
    const opposingBaseX = targetIsAlly ? battle.enemyBaseX : battle.allyBaseX;
    checkAndTriggerLowHpBurst(target, opposingUnits, opposingBase, opposingBaseX, targetIsAlly);
  }

  return finalDmg;
}

function triggerSteelfangEnrage(boss, isAlly) {
  const kit = boss.steelfangKit;
  if (!kit || boss.hasEnraged || boss.hp <= 0) return;

  boss.hasEnraged = true;
  if (typeof kit.enrageReload === 'number') {
    boss.reload = kit.enrageReload;
    boss.attackTimer = Math.min(boss.attackTimer, boss.reload);
  }
  if ((boss.restTimer || 0) > 0 && typeof kit.enrageRestSeconds === 'number') {
    boss.restTimer = Math.min(boss.restTimer, kit.enrageRestSeconds);
  }

  addFloatingText(boss.x, boss.y - 54, '⚔️ ¡FURIA 20% HP!', '#F87171', 1.3);
  setBattleLog('¡Steelfang cae al 20% HP, desata su furia y convoca refuerzos!');

  const summons = kit.enrageSummons || [];
  if (!isAlly) {
    for (const s of summons) {
      const qty = s.count || 1;
      for (let i = 0; i < qty; i++) {
        spawnEnemy(s.unitId, {
          bypassFieldLimit: true,
          logMsg: i === 0 ? `¡Steelfang invoca refuerzos (${s.unitId})!` : null
        });
      }
    }
  }
}

function executeSteelfangComboStep(boss, opposingUnits, opposingBase, opposingBaseX, isAlly) {
  const kit = boss.steelfangKit || {};
  const dir = isAlly ? 1 : -1;
  const step = boss.comboStep % 4;
  const rawDmg = boss.atk;

  if (step === 0 || step === 1) {
    const slashName = step === 0 ? 'Katana Der.' : 'Katana Izq.';
    const rangePx = boss.range * RANGE_TO_PX;
    let target = null;
    let closestDist = Infinity;

    for (const foe of opposingUnits) {
      if (foe.hp <= 0) continue;
      const dist = isAlly ? foe.x - boss.x : boss.x - foe.x;
      if (dist >= -12 && dist <= rangePx && dist < closestDist) {
        closestDist = dist;
        target = foe;
      }
    }

    if (target) {
      applyDamageToUnit(boss, target, rawDmg, '#f87171', ` (${slashName})`);
    } else if ((isAlly ? opposingBaseX - boss.x : boss.x - opposingBaseX) <= rangePx) {
      opposingBase.hp = Math.max(0, Math.round((opposingBase.hp - rawDmg) * 10) / 10);
      addFloatingText(opposingBaseX, battle.laneY - 75, `-${rawDmg}`, '#fbbf24');
    }
  } else if (step === 2) {
    const tailRangePx = boss.range * RANGE_TO_PX;
    let hitAny = false;
    for (const foe of opposingUnits) {
      if (foe.hp <= 0) continue;
      if (Math.abs(foe.x - boss.x) <= tailRangePx) {
        applyDamageToUnit(boss, foe, rawDmg, '#fb923c', ' Cola AoE');
        hitAny = true;
      }
    }
    if (!hitAny) {
      addFloatingText(boss.x, boss.y - 36, '🌀 Giro de Cola', '#fdba74', 0.75);
    }
  } else if (step === 3) {
    const backflipPx = (kit.backflipStuds ?? 10) * STUD_TO_PX;
    const minX = battle.allyBaseX + 20;
    const maxX = battle.enemyBaseX - 20;
    boss.x = Math.max(minX, Math.min(maxX, boss.x - dir * backflipPx));

    const travelPx = (kit.airSlashTravelStuds ?? 30) * STUD_TO_PX;
    const slashDmg = rawDmg * (kit.airSlashDamageMultiplier ?? 0.45);
    const kbPx = (kit.airSlashKnockbackStuds ?? 4) * STUD_TO_PX;

    battle.airSlashes.push({
      startX: boss.x,
      x: boss.x,
      endX: boss.x + dir * travelPx,
      y: boss.y - 18,
      dir,
      speedPx: 540,
      damage: slashDmg,
      knockbackPx: kbPx,
      isAlly,
      attacker: boss,
      hitIds: new Set(),
      hitBase: false
    });

    addFloatingText(boss.x, boss.y - 42, '🤸 Voltereta + Corte Aéreo!', '#e2e8f0', 1.0);
  }

  boss.comboStep = (boss.comboStep + 1) % 4;
  if (boss.comboStep === 0) {
    boss.restTimer = boss.hasEnraged
      ? (kit.enrageRestSeconds ?? 2.0)
      : (kit.restSeconds ?? 5.0);
  }
}

function updateAirSlashes(dt) {
  if (!battle.airSlashes?.length) return;

  for (const s of battle.airSlashes) {
    const prevX = s.x;
    s.x += s.dir * s.speedPx * dt;

    const minSeg = Math.min(prevX, s.x) - 14;
    const maxSeg = Math.max(prevX, s.x) + 14;
    const opposingList = s.isAlly ? battle.enemies : battle.allies;
    const opposingBase = s.isAlly ? battle.enemyBase : battle.allyBase;
    const opposingBaseX = s.isAlly ? battle.enemyBaseX : battle.allyBaseX;

    for (const foe of opposingList) {
      if (foe.hp <= 0 || s.hitIds.has(foe.instanceId)) continue;
      if (foe.x >= minSeg && foe.x <= maxSeg) {
        s.hitIds.add(foe.instanceId);
        applyDamageToUnit(s.attacker, foe, s.damage, '#e2e8f0', ' Corte');
        if (applyKnockback(foe, s.isAlly, s.knockbackPx)) {
          addFloatingText(foe.x, foe.y - 44, '↩ 4 studs', '#cbd5e1', 0.7);
        }
      }
    }

    if (!s.hitBase && opposingBaseX >= minSeg && opposingBaseX <= maxSeg) {
      s.hitBase = true;
      const baseDmg = Math.max(1, Math.round(s.damage * 10) / 10);
      opposingBase.hp = Math.max(0, Math.round((opposingBase.hp - baseDmg) * 10) / 10);
      addFloatingText(opposingBaseX, battle.laneY - 75, `-${baseDmg}`, '#fbbf24');
    }

    const finished = s.dir === 1 ? s.x >= s.endX : s.x <= s.endX;
    if (finished) s.done = true;
  }

  battle.airSlashes = battle.airSlashes.filter((s) => !s.done);
}

function updateShopTowers(dt) {
  if (battle.hasBallistaTower) {
    battle.ballistaTimer -= dt;
    if (battle.ballistaTimer <= 0) {
      battle.ballistaTimer = 30.0;
      fireBallistaTower();
    }
  }

  if (battle.hammerTower && battle.hammerTower.active && battle.hammerTower.hp > 0) {
    battle.hammerTimer -= dt;
    if (battle.hammerTimer <= 0) {
      battle.hammerTimer = 12.0;
      fireHammerTower();
    }
  }
}

function fireBallistaTower() {
  const aliveEnemies = battle.enemies.filter((e) => e.hp > 0 && !e.isStructure);
  if (!aliveEnemies.length) return;

  const chosen = [];
  const boss = aliveEnemies.find((e) => e.isBoss);
  if (boss) {
    chosen.push(boss);
  }

  const pool = aliveEnemies.filter((e) => !chosen.includes(e));
  while (chosen.length < 3 && pool.length > 0) {
    const idx = Math.floor(Math.random() * pool.length);
    chosen.push(pool.splice(idx, 1)[0]);
  }

  chosen.forEach((foe) => {
    foe.hp = Math.round((foe.hp - 50) * 10) / 10;
    addFloatingText(foe.x, foe.y - 34, '🏹 -50', '#FDE047', 0.9);
  });

  addFloatingText(battle.allyBaseX + 12, battle.laneY - 115, '🏹 Ballesta (3 tiros)', '#FDE047', 1.0);
}

function fireHammerTower() {
  const maxDistPx = 20 * STUD_TO_PX;
  const pushPx = 20 * STUD_TO_PX;
  let hitCount = 0;

  for (const foe of battle.enemies) {
    if (foe.hp <= 0 || foe.isStructure) continue;
    const distFromAllyBase = foe.x - battle.allyBaseX;
    if (distFromAllyBase <= maxDistPx) {
      foe.hp = Math.round((foe.hp - 300) * 10) / 10;
      if (!foe.knockbackImmune && !foe.immunities?.knockback) {
        foe.x = Math.min(battle.enemyBaseX - 20, foe.x + pushPx);
      }
      addFloatingText(foe.x, foe.y - 38, '🔨 -300 + 20 studs', '#FB923C', 1.0);
      hitCount += 1;
    }
  }

  battle.blastZones.push({
    x1: battle.allyBaseX,
    x2: battle.allyBaseX + maxDistPx,
    y: battle.laneY - 10,
    color: '#F97316',
    life: 0.4
  });

  if (hitCount > 0) {
    setBattleLog(`¡Torreta Martillo golpea a ${hitCount} enemigo(s) cerca de la base!`);
  }
}

function performDaggerDash(unit, opposingUnits, opposingBase, opposingBaseX, isAlly) {
  const skill = unit.daggerDashSkill;
  if (!skill) return false;

  const dir = isAlly ? 1 : -1;
  const jumpPx = (skill.jumpStuds || 10) * STUD_TO_PX;
  const startX = unit.x;

  const minX = battle.allyBaseX + 16;
  const maxX = battle.enemyBaseX - 16;
  const landX = Math.max(minX, Math.min(maxX, startX + dir * jumpPx));
  unit.x = landX;

  battle.dashTrails.push({
    x1: startX,
    x2: landX,
    y: unit.y - 16,
    color: unit.color || '#8074E7',
    life: 0.35
  });

  const hitRadiusPx = Math.max(26, (unit.range || 4) * STUD_TO_PX * 0.75);
  let landedTarget = null;
  let bestDist = Infinity;

  for (const foe of opposingUnits) {
    if (foe.hp <= 0) continue;
    const distAtLanding = Math.abs(foe.x - landX);
    if (distAtLanding <= hitRadiusPx && distAtLanding < bestDist) {
      bestDist = distAtLanding;
      landedTarget = foe;
    }
  }

  const mult = skill.damageMultiplier || 3.0;
  const rawDashDmg = unit.atk * mult;

  if (landedTarget) {
    const finalDmg = computeDamageToTarget(unit, landedTarget, rawDashDmg);
    landedTarget.hp = Math.round((landedTarget.hp - finalDmg) * 10) / 10;
    addFloatingText(landedTarget.x, landedTarget.y - 36, `⚡ -${finalDmg} (x3)`, '#C4B5FD', 1.0);
    if (landedTarget.hp > 0 && landedTarget.lowHpBurstSkill && !landedTarget.hasTriggeredLowHpBurst) {
      checkAndTriggerLowHpBurst(
        landedTarget,
        isAlly ? battle.allies : battle.enemies,
        isAlly ? battle.allyBase : battle.enemyBase,
        isAlly ? battle.allyBaseX : battle.enemyBaseX,
        !isAlly
      );
    }
  } else if (Math.abs(opposingBaseX - landX) <= hitRadiusPx + 14) {
    opposingBase.hp = Math.max(0, Math.round((opposingBase.hp - rawDashDmg) * 10) / 10);
    addFloatingText(opposingBaseX, battle.laneY - 78, `⚡ -${rawDashDmg} (x3)`, '#C4B5FD', 1.0);
  } else {
    addFloatingText(landX, unit.y - 34, '⚡ Salto 10 studs', '#C4B5FD', 0.7);
  }

  return true;
}

function handleSpawns(dt) {
  const sp = battle.stage.spawns;

  if (sp.mode === 'loop') {
    battle.loopTimer += dt;
    if (battle.loopTimer >= sp.interval) {
      battle.loopTimer -= sp.interval;
      spawnEnemy(sp.unitId);
    }
    return;
  }

  if (sp.mode === 'pattern') {
    battle.cycleTimer += dt;
    sp.events.forEach((ev, idx) => {
      const alreadyDone =
        battle.triggeredInCycle.has(idx) || battle.permanentlyTriggered.has(idx);
      if (!alreadyDone && battle.cycleTimer >= ev.at) {
        battle.triggeredInCycle.add(idx);
        if (ev.spawnOnce) {
          battle.permanentlyTriggered.add(idx);
        }
        const count = ev.count || 1;
        for (let i = 0; i < count; i++) {
          spawnEnemy(ev.unitId, {
            dialogue: i === 0 ? ev.dialogue : null,
            shout: i === 0 ? ev.shout : null,
            logMsg: i === 0 ? ev.logMsg : null
          });
        }
      }
    });

    if (sp.loop && battle.cycleTimer >= sp.cycleDuration) {
      battle.cycleTimer -= sp.cycleDuration;
      battle.triggeredInCycle.clear();
    }
  }
}

function tryConstructWall(builder) {
  if (!builder.wallSkill) return;

  const isEnemy = builder.faction === 'ENEMY';
  const sameSideList = isEnemy ? battle.enemies : battle.allies;

  const hasActiveWall = sameSideList.some(
    (u) => u.isStructure && u.ownerInstanceId === builder.instanceId && u.hp > 0
  );
  if (hasActiveWall) return;

  if (isEnemy && battle.enemies.length >= battle.stage.fieldLimits.maxEnemiesInField) {
    return;
  }

  const wallHp = Math.round(builder.maxHp * builder.wallSkill.hpMultiplier * 10) / 10;
  const dir = isEnemy ? -1 : 1;

  sameSideList.push({
    instanceId: `wall_${Math.random().toString(36).slice(2, 9)}`,
    ownerInstanceId: builder.instanceId,
    id: builder.wallSkill.wallId,
    name: builder.wallSkill.wallName,
    faction: builder.faction,
    isBoss: false,
    traits: [],
    antiTraits: [],
    color: '#94A3B8',
    scale: 1.0,
    walkStyle: 'normal',
    projectile: null,
    stunOnHit: null,
    aoeStuds: null,
    daggerDashSkill: null,
    attackCountSinceDash: 0,
    lowHpBurstSkill: null,
    hasTriggeredLowHpBurst: false,
    steelfangKit: null,
    comboStep: 0,
    restTimer: 0,
    hasEnraged: false,
    immunities: { stun: true, knockback: true, freeze: true },
    knockbackImmune: true,
    knockbackOnHit: null,
    batFrenzyVsKnockbackImmune: null,
    frenzyTargetId: null,
    stunTimer: 0,
    isStructure: true,
    x: builder.x + dir * 22,
    y: battle.laneY,
    hp: wallHp,
    maxHp: wallHp,
    atk: 0,
    armor: 0,
    resistance: 0,
    speed: 0,
    range: 0,
    reload: 999,
    attackTimer: 999,
    wallSkill: null,
    attackCountSinceWall: 0,
    ttl: builder.wallSkill.durationSeconds
  });

  addFloatingText(builder.x + dir * 22, battle.laneY - 46, `🧱 Pared (${wallHp} HP)`, '#F59E0B');
  setBattleLog(`${builder.name} (${builder.faction === 'ALLY' ? 'Aliado' : 'Enemigo'}) levantó una Pared de Concreto por 11s!`);
}

function launchProjectile(shooter, target, opposingBaseX, isAlly) {
  const dir = isAlly ? 1 : -1;
  const targetX = target ? target.x : opposingBaseX;
  const projCfg = shooter.projectile;

  battle.projectiles.push({
    x: shooter.x + dir * 14,
    y: shooter.y - 16,
    startX: shooter.x + dir * 14,
    targetX,
    dir,
    speedPx: projCfg.speedPx || 480,
    radius: projCfg.radius || 4,
    color: projCfg.color || shooter.color,
    damage: shooter.atk,
    knockbackOnHit: shooter.knockbackOnHit || null,
    isAlly,
    attackerInstanceId: shooter.instanceId,
    targetInstanceId: target ? target.instanceId : null,
    hitsBase: !target
  });
}

function queueProjectileBurst(shooter, target, opposingBaseX, isAlly) {
  const projCfg = shooter.projectile || {};
  const count = Math.max(1, projCfg.burstCount || 1);
  const interval = Math.max(0, projCfg.burstInterval || 0);

  for (let i = 0; i < count; i++) {
    battle.burstQueue.push({
      delay: i * interval,
      shooterId: shooter.instanceId,
      isAlly,
      targetId: target ? target.instanceId : null,
      fallbackX: target ? target.x : opposingBaseX,
      hitsBase: !target,
      damage: shooter.atk,
      speedPx: projCfg.speedPx || 520,
      radius: projCfg.radius || 5,
      color: projCfg.color || shooter.color,
      knockbackOnHit: shooter.knockbackOnHit || null
    });
  }
}

function updateBurstQueue(dt) {
  if (!battle.burstQueue?.length) return;

  const remaining = [];
  for (const item of battle.burstQueue) {
    item.delay -= dt;
    if (item.delay > 0) {
      remaining.push(item);
      continue;
    }

    const shooterList = item.isAlly ? battle.allies : battle.enemies;
    const shooter = shooterList.find((u) => u.instanceId === item.shooterId && u.hp > 0);
    if (!shooter || (shooter.stunTimer || 0) > 0) continue;

    const opposingList = item.isAlly ? battle.enemies : battle.allies;
    const opposingBaseX = item.isAlly ? battle.enemyBaseX : battle.allyBaseX;
    const dir = item.isAlly ? 1 : -1;

    let target = item.targetId
      ? opposingList.find((u) => u.instanceId === item.targetId && u.hp > 0)
      : null;

    const rangePx = shooter.range * RANGE_TO_PX;
    if (!target) {
      let bestDist = Infinity;
      for (const foe of opposingList) {
        if (foe.hp <= 0) continue;
        const dist = item.isAlly ? foe.x - shooter.x : shooter.x - foe.x;
        if (dist >= -12 && dist <= rangePx && dist < bestDist) {
          bestDist = dist;
          target = foe;
        }
      }
    }

    const startX = shooter.x + dir * 14;
    const targetX = target ? target.x : item.hitsBase ? opposingBaseX : item.fallbackX;

    battle.projectiles.push({
      x: startX,
      y: shooter.y - 16,
      startX,
      targetX,
      dir,
      speedPx: item.speedPx,
      radius: item.radius,
      color: item.color,
      damage: shooter.atk,
      knockbackOnHit: item.knockbackOnHit,
      isAlly: item.isAlly,
      attackerInstanceId: shooter.instanceId,
      targetInstanceId: target ? target.instanceId : null,
      hitsBase: !target && item.hitsBase
    });
  }

  battle.burstQueue = remaining;
}

function updateProjectiles(dt) {
  for (const p of battle.projectiles) {
    p.x += p.dir * p.speedPx * dt;

    const totalSpan = Math.max(20, Math.abs(p.targetX - p.startX));
    const traveled = Math.abs(p.x - p.startX);
    const progress = Math.min(1, traveled / totalSpan);
    const arcLift = Math.sin(progress * Math.PI) * 18;
    p.renderY = p.y - arcLift;

    const reachedTarget = p.dir === 1 ? p.x >= p.targetX : p.x <= p.targetX;
    if (!reachedTarget) continue;

    p.done = true;

    const shooterList = p.isAlly ? battle.allies : battle.enemies;
    const attacker = shooterList.find((u) => u.instanceId === p.attackerInstanceId) || {
      faction: p.isAlly ? 'ALLY' : 'ENEMY',
      traits: [],
      antiTraits: [],
      antiTraitBonus: { dmgMultiplier: 1.5, defenseMultiplier: 1.25 }
    };

    if (p.hitsBase) {
      const baseObj = p.isAlly ? battle.enemyBase : battle.allyBase;
      const baseX = p.isAlly ? battle.enemyBaseX : battle.allyBaseX;
      baseObj.hp = Math.max(0, Math.round((baseObj.hp - p.damage) * 10) / 10);
      addFloatingText(baseX, battle.laneY - 75, `-${p.damage}`, '#fbbf24');
    } else {
      const opposingList = p.isAlly ? battle.enemies : battle.allies;
      let target = opposingList.find((u) => u.instanceId === p.targetInstanceId && u.hp > 0);

      if (!target) {
        let bestDist = 32;
        for (const candidate of opposingList) {
          if (candidate.hp <= 0) continue;
          const d = Math.abs(candidate.x - p.x);
          if (d <= bestDist) {
            bestDist = d;
            target = candidate;
          }
        }
      }

      if (target) {
        applyDamageToUnit(attacker, target, p.damage, p.isAlly ? '#38bdf8' : '#67C8F5');

        if (p.knockbackOnHit?.enabled) {
          const pushed = applyKnockback(target, p.isAlly, p.knockbackOnHit.distancePx || 18);
          if (pushed) {
            addFloatingText(target.x, target.y - 44, '↩', '#FB7185', 0.65);
          }
        }
      }
    }
  }

  battle.projectiles = battle.projectiles.filter((p) => !p.done);
}

function updateFactionUnits(units, opposingUnits, opposingBase, opposingBaseX, isAlly, dt) {
  const dir = isAlly ? 1 : -1;

  for (const unit of units) {
    if (unit.hp <= 0) continue;

    if (typeof unit.ttl === 'number') {
      unit.ttl -= dt;
      if (unit.ttl <= 0) {
        unit.hp = 0;
        addFloatingText(unit.x, unit.y - 32, '💥 Pared expirada', '#94a3b8');
        continue;
      }
    }

    if (unit.isStructure) continue;

    if (unit.steelfangKit && !unit.hasEnraged && unit.hp <= unit.maxHp * (unit.steelfangKit.enrageHpThresholdRatio ?? 0.2)) {
      triggerSteelfangEnrage(unit, isAlly);
    }

    if (unit.lowHpBurstSkill && !unit.hasTriggeredLowHpBurst) {
      checkAndTriggerLowHpBurst(unit, opposingUnits, opposingBase, opposingBaseX, isAlly);
      if (unit.hp <= 0) continue;
    }

    if ((unit.restTimer || 0) > 0) {
      unit.restTimer = Math.max(0, unit.restTimer - dt);
      continue;
    }

    if ((unit.stunTimer || 0) > 0) {
      unit.stunTimer = Math.max(0, unit.stunTimer - dt);
      continue;
    }

    const rangePx = unit.range * RANGE_TO_PX;

    let target = null;
    let closestDist = Infinity;

    for (const foe of opposingUnits) {
      if (foe.hp <= 0) continue;
      const dist = isAlly ? foe.x - unit.x : unit.x - foe.x;
      if (dist >= -12 && dist <= rangePx && dist < closestDist) {
        closestDist = dist;
        target = foe;
      }
    }

    const distToBase = isAlly ? opposingBaseX - unit.x : unit.x - opposingBaseX;
    const canHitBase = !target && distToBase <= rangePx;

    if (target || canHitBase) {
      unit.attackTimer -= dt;
      if (unit.attackTimer <= 0) {
        if (unit.steelfangKit) {
          executeSteelfangComboStep(unit, opposingUnits, opposingBase, opposingBaseX, isAlly);
          unit.attackTimer = unit.reload;
          if (unit.wallSkill) {
            unit.attackCountSinceWall += 1;
            if (unit.attackCountSinceWall >= unit.wallSkill.everyAttacks) {
              unit.attackCountSinceWall = 0;
              tryConstructWall(unit);
            }
          }
          continue;
        }

        let nextReload = unit.reload;

        let didDaggerDash = false;
        if (unit.daggerDashSkill) {
          unit.attackCountSinceDash += 1;
          if (unit.attackCountSinceDash >= unit.daggerDashSkill.everyAttacks) {
            unit.attackCountSinceDash = 0;
            didDaggerDash = performDaggerDash(unit, opposingUnits, opposingBase, opposingBaseX, isAlly);
          }
        }

        if (!didDaggerDash) {
          if (unit.projectile) {
            if ((unit.projectile.burstCount || 1) > 1) {
              queueProjectileBurst(unit, target, opposingBaseX, isAlly);
            } else {
              launchProjectile(unit, target, opposingBaseX, isAlly);
            }
          } else {
            const batCfg = unit.batFrenzyVsKnockbackImmune;
            if (batCfg?.enabled && target && target.knockbackImmune) {
              unit.frenzyTargetId = target.instanceId;
            }

            let frenzyTarget = null;
            if (batCfg?.enabled && unit.frenzyTargetId) {
              frenzyTarget =
                opposingUnits.find((u) => u.instanceId === unit.frenzyTargetId && u.hp > 0) || null;
              if (!frenzyTarget) {
                unit.frenzyTargetId = null;
              }
            }

            const isAttackingKbImmune = Boolean(target?.knockbackImmune || frenzyTarget);
            if (batCfg?.enabled && isAttackingKbImmune) {
              nextReload = batCfg.frenzyReload ?? 0.5;
            }

            const rawDmg = unit.atk;
            if (target) {
              applyDamageToUnit(
                unit,
                target,
                rawDmg,
                isAttackingKbImmune ? '#2dd4bf' : isAlly ? '#38bdf8' : '#f87171'
              );

              if (unit.stunOnHit?.enabled) {
                applyStun(target, unit.stunOnHit.durationSeconds || 0.5);
              }

              if (unit.knockbackOnHit?.enabled) {
                applyKnockback(target, isAlly, unit.knockbackOnHit.distancePx || 18);
              }

              if (unit.aoeStuds) {
                const halfSpanPx = ((unit.aoeStuds.width || 2) * STUD_TO_PX) * 0.5;
                const splashMult = unit.aoeStuds.dmgMultiplier ?? 1.0;

                for (const foe of opposingUnits) {
                  if (foe.hp <= 0 || foe.instanceId === target.instanceId) continue;
                  if (Math.abs(foe.x - target.x) <= halfSpanPx) {
                    applyDamageToUnit(unit, foe, rawDmg * splashMult, '#fde047', ' AoE');
                    if (unit.stunOnHit?.enabled) {
                      applyStun(foe, unit.stunOnHit.durationSeconds || 0.5);
                    }
                  }
                }
              }

              const aoeAnchor = target?.knockbackImmune ? target : frenzyTarget;
              if (batCfg?.enabled && aoeAnchor) {
                const aoeRadius = batCfg.aoeRadiusPx || 48;
                const aoeMult = batCfg.aoeDamageMultiplier ?? 0.5;
                for (const foe of opposingUnits) {
                  if (foe.hp <= 0 || foe.instanceId === aoeAnchor.instanceId) continue;
                  if (Math.abs(foe.x - aoeAnchor.x) <= aoeRadius) {
                    applyDamageToUnit(unit, foe, rawDmg * aoeMult, '#5eead4', ' AoE');
                  }
                }
              }
            } else {
              opposingBase.hp = Math.max(0, Math.round((opposingBase.hp - rawDmg) * 10) / 10);
              addFloatingText(opposingBaseX, battle.laneY - 75, `-${rawDmg}`, '#fbbf24');
            }
          }
        }

        unit.attackTimer = nextReload;

        if (unit.wallSkill) {
          unit.attackCountSinceWall += 1;
          if (unit.attackCountSinceWall >= unit.wallSkill.everyAttacks) {
            unit.attackCountSinceWall = 0;
            tryConstructWall(unit);
          }
        }
      }
    } else {
      unit.x += dir * unit.speed * SPEED_TO_PX * dt;
    }
  }
}

function updateBattleHUD() {
  document.getElementById('battle-energy').textContent = Math.floor(battle.energy);
  document.getElementById('battle-max-energy').textContent = battle.maxEnergy;
  document.getElementById('battle-enemy-counter').textContent =
    `Enemigos en campo: ${battle.enemies.length} / ${battle.stage.fieldLimits.maxEnemiesInField} • Arena: ${battle.studs} studs`;

  const upgBtn = document.getElementById('btn-upgrade-wallet');
  const maxWalletLv = battle.maxWalletLevel || 5;
  if (battle.walletLevel >= maxWalletLv) {
    upgBtn.textContent = `Bolsa MAX (Nv.${maxWalletLv})`;
    upgBtn.disabled = true;
  } else {
    upgBtn.textContent = `Mejorar Bolsa Nv.${battle.walletLevel + 1}/${maxWalletLv} (${battle.walletUpgradeCost} ¢)`;
    upgBtn.disabled = battle.energy < battle.walletUpgradeCost;
  }

  saveData.loadout.forEach((unitId) => {
    const btn = document.getElementById(`deploy-btn-${unitId}`);
    const bar = document.getElementById(`cd-bar-${unitId}`);
    if (!btn || !bar) return;

    const lv = saveData.unitLevels[unitId] || 1;
    const stats = getAllyStatsAtLevel(unitId, lv);
    const totalCd = stats.dcd * (battle.deployCooldownMult || 1.0);
    const cd = battle.cooldowns[unitId] || 0;

    btn.disabled = cd > 0 || battle.energy < stats.cost;
    const pct = cd > 0 && totalCd > 0 ? Math.min(100, (cd / totalCd) * 100) : 0;
    bar.style.width = `${pct}%`;
  });
}

function renderBattle() {
  const z = battle.zoom;
  const w = battle.logicalWidth;
  const h = battle.logicalHeight;
  const ly = battle.laneY;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.scale(z, z);

  const skyGrad = ctx.createLinearGradient(0, 0, 0, ly);
  if (battle.stage?.theme === 'initiation_woodhouse') {
    skyGrad.addColorStop(0, '#271208');
    skyGrad.addColorStop(0.55, '#5c240c');
    skyGrad.addColorStop(1, '#b45309');
  } else if (battle.stage?.theme === 'last_sunset') {
    skyGrad.addColorStop(0, '#312e81');
    skyGrad.addColorStop(0.52, '#c2410c');
    skyGrad.addColorStop(1, '#fbbf24');
  } else {
    skyGrad.addColorStop(0, '#0ea5e9');
    skyGrad.addColorStop(1, '#bae6fd');
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, ly);

  if (battle.stage?.theme === 'initiation_woodhouse') {
    ctx.fillStyle = '#3b1808';
    ctx.fillRect(0, 0, w, 22);
    ctx.fillRect(w * 0.25, 22, 14, ly - 22);
    ctx.fillRect(w * 0.75, 22, 14, ly - 22);
  } else {
    ctx.fillStyle = battle.stage?.theme === 'last_sunset' ? '#166534' : '#4ade80';
    ctx.beginPath();
    ctx.arc(w * 0.28, ly + 35, 190, Math.PI, 0);
    ctx.arc(w * 0.72, ly + 45, 240, Math.PI, 0);
    ctx.fill();
  }

  if (battle.stage?.theme === 'initiation_woodhouse') {
    ctx.fillStyle = '#78350f';
    ctx.fillRect(0, ly, w, h - ly);
    ctx.fillStyle = '#451a03';
    ctx.fillRect(0, ly + 26, w, h - (ly + 26));
  } else {
    ctx.fillStyle = '#15803d';
    ctx.fillRect(0, ly, w, h - ly);
    ctx.fillStyle = '#14532d';
    ctx.fillRect(0, ly + 26, w, h - (ly + 26));
  }

  drawBase(battle.allyBaseX, ly, battle.allyBase, '#38bdf8', 'Base Aliada');
  drawBase(battle.enemyBaseX, ly, battle.enemyBase, '#ef4444', 'Base Enemiga');

  battle.blastZones.forEach((bz) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, bz.life / 0.45) * 0.35;
    ctx.fillStyle = bz.color || '#EF4444';
    ctx.fillRect(bz.x1, bz.y - 24, Math.max(10, bz.x2 - bz.x1), 36);
    ctx.restore();
  });

  battle.dashTrails.forEach((tr) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, tr.life / 0.35);
    ctx.strokeStyle = tr.color;
    ctx.lineWidth = 4;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(tr.x1, tr.y);
    ctx.quadraticCurveTo((tr.x1 + tr.x2) / 2, tr.y - 28, tr.x2, tr.y);
    ctx.stroke();
    ctx.restore();
  });

  battle.airSlashes.forEach((s) => {
    ctx.save();
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(s.x, s.y, 18, -Math.PI * 0.45, Math.PI * 0.45);
    ctx.stroke();
    ctx.restore();
  });

  battle.allies.forEach((u) => drawUnit(u, true));
  battle.enemies.forEach((u) => drawUnit(u, false));

  battle.projectiles.forEach((p) => {
    const py = p.renderY ?? p.y;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, py, p.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });

  battle.floatingTexts.forEach((ft) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, ft.life);
    ctx.fillStyle = ft.color;
    ctx.font = 'bold 14px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.restore();
  });

  ctx.restore();
}

function drawBase(x, y, baseObj, color, label) {
  ctx.fillStyle = '#334155';
  ctx.fillRect(x - 28, y - 95, 56, 95);
  ctx.fillStyle = color;
  ctx.fillRect(x - 32, y - 105, 64, 14);

  const pct = Math.max(0, baseObj.hp / baseObj.maxHp);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x - 42, y - 128, 84, 10);
  ctx.fillStyle = color;
  ctx.fillRect(x - 42, y - 128, 84 * pct, 10);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 12px Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${label}: ${Math.ceil(baseObj.hp)}/${baseObj.maxHp}`, x, y - 134);
}

function drawUnit(unit, isAlly) {
  if (unit.isStructure) {
    ctx.fillStyle = '#64748b';
    ctx.fillRect(unit.x - 10, unit.y - 44, 20, 44);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.strokeRect(unit.x - 10, unit.y - 44, 20, 44);

    const pct = Math.max(0, unit.hp / unit.maxHp);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(unit.x - 18, unit.y - 56, 36, 5);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(unit.x - 18, unit.y - 56, 36 * pct, 5);

    ctx.fillStyle = '#fef3c7';
    ctx.font = 'bold 10px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.ceil(unit.ttl)}s`, unit.x, unit.y - 60);
    return;
  }

  const s = unit.scale || 1.0;
  const w = 28 * s;
  const h = 28 * s;
  const halfW = w / 2;
  const earH = 10 * s;
  const dir = isAlly ? 1 : -1;

  let bobY = 0;
  let tilt = 0;
  if (unit.walkStyle === 'gorilla' && (unit.stunTimer || 0) <= 0) {
    const stride = (battle?.elapsed || 0) * Math.max(5, unit.speed * 0.9);
    bobY = Math.abs(Math.sin(stride)) * 6 * s;
    tilt = Math.sin(stride) * 0.1;
  }

  const ux = unit.x;
  const uy = unit.y - bobY;

  ctx.save();
  ctx.translate(ux, uy);
  ctx.rotate(tilt);

  const hasZombieTrait = !isAlly && unit.traits?.includes('zombie');
  const hasRedTrait = !isAlly && unit.traits?.includes('red');
  const hasAngelTrait = !isAlly && unit.traits?.includes('angel');

  ctx.fillStyle = unit.color;
  ctx.beginPath();
  ctx.roundRect(-halfW, -h, w, h, 7 * s);
  ctx.fill();

  let traitStroke = null;
  if (hasZombieTrait) traitStroke = '#22c55e';
  else if (hasRedTrait) traitStroke = '#ef4444';
  else if (hasAngelTrait) traitStroke = '#facc15';

  if (traitStroke) {
    ctx.strokeStyle = traitStroke;
    ctx.lineWidth = 3.5;
  } else {
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
  }
  ctx.stroke();

  if (unit.spotsColor) {
    ctx.fillStyle = unit.spotsColor;
    ctx.beginPath();
    ctx.arc(-w * 0.18, -h * 0.48, 3.8 * s, 0, Math.PI * 2);
    ctx.arc(w * 0.14, -h * 0.25, 3 * s, 0, Math.PI * 2);
    ctx.fill();
  }

  if (unit.id === 'lobito_bateador') {
    ctx.fillStyle = '#0D9488';
    ctx.beginPath();
    ctx.roundRect(-halfW, -h - 5, w, 9, [6, 6, 0, 0]);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillRect(dir === 1 ? 4 : -18, -h + 1, 14, 4);

    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(dir * 11, -10);
    ctx.lineTo(dir * 25, -28);
    ctx.stroke();
  } else {
    ctx.fillStyle = unit.color;
    ctx.strokeStyle = traitStroke || '#0f172a';
    ctx.lineWidth = traitStroke ? 2.5 : 2;
    ctx.beginPath();
    ctx.moveTo(-10 * s, -h);
    ctx.lineTo(-5 * s, -h - earH);
    ctx.lineTo(-1 * s, -h);
    ctx.moveTo(1 * s, -h);
    ctx.lineTo(5 * s, -h - earH);
    ctx.lineTo(10 * s, -h);
    ctx.fill();
    ctx.stroke();
  }

  if (unit.id === 'steelfang') {
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(dir * 12, -14);
    ctx.lineTo(dir * 32, -32);
    ctx.moveTo(-dir * 12, -14);
    ctx.lineTo(-dir * 32, -32);
    ctx.moveTo(-dir * 10, -6);
    ctx.lineTo(-dir * 28, -14);
    ctx.stroke();
  }

  if (unit.id === 'lobito_espadachin' || unit.id === 'lobito_espadachin_dual') {
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(dir * 10, -12);
    ctx.lineTo(dir * 24, -24);
    ctx.stroke();

    if (unit.id === 'lobito_espadachin_dual') {
      ctx.strokeStyle = '#f472b6';
      ctx.beginPath();
      ctx.moveTo(-dir * 10, -12);
      ctx.lineTo(-dir * 24, -24);
      ctx.stroke();
    }
  }

  if (unit.id === 'lobito_katana') {
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(dir * 10, -11);
    ctx.lineTo(dir * 27, -25);
    ctx.stroke();
  }

  if (unit.id === 'lobita_daga_agil') {
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(dir * 11, -10);
    ctx.lineTo(dir * 20, -15);
    ctx.stroke();
    ctx.strokeStyle = '#4C1D95';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(dir * 9, -9);
    ctx.lineTo(dir * 12, -11);
    ctx.stroke();
  }

  if (unit.id === 'lobito_resortero') {
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(dir * 11, -8);
    ctx.lineTo(dir * 14, -20);
    ctx.stroke();
  }

  if (unit.id === 'lobito_dodgeball') {
    ctx.fillStyle = '#FB7185';
    ctx.beginPath();
    ctx.arc(dir * 14, -12, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(dir * 6 * s, -17 * s, Math.max(1.8, 2.5 * s), 0, Math.PI * 2);
  ctx.fill();

  if (unit.walkStyle === 'gorilla') {
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.6 * s;
    ctx.beginPath();
    ctx.moveTo(-2 * s, -22 * s);
    ctx.lineTo(11 * s, -19.5 * s);
    ctx.stroke();
  }

  ctx.restore();

  const barW = Math.max(22, 32 * s);
  const pct = Math.max(0, unit.hp / unit.maxHp);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(ux - barW / 2, uy - h - earH - 8, barW, 5);
  ctx.fillStyle = isAlly ? '#22c55e' : '#ef4444';
  ctx.fillRect(ux - barW / 2, uy - h - earH - 8, barW * pct, 5);

  if ((unit.restTimer || 0) > 0) {
    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 10px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`💤 ${unit.restTimer.toFixed(1)}s`, ux, uy - h - earH - 13);
  } else if ((unit.stunTimer || 0) > 0) {
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 11px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('💫 STUN', ux, uy - h - earH - 13);
  }
}

function finishBattle(victory) {
  battle.active = false;
  if (animFrameId) cancelAnimationFrame(animFrameId);

  const hadSpecialTrack = Boolean(battle.stage.trackKey);

  if (victory) {
    const st = battle.stage;
    const stageKey = `${st.chapter}-${st.stage}`;
    const firstClear = !saveData.clearedStages.includes(stageKey);

    if (firstClear) {
      saveData.clearedStages.push(stageKey);
    }

    const reward = firstClear ? st.rewardCoins : st.replayCoins;
    saveData.wolfichas += reward;

    let extraMsg = '';
    let unlockedFifthSlotNow = false;

    if (firstClear && st.firstClearExtras) {
      const wCount = st.firstClearExtras.normalWhistles || 0;
      const bCount = st.firstClearExtras.wolfilletes || 0;
      saveData.normalWhistles += wCount;
      saveData.wolfilletes += bCount;

      const addedParts = [];
      if (wCount > 0) addedParts.push(`+${wCount} Silbato${wCount === 1 ? '' : 's'} Normal${wCount === 1 ? '' : 'es'}`);
      if (bCount > 0) addedParts.push(`+${bCount} Wolfilletes`);
      if (addedParts.length > 0) {
        extraMsg += ` Además recibiste ${addedParts.join(' y ')}.`;
      }

      if (st.firstClearExtras.unlockFifthSlot && saveData.maxLoadoutSlots < 5) {
        saveData.maxLoadoutSlots = 5;
        unlockedFifthSlotNow = true;
      }
    }

    if (st.unlockReward && !saveData.unlockedAllies.includes(st.unlockReward)) {
      saveData.unlockedAllies.push(st.unlockReward);
      extraMsg += ' ¡Desbloqueaste gratis al Lobito Obrero en el Campamento!';
    } else if (st.shopUnlockAvailable === 'lobito_espadachin' && !saveData.unlockedAllies.includes('lobito_espadachin')) {
      extraMsg += ' ¡Ya puedes reclutar al Lobito Espadachín en el Campamento por 750 ¢!';
    } else if (st.shopUnlockAvailable === 'lobito_resortero' && !saveData.unlockedAllies.includes('lobito_resortero')) {
      extraMsg += ' ¡Ya puedes reclutar al Lobito Resortero en el Campamento por 1200 ¢!';
    } else if (st.shopUnlockAvailable === 'lobito_dodgeball' && !saveData.unlockedAllies.includes('lobito_dodgeball')) {
      extraMsg += ' ¡Ya puedes reclutar a Lobito Dodgeball en el Campamento por 2500 ¢!';
    } else if (st.shopUnlockAvailable === 'lobita_daga_agil' && !saveData.unlockedAllies.includes('lobita_daga_agil')) {
      extraMsg += ' ¡Ya puedes reclutar a Lobita Daga Ágil en el Campamento por 50 Wolfilletes!';
    } else if (st.shopUnlockAvailable === 'lobito_katana' && !saveData.unlockedAllies.includes('lobito_katana')) {
      extraMsg += ' ¡Ya puedes reclutar a Lobito Katana en el Campamento por 100 Wolfilletes!';
    }

    persistSave();
    showModal(
      '¡Victoria!',
      `Superaste ${st.name} y ganaste +${reward} Wolfichas.${extraMsg}`,
      () => {
        if (hadSpecialTrack) restoreMenuTrackIfEnabled();
        if (unlockedFifthSlotNow) {
          playSlotUpgradeCelebration(() => {
            showScreen('screen-hub');
            showHubSubpanel('panel-camp');
          });
        } else {
          showScreen('screen-hub');
          showHubSubpanel(st.shopUnlockAvailable ? 'panel-camp' : 'panel-map');
        }
      }
    );
  } else {
    showModal(
      'Derrota',
      'La base aliada cayó. Ajusta tu equipo o sube niveles en el Campamento e inténtalo de nuevo.',
      () => {
        if (hadSpecialTrack) restoreMenuTrackIfEnabled();
        showScreen('screen-hub');
        showHubSubpanel('panel-camp');
      }
    );
  }
}

function battleLoop(now) {
  if (!battle || !battle.active) return;

  const dt = Math.min(0.05, (now - battle.lastFrameTime) / 1000);
  battle.lastFrameTime = now;
  battle.elapsed += dt;

  battle.energy = Math.min(battle.maxEnergy, battle.energy + battle.energyRate * dt);
  for (const id of Object.keys(battle.cooldowns)) {
    if (battle.cooldowns[id] > 0) {
      battle.cooldowns[id] = Math.max(0, battle.cooldowns[id] - dt);
    }
  }

  handleSpawns(dt);
  updateBurstQueue(dt);
  updateShopTowers(dt);

  updateFactionUnits(battle.allies, battle.enemies, battle.enemyBase, battle.enemyBaseX, true, dt);
  updateFactionUnits(battle.enemies, battle.allies, battle.allyBase, battle.allyBaseX, false, dt);
  updateProjectiles(dt);
  updateAirSlashes(dt);

  battle.allies = battle.allies.filter((u) => u.hp > 0);
  battle.enemies = battle.enemies.filter((u) => u.hp > 0);

  battle.dashTrails.forEach((tr) => {
    tr.life -= dt;
  });
  battle.dashTrails = battle.dashTrails.filter((tr) => tr.life > 0);

  battle.blastZones.forEach((bz) => {
    bz.life -= dt;
  });
  battle.blastZones = battle.blastZones.filter((bz) => bz.life > 0);

  battle.floatingTexts.forEach((ft) => {
    ft.y -= 24 * dt;
    ft.life -= dt;
  });
  battle.floatingTexts = battle.floatingTexts.filter((ft) => ft.life > 0);

  updateBattleHUD();
  renderBattle();

  if (battle.enemyBase.hp <= 0) {
    finishBattle(true);
    return;
  }
  if (battle.allyBase.hp <= 0) {
    finishBattle(false);
    return;
  }

  animFrameId = requestAnimationFrame(battleLoop);
}

// =========================================================
// EVENTOS DE INTERFAZ
// =========================================================
function initEvents() {
  document.getElementById('btn-open-chapters').onclick = () => {
    updateCurrencyUI();
    showScreen('screen-chapters');
  };

  document.getElementById('btn-toggle-audio').onclick = (e) => {
    audioEnabled = !audioEnabled;
    if (audioEnabled) {
      e.target.textContent = 'Audio: ON';
      if (!battle || !battle.active || !battle.stage.trackKey) {
        playStageTrack('menu');
      }
    } else {
      e.target.textContent = 'Audio: OFF';
      if (!battle || !battle.active || !battle.stage.trackKey) {
        stopCurrentAudio();
      }
    }
  };

  document.getElementById('btn-back-title').onclick = () => showScreen('screen-title');
  document.getElementById('btn-back-chapters').onclick = () => showScreen('screen-chapters');

  document.getElementById('btn-enter-ch0').onclick = () => {
    updateCurrencyUI();
    showScreen('screen-hub');
    showHubSubpanel('panel-map');
  };

  document.getElementById('hub-open-map').onclick = () => showHubSubpanel('panel-map');
  document.getElementById('hub-open-camp').onclick = () => showHubSubpanel('panel-camp');
  document.getElementById('hub-open-shop').onclick = () => showHubSubpanel('panel-shop');
  document.getElementById('hub-open-daily').onclick = () => openDailyRewardModal();

  document.getElementById('btn-use-whistle').onclick = () => useNormalWhistle();

  document.getElementById('btn-free-coins').onclick = () => {
    saveData.wolfichas += 500;
    persistSave();
    showModal('Suministros recibidos', '¡Obtuviste +500 Wolfichas para reclutar o subir niveles!');
  };

  document.getElementById('btn-reset-save').onclick = () => {
    saveData = defaultSave();
    persistSave();
    renderStagesList();
    renderCampUnits();
    renderShopPanel();
    showModal('Progreso reiniciado', 'Volviste al inicio del Chapter 0.');
  };

  document.getElementById('btn-upgrade-wallet').onclick = () => {
    if (!battle || !battle.active || battle.walletLevel >= (battle.maxWalletLevel || 5)) return;
    if (battle.energy >= battle.walletUpgradeCost) {
      battle.energy -= battle.walletUpgradeCost;
      battle.walletLevel += 1;
      battle.maxEnergy += 120;
      battle.energyRate += 5;
      battle.walletUpgradeCost += battle.walletCostStep || 40;
    }
  };

  document.getElementById('btn-retreat').onclick = () => {
    const hadSpecialTrack = Boolean(battle?.stage?.trackKey);
    if (battle) battle.active = false;
    if (animFrameId) cancelAnimationFrame(animFrameId);
    if (hadSpecialTrack) restoreMenuTrackIfEnabled();
    showScreen('screen-hub');
    showHubSubpanel('panel-map');
  };
}

window.addEventListener('DOMContentLoaded', async () => {
  initEvents();
  updateCurrencyUI();
  await loadAllUnits();
});
