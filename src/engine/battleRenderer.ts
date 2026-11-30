import type { GraphicsQuality } from '../types/game';
import { BATTLE_VIEW_WIDTH, type BattleState, type OreVein } from './types';
import { drawBattleWolf } from './wolfSpriteRenderer';

export function renderBattleCanvas(canvas: HTMLCanvasElement, state: BattleState): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  if (w === 0 || h === 0) return;

  const scale = w / BATTLE_VIEW_WIDTH;
  const viewHeight = h / scale;
  const left = state.cameraX;
  const top = state.laneY - viewHeight * 0.74;

  ctx.setTransform(scale, 0, 0, scale, -left * scale, -top * scale);

  const quality: GraphicsQuality = state.saveData.settings?.graphicsQuality ?? 'high';
  const isLow = quality === 'low';
  const isHighOrRtx = quality === 'high' || quality === 'rtx';
  const isRtx = quality === 'rtx';
  const theme = state.stage.theme ?? 'meadow';

  // 1. Cielo (diferencia drástica entre Baja, Media, Alta y Ultra RTX)
  if (isLow) {
    ctx.fillStyle = theme === 'last_sunset' ? '#9a3412' : theme === 'initiation_woodhouse' ? '#78350f' : '#3b82f6';
    ctx.fillRect(left - 20, top - 20, BATTLE_VIEW_WIDTH + 40, state.laneY - top + 25);
  } else {
    const skyGrad = ctx.createLinearGradient(0, top, 0, state.laneY);
    if (theme === 'last_sunset') {
      skyGrad.addColorStop(0, '#0a1229');
      skyGrad.addColorStop(0.48, '#7c2d12');
      skyGrad.addColorStop(1, '#fb923c');
    } else if (theme === 'initiation_woodhouse') {
      skyGrad.addColorStop(0, '#220f04');
      skyGrad.addColorStop(0.5, '#9a3412');
      skyGrad.addColorStop(1, '#fbbf24');
    } else {
      skyGrad.addColorStop(0, isRtx ? '#0f2862' : '#1e40af');
      skyGrad.addColorStop(0.55, isRtx ? '#4c1d95' : '#6366f1');
      skyGrad.addColorStop(1, isRtx ? '#f97316' : '#fb923c');
    }
    ctx.fillStyle = skyGrad;
    ctx.fillRect(left - 20, top - 20, BATTLE_VIEW_WIDTH + 40, state.laneY - top + 25);
  }

  // 2. Sol y Rayos Volumétricos (según calidad)
  const sunX = left + BATTLE_VIEW_WIDTH * 0.52;
  const sunY = state.laneY - 62;
  if (!isLow) {
    const glowR = isRtx ? 260 : isHighOrRtx ? 180 : 120;
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 20, sunX, sunY, glowR);
    sunGlow.addColorStop(0, 'rgba(255, 251, 204, 1)');
    sunGlow.addColorStop(0.4, isRtx ? 'rgba(253, 224, 71, 0.5)' : 'rgba(253, 224, 71, 0.25)');
    sunGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(sunX, sunY, glowR, 0, Math.PI * 2);
    ctx.fill();
  }

  if (isRtx) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let r = -3; r <= 3; r++) {
      ctx.fillStyle = 'rgba(254, 240, 138, 0.085)';
      ctx.beginPath();
      ctx.moveTo(sunX, sunY);
      ctx.lineTo(sunX + r * 130 - 42, state.laneY + 12);
      ctx.lineTo(sunX + r * 130 + 42, state.laneY + 12);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  ctx.fillStyle = '#fef9c3';
  ctx.beginPath();
  ctx.arc(sunX, sunY, isLow ? 54 : 74, 0, Math.PI * 2);
  ctx.fill();

  // 3. Nubes (Baja: sin nubes; Media: simples; Alta/RTX: esculpidas con luz y sombra)
  if (!isLow) {
    for (let i = 0; i < 6; i++) {
      const cx = ((i * 330 + state.elapsed * (8 + (i % 3) * 4)) % (state.logicalWidth + 260)) - 130;
      const cy = top + 38 + (i % 3) * 30;
      drawCloud(ctx, cx, cy, 0.8 + (i % 2) * 0.25, isHighOrRtx);
    }
  }

  // 4. Montañas y Cerros esculpidos con sombreado 3D
  drawSculptedMountains(ctx, state, theme, quality);

  // 5. Suelo con textura
  if (isLow) {
    ctx.fillStyle = theme === 'last_sunset' ? '#c2410c' : '#15803d';
    ctx.fillRect(left - 20, state.laneY - 4, BATTLE_VIEW_WIDTH + 40, viewHeight);
  } else {
    const grassGrad = ctx.createLinearGradient(0, state.laneY - 4, 0, state.laneY + 32);
    if (theme === 'last_sunset') {
      grassGrad.addColorStop(0, '#ea580c');
      grassGrad.addColorStop(0.5, '#c2410c');
      grassGrad.addColorStop(1, '#7c2d12');
    } else {
      grassGrad.addColorStop(0, '#22c55e');
      grassGrad.addColorStop(0.45, '#16a34a');
      grassGrad.addColorStop(1, '#14532d');
    }
    ctx.fillStyle = grassGrad;
    ctx.fillRect(left - 20, state.laneY - 4, BATTLE_VIEW_WIDTH + 40, viewHeight);
  }

  if (isHighOrRtx) {
    for (let x = 50; x < state.logicalWidth - 50; x += 62) {
      ctx.fillStyle = theme === 'last_sunset' ? '#fb923c' : '#4ade80';
      ctx.fillRect(x, state.laneY - 6, 3, 4);
      ctx.fillRect(x + 5, state.laneY - 9, 3, 7);
      if (x % 124 === 0) {
        ctx.fillStyle = '#64748b';
        ctx.beginPath();
        ctx.ellipse(x + 26, state.laneY + 5, 7, 3, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // 6. Vetas de oro
  for (const vein of state.oreVeins) {
    drawOreVein(ctx, vein, isRtx);
  }

  // 7. Fortalezas
  drawFortressBase(
    ctx,
    state.allyBaseX,
    state.laneY,
    true,
    state.allyBase.hp / state.allyBase.maxHp,
    state.saveData.shopUpgrades.ballistaTower,
    state.saveData.shopUpgrades.hammerTower,
    state.elapsed,
    quality
  );
  drawFortressBase(
    ctx,
    state.enemyBaseX,
    state.laneY,
    false,
    state.enemyBase.hp / state.enemyBase.maxHp,
    false,
    false,
    state.elapsed,
    quality
  );

  // 8. Trails
  for (const tr of state.dashTrails) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, tr.life / 0.35);
    ctx.strokeStyle = tr.color;
    ctx.lineWidth = 4;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(tr.x1, tr.y);
    ctx.lineTo(tr.x2, tr.y);
    ctx.stroke();
    ctx.restore();
  }

  // 9. Unidades (cada clase con su diseño y arma real)
  const howlActive = state.packHowlActiveTimer > 0;
  for (const u of state.allies) {
    drawBattleWolf(ctx, u, u.uid === state.controlledUnitUid, howlActive, sunX, quality);
  }
  for (const u of state.enemies) {
    drawBattleWolf(ctx, u, false, false, sunX, quality);
  }

  // Arcos de ataque
  for (const s of state.slashEffects) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, s.life / s.maxLife);
    ctx.strokeStyle = s.color;
    ctx.lineWidth = isRtx ? 5.5 : 4.2;
    ctx.beginPath();
    if (s.dir === 1) {
      ctx.arc(s.x, s.y, s.radius, -Math.PI * 0.45, Math.PI * 0.45);
    } else {
      ctx.arc(s.x, s.y, s.radius, Math.PI * 0.55, Math.PI * 1.45);
    }
    ctx.stroke();
    ctx.restore();
  }

  // Proyectiles
  for (const p of state.projectiles) {
    const arc = Math.sin(p.progress * Math.PI) * p.arcHeight;
    if (isRtx) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.4;
      ctx.beginPath();
      ctx.arc(p.x, p.y - arc, p.radius * 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y - arc, p.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }

  // Chispas
  for (const sp of state.sparks) {
    ctx.fillStyle = sp.color;
    ctx.fillRect(sp.x, sp.y, sp.size, sp.size);
  }

  // Textos flotantes
  for (const ft of state.floatingTexts) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, ft.life);
    ctx.font = 'bold 14px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#000';
    ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.restore();
  }
}

