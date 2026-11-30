import React, { useEffect, useState } from 'react';
import { RotateCw, Maximize2 } from 'lucide-react';

interface OrientationGuardProps {
  children: React.ReactNode;
}

export const OrientationGuard: React.FC<OrientationGuardProps> = ({ children }) => {
  const [isPortrait, setIsPortrait] = useState(false);

  useEffect(() => {
    const checkOrientation = () => {
      const portraitByMedia = window.matchMedia('(orientation: portrait)').matches;
      const portraitBySize = window.innerHeight > window.innerWidth;
      // En móviles/tablets (o ventanas verticales estrechas), bloqueamos vertical
      const isNarrowOrTouch =
        window.innerWidth <= 900 || 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsPortrait((portraitByMedia || portraitBySize) && isNarrowOrTouch);
    };

    checkOrientation();
    window.addEventListener('resize', checkOrientation);
    window.addEventListener('orientationchange', checkOrientation);
    return () => {
      window.removeEventListener('resize', checkOrientation);
      window.removeEventListener('orientationchange', checkOrientation);
    };
  }, []);

  const requestLandscapeFullscreen = async () => {
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }
      const orientation = screen.orientation as unknown as { lock?: (o: string) => Promise<void> };
      if (orientation && typeof orientation.lock === 'function') {
        await orientation.lock('landscape');
      }
    } catch {
      // Algunos navegadores iOS no permiten lock programático; el usuario debe girar el teléfono
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      {children}

      {isPortrait && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#0b1628] via-[#152842] to-[#1a3319]"
          role="dialog"
          aria-modal="true"
          aria-label="Modo horizontal requerido"
        >
          <div className="wood-panel rounded-2xl p-6 max-w-sm w-full flex flex-col items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center animate-pulse">
              <RotateCw className="w-10 h-10 text-amber-300 animate-spin" style={{ animationDuration: '3.5s' }} />
            </div>

            <h2 className="font-display text-2xl font-black text-amber-300 text-outline tracking-wide">
              Gira tu celular
            </h2>



            <button
              type="button"
              onClick={requestLandscapeFullscreen}
              className="glossy-btn glossy-green rounded-xl px-5 py-2.5 text-white font-bold text-sm flex items-center gap-2 cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
              Pantalla completa horizontal
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
