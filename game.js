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
  steelfang_battle1: {
    src: 'menu-ost/come_and_bite_hard_(steelfang_battle1).mp3',
    forcePlay: true
  }
};

const UNIT_PATHS = {
  allies: {
    lobito: 'units/allies/lobito.json',
    lobito_obrero: 'units/allies/lobito_obrero.json',
    lobito_espadachin: 'units/allies/lobito_espadachin.json',
    lobito_resortero: 'units/allies/lobito_resortero.json'
  },
  enemies: {
    lobito: 'units/enemies/lobito.json',
    lobito_obrero: 'units/enemies/lobito_obrero.json',
    lobito_espadachin: 'units/enemies/lobito_espadachin.json',
    lobito_resortero: 'units/enemies/lobito_resortero.json',
    cachorrito_travieso: 'units/enemies/cachorrito_travieso.json'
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
      unlockRequirement: { stageCleared: '0-3', cost: 750 },
      stats: { hp: 70, atk: 15, armor: 0, resistance: 0, speed: 4, range: 5, reload: 1.0, dcd: 5.0, cost: 150 },
      level10: { hp: 310, atk: 55 },
      icons: { ...DEFAULT_STAT_ICONS },
      description: 'Duelista veloz con alcance medio (5) y ataques cada 1s. Ideal para limpiar enjambres.'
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
    }
  },
  enemies: {
    lobito: {
      id: 'lobito',
      name: 'Lobito',
      faction: 'ENEMY',
      color: '#E2E8F0',
      chapter0Multiplier: 0.5,
      stats: { hp: 50, atk: 10, armor: 0, resistance: 0, speed: 4, range: 3, reload: 2.0, dcd: 3.0, cost: 50 },
      icons: { ...DEFAULT_STAT_ICONS }
    },
    lobito_obrero: {
      id: 'lobito_obrero',
      name: 'Lobito Obrero',
      faction: 'ENEMY',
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
      color: '#DE6294',
      chapter0Multiplier: 0.5,
      stats: { hp: 70, atk: 15, armor: 0, resistance: 0, speed: 4, range: 5, reload: 1.0, dcd: 5.0, cost: 150 },
      icons: { ...DEFAULT_STAT_ICONS }
    },
    lobito_resortero: {
      id: 'lobito_resortero',
      name: 'Lobito Resortero',
      faction: 'ENEMY',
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
      color: '#FFF7F0',
      scale: 0.68,
      chapter0Multiplier: 0.5,
      stats: { hp: 20, atk: 4, armor: 0, resistance: 0, speed: 8, range: 2, reload: 0.4, dcd: 1.0, cost: 20 },
      icons: { ...DEFAULT_STAT_ICONS }
    }
  }
};