function drawSculptedMountains(
  ctx: CanvasRenderingContext2D,
  state: BattleState,
  theme: string,
  _quality: GraphicsQuality
) {
  const { logicalWidth, laneY } = state;

  // Capa 1: Cordillera alpina lejana (suave, azulada/violácea por perspectiva atmosférica)
  const farPeaks = [
    { x: 110, w: 340, h: 170 },
    { x: 430, w: 420, h: 205 },
    { x: 820, w: 360, h: 178 },
    { x: 1190, w: 430, h: 212 },
    { x: 1580, w: 350, h: 168 }
  ];

  for (const m of farPeaks) {
    ctx.fillStyle = theme === 'last_sunset' ? '#4a1d11' : '#23425c';
    ctx.beginPath();
    ctx.moveTo(m.x - m.w * 0.55, laneY);
    ctx.lineTo(m.x - m.w * 0.16, laneY - m.h * 0.72);
    ctx.lineTo(m.x, laneY - m.h);
    ctx.lineTo(m.x + m.w * 0.22, laneY - m.h * 0.65);
    ctx.lineTo(m.x + m.w * 0.55, laneY);
    ctx.closePath();
    ctx.fill();

    // Faceta iluminada por el sol
    ctx.fillStyle = theme === 'last_sunset' ? 'rgba(251, 146, 60, 0.22)' : 'rgba(148, 197, 235, 0.22)';
    ctx.beginPath();
    ctx.moveTo(m.x, laneY - m.h);
    ctx.lineTo(m.x - m.w * 0.16, laneY - m.h * 0.72);
    ctx.lineTo(m.x - m.w * 0.42, laneY - m.h * 0.22);
    ctx.lineTo(m.x - m.w * 0.08, laneY - m.h * 0.45);
    ctx.closePath();
    ctx.fill();

    // Cumbre nevada con borde dentado
    ctx.fillStyle = theme === 'last_sunset' ? 'rgba(254, 215, 170, 0.48)' : 'rgba(241, 245, 249, 0.55)';
    ctx.beginPath();
    ctx.moveTo(m.x, laneY - m.h);
    ctx.lineTo(m.x - 42, laneY - m.h + 44);
    ctx.lineTo(m.x - 18, laneY - m.h + 34);
    ctx.lineTo(m.x - 4, laneY - m.h + 46);
    ctx.lineTo(m.x + 16, laneY - m.h + 32);
    ctx.lineTo(m.x + 38, laneY - m.h + 45);
    ctx.closePath();
    ctx.fill();
  }

  // Neblina atmosférica en el valle entre montañas
  const mist = ctx.createLinearGradient(0, laneY - 125, 0, laneY);
  mist.addColorStop(0, 'rgba(255, 255, 255, 0)');
  mist.addColorStop(1, theme === 'last_sunset' ? 'rgba(251, 146, 60, 0.24)' : 'rgba(186, 230, 253, 0.22)');
  ctx.fillStyle = mist;
  ctx.fillRect(0, laneY - 125, logicalWidth, 125);

  // Capa 2: Cerros medios esculpidos con sombra y relieve
  const midGrad = ctx.createLinearGradient(0, laneY - 110, 0, laneY);
  if (theme === 'last_sunset') {
    midGrad.addColorStop(0, '#9a3412');
    midGrad.addColorStop(1, '#5c1d0c');
  } else {
    midGrad.addColorStop(0, '#1e6b43');
    midGrad.addColorStop(1, '#114228');
  }
  ctx.fillStyle = midGrad;
  ctx.beginPath();
  ctx.moveTo(0, laneY);
  ctx.bezierCurveTo(190, laneY - 102, 380, laneY - 22, 620, laneY - 84);
  ctx.bezierCurveTo(860, laneY - 126, 1080, laneY - 18, 1340, laneY - 92);
  ctx.bezierCurveTo(1540, laneY - 118, 1720, laneY - 28, logicalWidth + 120, laneY);
  ctx.closePath();
  ctx.fill();

  // Capa 3: Lomas frontales suaves + Pinos multicapa + Rocas
  ctx.fillStyle = theme === 'last_sunset' ? '#b45309' : '#15803d';
  ctx.beginPath();
  ctx.moveTo(0, laneY);
  ctx.quadraticCurveTo(210, laneY - 46, 440, laneY - 8);
  ctx.quadraticCurveTo(730, laneY - 56, 1010, laneY - 10);
  ctx.quadraticCurveTo(1280, laneY - 48, 1550, laneY - 8);
  ctx.quadraticCurveTo(1740, laneY - 36, logicalWidth + 100, laneY);
  ctx.closePath();
  ctx.fill();

  const treePositions = [255, 315, 485, 665, 715, 935, 1145, 1200, 1405, 1585];
  treePositions.forEach((tx, idx) => {
    if (tx > logicalWidth - 180) return;
    const s = 0.8 + (idx % 3) * 0.25;
    ctx.fillStyle = '#451a03';
    ctx.fillRect(tx + 12 * s, laneY - 12 * s, 6 * s, 12 * s);
    ctx.fillStyle = theme === 'last_sunset' ? '#451a03' : '#052e16';
    ctx.beginPath();
    ctx.moveTo(tx, laneY - 8 * s);
    ctx.lineTo(tx + 15 * s, laneY - 40 * s);
    ctx.lineTo(tx + 30 * s, laneY - 8 * s);
    ctx.fill();
    ctx.fillStyle = theme === 'last_sunset' ? '#7c2d12' : '#065f46';
    ctx.beginPath();
    ctx.moveTo(tx + 4 * s, laneY - 24 * s);
    ctx.lineTo(tx + 15 * s, laneY - 60 * s);
    ctx.lineTo(tx + 26 * s, laneY - 24 * s);
    ctx.fill();
  });
}

