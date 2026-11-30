import React from 'react';
import { WOLF_SKINS } from '../data/catalog';

interface WolfIllustrationProps {
  unitId: string;
  skinId?: string;
  className?: string;
  flip?: boolean;
  isBoss?: boolean;
  animate?: boolean;
}

const UNIT_BASE_PALETTE: Record<string, { fill: string; earInner: string; accent: string }> = {
  lobito: { fill: '#f8fafc', earInner: '#cbd5e1', accent: '#38bdf8' },
  lobito_obrero: { fill: '#fef3c7', earInner: '#fde68a', accent: '#f59e0b' },
  lobito_espadachin: { fill: '#f1f5f9', earInner: '#fda4af', accent: '#e11d48' },
  lobito_resortero: { fill: '#ecfeff', earInner: '#a5f3fc', accent: '#0284c7' },
  lobito_bateador: { fill: '#f0fdfa', earInner: '#99f6e4', accent: '#14b8a6' },
  lobito_vagabundo: { fill: '#e7e5e4', earInner: '#a8a29e', accent: '#78716c' },
  lobito_primitivo: { fill: '#e2e8d5', earInner: '#bef264', accent: '#65a30d' },
  lobita_daga_agil: { fill: '#ede9fe', earInner: '#c4b5fd', accent: '#7c3aed' },
  lobito_katana: { fill: '#fff1f2', earInner: '#fecdd3', accent: '#f43f5e' },
  lobito_dodgeball: { fill: '#fff1f2', earInner: '#fda4af', accent: '#fb7185' },
  lobo_alfa_guardian: { fill: '#e0f2fe', earInner: '#38bdf8', accent: '#0ea5e9' },
  steelfang: { fill: '#475569', earInner: '#94a3b8', accent: '#ef4444' }
};

