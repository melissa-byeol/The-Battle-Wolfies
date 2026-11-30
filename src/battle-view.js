const WolfiesBattleView = (() => {
  function createRenderer(canvas) {
    const ctx = canvas.getContext('2d');
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width === 0 || height === 0) return;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
    });
    observer.observe(canvas);

    return (battle) => {
      const { logicalWidth, laneY, allyBaseX, enemyBaseX } = battle;
      // La cámara transforma el dibujo. La simulación conserva sus coordenadas.
      const viewWidth = Math.min(logicalWidth, enemyBaseX - allyBaseX + 144);
      const scale = canvas.width / viewWidth;
      const viewHeight = canvas.height / scale;
      const left = (logicalWidth - viewWidth) / 2;
      const top = laneY - viewHeight * 0.72;

      ctx.setTransform(scale, 0, 0, scale, -left * scale, -top * scale);
      drawScenery(ctx, battle, top, top + viewHeight);
      drawBase(ctx, allyBaseX, laneY, '#214a36');
      drawBase(ctx, enemyBaseX, laneY, '#a04432');
      drawEffects(ctx, battle);
    };
  }

  const MEADOW = { sky: ['#9dc4bc', '#e7e8b6'], hill: '#8baa72', grass: '#648557', soil: '#3c6045' };
  const SUNSET = { sky: ['#a35c46', '#f1bf77'], hill: '#8c8054', grass: '#67653d', soil: '#503e2a' };
  const WOODHOUSE = { sky: ['#6e453d', '#d3a36b'], hill: '#704638', grass: '#9c613b', soil: '#694329' };

  function drawScenery(ctx, battle, top, bottom) {
    const { logicalWidth: width, laneY } = battle;
    const woodhouse = battle.stage.theme === 'initiation_woodhouse';
    const theme = woodhouse ? WOODHOUSE : battle.stage.theme === 'last_sunset' ? SUNSET : MEADOW;
    const sky = ctx.createLinearGradient(0, top, 0, laneY);
    sky.addColorStop(0, theme.sky[0]);
    sky.addColorStop(1, theme.sky[1]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, top, width, laneY - top);

    ctx.fillStyle = theme.hill;
    if (woodhouse) {
      ctx.fillRect(0, top + 12, width, 18);
      ctx.fillRect(width * 0.25, top + 30, 16, laneY - top - 30);
      ctx.fillRect(width * 0.75, top + 30, 16, laneY - top - 30);
    } else {
      ctx.beginPath();
      ctx.moveTo(0, laneY);
      ctx.quadraticCurveTo(width * 0.18, laneY - 130, width * 0.44, laneY - 39);
      ctx.quadraticCurveTo(width * 0.69, laneY - 172, width, laneY - 29);
      ctx.lineTo(width, laneY);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle = theme.soil;
    ctx.fillRect(0, laneY, width, bottom - laneY);
    ctx.fillStyle = theme.grass;
    ctx.fillRect(0, laneY, width, 17);
  }

  function drawBase(ctx, x, y, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x - 26, y - 82, 52, 82);
    for (const offset of [-31, -9, 13]) {
      ctx.fillRect(x + offset, y - 94, 18, 19);
    }
    ctx.fillStyle = '#e5bc62';
    ctx.fillRect(x - 8, y - 68, 16, 21);
    ctx.fillStyle = '#243128';
    ctx.fillRect(x - 9, y - 28, 18, 28);
  }

  function drawEffects(ctx, battle) {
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

    battle.allies.forEach((u) => drawUnit(ctx, u, true, battle.elapsed));
    battle.enemies.forEach((u) => drawUnit(ctx, u, false, battle.elapsed));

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

  function drawUnit(ctx, unit, isAlly, elapsed) {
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
      const stride = elapsed * Math.max(5, unit.speed * 0.9);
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
    ctx.fillStyle = isAlly ? '#356647' : '#a04432';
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

  return { createRenderer };
})();
