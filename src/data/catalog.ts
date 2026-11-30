import type { StageConfig, WolfSkin } from '../types/game';

export const STAGE_TRACKS: Record<string, { src: string; forcePlay: boolean }> = {
  menu: {
    src: '/menu-ost/initiation_meadows_menu.mp3',
    forcePlay: false
  },
  hardstage: {
    src: '/menu-ost/initiation_meadows_hardstage.mp3',
    forcePlay: true
  },
  outside_the_woodhouse: {
    src: '/menu-ost/outside_the_woodhouse.mp3',
    forcePlay: false
  },
  steelfang_battle1: {
    src: '/menu-ost/come_and_bite_hard_(steelfang_battle1).mp3',
    forcePlay: true
  }
};

export const NORMAL_WHISTLE_POOL = [
  { unitId: 'lobito_vagabundo', weight: 60 },
  { unitId: 'lobito_bateador', weight: 25 },
  { unitId: 'lobito_primitivo', weight: 15 }
];

export const DAILY_REWARDS = [
  { day: 1, wolfilletes: 25, normalWhistles: 1 },
  { day: 2, wolfilletes: 25, normalWhistles: 1 },
  { day: 3, wolfilletes: 50, normalWhistles: 2 },
  { day: 4, wolfilletes: 50, normalWhistles: 2 },
  { day: 5, wolfilletes: 75, normalWhistles: 2 },
  { day: 6, wolfilletes: 75, normalWhistles: 2 },
  { day: 7, wolfilletes: 100, normalWhistles: 5 }
];

export const WOLF_SKINS: WolfSkin[] = [
  {
    id: 'classic',
    name: 'Clásico',
    color: '#f8fafc',
    accentColor: '#38bdf8',
    costWolfilletes: 0,
    bonuses: ['Aspecto estándar de la manada']
  },
  {
    id: 'leaf',
    name: 'Hoja',
    color: '#dcfce7',
    accentColor: '#16a34a',
    costWolfilletes: 40,
    bonuses: ['+15% Velocidad', '+10% Vida máxima'],
    speedMult: 1.15,
    hpMult: 1.1
  },
  {
    id: 'ice',
    name: 'Escarcha',
    color: '#e0f2fe',
    accentColor: '#0284c7',
    costWolfilletes: 75,
    bonuses: ['+20% Vida máxima', '+2 Armadura'],
    hpMult: 1.2,
    armorBonus: 2
  },
  {
    id: 'sky',
    name: 'Zafiro',
    color: '#dbeafe',
    accentColor: '#2563eb',
    costWolfilletes: 120,
    bonuses: ['+15% Robo de vida', '+15% Vida máxima', '+10% Daño'],
    lifeSteal: 0.15,
    hpMult: 1.15,
    atkMult: 1.1
  },
  {
    id: 'alpha_gold',
    name: 'Alfa Dorado',
    color: '#fef9c3',
    accentColor: '#eab308',
    costWolfilletes: 220,
    bonuses: ['+25% Vida máxima', '+20% Daño', '+10% Velocidad'],
    hpMult: 1.25,
    atkMult: 1.2,
    speedMult: 1.1
  }
];

export interface ShopCatalogItem {
  id: string;
  name: string;
  category: 'camp' | 'tower' | 'generator';
  maxLevel?: number;
  cost?: number;
  getCost?: (lvl: number) => number;
  currency: 'wolfichas' | 'wolfilletes';
  desc: string;
  shortBonus: string;
}

