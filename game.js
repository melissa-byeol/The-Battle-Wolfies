const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const gameWrapper = document.getElementById('game-wrapper') || document.body;
const uiLayer = document.getElementById('ui-layer');
const btnPlay = document.getElementById('btn-play');
const menuOst = document.getElementById('menu-ost');

// Configuración de tiempos de la intro y transición al cielo (en segundos)
const TIMING = {
  waitBeforePan: 2.0,    // Espera inicial de 2s sobre la pradera
  zoomInDuration: 1.2,   // Zoom in ligero
  zoomOutDuration: 1.8,  // Zoom out panorámico (junto al fade in del OST)
  ostFadeDuration: 2.2,  // Duración del fade in del audio
  targetVolume: 0.75,    // Volumen máximo del OST (0.0 a 1.0)
  skyPanDuration: 0.9    // Duración del movimiento de cámara hacia el cielo
};

const STORAGE_KEY = 'battle_wolfies_last_session';

const MENU_BACKGROUNDS = {
  initiation_meadows: 'backgrounds/initiation_meadows_menu.png',
  initiation_woodhouse: 'backgrounds/initiation_woodhouse_menu.png'
};

function loadSessionProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        chapter: Number.isFinite(parsed.chapter) ? parsed.chapter : 0,
        stage: Number.isFinite(parsed.stage) ? parsed.stage : 1
      };
    }
  } catch (_) {
    // Si localStorage no está disponible, usamos valores por defecto
  }
  return { chapter: 0, stage: 1 };
}

function resolveMenuBackgroundKey(chapter, stage) {
  if (chapter === 0 && stage === 10) {
    return 'initiation_woodhouse';
  }
  if (chapter === 0 && stage >= 1 && stage <= 9) {
    return 'initiation_meadows';
  }
  return 'initiation_meadows';
}

const sessionProgress = loadSessionProgress();
const menuBgImage = new Image();
menuBgImage.src = MENU_BACKGROUNDS[resolveMenuBackgroundKey(sessionProgress.chapter, sessionProgress.stage)];

function setLastBattleStage(chapter, stage) {
  sessionProgress.chapter = chapter;
  sessionProgress.stage = stage;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessionProgress));
  } catch (_) {
    // Ignorar errores de almacenamiento
  }

  const nextSrc = MENU_BACKGROUNDS[resolveMenuBackgroundKey(chapter, stage)];
  if (nextSrc && menuBgImage.getAttribute('src') !== nextSrc) {
    menuBgImage.src = nextSrc;
  }
}

// Estado general: 'INTRO' | 'MENU' | 'SKY_SELECT'
let state = 'INTRO';
let introTime = 0;
let skyAnimTime = 0;
let skyStartLift = 0;
let skyTargetLift = 0;
let skyAnimating = false;
let globalTime = 0;
let lastTimestamp = 0;

// Estado del fade in del audio
let ostStarted = false;
let ostFading = false;
let ostFadeElapsed = 0;
let pendingOstPlay = false;

// Cámara
const camera = {
  zoom: 1.28,
  offsetY: -25,
  skyLift: 0 // Desplazamiento vertical adicional hacia el cielo (en px)
};

// Tropas en espera: aliados (borde azul) y enemigos (borde rojo)
const allies = [
  { x: 110, y: 415, r: 22, color: '#f5f6fa', phase: 0.0, speed: 4.5 },
  { x: 165, y: 422, r: 18, color: '#dcdde1', phase: 1.2, speed: 5.0 },
  { x: 215, y: 410, r: 28, color: '#7f8fa6', phase: 2.4, speed: 3.2 },
  { x: 75,  y: 430, r: 20, color: '#fbc531', phase: 0.7, speed: 4.8 },
  { x: 265, y: 425, r: 16, color: '#00a8ff', phase: 3.1, speed: 5.5 },
  { x: 140, y: 438, r: 24, color: '#9c88ff', phase: 1.9, speed: 3.8 }
];

const enemies = [
  { x: 850, y: 415, r: 22, color: '#f5f6fa', phase: 0.5, speed: 4.5 },
  { x: 795, y: 422, r: 18, color: '#dcdde1', phase: 1.7, speed: 5.0 },
  { x: 740, y: 405, r: 34, color: '#718093', phase: 2.9, speed: 2.8 },
  { x: 885, y: 430, r: 20, color: '#e84118', phase: 1.1, speed: 4.8 },
  { x: 690, y: 426, r: 16, color: '#4cd137', phase: 3.5, speed: 5.4 },
  { x: 820, y: 438, r: 23, color: '#8c7ae6', phase: 2.2, speed: 4.0 }
];

