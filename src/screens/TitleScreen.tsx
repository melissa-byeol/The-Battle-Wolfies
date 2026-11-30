import React from 'react';
import {
  Settings,
  Trophy,
  BookOpen,
  Volume2,
  VolumeX,
  ShoppingCart,
  Gift
} from 'lucide-react';
import type { ScreenId } from '../types/game';
import { WolfIllustration } from '../components/WolfIllustration';

interface TitleScreenProps {
  onNavigate: (screen: ScreenId, shopTab?: 'shop' | 'skins' | 'chests' | 'gems') => void;
  onOpenDaily: () => void;
  onOpenBestiary: () => void;
  onOpenSettings: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  canClaimDaily: boolean;
  clearedCount: number;
}

const FluffyCloud: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 180 70" className={className} aria-hidden="true">
    <ellipse cx="90" cy="48" rx="70" ry="16" fill="rgba(255,255,255,0.88)" />
    <circle cx="52" cy="40" r="22" fill="rgba(255,255,255,0.92)" />
    <circle cx="88" cy="28" r="27" fill="#ffffff" />
    <circle cx="125" cy="39" r="21" fill="rgba(255,255,255,0.92)" />
  </svg>
);

const DetailedPine: React.FC<{ x: number; y: number; scale?: number; dark?: boolean }> = ({
  x,
  y,
  scale = 1,
  dark = false
}) => {
  const c1 = dark ? '#0b3b1e' : '#14532d';
  const c2 = dark ? '#11522b' : '#166534';
  const c3 = dark ? '#166534' : '#15803d';
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x="-5" y="-18" width="10" height="22" fill="#451a03" />
      <polygon points="-32,-16 0,-60 32,-16" fill={c1} />
      <polygon points="-26,-40 0,-86 26,-40" fill={c2} />
      <polygon points="-19,-64 0,-108 19,-64" fill={c3} />
    </g>
  );
};

