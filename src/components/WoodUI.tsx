import React from 'react';
import { ChevronLeft, X } from 'lucide-react';

export const WoodBackButton: React.FC<{ onClick: () => void; label?: string }> = ({
  onClick,
  label = 'Volver'
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className="wood-panel relative rounded-lg px-3 py-1.5 flex items-center justify-center cursor-pointer hover:brightness-110 active:translate-y-0.5 transition"
  >
    {/* Cadenas colgantes */}
    <span className="absolute -top-3 left-3 w-1 h-3 bg-zinc-400 border border-zinc-700 rounded-full" />
    <span className="absolute -top-3 right-3 w-1 h-3 bg-zinc-400 border border-zinc-700 rounded-full" />
    <span className="w-8 h-7 rounded bg-gradient-to-b from-slate-600 to-slate-800 border-2 border-slate-950 flex items-center justify-center shadow-inner">
      <ChevronLeft className="w-5 h-5 text-white" />
    </span>
  </button>
);

export const WoodSign: React.FC<{
  title: string;
  className?: string;
}> = ({ title, className = '' }) => (
  <div
    className={`wood-panel relative px-6 py-1.5 rounded-md flex items-center justify-center ${className}`}
  >
    <span className="absolute -top-3 left-4 w-1.5 h-3.5 bg-zinc-400 border border-zinc-800 rounded-full" />
    <span className="absolute -top-3 right-4 w-1.5 h-3.5 bg-zinc-400 border border-zinc-800 rounded-full" />
    <span className="font-display font-black tracking-wider text-amber-200 text-outline text-xl sm:text-2xl uppercase">
      {title}
    </span>
  </div>
);

export const CurrencyBadge: React.FC<{
  wolfichas: number;
  wolfilletes: number;
  normalWhistles?: number;
  compact?: boolean;
}> = ({ wolfichas, wolfilletes, normalWhistles, compact = false }) => (
  <div className="wood-panel relative rounded-lg px-3 py-1.5 flex items-center gap-3">
    <span className="absolute -top-3 left-3 w-1 h-3 bg-zinc-400 border border-zinc-800 rounded-full" />
    <span className="absolute -top-3 right-3 w-1 h-3 bg-zinc-400 border border-zinc-800 rounded-full" />

    <div className="flex items-center gap-1.5" title="Wolfichas">
      <span className="w-5 h-5 rounded-full bg-gradient-to-b from-yellow-300 to-amber-600 border-2 border-amber-950 flex items-center justify-center text-[10px] font-black text-amber-950 shadow">
        ¢
      </span>
      <span className="font-bold text-amber-100 text-outline-sm text-xs sm:text-sm tabular-nums">
        {wolfichas.toLocaleString()}
      </span>
    </div>

    <div className="flex items-center gap-1.5" title="Wolfilletes">
      <span className="w-5 h-5 rounded-md bg-gradient-to-b from-fuchsia-400 to-purple-700 border-2 border-purple-950 flex items-center justify-center text-[10px] font-black text-white shadow">
        ◆
      </span>
      <span className="font-bold text-fuchsia-200 text-outline-sm text-xs sm:text-sm tabular-nums">
        {wolfilletes.toLocaleString()}
      </span>
    </div>

    {typeof normalWhistles === 'number' && !compact && (
      <div className="flex items-center gap-1.5" title="Silbatos">
        <span className="w-5 h-5 rounded-md bg-gradient-to-b from-emerald-400 to-green-700 border-2 border-green-950 flex items-center justify-center text-[10px] font-black text-white shadow">
          ♪
        </span>
        <span className="font-bold text-emerald-200 text-outline-sm text-xs sm:text-sm tabular-nums">
          {normalWhistles}
        </span>
      </div>
    )}
  </div>
);

export const WoodModal: React.FC<{
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}> = ({ open, title, onClose, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-40 bg-black/70 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="wood-panel-dark rounded-xl max-w-lg w-full p-4 sm:p-5 relative animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between gap-2 pb-2 mb-3 border-b-2 border-amber-900/70">
          <h3 className="font-display text-lg sm:text-xl font-black text-amber-300 text-outline-sm">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="glossy-btn glossy-red rounded-lg p-1 text-white cursor-pointer"
            aria-label="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="text-amber-50 text-sm max-h-[65vh] overflow-y-auto pr-1">{children}</div>
      </div>
    </div>
  );
};