// Overlay para elegir Chapters / Subchapters dentro del marco del juego
const skyOverlay = document.createElement('div');
skyOverlay.id = 'sky-mode-overlay';
skyOverlay.style.cssText = `
  position: absolute;
  inset: 0;
  display: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  z-index: 20;
  opacity: 0;
  transition: opacity 0.35s ease;
  pointer-events: none;
  font-family: system-ui, -apple-system, sans-serif;
`;
skyOverlay.innerHTML = `
  <h2 style="color:#fff;font-size:clamp(1.5rem,3.5vw,2.3rem);text-shadow:0 3px 12px rgba(10,30,60,0.6);margin:0;">
    Selecciona tu camino
  </h2>
  <div style="display:flex;flex-wrap:wrap;gap:14px;justify-content:center;padding:0 16px;">
    <button id="sky-btn-chapters" type="button" style="
      padding:16px 28px;border-radius:14px;border:2px solid rgba(255,255,255,0.8);
      background:rgba(15,35,68,0.82);color:#fff;font-size:1.15rem;font-weight:800;cursor:pointer;
      box-shadow:0 8px 20px rgba(0,0,0,0.3);
    ">Chapters</button>
    <button id="sky-btn-subchapters" type="button" style="
      padding:16px 28px;border-radius:14px;border:2px solid rgba(255,255,255,0.45);
      background:rgba(15,35,68,0.62);color:#fff;font-size:1.15rem;font-weight:800;cursor:pointer;
      box-shadow:0 8px 20px rgba(0,0,0,0.25);
    ">Subchapters</button>
  </div>
  <div id="sky-subchapter-msg" style="
    display:none;padding:10px 18px;border-radius:10px;
    background:rgba(15,23,42,0.9);border:1px solid #7dd3fc;color:#e0f2fe;
    font-weight:600;font-size:0.95rem;text-align:center;max-width:90%;
  ">Primero probemos que tal sale esto (ya vendrá pronto :3)</div>
  <button id="sky-btn-back" type="button" style="
    padding:8px 18px;border-radius:10px;border:1px solid rgba(255,255,255,0.6);
    background:rgba(15,23,42,0.65);color:#fff;font-weight:600;cursor:pointer;
  ">Volver</button>
`;
gameWrapper.appendChild(skyOverlay);

const btnChapters = document.getElementById('sky-btn-chapters');
const btnSubchapters = document.getElementById('sky-btn-subchapters');
const btnSkyBack = document.getElementById('sky-btn-back');
const subchapterMsg = document.getElementById('sky-subchapter-msg');
let subchapterMsgTimer = null;
let overlayHideTimeout = null;