export const WolfIllustration: React.FC<WolfIllustrationProps> = ({
  unitId,
  skinId = 'classic',
  className = 'w-16 h-20',
  flip = false,
  isBoss = false,
  animate = false
}) => {
  const skin = WOLF_SKINS.find((s) => s.id === skinId) ?? WOLF_SKINS[0];
  const base = UNIT_BASE_PALETTE[unitId] ?? UNIT_BASE_PALETTE.lobito;

  const bodyFill = isBoss
    ? '#475569'
    : skin.id === 'classic'
      ? base.fill
      : skin.color;
  const accent = isBoss ? '#ef4444' : skin.id === 'classic' ? base.accent : skin.accentColor;
  const outline = '#111827';
  const earInner = skin.id === 'classic' ? base.earInner : skin.accentColor;

  return (
    <svg
      viewBox="0 0 110 110"
      className={`${className} ${animate ? 'animate-[bounce_3.2s_ease-in-out_infinite]' : ''}`}
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}
      aria-hidden="true"
    >
      {/* Sombra en el suelo */}
      <ellipse cx="52" cy="100" rx="26" ry="5.5" fill="rgba(0,0,0,0.32)" />

      {/* Aura para skins especiales o jefe */}
      {(skin.id !== 'classic' || isBoss) && (
        <ellipse
          cx="52"
          cy="66"
          rx="32"
          ry="30"
          fill={accent}
          opacity="0.16"
        />
      )}

      {/* Cola esponjosa de lobo */}
      <path
        d="M27 78 Q8 72 10 54 Q20 56 29 66 Z"
        fill={bodyFill}
        stroke={outline}
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* Patitas traseras y delanteras */}
      <ellipse cx="38" cy="95" rx="7" ry="4.5" fill={bodyFill} stroke={outline} strokeWidth="3.5" />
      <ellipse cx="64" cy="95" rx="7" ry="4.5" fill={bodyFill} stroke={outline} strokeWidth="3.5" />

      {/* Orejas triangulares puntiagudas (estilo imagen original) */}
      <polygon
        points="32,40 39,14 49,38"
        fill={bodyFill}
        stroke={outline}
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      <polygon points="36,36 40,21 45,36" fill={earInner} opacity="0.75" />

      <polygon
        points="54,38 64,14 71,40"
        fill={bodyFill}
        stroke={outline}
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      <polygon points="58,36 63,21 67,36" fill={earInner} opacity="0.75" />

      {/* Cuerpo/Cabeza cuadrado-redondeado icónico de Battle Wolfies */}
      <rect
        x="24"
        y="36"
        width="56"
        height="57"
        rx="18"
        fill={bodyFill}
        stroke={outline}
        strokeWidth="4.5"
      />

      {/* Brillo superior y sombra inferior sutil para volumen */}
      <path
        d="M34 42 H70"
        stroke="rgba(255,255,255,0.65)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M29 79 Q52 90 75 79 L75 82 Q52 93 29 82 Z"
        fill="rgba(0,0,0,0.1)"
      />

      {/* Manchas si es Lobito Vagabundo */}
      {unitId === 'lobito_vagabundo' && (
        <>
          <circle cx="38" cy="54" r="5" fill="#78716c" opacity="0.65" />
          <circle cx="43" cy="76" r="4" fill="#78716c" opacity="0.65" />
        </>
      )}

      {/* Ojo icónico (punto oscuro o mirada intensa en guerreros/jefe) */}
      {isBoss ? (
        <g>
          <polygon points="56,56 72,51 69,62" fill="#ef4444" stroke={outline} strokeWidth="2" />
          <circle cx="65" cy="57" r="2" fill="#fef08a" />
        </g>
      ) : (
        <g>
          <circle cx="65" cy="58" r="5.2" fill={skin.id === 'vamp' ? '#f43f5e' : outline} />
          <circle cx="66.5" cy="56.5" r="1.6" fill="#ffffff" />
        </g>
      )}

      {/* Hocico / Naricita sutil */}
      <ellipse cx="76" cy="64" rx="2.6" ry="1.8" fill={outline} />

      {/* Mejilla o detalle de skin */}
      {skin.id === 'alpha_gold' && (
        <polygon
          points="38,34 44,23 52,32 60,23 66,34"
          fill="#facc15"
          stroke="#78350f"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      )}

      {/* Accesorios y Armas por Unidad */}
      {unitId === 'lobito_obrero' && (
        <g>
          {/* Casco amarillo de minero/obrero */}
          <path
            d="M27 42 Q52 24 77 42 Z"
            fill="#f59e0b"
            stroke={outline}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <rect x="24" y="40" width="56" height="6" rx="3" fill="#fbbf24" stroke={outline} strokeWidth="3" />
          {/* Pico minero */}
          <line x1="78" y1="78" x2="96" y2="42" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
          <path
            d="M84 40 Q97 34 103 49"
            stroke="#94a3b8"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      )}

      {(unitId === 'lobito_espadachin' || unitId === 'lobito_espadachin_dual') && (
        <g>
          {/* Cinta / Casco espartano */}
          <path d="M26 44 H78" stroke="#e11d48" strokeWidth="6" />
          <path d="M40 34 Q52 18 64 34" fill="#e11d48" stroke={outline} strokeWidth="3" />
          {/* Escudo */}
          <ellipse cx="28" cy="70" rx="11" ry="16" fill="#b91c1c" stroke="#facc15" strokeWidth="3.5" />
          <ellipse cx="28" cy="70" rx="5" ry="8" fill="none" stroke="#fef08a" strokeWidth="2" />
          {/* Espada brillante */}
          <line x1="78" y1="76" x2="98" y2="36" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
          <line x1="78" y1="76" x2="98" y2="36" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <line x1="74" y1="69" x2="84" y2="75" stroke="#facc15" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {unitId === 'lobito_resortero' && (
        <g>
          {/* Carcaj con flechas/pelotas */}
          <rect x="17" y="52" width="9" height="20" rx="3" fill="#92400e" stroke={outline} strokeWidth="2.5" />
          {/* Resortera / Arco azul */}
          <path d="M80 48 Q95 66 80 84" stroke="#0284c7" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <line x1="80" y1="48" x2="80" y2="84" stroke="#e2e8f0" strokeWidth="1.5" />
          <circle cx="88" cy="66" r="4" fill="#38bdf8" stroke={outline} strokeWidth="1.5" />
        </g>
      )}

      {unitId === 'lobito_bateador' && (
        <g>
          {/* Gorra teal */}
          <path d="M27 42 Q52 27 77 42 Z" fill="#14b8a6" stroke={outline} strokeWidth="3" />
          <line x1="65" y1="42" x2="86" y2="42" stroke={outline} strokeWidth="4" strokeLinecap="round" />
          {/* Bate */}
          <line x1="78" y1="78" x2="98" y2="38" stroke="#0d9488" strokeWidth="7" strokeLinecap="round" />
          <circle cx="97" cy="39" r="5" fill="#5eead4" stroke={outline} strokeWidth="2" />
        </g>
      )}

      {unitId === 'lobito_katana' && (
        <g>
          {/* Bandana ninja roja */}
          <path d="M25 46 H79" stroke="#f43f5e" strokeWidth="6" />
          <path d="M24 46 L10 40 L14 52 Z" fill="#f43f5e" stroke={outline} strokeWidth="2" />
          {/* Katana curva */}
          <path d="M77 78 Q92 56 102 28" stroke="#e2e8f0" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <line x1="73" y1="73" x2="82" y2="78" stroke="#facc15" strokeWidth="4" />
        </g>
      )}

      {unitId === 'lobita_daga_agil' && (
        <g>
          {/* Capucha violeta */}
          <path d="M25 44 Q52 28 79 44" fill="none" stroke="#7c3aed" strokeWidth="6" />
          {/* Dagas dobles */}
          <polygon points="78,70 98,58 86,76" fill="#c4b5fd" stroke={outline} strokeWidth="2" />
          <polygon points="24,74 6,62 16,80" fill="#c4b5fd" stroke={outline} strokeWidth="2" />
        </g>
      )}

      {unitId === 'lobito_primitivo' && (
        <g>
          {/* Cejas gruesas y garrote gigante */}
          <line x1="56" y1="49" x2="72" y2="53" stroke={outline} strokeWidth="4" strokeLinecap="round" />
          <line x1="78" y1="78" x2="98" y2="36" stroke="#78350f" strokeWidth="9" strokeLinecap="round" />
          <circle cx="98" cy="36" r="8" fill="#57534e" stroke={outline} strokeWidth="3" />
        </g>
      )}

      {unitId === 'lobito_dodgeball' && (
        <g>
          {/* Cinta deportiva */}
          <path d="M25 46 H79" stroke="#fb7185" strokeWidth="6" />
          {/* Balón rojo */}
          <circle cx="88" cy="68" r="11" fill="#fb7185" stroke={outline} strokeWidth="3" />
          <path d="M80 63 Q88 68 96 63" stroke="#fff1f2" strokeWidth="2" fill="none" />
        </g>
      )}

      {unitId === 'lobo_alfa_guardian' && (
        <g>
          {/* Corona / Cresta Lunar */}
          <path d="M32 37 Q52 20 72 37" fill="#0284c7" stroke={outline} strokeWidth="3.5" />
          <circle cx="52" cy="27" r="4.5" fill="#fde047" stroke={outline} strokeWidth="2" />
          {/* Martillo Lunar gigante */}
          <line x1="78" y1="80" x2="96" y2="34" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
          <rect x="82" y="24" width="24" height="14" rx="4" fill="#38bdf8" stroke={outline} strokeWidth="3" />
        </g>
      )}

      {unitId === 'steelfang' && (
        <g>
          {/* Corona de acero y púas */}
          <polygon
            points="32,36 40,16 52,30 64,16 72,36"
            fill="#facc15"
            stroke={outline}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Garras de acero triples */}
          <path d="M79 66 L101 56 M79 72 L103 68 M79 78 L99 79" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};
