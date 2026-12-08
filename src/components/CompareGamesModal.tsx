import React from 'react';
import { X, Star, Trash2, Scale } from 'lucide-react';
import { Game } from '../types';
import { GameImage } from './GameImage';
import { verifyGameMedia } from '../utils/imageVerification';
import { sound } from '../utils/sound';

interface CompareGamesModalProps {
  isOpen: boolean;
  onClose: () => void;
  comparedGames: Game[];
  onRemoveGame: (game: Game) => void;
  onClearAll: () => void;
  onSelectGame: (game: Game) => void;
}

export const CompareGamesModal: React.FC<CompareGamesModalProps> = ({
  isOpen,
  onClose,
  comparedGames,
  onRemoveGame,
  onClearAll,
  onSelectGame,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#050508]/90 backdrop-blur-xl flex items-center justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-5xl bg-[#0B0912]/98 border border-[#38204F] rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 space-y-6 shadow-[0_0_60px_rgba(160,32,240,0.22)] animate-in zoom-in-95 duration-200 my-auto max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#38204F]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#100C18] border border-[#A020F0]/50 flex items-center justify-center shadow-[0_0_16px_rgba(160,32,240,0.25)]">
              <Scale className="w-4 h-4 sm:w-5 sm:h-5 text-[#00D69A]" />
            </div>
            <div>
              <h2 className="font-display font-black text-lg sm:text-xl text-white">Compare Games</h2>
              <span className="text-xs text-[#B8B4C2]">
                Compare specs, ratings, pricing, and platforms side-by-side
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {comparedGames.length > 0 && (
              <button
                onClick={() => {
                  sound.playClick();
                  onClearAll();
                }}
                className="px-3 py-1.5 rounded-xl bg-[#100C18] hover:bg-rose-950/50 text-[#B8B4C2] hover:text-rose-300 text-xs font-bold border border-[#38204F] cursor-pointer"
              >
                Clear All
              </button>
            )}
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="p-2 rounded-xl bg-[#100C18] hover:bg-[#1a112a] text-[#B8B4C2] hover:text-white border border-[#38204F] hover:border-[#A020F0] cursor-pointer"
              aria-label="Close compare"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Grid */}
        {comparedGames.length === 0 ? (
          <div className="text-center py-16 text-[#B8B4C2] space-y-2">
            <Scale className="w-12 h-12 mx-auto text-[#C45AFF]/45" />
            <p className="text-base font-bold text-white">No games selected for comparison</p>
            <p className="text-xs max-w-sm mx-auto text-[#B8B4C2]">
              Click the compare icon on any game card or details page to compare up to 4 titles.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {comparedGames.map((game) => {
              const media = verifyGameMedia(game);
              return (
                <div
                  key={media.gameId}
                  className="glass-panel rounded-2xl p-4 border border-[#38204F] hover:border-[#A020F0] flex flex-col justify-between space-y-4 relative group bg-[#100C18] transition-colors"
                >
                  <button
                    onClick={() => {
                      sound.playClick();
                      onRemoveGame(game);
                    }}
                    className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-[#050508]/85 hover:bg-rose-950/70 text-[#B8B4C2] hover:text-rose-300 transition-colors z-10 cursor-pointer border border-[#38204F]"
                    title="Remove from comparison"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>

                  <div className="space-y-3">
                    <div
                      onClick={() => {
                        sound.playGameSelect();
                        onSelectGame(game);
                        onClose();
                      }}
                      className="aspect-[16/10] rounded-xl overflow-hidden bg-[#050508] cursor-pointer border border-[#38204F]"
                    >
                      <GameImage
                        src={media.coverUrl}
                        alt={game.name}
                        gameName={game.name}
                        gameId={media.gameId}
                        category={game.category}
                        verificationStatus={media.status}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div>
                      <h3
                        onClick={() => {
                          sound.playGameSelect();
                          onSelectGame(game);
                          onClose();
                        }}
                        className="font-display font-black text-sm text-white hover:text-[#00D69A] cursor-pointer truncate"
                      >
                        {game.name}
                      </h3>
                      <span className="text-[11px] text-[#B8B4C2] truncate block">{game.developer}</span>
                    </div>

                    {/* Spec Comparisons */}
                    <div className="space-y-2 text-xs divide-y divide-[#38204F]/60 pt-1">
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[#B8B4C2]/80 text-[11px]">Rating</span>
                        <div className="flex items-center gap-1 text-[#00D69A] font-mono font-bold tabular-nums">
                          <Star className="w-3 h-3 fill-[#00D69A]" />
                          <span>{game.rating.toFixed(1)}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1.5">
                        <span className="text-[#B8B4C2]/80 text-[11px]">Price</span>
                        <span className="text-[#C45AFF] font-black">{game.pricing.price}</span>
                      </div>

                      <div className="flex items-center justify-between pt-1.5">
                        <span className="text-[#B8B4C2]/80 text-[11px]">Category</span>
                        <span className="text-[#00D69A] font-bold truncate max-w-[120px]">{game.category}</span>
                      </div>

                      <div className="flex items-center justify-between pt-1.5">
                        <span className="text-[#B8B4C2]/80 text-[11px]">Year</span>
                        <span className="text-white font-mono font-medium tabular-nums">
                          {game.releaseYear || 'N/A'}
                        </span>
                      </div>

                      <div className="pt-1.5">
                        <span className="text-[#B8B4C2]/80 text-[11px] block mb-1.5">Platforms</span>
                        <div className="flex flex-wrap gap-1">
                          {game.platforms.map((p) => (
                            <span
                              key={p}
                              className="text-[10px] bg-[#0B0912] px-1.5 py-0.5 rounded text-[#B8B4C2] border border-[#38204F]"
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      sound.playGameSelect();
                      onSelectGame(game);
                      onClose();
                    }}
                    className="w-full py-2 px-3 rounded-xl neon-glow-btn text-white text-xs font-black cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