function setSkyOverlayVisible(visible) {
  clearTimeout(overlayHideTimeout);

  if (visible) {
    skyOverlay.style.display = 'flex';
    requestAnimationFrame(() => {
      skyOverlay.style.opacity = '1';
      skyOverlay.style.pointerEvents = 'auto';
    });
  } else {
    skyOverlay.style.opacity = '0';
    skyOverlay.style.pointerEvents = 'none';
    subchapterMsg.style.display = 'none';
    overlayHideTimeout = setTimeout(() => {
      if (state !== 'SKY_SELECT') {
        skyOverlay.style.display = 'none';
      }
    }, 350);
  }
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function triggerMenuOstFadeIn() {
  if (!menuOst || ostStarted || ostFading) return;

  menuOst.volume = 0;
  ostFadeElapsed = 0;

  const playPromise = menuOst.play();

  if (playPromise && typeof playPromise.then === 'function') {
    playPromise
      .then(() => {
        menuOst.volume = 0;
        ostFadeElapsed = 0;
        ostStarted = true;
        ostFading = true;
        pendingOstPlay = false;
      })
      .catch(() => {
        pendingOstPlay = true;
      });
  } else {
    menuOst.volume = 0;
    ostStarted = true;
    ostFading = true;
  }
}

function updateOstFade(dt) {
  if (!menuOst || !ostFading) return;

  const safeDt = Math.min(dt, 0.1);
  ostFadeElapsed += safeDt;

  const progress = Math.min(ostFadeElapsed / TIMING.ostFadeDuration, 1);
  menuOst.volume = Math.max(0, Math.min(TIMING.targetVolume, progress * TIMING.targetVolume));

  if (progress >= 1) {
    menuOst.volume = TIMING.targetVolume;
    ostFading = false;
  }
}

function startSkyPanTo(targetLift) {
  skyStartLift = camera.skyLift;
  skyTargetLift = targetLift;
  skyAnimTime = 0;
  skyAnimating = true;
}

function openSkyTransition() {
  if (state !== 'MENU') return;
  if (btnPlay) btnPlay.blur();
  state = 'SKY_SELECT';
  startSkyPanTo(-canvas.height * 0.65);
  if (uiLayer) uiLayer.classList.remove('visible');
  setSkyOverlayVisible(true);
}

function closeSkyTransition() {
  if (state !== 'SKY_SELECT') return;
  state = 'MENU';
  startSkyPanTo(0);
  if (uiLayer) uiLayer.classList.add('visible');
  setSkyOverlayVisible(false);
}

function resetIntro() {
  state = 'INTRO';
  introTime = 0;
  skyAnimTime = 0;
  skyStartLift = 0;
  skyTargetLift = 0;
  skyAnimating = false;
  camera.zoom = 1.28;
  camera.offsetY = -25;
  camera.skyLift = 0;
  if (uiLayer) uiLayer.classList.remove('visible');
  setSkyOverlayVisible(false);

  if (menuOst) {
    menuOst.pause();
    menuOst.currentTime = 0;
    menuOst.volume = 0;
  }
  ostStarted = false;
  ostFading = false;
  ostFadeElapsed = 0;
  pendingOstPlay = false;
}

function update(dt) {
  globalTime += dt;

  if (state === 'INTRO') {
    introTime += dt;

    const t1End = TIMING.waitBeforePan;
    const t2End = t1End + TIMING.zoomInDuration;
    const t3End = t2End + TIMING.zoomOutDuration;

    if (introTime <= t1End) {
      camera.zoom = 1.28;
      camera.offsetY = -25;
    } else if (introTime <= t2End) {
      const p = easeInOutCubic((introTime - t1End) / TIMING.zoomInDuration);
      camera.zoom = 1.28 + (1.46 - 1.28) * p;
      camera.offsetY = -25 + (-40 - -25) * p;
    } else if (introTime <= t3End) {
      triggerMenuOstFadeIn();

      const p = easeInOutCubic((introTime - t2End) / TIMING.zoomOutDuration);
      camera.zoom = 1.46 + (1.0 - 1.46) * p;
      camera.offsetY = -40 + (0 - -40) * p;
    } else {
      triggerMenuOstFadeIn();
      camera.zoom = 1.0;
      camera.offsetY = 0;
      state = 'MENU';
      if (uiLayer) uiLayer.classList.add('visible');
    }
  }

  if (skyAnimating) {
    skyAnimTime = Math.min(skyAnimTime + dt, TIMING.skyPanDuration);
    const p = easeInOutCubic(skyAnimTime / TIMING.skyPanDuration);
    camera.skyLift = skyStartLift + (skyTargetLift - skyStartLift) * p;
    if (p >= 1) {
      camera.skyLift = skyTargetLift;
      skyAnimating = false;
    }
  }

  updateOstFade(dt);
}

function drawMeadowBackground() {
  const bgKey = resolveMenuBackgroundKey(sessionProgress.chapter, sessionProgress.stage);
  const hasImage = menuBgImage.complete && menuBgImage.naturalWidth > 0;

  // Extensión superior del cielo para cuando la cámara sube al elegir Chapters / Subchapters
  const skyGrad = ctx.createLinearGradient(0, -canvas.height * 1.5, 0, canvas.height);
  skyGrad.addColorStop(0, '#1b4f8c');
  skyGrad.addColorStop(0.45, '#5bb2eb');
  skyGrad.addColorStop(0.75, '#a3e4ff');
  skyGrad.addColorStop(1, '#dff9fb');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(-400, -canvas.height * 1.5 - 250, canvas.width + 800, canvas.height * 2.5 + 500);

  if (hasImage && (bgKey === 'initiation_meadows' || bgKey === 'initiation_woodhouse')) {
    ctx.drawImage(menuBgImage, -150, -150, canvas.width + 300, canvas.height + 300);

    // Suaviza el borde superior de la imagen hacia el cielo al levantar la cámara
    const fadeGrad = ctx.createLinearGradient(0, -150, 0, 90);
    fadeGrad.addColorStop(0, '#1b4f8c');
    fadeGrad.addColorStop(0.55, 'rgba(91, 178, 235, 0.65)');
    fadeGrad.addColorStop(1, 'rgba(91, 178, 235, 0)');
    ctx.fillStyle = fadeGrad;
    ctx.fillRect(-200, -canvas.height * 1.2, canvas.width + 400, canvas.height * 1.2 + 90);
    return;
  }

  ctx.fillStyle = '#26de81';
  ctx.fillRect(-150, 415, canvas.width + 300, 180);
}

function drawUnitCircle(unit, borderColor) {
  const bounce = Math.abs(Math.sin(globalTime * unit.speed + unit.phase)) * 6;
  const drawY = unit.y - bounce;

  ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
  ctx.beginPath();
  ctx.ellipse(unit.x, unit.y + unit.r - 2, unit.r * 0.85, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = unit.color;
  ctx.beginPath();
  ctx.arc(unit.x, drawY, unit.r, 0, Math.PI * 2);
  ctx.fill();

  ctx.lineWidth = 4.5;
  ctx.strokeStyle = borderColor;
  ctx.stroke();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.scale(camera.zoom, camera.zoom);
  ctx.translate(-canvas.width / 2, -canvas.height / 2 + camera.offsetY + camera.skyLift);

  drawMeadowBackground();

  [...allies].sort((a, b) => a.y - b.y).forEach((u) => drawUnitCircle(u, '#1e90ff'));
  [...enemies].sort((a, b) => a.y - b.y).forEach((u) => drawUnitCircle(u, '#ff4757'));

  ctx.restore();
}

function loop(timestamp) {
  if (!lastTimestamp) lastTimestamp = timestamp;
  const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.1);
  lastTimestamp = timestamp;

  update(dt);
  draw();

  requestAnimationFrame(loop);
}

function unlockPendingAudio() {
  if (pendingOstPlay) {
    triggerMenuOstFadeIn();
  }
}

function startGame() {
  if (state !== 'MENU') return;
  openSkyTransition();
}

if (btnPlay) {
  btnPlay.addEventListener('click', () => {
    unlockPendingAudio();
    startGame();
  });
}

btnChapters.addEventListener('click', () => {
  unlockPendingAudio();
  alert(`Chapters · Capítulo ${sessionProgress.chapter} - Etapa ${sessionProgress.stage}`);
});

btnSubchapters.addEventListener('click', () => {
  unlockPendingAudio();
  subchapterMsg.textContent = 'Primero probemos que tal sale esto (ya vendrá pronto :3)';
  subchapterMsg.style.display = 'block';
  clearTimeout(subchapterMsgTimer);
  subchapterMsgTimer = setTimeout(() => {
    subchapterMsg.style.display = 'none';
  }, 3200);
});

btnSkyBack.addEventListener('click', () => {
  unlockPendingAudio();
  closeSkyTransition();
});

window.addEventListener('pointerdown', unlockPendingAudio, { passive: true });

window.addEventListener('keydown', (e) => {
  unlockPendingAudio();

  const panStartTime = TIMING.waitBeforePan + TIMING.zoomInDuration;
  const fullIntroTime = panStartTime + TIMING.zoomOutDuration;

  if (e.code === 'Enter' || e.code === 'Space') {
    if (state === 'INTRO') {
      e.preventDefault();
      introTime = fullIntroTime;
    } else if (state === 'MENU') {
      e.preventDefault();
      startGame();
    }
  } else if (e.code === 'Escape' && state === 'SKY_SELECT') {
    e.preventDefault();
    closeSkyTransition();
  } else if (e.code === 'KeyR') {
    e.preventDefault();
    resetIntro();
  }
});

// Expone un helper opcional para probar cambios de etapa desde consola o al cerrar batalla
window.setLastBattleStage = setLastBattleStage;

requestAnimationFrame(loop);