export const SHOP_CATALOG: Record<string, ShopCatalogItem> = {
  strongerGenerator: {
    id: 'strongerGenerator',
    name: 'Picos Reforzados',
    category: 'camp',
    maxLevel: 5,
    getCost: (lvl) => 350 + lvl * 300,
    currency: 'wolfichas',
    shortBonus: '+10 oro por viaje de minero',
    desc: 'Mejora los picos de tus Lobitos Obreros para extraer +10 de energía extra por cada entrega en la base.'
  },
  bagCapacity: {
    id: 'bagCapacity',
    name: 'Capacidad de Bolsa',
    category: 'camp',
    maxLevel: 5,
    getCost: (lvl) => 300 + lvl * 250,
    currency: 'wolfichas',
    shortBonus: '+100 energía máxima por nivel',
    desc: 'Aumenta +100 la capacidad máxima de energía de tu bolsa por nivel.'
  },
  budgetBoost: {
    id: 'budgetBoost',
    name: 'Impulso Inicial',
    category: 'camp',
    maxLevel: 5,
    getCost: (lvl) => 400 + lvl * 350,
    currency: 'wolfichas',
    shortBonus: '+45 energía al iniciar',
    desc: 'Suma +45 de energía inicial al empezar cada batalla por nivel.'
  },
  extraMiners: {
    id: 'extraMiners',
    name: 'Mineros Iniciales',
    category: 'camp',
    maxLevel: 2,
    getCost: (lvl) => 600 + lvl * 800,
    currency: 'wolfichas',
    shortBonus: '+1 Lobito Obrero inicial',
    desc: 'Empiezas cada batalla con +1 Lobito Obrero adicional ya picando oro desde el segundo cero.'
  },
  statueArmor: {
    id: 'statueArmor',
    name: 'Escudo de Torre',
    category: 'camp',
    maxLevel: 5,
    getCost: (lvl) => 300 + lvl * 250,
    currency: 'wolfichas',
    shortBonus: '+15% HP de fortaleza por nivel',
    desc: 'Refuerza la Fortaleza del Lobo Alfa aumentando su salud máxima en batalla un +15% por nivel.'
  },
  ballistaTower: {
    id: 'ballistaTower',
    name: 'Torreta Ballestera',
    category: 'tower',
    cost: 100,
    currency: 'wolfilletes',
    shortBonus: 'Dispara cada 25s a 3 enemigos',
    desc: 'Cada 25s dispara 60 DMG con virotes a 3 enemigos (prioriza jefes).'
  },
  hammerTower: {
    id: 'hammerTower',
    name: 'Torreta Martillo',
    category: 'tower',
    cost: 250,
    currency: 'wolfilletes',
    shortBonus: 'Empuje masivo y x1.5 HP de base',
    desc: 'Cada 12s empuja 20 studs y hace 300 DMG a enemigos cercanos a tu base. Otorga x1.5 HP.'
  },
  investorGenerator: {
    id: 'investorGenerator',
    name: 'Carreta Minera',
    category: 'generator',
    cost: 100,
    currency: 'wolfilletes',
    shortBonus: 'Hasta 6 mejoras de bolsa/partida',
    desc: 'Amplía el límite de mejoras de bolsa durante cada batalla de 4 a 6 niveles.'
  },
  nextGenGenerator: {
    id: 'nextGenGenerator',
    name: 'Taladro Lunar',
    category: 'generator',
    cost: 250,
    currency: 'wolfilletes',
    shortBonus: '+40% velocidad de minería',
    desc: 'Tus mineros pican y caminan un +40% más rápido, entregando oro mucho antes.'
  }
};

