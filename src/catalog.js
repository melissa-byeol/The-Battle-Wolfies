const WolfiesCatalog = (() => {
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

  return { STAGE_TRACKS, NORMAL_WHISTLE_POOL, DAILY_REWARDS, SHOP_CATALOG, CHAPTER_0_STAGES };
})();