export const TitleScreen: React.FC<TitleScreenProps> = ({
  onNavigate,
  onOpenDaily,
  onOpenBestiary,
  onOpenSettings,
  audioEnabled,
  onToggleAudio,
  canClaimDaily,
  clearedCount
}) => {
  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#1655b8] via-[#4a97ef] to-[#fde68a]/40">
      {/* Iluminación cálida solar */}
      <div className="absolute -top-14 left-[26%] w-72 h-72 rounded-full bg-amber-200/45 blur-3xl pointer-events-none" />
      <div className="absolute top-[6%] left-[35%] w-24 h-24 rounded-full bg-yellow-100/80 blur-md pointer-events-none" />

      {/* Nubes esponjosas en movimiento */}
      <div className="absolute top-[6%] left-0 w-44 animate-cloud-slow pointer-events-none opacity-95" style={{ animationDelay: '-12s' }}>
        <FluffyCloud className="w-full h-auto drop-shadow-sm" />
      </div>
      <div className="absolute top-[16%] left-0 w-36 animate-cloud-med pointer-events-none opacity-85" style={{ animationDelay: '-26s' }}>
        <FluffyCloud className="w-full h-auto drop-shadow-sm" />
      </div>

      {/* Cordillera + Bosque de Pinos Detallados */}
      <svg
        viewBox="0 0 1200 340"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-[26%] w-full h-[44%] pointer-events-none"
      >
        <path
          d="M0,340 L0,185 L180,65 L370,175 L590,45 L820,165 L1030,60 L1200,150 L1200,340 Z"
          fill="#266452"
          opacity="0.55"
        />
        <path
          d="M0,340 L0,215 Q245,105 520,200 Q770,90 1030,190 L1200,170 L1200,340 Z"
          fill="#1b5e38"
          opacity="0.88"
        />
        <DetailedPine x={90} y={248} scale={0.9} dark />
        <DetailedPine x={155} y={242} scale={1.15} />
        <DetailedPine x={230} y={252} scale={0.85} dark />
        <DetailedPine x={465} y={245} scale={1.05} dark />
        <DetailedPine x={535} y={238} scale={1.25} />
        <DetailedPine x={605} y={250} scale={0.95} />
        <DetailedPine x={885} y={244} scale={1.1} dark />
        <DetailedPine x={965} y={235} scale={1.3} />
        <DetailedPine x={1055} y={248} scale={0.95} dark />
      </svg>

      {/* Pradera principal con estandarte de la manada */}
      <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-b from-[#259620] via-[#177013] to-[#0d470b] rounded-t-[50%_18%] border-t-4 border-[#134e10]" />

      {/* Estandarte de Garra de Lobo clavado en la colina */}
      <svg viewBox="0 0 80 140" className="hidden sm:block absolute left-[43%] bottom-[16%] w-16 h-28 pointer-events-none drop-shadow-lg z-10">
        <rect x="36" y="10" width="8" height="125" rx="3" fill="#5c3411" stroke="#281404" strokeWidth="2.5" />
        <path d="M14,22 L66,22 L66,84 L40,104 L14,84 Z" fill="#1d4ed8" stroke="#1e293b" strokeWidth="3" />
        <path d="M26,42 L32,68 M40,36 L40,72 M54,42 L48,68" stroke="#fde047" strokeWidth="4" strokeLinecap="round" />
      </svg>

      {/* Personajes heroicos a la izquierda */}
      <div className="absolute left-[1%] sm:left-[4%] bottom-[2%] flex items-end pointer-events-none">
        <div className="relative z-0 -mr-10 mb-6">
          <WolfIllustration
            unitId="lobito_obrero"
            skinId="classic"
            className="w-28 h-32 sm:w-40 sm:h-44 drop-shadow-[0_10px_14px_rgba(0,0,0,0.45)]"
          />
        </div>
        <div className="relative z-20 -mr-8 sm:-mr-12">
          <WolfIllustration
            unitId="lobito_espadachin"
            skinId="classic"
            className="w-44 h-48 sm:w-64 sm:h-68 drop-shadow-[0_14px_18px_rgba(0,0,0,0.55)]"
          />
        </div>
        <div className="relative z-10 mb-2">
          <WolfIllustration
            unitId="lobito_resortero"
            skinId="classic"
            className="w-36 h-40 sm:w-52 sm:h-56 drop-shadow-[0_12px_16px_rgba(0,0,0,0.5)]"
          />
        </div>
      </div>

      {/* Contenido derecho: Logo + Botones principales */}
      <div className="relative z-30 h-full flex flex-col justify-between items-end px-6 sm:px-12 py-5 sm:py-7">
        <div className="text-right mt-1 sm:mt-2">
          <div className="inline-flex flex-col items-center">
            <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-black tracking-wider text-white text-outline leading-none">
              THE BATTLE
              <span className="block text-amber-300 mt-1">WOLFIES</span>
            </h1>
            <p className="font-display text-xs sm:text-sm tracking-[0.38em] text-slate-950 font-black mt-1.5 bg-amber-300/95 px-3.5 py-0.5 rounded border-2 border-amber-900/70 shadow">
              INITIATION MEADOWS
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 w-48 sm:w-60 mr-2 sm:mr-8">
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="glossy-btn glossy-red rounded-xl py-2.5 sm:py-3.5 px-6 text-white font-display font-black text-2xl sm:text-3xl tracking-wider text-outline cursor-pointer hover:brightness-110"
          >
            JUGAR
          </button>

          <button
            type="button"
            onClick={() => onNavigate('camp')}
            className="glossy-btn glossy-blue rounded-xl py-2 sm:py-3 px-6 text-white font-display font-black text-lg sm:text-2xl tracking-wider text-outline cursor-pointer hover:brightness-110"
          >
            MANADA
          </button>
        </div>

        {/* Barra inferior: Ajustes (en lugar de joystick), Trofeos, Guía, Audio, Tienda, Diaria */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenSettings}
            title="Ajustes (Audio y Gráficos RTX)"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#3f7a1d] border-2 border-[#1b3b0a] shadow-lg flex items-center justify-center text-lime-200 hover:scale-105 transition cursor-pointer"
          >
            <Settings className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('map')}
            title={`Etapas completadas: ${clearedCount}/10`}
            className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#3f7a1d] border-2 border-[#1b3b0a] shadow-lg flex items-center justify-center text-amber-300 hover:scale-105 transition cursor-pointer"
          >
            <Trophy className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-amber-500 text-slate-950 text-[10px] font-black rounded-full px-1 border border-amber-900">
              {clearedCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenBestiary}
            title="Guía de Manada"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#3f7a1d] border-2 border-[#1b3b0a] shadow-lg flex items-center justify-center text-amber-200 hover:scale-105 transition cursor-pointer"
          >
            <BookOpen className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onToggleAudio}
            title={audioEnabled ? 'Silenciar música' : 'Activar música'}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#3f7a1d] border-2 border-[#1b3b0a] shadow-lg flex items-center justify-center text-amber-200 hover:scale-105 transition cursor-pointer"
          >
            {audioEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 text-red-300" />}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('shop', 'shop')}
            title="Tienda"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#3f7a1d] border-2 border-[#1b3b0a] shadow-lg flex items-center justify-center text-amber-300 hover:scale-105 transition cursor-pointer"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onOpenDaily}
            title="Recompensa Diaria"
            className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#3f7a1d] border-2 border-[#1b3b0a] shadow-lg flex items-center justify-center text-amber-300 hover:scale-105 transition cursor-pointer"
          >
            <Gift className="w-5 h-5" />
            {canClaimDaily && (
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-red-500 border border-white animate-ping" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