export const CHAPTER_0_STAGES: StageConfig[] = [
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
    fieldLimits: { maxEnemiesInField: 3, perUnitLimit: {} },
    spawns: { mode: 'loop', interval: 5.0, unitId: 'lobito' }
  },
  {
    chapter: 0,
    stage: 2,
    name: 'Concrete Paws',
    arenaLengthStuds: 50,
    description: '5 Lobitos + 1 Lobito Obrero + su Pared de Concreto. Desbloquea Lobito Obrero.',
    rewardCoins: 1500,
    replayCoins: 450,
    unlockReward: 'lobito_obrero',
    enemyMultiplier: 0.5,
    enemyBase: { hp: 350, maxHp: 350 },
    allyBase: { hp: 300, maxHp: 300 },
    fieldLimits: { maxEnemiesInField: 7, perUnitLimit: { lobito: 5, lobito_obrero: 1 } },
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
    description: 'Cuidado con el Lobito Espadachín (rango 5, recarga 1s). Habilita reclutarlo por 750 ¢.',
    rewardCoins: 2000,
    replayCoins: 600,
    shopUnlockAvailable: 'lobito_espadachin',
    enemyMultiplier: 0.5,
    enemyBase: { hp: 450, maxHp: 450 },
    allyBase: { hp: 350, maxHp: 350 },
    fieldLimits: { maxEnemiesInField: 6, perUnitLimit: { lobito_espadachin: 1 } },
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
    description: 'Enjambre veloz de Cachorritos Traviesos y Lobitos Resorteros. Habilita Lobito Resortero.',
    rewardCoins: 2500,
    replayCoins: 750,
    shopUnlockAvailable: 'lobito_resortero',
    enemyMultiplier: 0.5,
    enemyBase: { hp: 550, maxHp: 550 },
    allyBase: { hp: 400, maxHp: 400 },
    fieldLimits: { maxEnemiesInField: 10, perUnitLimit: { lobito_resortero: 2, lobito: 2 } },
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
          shout: 'Hey, espérenme!',
          logMsg: 'Cachorrito Travieso: "¡Hey, espérenme!"'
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
    description: '¡Mini-jefe Lobo Berserker al 100% de stats! Supera este reto para ganar Silbato y Wolfilletes.',
    rewardCoins: 5000,
    replayCoins: 1500,
    firstClearExtras: { normalWhistles: 1, wolfilletes: 50, unlockFifthSlot: true },
    trackKey: 'hardstage',
    enemyMultiplier: 1.0,
    enemyBase: { hp: 850, maxHp: 850 },
    allyBase: { hp: 500, maxHp: 500 },
    fieldLimits: { maxEnemiesInField: 8, perUnitLimit: { lobo_berserker: 1 } },
    spawns: {
      mode: 'pattern',
      loop: true,
      cycleDuration: 14.0,
      events: [
        { at: 2.0, unitId: 'lobito', count: 1 },
        { at: 5.5, unitId: 'lobito_espadachin', count: 1 },
        { at: 9.0, unitId: 'lobito_resortero', count: 1 },
        { at: 12.0, unitId: 'lobo_berserker', count: 1, spawnOnce: true, logMsg: '¡Jefe Lobo Berserker entra al combate!' }
      ]
    }
  },
  {
    chapter: 0,
    stage: 6,
    name: 'Chaotic Celebration',
    arenaLengthStuds: 100,
    description: 'Avalancha de 5 Cachorritos Traviesos, Resortero y debut de Lobito Dodgeball.',
    rewardCoins: 2800,
    replayCoins: 850,
    shopUnlockAvailable: 'lobito_dodgeball',
    enemyMultiplier: 0.5,
    enemyBase: { hp: 650, maxHp: 650 },
    allyBase: { hp: 450, maxHp: 450 },
    fieldLimits: { maxEnemiesInField: 12, perUnitLimit: { lobito_dodgeball: 1 } },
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
    description: 'Duelo de filos: Lobitos Espadachines y debut de Lobita Daga Ágil.',
    rewardCoins: 3200,
    replayCoins: 950,
    firstClearExtras: { normalWhistles: 1 },
    shopUnlockAvailable: 'lobita_daga_agil',
    enemyMultiplier: 0.5,
    enemyBase: { hp: 720, maxHp: 720 },
    allyBase: { hp: 500, maxHp: 500 },
    fieldLimits: { maxEnemiesInField: 12, perUnitLimit: { lobito_espadachin: 5 } },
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
    description: '¡Tormenta de hojas y debut del primer enemigo Rojo: Kitsunito Ninja!',
    rewardCoins: 3800,
    replayCoins: 1150,
    enemyMultiplier: 0.8,
    enemyBase: { hp: 850, maxHp: 850 },
    allyBase: { hp: 550, maxHp: 550 },
    fieldLimits: {
      maxEnemiesInField: 15,
      perUnitLimit: { kitsunito_ninja: 2, lobito_espadachin: 4 }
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
    trackKey: 'hardstage',
    arenaLengthStuds: 150,
    description: 'El sol cae sobre la pradera: 100% stats enemigos y debut de Lobito Espadachín Dual.',
    rewardCoins: 4500,
    replayCoins: 1400,
    enemyMultiplier: 1.0,
    enemyBase: { hp: 1000, maxHp: 1000 },
    allyBase: { hp: 600, maxHp: 600 },
    fieldLimits: { maxEnemiesInField: 20, perUnitLimit: {} },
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
        { at: 23.0, unitId: 'lobo_chaman_oscuro', count: 1, logMsg: '¡Un Lobo Chamán Oscuro lanza orbes de sombra!' },
        { at: 25.0, unitId: 'cachorrito_explosivo', count: 2 },
        { at: 28.0, unitId: 'lobo_berserker', count: 1 },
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
    description: '¡JEFE FINAL! Steelfang lidera junto a Lobos Berserker y Chamanes Oscuros al 130% de poder.',
    rewardCoins: 7500,
    replayCoins: 2500,
    firstClearExtras: { normalWhistles: 2, wolfilletes: 120 },
    shopUnlockAvailable: 'lobito_katana',
    enemyMultiplier: 1.3,
    enemyBase: { hp: 1800, maxHp: 1800 },
    allyBase: { hp: 750, maxHp: 750 },
    fieldLimits: {
      maxEnemiesInField: 18,
      perUnitLimit: {
        steelfang: 1,
        lobo_berserker: 2,
        lobo_chaman_oscuro: 2,
        lobito_espadachin_dual: 2,
        kitsunito_ninja: 2
      }
    },
    spawns: {
      mode: 'pattern',
      loop: true,
      cycleDuration: 28.0,
      events: [
        {
          at: 0.0,
          unitId: 'steelfang',
          count: 1,
          spawnOnce: true,
          dialogue: 'Steelfang: "¡Demuéstrame el poder de tu manada!"'
        },
        { at: 3.0, unitId: 'lobito_espadachin_dual', count: 1 },
        { at: 5.5, unitId: 'cachorrito_explosivo', count: 2 },
        { at: 9.0, unitId: 'lobo_chaman_oscuro', count: 1, logMsg: '¡Lobo Chamán Oscuro apoya a Steelfang!' },
        { at: 13.0, unitId: 'lobito_katana', count: 2 },
        { at: 17.5, unitId: 'kitsunito_ninja', count: 1 },
        { at: 22.0, unitId: 'lobo_berserker', count: 1, logMsg: '¡Un Lobo Berserker refuerza la guardia final!' },
        { at: 26.0, unitId: 'lobito_dodgeball', count: 1 }
      ]
    }
  }
];
