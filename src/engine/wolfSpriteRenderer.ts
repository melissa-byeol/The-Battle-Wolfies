import type { GraphicsQuality } from '../types/game';
import type { BattleUnit } from './types';

export function drawBattleWolf(
  ctx: CanvasRenderingContext2D,
  u: BattleUnit,
  isControlled: boolean,
  howlActive: boolean,
  sunX: number,
  quality: GraphicsQuality
): void {
  if (u.isStructure) {
    ctx.fillStyle = '#64748b';
    ctx.fillRect(u.x - 11, u.y - 44, 22, 44);
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.strokeRect(u.x - 11, u.y - 44, 22, 44);
    return;
  }

  const isRtx = quality === 'rtx';
  const showShadow = quality !== 'low';

  ctx.save();
  ctx.translate(u.x, u.y);

  // Sombra proyectada direccional (RTX proyecta lejos del sol; Baja sin sombra)
  if (showShadow) {
    const shadowOffset = isRtx ? Math.max(-12, Math.min(12, (u.x - sunX) * 0.018)) : 0;
    ctx.fillStyle = isRtx ? 'rgba(0,0,0,0.42)' : 'rgba(0,0,0,0.26)';
    ctx.beginPath();
    ctx.ellipse(shadowOffset, 3, 15 * u.scale, 4 * u.scale, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  if (isControlled) {
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(0, 3, 18 * u.scale, 5.5, 0, 0, Math.PI * 2);
    ctx.stroke();
  } else if (howlActive && u.faction === 'ALLY') {
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(0, 3, 17 * u.scale, 5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  const hop = Math.abs(Math.sin(u.walkPhase)) * 3;
  ctx.translate(0, -hop);
  ctx.scale(u.facing * u.scale, u.scale);

  const isEnemy = u.faction === 'ENEMY';
  const outline = isEnemy ? '#450a0a' : '#111827';
  const fill = u.hitFlash > 0 ? '#ffffff' : u.color;

  // Cola
  ctx.fillStyle = fill;
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-11, -10);
  ctx.quadraticCurveTo(-22, -16, -20, -24);
  ctx.quadraticCurveTo(-14, -20, -11, -15);
  ctx.fill();
  ctx.stroke();

  // Orejas triangulares icónicas
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(-9, -28);
  ctx.lineTo(-5, -41);
  ctx.lineTo(0, -29);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(1, -29);
  ctx.lineTo(6, -41);
  ctx.lineTo(10, -28);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cuerpo cuadrado-redondeado icónico
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(-13, -30, 26, 28, 9);
  ctx.fill();
  ctx.stroke();

  // Luz de borde especular en Ultra RTX
  if (isRtx) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-8, -28);
    ctx.lineTo(8, -28);
    ctx.stroke();
  }

  // Cascos / Capuchas / Accesorios únicos por clase
  drawUnitHeadgear(ctx, u, outline);

  // Ojos: Enemigos con mirada feroz inclinada; Aliados con punto amigable
  if (isEnemy) {
    ctx.fillStyle = u.id === 'lobo_chaman_oscuro' ? '#e879f9' : '#fef08a';
    ctx.beginPath();
    ctx.moveTo(2, -21);
    ctx.lineTo(10, -17);
    ctx.lineTo(3, -15);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(1, -23);
    ctx.lineTo(11, -19);
    ctx.stroke();
  } else {
    ctx.fillStyle = outline;
    ctx.beginPath();
    ctx.arc(6, -18, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Armas animadas únicas por clase
  const swing = u.attackAnim > 0 ? 0.85 : 0;
  ctx.save();
  ctx.translate(10, -14);
  ctx.rotate(swing);
  drawUnitWeapon(ctx, u, outline);
  ctx.restore();

  // Pepita de oro en espalda del minero
  if (u.carryingGold > 0) {
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(-8, -22, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }

  ctx.restore();

  // Barra de vida
  const pct = Math.max(0, u.hp / u.maxHp);
  if (pct < 1 || u.isBoss) {
    const bw = u.isBoss ? 52 : 28;
    const by = u.y - 49 * u.scale;
    ctx.fillStyle = 'rgba(0,0,0,0.8)';
    ctx.fillRect(u.x - bw / 2, by, bw, 4.5);
    ctx.fillStyle = isEnemy ? '#ef4444' : '#22c55e';
    ctx.fillRect(u.x - bw / 2, by, bw * pct, 4.5);
  }
}

function drawUnitHeadgear(ctx: CanvasRenderingContext2D, u: BattleUnit, outline: string) {
  if (u.id === 'lobito_obrero') {
    ctx.fillStyle = '#f59e0b';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -27, 12, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
  } else if (u.id === 'lobito_espadachin' || u.id === 'lobito_espadachin_dual') {
    // Cresta espartana + escudo frontal
    ctx.fillStyle = '#e11d48';
    ctx.beginPath();
    ctx.arc(0, -30, 8, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#b91c1c';
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(-6, -13, 5, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (u.id === 'lobito_katana' || u.id === 'kitsunito_ninja') {
    // Bandana ninja con cinta ondeando
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(-13, -27, 26, 4);
    ctx.beginPath();
    ctx.moveTo(-13, -25);
    ctx.lineTo(-22, -29);
    ctx.lineTo(-20, -22);
    ctx.fill();
  } else if (u.id === 'lobita_daga_agil') {
    ctx.fillStyle = '#7c3aed';
    ctx.beginPath();
    ctx.arc(0, -26, 13, Math.PI, 0);
    ctx.fill();
  } else if (u.id === 'lobito_bateador') {
    ctx.fillStyle = '#14b8a6';
    ctx.beginPath();
    ctx.arc(0, -27, 12, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(2, -29, 13, 3);
  } else if (u.id === 'lobo_alfa_guardian') {
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.arc(0, -28, 12, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(2, -32, 3.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (u.id === 'lobo_berserker') {
    // Casco de hierro con cuernos
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.arc(0, -28, 13, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-10, -32);
    ctx.lineTo(-17, -42);
    ctx.moveTo(10, -32);
    ctx.lineTo(17, -42);
    ctx.stroke();
  } else if (u.id === 'lobo_chaman_oscuro') {
    ctx.fillStyle = '#3b0764';
    ctx.beginPath();
    ctx.moveTo(-14, -24);
    ctx.lineTo(0, -45);
    ctx.lineTo(14, -24);
    ctx.closePath();
    ctx.fill();
  } else if (u.id === 'cachorrito_explosivo') {
    // Bomba con mecha brillante en la espalda
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(-6, -24, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fb923c';
    ctx.beginPath();
    ctx.arc(-6, -34, 3.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (u.id === 'steelfang') {
    // Corona dorada de púas de Steelfang
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-9, -31);
    ctx.lineTo(-6, -42);
    ctx.lineTo(0, -34);
    ctx.lineTo(6, -42);
    ctx.lineTo(9, -31);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

function drawUnitWeapon(ctx: CanvasRenderingContext2D, u: BattleUnit, outline: string) {
  if (u.id === 'lobito_obrero') {
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.lineTo(11, -13);
    ctx.stroke();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(10, -12, 7, -Math.PI * 0.85, Math.PI * 0.15);
    ctx.stroke();
  } else if (u.id === 'lobito_espadachin' || u.id === 'lobito_espadachin_dual') {
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.lineTo(14, -15);
    ctx.stroke();
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-2, -1);
    ctx.lineTo(6, 3);
    ctx.stroke();
  } else if (u.id === 'lobito_resortero') {
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(4, -4, 9, -Math.PI * 0.45, Math.PI * 0.45);
    ctx.stroke();
  } else if (u.id === 'lobito_bateador') {
    ctx.strokeStyle = '#14b8a6';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.lineTo(14, -14);
    ctx.stroke();
  } else if (u.id === 'lobito_katana') {
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.quadraticCurveTo(10, -6, 17, -18);
    ctx.stroke();
  } else if (u.id === 'lobita_daga_agil') {
    ctx.fillStyle = '#c4b5fd';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(13, -7);
    ctx.lineTo(6, 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (u.id === 'lobito_primitivo') {
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.lineTo(12, -14);
    ctx.stroke();
    ctx.fillStyle = '#57534e';
    ctx.beginPath();
    ctx.arc(13, -15, 5.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (u.id === 'lobito_dodgeball') {
    ctx.fillStyle = '#fb7185';
    ctx.strokeStyle = '#fff1f2';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(8, -4, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (u.id === 'lobo_alfa_guardian') {
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.lineTo(14, -14);
    ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2;
    ctx.fillRect(6, -22, 16, 10);
    ctx.strokeRect(6, -22, 16, 10);
  } else if (u.id === 'lobo_berserker') {
    // Hacha doble gigante
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.lineTo(14, -16);
    ctx.stroke();
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.arc(14, -16, 8, -Math.PI * 0.7, Math.PI * 0.7);
    ctx.fill();
  } else if (u.id === 'lobo_chaman_oscuro') {
    ctx.strokeStyle = '#581c87';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(2, 4);
    ctx.lineTo(8, -18);
    ctx.stroke();
    ctx.fillStyle = '#c084fc';
    ctx.beginPath();
    ctx.arc(8, -20, 5, 0, Math.PI * 2);
    ctx.fill();
  } else if (u.id === 'steelfang') {
    // Triple garra de acero
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.lineTo(15, -10);
    ctx.moveTo(0, 0);
    ctx.lineTo(17, -4);
    ctx.moveTo(0, 4);
    ctx.lineTo(14, 2);
    ctx.stroke();
  } else {
    ctx.strokeStyle = u.accentColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(10, -8);
    ctx.stroke();
  }
}