function drawCloud(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, detailed: boolean) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  if (detailed) {
    ctx.fillStyle = 'rgba(148, 163, 184, 0.36)';
    ctx.beginPath();
    ctx.ellipse(2, 16, 48, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    const grad = ctx.createLinearGradient(0, -28, 0, 16);
    grad.addColorStop(0, 'rgba(255, 252, 240, 0.9)');
    grad.addColorStop(1, 'rgba(226, 232, 240, 0.52)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(-34, 7, 15, 0, Math.PI * 2);
    ctx.arc(-14, -4, 20, 0, Math.PI * 2);
    ctx.arc(8, -10, 24, 0, Math.PI * 2);
    ctx.arc(30, -1, 18, 0, Math.PI * 2);
    ctx.arc(44, 8, 13, 0, Math.PI * 2);
    ctx.ellipse(5, 11, 46, 11, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
    ctx.beginPath();
    ctx.arc(-24, 6, 14, 0, Math.PI * 2);
    ctx.arc(0, -4, 20, 0, Math.PI * 2);
    ctx.arc(24, 5, 15, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawOreVein(ctx: CanvasRenderingContext2D, vein: OreVein, isRtx: boolean) {
  const { x, y, shimmerPhase, remainingGold, maxGold } = vein;
  ctx.save();
  ctx.fillStyle = '#475569';
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x - 19, y + 4);
  ctx.lineTo(x - 11, y - 10);
  ctx.lineTo(x + 12, y - 8);
  ctx.lineTo(x + 19, y + 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (remainingGold > 0) {
    if (isRtx) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(x, y - 12, 2, x, y - 12, 34);
      g.addColorStop(0, 'rgba(250, 204, 21, 0.36)');
      g.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y - 12, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const ratio = remainingGold / maxGold;
    const glow = 0.82 + Math.sin(shimmerPhase) * 0.18;
    ctx.fillStyle = `rgba(250, 204, 21, ${glow})`;
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.8;

    const h1 = 10 + 16 * ratio;
    const h2 = 8 + 12 * ratio;
    ctx.beginPath();
    ctx.moveTo(x - 9, y);
    ctx.lineTo(x - 4, y - h1);
    ctx.lineTo(x + 4, y - h1 * 0.85);
    ctx.lineTo(x + 6, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + 2, y);
    ctx.lineTo(x + 9, y - h2);
    ctx.lineTo(x + 14, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawFortressBase(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  isAlly: boolean,
  hpRatio: number,
  hasBallista: boolean,
  hasHammer: boolean,
  elapsed: number,
  quality: GraphicsQuality
) {
  const isRtx = quality === 'rtx';
  ctx.save();
  if (quality !== 'low') {
    ctx.fillStyle = isRtx ? 'rgba(0,0,0,0.44)' : 'rgba(0,0,0,0.26)';
    ctx.beginPath();
    ctx.ellipse(x + (isAlly ? -10 : 10), y + 4, 52, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const stoneGrad = ctx.createLinearGradient(x - 40, y - 100, x + 40, y);
  if (isAlly) {
    stoneGrad.addColorStop(0, '#64748b');
    stoneGrad.addColorStop(1, '#334155');
  } else {
    stoneGrad.addColorStop(0, '#581c2e');
    stoneGrad.addColorStop(1, '#2a0813');
  }
  ctx.fillStyle = stoneGrad;
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2.5;
  ctx.fillRect(x - 40, y - 100, 80, 104);
  ctx.strokeRect(x - 40, y - 100, 80, 104);

  ctx.fillStyle = isAlly ? '#78350f' : '#450a0a';
  ctx.fillRect(x - 42, y - 58, 84, 8);
  ctx.strokeRect(x - 42, y - 58, 84, 8);

  for (const offset of [-40, -13, 14]) {
    ctx.fillStyle = isAlly ? '#64748b' : '#581c2e';
    ctx.fillRect(x + offset, y - 116, 25, 16);
    ctx.strokeRect(x + offset, y - 116, 25, 16);
  }

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(x, y - 24, 16, Math.PI, 0);
  ctx.lineTo(x + 16, y + 4);
  ctx.lineTo(x - 16, y + 4);
  ctx.closePath();
  ctx.fill();

  const flicker = 3 + Math.sin(elapsed * 12) * 1.2;
  for (const tx of [x - 24, x + 24]) {
    if (isRtx) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const tg = ctx.createRadialGradient(tx, y - 34, 2, tx, y - 34, 26);
      tg.addColorStop(0, 'rgba(251, 146, 60, 0.5)');
      tg.addColorStop(1, 'rgba(251, 146, 60, 0)');
      ctx.fillStyle = tg;
      ctx.beginPath();
      ctx.arc(tx, y - 34, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.arc(tx, y - 34, flicker + 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(tx, y - 34, flicker, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = isAlly ? '#cbd5e1' : '#7f1d1d';
  ctx.beginPath();
  ctx.arc(x, y - 130, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x - 11, y - 139);
  ctx.lineTo(x - 6, y - 155);
  ctx.lineTo(x - 1, y - 142);
  ctx.moveTo(x + 1, y - 142);
  ctx.lineTo(x + 6, y - 155);
  ctx.lineTo(x + 11, y - 139);
  ctx.fill();
  ctx.stroke();

  if (isAlly) {
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(x - 8, y - 149);
    ctx.lineTo(x - 4, y - 161);
    ctx.lineTo(x, y - 152);
    ctx.lineTo(x + 4, y - 161);
    ctx.lineTo(x + 8, y - 149);
    ctx.fill();
  }

  if (hasBallista) {
    ctx.fillStyle = '#92400e';
    ctx.fillRect(x + 26, y - 112, 22, 8);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x + 42, y - 108, 9, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.stroke();
  }
  if (hasHammer) {
    ctx.fillStyle = '#ea580c';
    ctx.fillRect(x - 48, y - 104, 14, 22);
    ctx.strokeRect(x - 48, y - 104, 14, 22);
  }

  ctx.fillStyle = 'rgba(0,0,0,0.85)';
  ctx.fillRect(x - 40, y - 175, 80, 9);
  ctx.fillStyle = isAlly ? '#22c55e' : '#ef4444';
  ctx.fillRect(x - 39, y - 174, 78 * Math.max(0, hpRatio), 7);
  ctx.restore();
}