const CHAPTER_0_STAGES = [
  {
    chapter: 0,
    stage: 1,
    name: 'Hello World',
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
    description: '¡Alerta del Lobito Oficial! Enemigos al 100% de stats base: Lobito, Obrero, Espadachín y Resortero juntos.',
    rewardCoins: 5000,
    replayCoins: 1500,
    firstClearExtras: {
      normalWhistles: 1,
      wolfilletes: 50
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
  }
];

const SAVE_KEY = 'battle_wolfies_save_v2';

const defaultSave = () => ({
  wolfichas: 200,
  normalWhistles: 0,
  wolfilletes: 0,
  unlockedAllies: ['lobito'],
  loadout: ['lobito'],
  unitLevels: {
    lobito: 1,
    lobito_obrero: 1,
    lobito_espadachin: 1,
    lobito_resortero: 1
  },
  clearedStages: []
});

let saveData = loadSave();
let unitDB = { allies: {}, enemies: {} };
let audioEnabled = false;
let currentTrackKey = null;
let currentAudioObj = null;

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaultSave();
    const parsed = JSON.parse(raw);
    return {
      ...defaultSave(),
      ...parsed,
      unlockedAllies: Array.from(new Set(['lobito', ...(parsed.unlockedAllies || [])])),
      unitLevels: {
        lobito: 1,
        lobito_obrero: 1,
        lobito_espadachin: 1,
        lobito_resortero: 1,
        ...(parsed.unitLevels || {})
      }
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
  if (!unit.unlockRequirement) {
    return { canPurchase: true, cost: 0, stageLabel: '' };
  }
  const reqStage = unit.unlockRequirement.stageCleared;
  const cost = unit.unlockRequirement.cost ?? 0;
  const stageDone = saveData.clearedStages.includes(reqStage);
  const stageNum = reqStage.split('-')[1] || reqStage;
  return {
    canPurchase: stageDone,
    cost,
    stageLabel: `Stage ${stageNum}`
  };
}

async function loadAllUnits() {
  const statusEl = document.getElementById('load-status');
  try {
    for (const [faction, entries] of Object.entries(UNIT_PATHS)) {
      for (const [id, path] of Object.entries(entries)) {
        const res = await fetch(path);
        if (!res.ok) throw new Error(`HTTP ${res.status} en ${path}`);
        unitDB[faction][id] = await res.json();
      }
    }
    statusEl.textContent = 'Unidades JSON cargadas correctamente.';
  } catch (err) {
    console.warn('Usando datos embebidos (abre con servidor local para fetch JSON):', err);
    unitDB = JSON.parse(JSON.stringify(FALLBACK_UNITS));
    statusEl.textContent = 'Listo (modo local sin servidor).';
  }
}

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

function showHubSubpanel(panelId) {
  document.querySelectorAll('.hub-subpanel').forEach((p) => p.classList.remove('active'));
  document.getElementById(panelId).classList.add('active');
  if (panelId === 'panel-map') renderStagesList();
  if (panelId === 'panel-camp') renderCampUnits();
  if (panelId === 'panel-shop') updateCurrencyUI();
}

function showModal(title, body, onClose = null) {
  const overlay = document.getElementById('modal-overlay');
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').textContent = body;
  overlay.classList.remove('hidden');

  const btn = document.getElementById('btn-modal-close');
  btn.onclick = () => {
    overlay.classList.add('hidden');
    if (onClose) onClose();
  };
}

function renderStagesList() {
  const container = document.getElementById('stages-list');
  container.innerHTML = '';

  CHAPTER_0_STAGES.forEach((st) => {
    const isCleared = saveData.clearedStages.includes(`0-${st.stage}`);
    const isUnlocked = st.stage === 1 || saveData.clearedStages.includes(`0-${st.stage - 1}`);

    let extraRewardText = '';
    if (st.unlockReward) {
      extraRewardText = ' + <strong>Lobito Obrero (Gratis)</strong>';
    } else if (st.shopUnlockAvailable === 'lobito_espadachin') {
      extraRewardText = ' + <strong>Habilita Espadachín (750 ¢)</strong>';
    } else if (st.shopUnlockAvailable === 'lobito_resortero') {
      extraRewardText = ' + <strong>Habilita Resortero (1200 ¢)</strong>';
    } else if (st.firstClearExtras) {
      extraRewardText = ` + <strong>${st.firstClearExtras.normalWhistles} Silbato Normal</strong> + <strong>${st.firstClearExtras.wolfilletes} Wolfilletes</strong>`;
    }

    const multBadge = st.enemyMultiplier === 1.0 ? ' • 🔥 100% Stats' : '';

    const card = document.createElement('div');
    card.className = 'stage-card';
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong>Stage ${st.stage}: ${st.name}</strong>
        <span>${isCleared ? '✅ Superada' : isUnlocked ? '⚔️ Disponible' : '🔒 Bloqueada'}</span>
      </div>
      <p style="font-size:0.86rem;color:#94a3b8;">${st.description}</p>
      <div style="font-size:0.82rem;color:#cbd5e1;">
        Max Enemies: <strong>${st.fieldLimits.maxEnemiesInField}</strong>${multBadge}<br />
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
    } else if (unlockInfo.canPurchase && unlockInfo.cost > 0) {
      statusBadge = `🔓 Listo para reclutar (${unlockInfo.cost} ¢)`;
    } else {
      statusBadge = `🔒 Supera ${unlockInfo.stageLabel}`;
    }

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
      </div>
    `;

    const actions = document.createElement('div');
    actions.className = 'unit-actions-row';

    if (!isUnlocked) {
      if (unlockInfo.canPurchase && unlockInfo.cost > 0) {
        const buyBtn = document.createElement('button');
        buyBtn.className = 'btn btn-success';
        buyBtn.textContent = `Reclutar (${unlockInfo.cost} ¢)`;
        buyBtn.disabled = saveData.wolfichas < unlockInfo.cost;
        buyBtn.onclick = () => {
          if (saveData.wolfichas >= unlockInfo.cost) {
            saveData.wolfichas -= unlockInfo.cost;
            saveData.unlockedAllies.push(unit.id);
            if (saveData.loadout.length < 4 && !saveData.loadout.includes(unit.id)) {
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
          if (saveData.loadout.length >= 4) {
            showModal('Loadout lleno', 'El máximo es de 4 unidades por batalla.');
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
// MOTOR DE SIMULACIÓN DE BATALLA EN CANVAS
// =========================================================
const canvas = document.getElementById('battle-canvas');
const ctx = canvas.getContext('2d');

const LANE_Y = 275;
const ALLY_BASE_X = 85;
const ENEMY_BASE_X = 875;
const RANGE_TO_PX = 24;
const SPEED_TO_PX = 14;

let battle = null;
let animFrameId = null;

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

  const cooldowns = {};
  saveData.loadout.forEach((id) => {
    cooldowns[id] = 0;
  });

  battle = {
    active: true,
    stage: stageConfig,
    elapsed: 0,
    cycleTimer: 0,
    triggeredInCycle: new Set(),
    loopTimer: 0,
    lastFrameTime: performance.now(),
    energy: 60,
    maxEnergy: 300,
    energyRate: 14,
    walletLevel: 1,
    walletUpgradeCost: 50,
    allyBase: { ...stageConfig.allyBase },
    enemyBase: { ...stageConfig.enemyBase },
    allies: [],
    enemies: [],
    projectiles: [],
    cooldowns,
    floatingTexts: []
  };

  document.getElementById('battle-stage-title').textContent =
    `Chapter 0 • Stage ${stageConfig.stage}: ${stageConfig.name}`;
  buildDeployBar();
  showScreen('screen-battle');
  setBattleLog(`¡Comienza ${stageConfig.name}!`);

  animFrameId = requestAnimationFrame(battleLoop);
}

function buildDeployBar() {
  const bar = document.getElementById('deploy-bar');
  bar.innerHTML = '';

  saveData.loadout.forEach((unitId) => {
    const unit = unitDB.allies[unitId];
    const lv = saveData.unitLevels[unitId] || 1;
    const stats = getAllyStatsAtLevel(unitId, lv);

    const btn = document.createElement('button');
    btn.className = 'deploy-btn';
    btn.id = `deploy-btn-${unitId}`;
    btn.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;">
        <span class="unit-swatch" style="background:${unit.color};width:14px;height:14px;"></span>
        <strong>${unit.name}</strong>
      </div>
      <div style="font-size:0.82rem;color:#cbd5e1;margin-top:4px;">
        Lv.${lv} • <strong>${stats.cost} ¢</strong> • DCD ${stats.dcd}s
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
  battle.cooldowns[unitId] = stats.dcd;

  const instance = createUnitInstance(baseDef, stats, 'ALLY', ALLY_BASE_X + 35);
  battle.allies.push(instance);
}

function spawnEnemy(unitId, options = {}) {
  if (!battle || !battle.active) return false;
  const limits = battle.stage.fieldLimits;

  if (battle.enemies.length >= limits.maxEnemiesInField) {
    return false;
  }

  const typeLimit = limits.perUnitLimit?.[unitId];
  if (typeof typeLimit === 'number') {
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

  const instance = createUnitInstance(baseDef, scaledStats, 'ENEMY', ENEMY_BASE_X - 35);
  battle.enemies.push(instance);

  if (options.shout) {
    addFloatingText(instance.x, LANE_Y - 52, `"${options.shout}"`, '#FFF7F0', 1.6);
  }
  if (options.logMsg) {
    setBattleLog(options.logMsg);
  }

  return true;
}

function createUnitInstance(def, stats, faction, startX) {
  const wallSkill = def.wallSkill || null;
  const initialCharge = wallSkill && wallSkill.startCharged ? wallSkill.everyAttacks - 1 : 0;

  return {
    instanceId: `${def.id}_${Math.random().toString(36).slice(2, 9)}`,
    ownerInstanceId: null,
    id: def.id,
    name: def.name,
    faction,
    color: def.color,
    scale: def.scale || 1.0,
    projectile: def.projectile || null,
    isStructure: false,
    x: startX,
    y: LANE_Y,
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
      if (!battle.triggeredInCycle.has(idx) && battle.cycleTimer >= ev.at) {
        battle.triggeredInCycle.add(idx);
        const count = ev.count || 1;
        for (let i = 0; i < count; i++) {
          spawnEnemy(ev.unitId, {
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
    color: '#94A3B8',
    scale: 1.0,
    projectile: null,
    isStructure: true,
    x: builder.x + dir * 22,
    y: LANE_Y,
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

  addFloatingText(builder.x + dir * 22, LANE_Y - 46, `🧱 Pared (${wallHp} HP)`, '#F59E0B');
  setBattleLog(`${builder.name} (${builder.faction === 'ALLY' ? 'Aliado' : 'Enemigo'}) levantó una Pared de Concreto por 11s!`);
}

function launchProjectile(shooter, target, opposingBase, opposingBaseX, isAlly) {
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
    isAlly,
    targetInstanceId: target ? target.instanceId : null,
    hitsBase: !target
  });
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

    if (p.hitsBase) {
      const baseObj = p.isAlly ? battle.enemyBase : battle.allyBase;
      const baseX = p.isAlly ? ENEMY_BASE_X : ALLY_BASE_X;
      baseObj.hp = Math.max(0, Math.round((baseObj.hp - p.damage) * 10) / 10);
      addFloatingText(baseX, LANE_Y - 75, `-${p.damage}`, '#fbbf24');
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
        const finalDmg = Math.max(1, p.damage - (target.armor || 0));
        target.hp = Math.round((target.hp - finalDmg) * 10) / 10;
        addFloatingText(target.x, target.y - 28, `-${finalDmg}`, p.isAlly ? '#38bdf8' : '#67C8F5');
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
        unit.attackTimer = unit.reload;

        if (unit.projectile) {
          launchProjectile(unit, target, opposingBase, opposingBaseX, isAlly);
        } else {
          const rawDmg = unit.atk;
          if (target) {
            const finalDmg = Math.max(1, rawDmg - (target.armor || 0));
            target.hp = Math.round((target.hp - finalDmg) * 10) / 10;
            addFloatingText(target.x, target.y - 30, `-${finalDmg}`, isAlly ? '#38bdf8' : '#f87171');
          } else {
            opposingBase.hp = Math.max(0, Math.round((opposingBase.hp - rawDmg) * 10) / 10);
            addFloatingText(opposingBaseX, LANE_Y - 75, `-${rawDmg}`, '#fbbf24');
          }
        }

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
    `Enemigos en campo: ${battle.enemies.length} / ${battle.stage.fieldLimits.maxEnemiesInField}`;

  const upgBtn = document.getElementById('btn-upgrade-wallet');
  if (battle.walletLevel >= 5) {
    upgBtn.textContent = 'Bolsa MAX';
    upgBtn.disabled = true;
  } else {
    upgBtn.textContent = `Mejorar Bolsa (${battle.walletUpgradeCost} ¢)`;
    upgBtn.disabled = battle.energy < battle.walletUpgradeCost;
  }

  saveData.loadout.forEach((unitId) => {
    const btn = document.getElementById(`deploy-btn-${unitId}`);
    const bar = document.getElementById(`cd-bar-${unitId}`);
    if (!btn || !bar) return;

    const lv = saveData.unitLevels[unitId] || 1;
    const stats = getAllyStatsAtLevel(unitId, lv);
    const cd = battle.cooldowns[unitId] || 0;

    btn.disabled = cd > 0 || battle.energy < stats.cost;
    const pct = cd > 0 ? Math.min(100, (cd / stats.dcd) * 100) : 0;
    bar.style.width = `${pct}%`;
  });
}

function renderBattle() {
  const skyGrad = ctx.createLinearGradient(0, 0, 0, LANE_Y);
  skyGrad.addColorStop(0, '#0ea5e9');
  skyGrad.addColorStop(1, '#bae6fd');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, canvas.width, LANE_Y);

  ctx.fillStyle = '#4ade80';
  ctx.beginPath();
  ctx.arc(240, LANE_Y + 35, 190, Math.PI, 0);
  ctx.arc(690, LANE_Y + 45, 240, Math.PI, 0);
  ctx.fill();

  ctx.fillStyle = '#15803d';
  ctx.fillRect(0, LANE_Y, canvas.width, canvas.height - LANE_Y);
  ctx.fillStyle = '#14532d';
  ctx.fillRect(0, LANE_Y + 26, canvas.width, canvas.height - (LANE_Y + 26));

  drawBase(ALLY_BASE_X, LANE_Y, battle.allyBase, '#38bdf8', 'Base Aliada');
  drawBase(ENEMY_BASE_X, LANE_Y, battle.enemyBase, '#ef4444', 'Base Enemiga');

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

  ctx.fillStyle = unit.color;
  ctx.beginPath();
  ctx.roundRect(unit.x - halfW, unit.y - h, w, h, 7 * s);
  ctx.fill();
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(unit.x - 10 * s, unit.y - h);
  ctx.lineTo(unit.x - 5 * s, unit.y - h - earH);
  ctx.lineTo(unit.x - 1 * s, unit.y - h);
  ctx.moveTo(unit.x + 1 * s, unit.y - h);
  ctx.lineTo(unit.x + 5 * s, unit.y - h - earH);
  ctx.lineTo(unit.x + 10 * s, unit.y - h);
  ctx.fill();
  ctx.stroke();

  if (unit.id === 'lobito_espadachin') {
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(unit.x + dir * 10, unit.y - 12);
    ctx.lineTo(unit.x + dir * 24, unit.y - 24);
    ctx.stroke();
  }

  if (unit.id === 'lobito_resortero') {
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(unit.x + dir * 11, unit.y - 8);
    ctx.lineTo(unit.x + dir * 14, unit.y - 20);
    ctx.stroke();
  }

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(unit.x + dir * 6 * s, unit.y - 17 * s, Math.max(1.8, 2.5 * s), 0, Math.PI * 2);
  ctx.fill();

  const barW = Math.max(22, 32 * s);
  const pct = Math.max(0, unit.hp / unit.maxHp);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(unit.x - barW / 2, unit.y - h - earH - 8, barW, 5);
  ctx.fillStyle = isAlly ? '#22c55e' : '#ef4444';
  ctx.fillRect(unit.x - barW / 2, unit.y - h - earH - 8, barW * pct, 5);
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
    if (firstClear && st.firstClearExtras) {
      const wCount = st.firstClearExtras.normalWhistles || 0;
      const bCount = st.firstClearExtras.wolfilletes || 0;
      saveData.normalWhistles += wCount;
      saveData.wolfilletes += bCount;
      extraMsg += ` Además recibiste +${wCount} Silbato Normal y +${bCount} Wolfilletes.`;
    }

    if (st.unlockReward && !saveData.unlockedAllies.includes(st.unlockReward)) {
      saveData.unlockedAllies.push(st.unlockReward);
      extraMsg += ' ¡Desbloqueaste gratis al Lobito Obrero en el Campamento!';
    } else if (st.shopUnlockAvailable === 'lobito_espadachin' && !saveData.unlockedAllies.includes('lobito_espadachin')) {
      extraMsg += ' ¡Ya puedes reclutar al Lobito Espadachín en el Campamento por 750 ¢!';
    } else if (st.shopUnlockAvailable === 'lobito_resortero' && !saveData.unlockedAllies.includes('lobito_resortero')) {
      extraMsg += ' ¡Ya puedes reclutar al Lobito Resortero en el Campamento por 1200 ¢!';
    }

    persistSave();
    showModal(
      '¡Victoria!',
      `Superaste ${st.name} y ganaste +${reward} Wolfichas.${extraMsg}`,
      () => {
        if (hadSpecialTrack) restoreMenuTrackIfEnabled();
        showScreen('screen-hub');
        showHubSubpanel(st.shopUnlockAvailable ? 'panel-camp' : 'panel-map');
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

  updateFactionUnits(battle.allies, battle.enemies, battle.enemyBase, ENEMY_BASE_X, true, dt);
  updateFactionUnits(battle.enemies, battle.allies, battle.allyBase, ALLY_BASE_X, false, dt);
  updateProjectiles(dt);

  battle.allies = battle.allies.filter((u) => u.hp > 0);
  battle.enemies = battle.enemies.filter((u) => u.hp > 0);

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
    showModal('Progreso reiniciado', 'Volviste al inicio del Chapter 0.');
  };

  document.getElementById('btn-upgrade-wallet').onclick = () => {
    if (!battle || !battle.active || battle.walletLevel >= 5) return;
    if (battle.energy >= battle.walletUpgradeCost) {
      battle.energy -= battle.walletUpgradeCost;
      battle.walletLevel += 1;
      battle.maxEnergy += 120;
      battle.energyRate += 5;
      battle.walletUpgradeCost += 40;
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
