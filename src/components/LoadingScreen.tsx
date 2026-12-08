import React from 'react';
import { GameHubLogo } from './GameHubLogo';

interface LoadingScreenProps {
  visible: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ visible }) => {
  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#050508] flex flex-col items-center justify-center p-6 select-none transition-opacity duration-500"
      role="status"
      aria-label="Loading GAMEHUB"
    >
      {/* Neon Purple & Emerald Ambient Glow */}
      <div className="absolute w-80 h-80 rounded-full bg-[#A020F0]/22 blur-[110px] pointer-events-none animate-pulse-glow" />
      <div className="absolute w-64 h-64 rounded-full bg-[#00D69A]/16 blur-[90px] pointer-events-none" />

      <div className="relative flex flex-col items-center gap-5 z-10">
        <GameHubLogo variant="icon" size="xl" />

        <div className="text-center space-y-1.5">
          <h1 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-white">
            GAME<span className="text-gamehub-gradient">HUB</span>
          </h1>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B8B4C2]">
            Verified Gaming Marketplace
          </p>
        </div>

        <div className="w-52 h-1.5 rounded-full bg-[#100C18] border border-[#38204F] overflow-hidden">
          <div className="h-full w-full bg-gradient-to-r from-[#00D69A] via-[#C45AFF] to-[#A020F0] animate-pulse" />
        </div>
      </div>
    </div>
  );
};
