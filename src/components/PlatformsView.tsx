import React from 'react';
import {
  Gamepad2,
  ChevronRight,
  Monitor,
  Smartphone,
  Apple,
} from 'lucide-react';
import { platforms } from '../data/platforms';
import { allGames } from '../data';
import { Platform, Game } from '../types';
import { GameImage } from './GameImage';
import { verifyGameMedia } from '../utils/imageVerification';
import { sound } from '../utils/sound';

interface PlatformsViewProps {
  onSelectPlatform: (platform: Platform) => void;
  onSelectGame: (game: Game) => void;
}

export const PlatformsView: React.FC<PlatformsViewProps> = ({
  onSelectPlatform,
  onSelectGame,
}) => {
  const getPlatformIcon = (id: string) => {
    switch (id) {
      case 'Android':
        return <Smartphone className="w-5 h-5 sm:w-6 sm:h-6 text-[#00D69A]" />;
      case 'iOS':
        return <Apple className="w-5 h-5 sm:w-6 sm:h-6 text-[#C45AFF]" />;
      case 'PC':
      case 'macOS':
      case 'Linux':
        return <Monitor className="w-5 h-5 sm:w-6 sm:h-6 text-[#00D69A]" />;
      default:
        return <Gamepad2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#C45AFF]" />;
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300 pb-8">
      {/* View Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-[#00D69A] text-xs font-black uppercase tracking-widest">
          <Gamepad2 className="w-4 h-4 text-[#C45AFF]" />
          <span>Devices &amp; Ecosystems</span>
        </div>
        <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight">
          Explore by{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C45AFF] via-[#A020F0] to-[#00D69A]">
            Platform
          </span>
        </h2>
        <p className="text-[#B8B4C2] text-xs sm:text-sm max-w-2xl">
          Browse verified GAMEHUB titles across Mobile (Android &amp; iOS), PC (Steam &amp; Epic), and Consoles (PlayStation, Xbox, Nintendo Switch).
        </p>
      </div>

      {/* Platforms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {platforms.map((plat) => {
          const gamesOnPlatform = (allGames || []).filter(
            (g) => Array.isArray(g.platforms) && g.platforms.includes(plat.id as Platform)
          );
          const verifiedFirst = [...gamesOnPlatform].sort(
            (a, b) =>
              (b.imageVerificationStatus === 'Verified' ? 1 : 0) -
              (a.imageVerificationStatus === 'Verified' ? 1 : 0)
          );
          const topGames = verifiedFirst.slice(0, 4);

          return (
            <div
              key={plat.id}
              className="glass-panel glass-panel-hover card-3d-hover border border-[#38204F] hover:border-[#A020F0] rounded-2xl sm:rounded-3xl p-5 sm:p-6 flex flex-col justify-between transition-all bg-[#100C18]/95"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#0B0912] border border-[#38204F] flex items-center justify-center">
                      {getPlatformIcon(plat.id)}
                    </div>
                    <div>
                      <h3 className="font-display font-black text-lg text-white">
                        {plat.name}
                      </h3>
                      <span className="text-xs text-[#00D69A] font-mono font-bold tabular-nums">
                        {(gamesOnPlatform?.length ?? 0).toLocaleString()} Games
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-[#B8B4C2] leading-relaxed mb-4">
                  {plat.description}
                </p>

                {/* Popular Games on Platform */}
                {topGames.length > 0 && (
                  <div className="space-y-2 mb-4">
                    <span className="text-[10px] text-[#B8B4C2]/80 uppercase font-bold tracking-wider block">
                      Top Rated on {plat.name}
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {topGames.map((g) => {
                        const media = verifyGameMedia(g);
                        return (
                          <div
                            key={media.gameId}
                            onClick={() => {
                              sound.playGameSelect();
                              onSelectGame(g);
                            }}
                            className="flex items-center gap-2 p-1.5 rounded-xl bg-[#0B0912] hover:bg-[#1a112a] border border-[#38204F] hover:border-[#A020F0]/60 cursor-pointer transition-colors"
                          >
                            <div className="w-7 h-7 rounded-lg bg-[#050508] overflow-hidden flex-shrink-0 border border-[#38204F]/60">
                              <GameImage
                                src={media.coverUrl}
                                alt={g.name}
                                gameName={g.name}
                                gameId={media.gameId}
                                category={g.category}
                                verificationStatus={media.status}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <span className="text-xs font-semibold text-white truncate">
                              {g.name}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => {
                  sound.playClick();
                  onSelectPlatform(plat.id as Platform);
                }}
                className="w-full py-2.5 px-4 rounded-xl neon-glow-btn text-white font-bold text-xs flex items-center justify-center gap-2 transition-all mt-2 cursor-pointer"
              >
                <span>Browse {plat.name} Games</span>
                <ChevronRight className="w-4 h-4 text-[#00D69A]" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
