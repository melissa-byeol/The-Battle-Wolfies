const { NORMAL_WHISTLE_POOL, DAILY_REWARDS, SHOP_CATALOG, CHAPTER_0_STAGES } = WolfiesCatalog;
const { STAT_ICONS_DIR, DEFAULT_STAT_ICONS } = WolfiesUnits;
const { playStageTrack, restoreMenuTrackIfEnabled } = WolfiesAudio;

let saveData = WolfiesSave.loadSave();
let unitDB = null;
let sceneAnimId = null;

function persistSave() {
  const persisted = WolfiesSave.writeSave(saveData);
  document.getElementById('save-status').hidden = persisted;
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

  badge.textContent = canClaimDailyReward() ? 'Disponible' : `${saveData.dailyStreak}/7`;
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
// UTILIDADES DE STATS Y UNIDADES
// =========================================================
function getStatIconSrc(unit, statKey) {
  const fileName = unit?.icons?.[statKey];
  const validPath = typeof fileName === 'string' && /^(?:stat-icons\/)?[\w-]+\.png$/i.test(fileName);
  const icon = validPath ? fileName : DEFAULT_STAT_ICONS[statKey];
  return icon.startsWith(STAT_ICONS_DIR) ? icon : `${STAT_ICONS_DIR}${icon}`;
}

function renderStatRow(unit, statKey, label, value) {
  const src = getStatIconSrc(unit, statKey);
  return `
    <span class="stat-item">
      <img
        src="${src}"
        alt=""
        class="stat-icon-img"
      />
      ${label}: <strong>${value}</strong>
    </span>
  `;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[char]);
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



// =========================================================
// MODALES Y ANIMACIONES ESPECIALES (SILBATO + SLOTS 4 -> 5)
// =========================================================
function stopSceneAnimation() {
  if (sceneAnimId) {
    cancelAnimationFrame(sceneAnimId);
    sceneAnimId = null;
  }
  const sc = document.getElementById('scene-canvas');
  sc.hidden = true;
}

function showModal(title, body, onClose = null, confirmation = null) {
  stopSceneAnimation();
  const dialog = document.getElementById('modal-overlay');
  const dismiss = document.getElementById('btn-modal-close');
  const confirm = document.getElementById('btn-modal-confirm');
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').textContent = body;
  dismiss.textContent = confirmation ? 'Cancelar' : 'Continuar';
  confirm.hidden = !confirmation;
  confirm.textContent = confirmation?.label ?? '';
  dismiss.onclick = () => dialog.close('dismiss');
  confirm.onclick = () => dialog.close('confirm');
  dialog.oncancel = (event) => {
    event.preventDefault();
    dialog.close('dismiss');
  };
  dialog.onclose = () => {
    stopSceneAnimation();
    if (dialog.returnValue === 'confirm') confirmation?.run();
    else onClose?.();
  };
  dialog.showModal();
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
  grad.addColorStop(1, 'rgba(36, 49, 40, 0)');
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, sctx.canvas.width, sctx.canvas.height);

  const scale = unit.scale || 1.0;
  const w = 36 * Math.min(1.25, scale);
  const h = 36 * Math.min(1.25, scale);

  sctx.fillStyle = unit.color || '#FDFDFD';
  sctx.strokeStyle = '#18241b';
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

  sctx.fillStyle = '#243128';
  sctx.beginPath();
  sctx.arc(bx + 7, by - h * 0.56, 3, 0, Math.PI * 2);
  sctx.fill();

  if (unit.walkStyle === 'gorilla') {
    sctx.strokeStyle = '#243128';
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
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    showModal(`Conseguiste a ${wonUnit.name}`, [wonUnit.description, extraText].filter(Boolean).join(' '), onComplete);
    return;
  }
  showModal('Invocación con silbato', 'Un lobito llama a un nuevo compañero…', onComplete);
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body');
  const sc = document.getElementById('scene-canvas');
  const sctx = sc.getContext('2d');

  sc.hidden = false;

  const start = performance.now();

  function renderFrame(now) {
    const elapsed = (now - start) / 1000;
    sctx.clearRect(0, 0, sc.width, sc.height);

    sctx.fillStyle = '#243128';
    sctx.fillRect(0, 0, sc.width, sc.height);

    const gy = 168;
    sctx.fillStyle = '#214a36';
    sctx.fillRect(0, gy, sc.width, sc.height - gy);

    if (elapsed < 1.5) {
      const wx = 120;
      const wy = gy;

      sctx.fillStyle = '#FDFDFD';
      sctx.strokeStyle = '#18241b';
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

      sctx.fillStyle = '#243128';
      sctx.beginPath();
      sctx.arc(wx + 8, wy - 22, 3, 0, Math.PI * 2);
      sctx.fill();

      sctx.fillStyle = '#dce8d8';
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

      sctx.fillStyle = '#183125';
      sctx.strokeStyle = '#e5bc62';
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
}

function playSlotUpgradeCelebration(onComplete) {
  showModal('¡Crece la manada!', 'Ahora puedes equipar hasta 5 lobitos.', onComplete);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const sc = document.getElementById('scene-canvas');
  const sctx = sc.getContext('2d');

  sc.hidden = false;

  const unlockedUnits = saveData.unlockedAllies
    .map((id) => unitDB.allies[id])
    .filter(Boolean);

  const start = performance.now();

  function renderFrame(now) {
    const elapsed = (now - start) / 1000;
    const progress = Math.min(1, elapsed / 2.6);

    sctx.fillStyle = '#243128';
    sctx.fillRect(0, 0, sc.width, sc.height);

    sctx.fillStyle = '#fffcf4';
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
      sctx.fillStyle = '#dce8d8';
      sctx.fillText('4', 0, 0);
    } else if (phase === 'white_four') {
      sctx.fillStyle = '#ffffff';
      sctx.shadowColor = '#ffffff';
      sctx.shadowBlur = 14;
      sctx.fillText('4', 0, 0);
    } else {
      sctx.fillStyle = '#e5bc62';
      sctx.shadowColor = '#af8938';
      sctx.shadowBlur = 16;
      sctx.fillText('5', 0, 0);
    }
    sctx.restore();

    const groundY = 175;
    sctx.fillStyle = '#214a36';
    sctx.fillRect(0, groundY, sc.width, sc.height - groundY);

    const list = unlockedUnits.length > 0 ? unlockedUnits : [{ color: '#FDFDFD' }];
    const spacing = Math.min(60, (sc.width - 50) / Math.max(1, list.length));
    const startX = sc.width / 2 - ((list.length - 1) * spacing) / 2;

    list.forEach((u, idx) => {
      const ux = startX + idx * spacing;
      const jump = Math.abs(Math.sin(elapsed * 6.0 + idx * 0.85)) * 28;
      const uy = groundY - jump;

      sctx.fillStyle = u.color || '#FDFDFD';
      sctx.strokeStyle = '#18241b';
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

      sctx.fillStyle = '#243128';
      sctx.beginPath();
      sctx.arc(ux - 3.5, uy - 13, 1.8, 0, Math.PI * 2);
      sctx.arc(ux + 3.5, uy - 13, 1.8, 0, Math.PI * 2);
      sctx.fill();
    });

    sceneAnimId = requestAnimationFrame(renderFrame);
  }

  sceneAnimId = requestAnimationFrame(renderFrame);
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
  const screen = document.getElementById(screenId);
  document.querySelectorAll('.screen').forEach((item) => item.classList.toggle('active', item === screen));
  window.scrollTo(0, 0);
  const heading = document.getElementById(screen.getAttribute('aria-labelledby'));
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
}

function showHubSubpanel(panelId) {
  document.querySelectorAll('.hub-subpanel').forEach((panel) => panel.classList.toggle('active', panel.id === panelId));
  document.querySelectorAll('.hub-nav [aria-controls]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.getAttribute('aria-controls') === panelId));
  });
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
    card.className = 'shop-item';
    card.innerHTML = `
      <div class="card-heading">
        <h4>${cfg.name}${isLeveled ? ` (Nv.${level}/${cfg.maxLevel})` : ''}</h4>
      </div>
      <p class="text-sm text-moss">${cfg.desc}</p>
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
  container.replaceChildren();
  const completed = CHAPTER_0_STAGES.filter((stage) => saveData.clearedStages.includes(`0-${stage.stage}`));
  const upcoming = CHAPTER_0_STAGES.find((stage) => !completed.includes(stage));
  const stages = upcoming
    ? [upcoming, ...CHAPTER_0_STAGES.filter((stage) => stage !== upcoming)]
    : CHAPTER_0_STAGES;
  document.getElementById('map-progress').textContent = `${completed.length} / ${CHAPTER_0_STAGES.length} etapas superadas`;

  stages.forEach((st) => {
    const isCleared = saveData.clearedStages.includes(`0-${st.stage}`);
    const isUnlocked = st.stage === 1 || saveData.clearedStages.includes(`0-${st.stage - 1}`);
    const isNext = isUnlocked && st === upcoming;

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
    const multBadge = multPct > 50 ? ` · ${multPct}% de fuerza enemiga` : '';

    const card = document.createElement('article');
    card.className = isNext ? 'stage-card next-stage sm:col-span-2 lg:col-span-3' : 'stage-card';
    card.innerHTML = `
      <div class="card-heading">
        <h4>${st.stage}. ${st.name}</h4>
        <span class="stage-state">${isNext ? 'Próxima batalla' : isCleared ? 'Superada' : isUnlocked ? 'Disponible' : 'Bloqueada'}</span>
      </div>
      ${isNext ? `<p class="text-sm text-moss">${st.description}</p>` : ''}
      <details>
        <summary class="details-label">Detalles y recompensas</summary>
        ${isNext ? '' : `<p class="text-sm text-moss">${st.description}</p>`}
        <p class="text-sm text-moss">Arena de <strong>${st.arenaLengthStuds} studs</strong> · Hasta <strong>${st.fieldLimits.maxEnemiesInField} enemigos</strong>${multBadge}</p>
        <p class="text-sm text-moss">Primera victoria <strong>+${st.rewardCoins} ¢</strong>${extraRewardText} · Repetición <strong>+${st.replayCoins} ¢</strong></p>
      </details>
    `;

    const btn = document.createElement('button');
    btn.className = isNext ? 'btn btn-primary' : 'btn btn-ghost';
    btn.textContent = isCleared ? 'Repetir etapa' : isUnlocked ? 'Iniciar batalla' : 'Completa la etapa anterior';
    btn.disabled = !isUnlocked;
    btn.onclick = () => startBattle(st);

    card.insertBefore(btn, isNext ? card.querySelector('details') : null);
    container.appendChild(card);
  });
}

function renderCampUnits() {
  if (!unitDB) return;
  const grid = document.getElementById('camp-units-grid');
  grid.replaceChildren();
  updateCurrencyUI();
  document.getElementById('loadout-count').textContent = saveData.loadout.length;

  const units = Object.values(unitDB.allies).sort((a, b) =>
    Number(saveData.loadout.includes(b.id)) - Number(saveData.loadout.includes(a.id)));
  units.forEach((unit) => {
    const isUnlocked = saveData.unlockedAllies.includes(unit.id);
    const isEquipped = saveData.loadout.includes(unit.id);
    const level = saveData.unitLevels[unit.id] || 1;
    const stats = getAllyStatsAtLevel(unit.id, level);
    const upgCost = getUpgradeCost(level);
    const unlockInfo = getUnlockInfo(unit);

    let statusBadge = 'Disponible';
    if (isUnlocked) {
      statusBadge = isEquipped ? 'En tu equipo' : 'Disponible';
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

    const card = document.createElement('article');
    card.className = isEquipped ? 'camp-unit-card equipped' : 'camp-unit-card';

    card.innerHTML = `
      <div class="unit-header-row">
        <span class="unit-swatch" aria-hidden="true"></span>
        <div>
          <h4 class="font-bold">${escapeHtml(unit.name)} <small class="muted">Nv. ${level}/10</small></h4>
          <p class="text-sm text-moss">${escapeHtml(statusBadge)}</p>
        </div>
      </div>
      ${unit.description ? `<p class="text-sm text-moss">${escapeHtml(unit.description)}</p>` : ''}
      <details>
        <summary class="details-label">Estadísticas</summary>
        <div class="stats-mini">
          ${renderStatRow(unit, 'hp', 'Vida', stats.hp)}
          ${renderStatRow(unit, 'atk', 'Ataque', stats.atk)}
          ${renderStatRow(unit, 'speed', 'Velocidad', stats.speed)}
          ${renderStatRow(unit, 'range', 'Alcance', stats.range)}
          ${renderStatRow(unit, 'reload', 'Entre ataques', `${stats.reload}s`)}
          ${renderStatRow(unit, 'dcd', 'Recarga', `${stats.dcd}s`)}
          ${renderStatRow(unit, 'cost', 'Coste', `${stats.cost} ¢`)}
          ${renderStatRow(unit, 'armor', 'Armadura', stats.armor)}
          ${stats.resistance ? renderStatRow(unit, 'resistance', 'Resistencia', resDisplay) : ''}
        </div>
      </details>
    `;
    card.querySelector('.unit-swatch').style.backgroundColor = unit.color;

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
const renderBattle = WolfiesBattleView.createRenderer(canvas);
const BATTLE_WIDTH = 960;
const BATTLE_HEIGHT = 400;
const battleHud = {
  energy: document.getElementById('battle-energy'),
  maxEnergy: document.getElementById('battle-max-energy'),
  enemyCount: document.getElementById('battle-enemy-counter'),
  upgrade: document.getElementById('btn-upgrade-wallet'),
  allyHealth: document.getElementById('ally-health'),
  allyHealthText: document.getElementById('ally-health-text'),
  enemyHealth: document.getElementById('enemy-health'),
  enemyHealthText: document.getElementById('enemy-health-text')
};
const deployButtons = new Map();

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
  if (!unitDB || battle?.active) return;
  if (animFrameId) cancelAnimationFrame(animFrameId);

  if (stageConfig.trackKey) {
    playStageTrack(stageConfig.trackKey);
  }

  const studs = stageConfig.arenaLengthStuds || 60;
  const zoom = getArenaZoom(stageConfig);
  const logicalWidth = BATTLE_WIDTH / zoom;
  const logicalHeight = BATTLE_HEIGHT / zoom;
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
  const units = new Map();
  saveData.loadout.forEach((id) => {
    cooldowns[id] = 0;
    const level = saveData.unitLevels[id] || 1;
    units.set(id, getAllyStatsAtLevel(id, level));
  });

  battle = {
    units,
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
    `Etapa ${stageConfig.stage} · ${stageConfig.name}`;
  buildDeployBar();
  showScreen('screen-battle');
  setBattleLog('Despliega tus unidades para defender tu base.');
  updateBattleHUD();

  animFrameId = requestAnimationFrame(battleLoop);
}

function buildDeployBar() {
  const bar = document.getElementById('deploy-bar');
  bar.replaceChildren();
  deployButtons.clear();

  for (const [unitId, stats] of battle.units) {
    const unit = unitDB.allies[unitId];

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'deploy-btn';
    btn.id = `deploy-btn-${unitId}`;
    const name = document.createElement('strong');
    name.className = 'deploy-name';
    name.textContent = unit.name;
    const status = document.createElement('span');
    status.className = 'deploy-status';
    const cooldown = document.createElement('span');
    cooldown.className = 'cooldown-bar';
    cooldown.setAttribute('aria-hidden', 'true');
    btn.append(name, status, cooldown);
    btn.onclick = () => deployAlly(unitId);
    bar.appendChild(btn);
    deployButtons.set(unitId, { btn, status, cooldown, stats, remaining: 0 });
  }
}

function deployAlly(unitId) {
  if (!battle || !battle.active) return;
  const baseDef = unitDB.allies[unitId];
  const stats = battle.units.get(unitId);
  if (!stats) return;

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
  updateText(battleHud.energy, Math.floor(battle.energy));
  updateText(battleHud.maxEnergy, battle.maxEnergy);
  updateText(battleHud.enemyCount, `Enemigos ${battle.enemies.length} / ${battle.stage.fieldLimits.maxEnemiesInField} · ${battle.studs} studs`);
  updateBaseHealth(battleHud.allyHealth, battleHud.allyHealthText, battle.allyBase);
  updateBaseHealth(battleHud.enemyHealth, battleHud.enemyHealthText, battle.enemyBase);

  const maxWalletLv = battle.maxWalletLevel || 5;
  const atMaxLevel = battle.walletLevel >= maxWalletLv;
  updateText(battleHud.upgrade, atMaxLevel ? 'Bolsa al máximo' : `Mejorar bolsa · ${battle.walletUpgradeCost} ¢`);
  updateDisabled(battleHud.upgrade, atMaxLevel || battle.energy < battle.walletUpgradeCost);

  for (const [unitId, control] of deployButtons) {
    const { btn, status, cooldown, stats } = control;
    const totalCd = stats.dcd * (battle.deployCooldownMult || 1.0);
    const cd = battle.cooldowns[unitId] || 0;
    const canAfford = battle.energy >= stats.cost;
    const availability = cd > 0 ? `Recarga ${Math.ceil(cd)} s` : canAfford ? 'Listo' : 'Falta energía';
    updateText(status, `${stats.cost} ¢ · ${availability}`);
    updateDisabled(btn, cd > 0 || !canAfford);

    const remaining = cd > 0 && totalCd > 0 ? Math.min(1, cd / totalCd) : 0;
    if (control.remaining !== remaining) {
      control.remaining = remaining;
      cooldown.style.setProperty('--remaining', remaining);
    }
  }
}

function updateText(element, value) {
  const text = String(value);
  if (element.textContent !== text) element.textContent = text;
}

function updateDisabled(button, disabled) {
  if (button.disabled !== disabled) button.disabled = disabled;
}

function updateBaseHealth(meter, label, base) {
  const hp = Math.max(0, Math.ceil(base.hp));
  if (meter.max !== base.maxHp) meter.max = base.maxHp;
  if (meter.value !== hp) meter.value = hp;
  updateText(label, `${hp} / ${base.maxHp}`);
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
  renderBattle(battle);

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
    if (!unitDB) return;
    updateCurrencyUI();
    showScreen('screen-chapters');
  };

  document.getElementById('btn-toggle-audio').onclick = (event) => {
    const enabled = WolfiesAudio.toggle(!battle || !battle.active || !battle.stage.trackKey);
    event.currentTarget.textContent = enabled ? 'Audio activado' : 'Audio desactivado';
    event.currentTarget.setAttribute('aria-pressed', String(enabled));
  };

  document.getElementById('btn-back-title').onclick = () => showScreen('screen-title');
  document.getElementById('btn-back-chapters').onclick = () => showScreen('screen-chapters');

  document.getElementById('btn-enter-ch0').onclick = () => {
    if (!unitDB) return;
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

  const settings = document.getElementById('settings-dialog');
  document.getElementById('btn-open-settings').onclick = () => settings.showModal();
  document.getElementById('btn-reset-save').onclick = () => {
    settings.close();
    showModal('¿Reiniciar el progreso?', 'Se borrarán las etapas superadas, las divisas y las mejoras guardadas en este navegador.', null, {
      label: 'Borrar el progreso',
      run: () => {
        saveData = WolfiesSave.defaultSave();
        persistSave();
        showHubSubpanel('panel-map');
        showModal('Progreso reiniciado', 'Volviste al inicio de Initiation Meadows.');
      }
    });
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
  const status = document.getElementById('load-status');
  try {
    const { catalog, fallbackCount } = await WolfiesUnits.load();
    unitDB = catalog;
    saveData.loadout = [...new Set(saveData.loadout)].filter((id) => Object.hasOwn(unitDB.allies, id));
    if (saveData.loadout.length === 0) saveData.loadout = ['lobito'];
    status.textContent = fallbackCount ? 'Algunas unidades usan los datos de respaldo.' : '';
    status.hidden = fallbackCount === 0;
    document.getElementById('btn-open-chapters').disabled = false;
    document.getElementById('btn-enter-ch0').disabled = false;
  } catch (error) {
    console.error('No se pudieron preparar las unidades.', error);
    status.textContent = 'No se pudieron preparar las unidades. Recarga la página para reintentar.';
  }
});
