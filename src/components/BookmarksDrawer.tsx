import React from 'react';
import { X, Trash2, Bookmark, Gamepad2, Star } from 'lucide-react';
import { Game } from '../types';
import { GameImage } from './GameImage';
import { verifyGameMedia } from '../utils/imageVerification';
import { sound } from '../utils/sound';

interface BookmarksDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarkedGames: Game[];
  onRemoveBookmark: (game: Game) => void;
  onClearAll: () => void;
  onSelectGame: (game: Game) => void;
}

export const BookmarksDrawer: React.FC<BookmarksDrawerProps> = ({
  isOpen,
  onClose,
  bookmarkedGames,
  onRemoveBookmark,
  onClearAll,
  onSelectGame,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#050508]/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-[#0B0912]/98 border-l border-[#38204F] p-4 sm:p-6 flex flex-col justify-between shadow-[0_0_50px_rgba(160,32,240,0.2)] animate-in slide-in-from-right duration-300">
          <div>
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#38204F]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#100C18] border border-[#A020F0]/50 flex items-center justify-center shadow-[0_0_14px_rgba(160,32,240,0.25)]">
                  <Bookmark className="w-4 h-4 text-[#00D69A]" />
                </div>
                <div>
                  <h3 className="font-display font-black text-base sm:text-lg text-white leading-none">
                    Saved Games
                  </h3>
                  <span className="text-xs text-[#B8B4C2] font-mono tabular-nums">
                    {bookmarkedGames.length} {bookmarkedGames.length === 1 ? 'game' : 'games'} saved
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  sound.playClick();
                  onClose();
                }}
                className="p-2 rounded-xl bg-[#100C18] hover:bg-[#1a112a] text-[#B8B4C2] hover:text-white border border-[#38204F] hover:border-[#A020F0] transition-colors cursor-pointer"
                aria-label="Close bookmarks"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Games List */}
            <div className="mt-4 space-y-3 max-h-[calc(100vh-220px)] overflow-y-auto pr-1">
              {bookmarkedGames.length === 0 ? (
                <div className="text-center py-12 text-[#B8B4C2]">
                  <Gamepad2 className="w-12 h-12 mx-auto mb-3 opacity-40 text-[#C45AFF]" />
                  <p className="text-sm font-bold text-white">No saved games yet</p>
                  <p className="text-xs mt-1 text-[#B8B4C2]">
                    Bookmark games across GAMEHUB to access them quickly here.
                  </p>
                </div>
              ) : (
                bookmarkedGames.map((game) => {
                  const media = verifyGameMedia(game);
                  return (
                    <div
                      key={media.gameId}
                      onClick={() => {
                        sound.playGameSelect();
                        onSelectGame(game);
                        onClose();
                      }}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-[#100C18] hover:bg-[#171124] border border-[#38204F] hover:border-[#A020F0] cursor-pointer transition-all group"
                    >
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#050508] flex-shrink-0 border border-[#38204F]">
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

                      <div className="min-w-0 flex-1">
                        <h4 className="font-bold text-xs text-white group-hover:text-[#00D69A] truncate transition-colors">
                          {game.name}
                        </h4>
                        <div className="flex items-center gap-2 text-[10px] text-[#B8B4C2] mt-0.5">
                          <span className="text-[#00D69A] font-semibold">{game.category}</span>
                          <span>•</span>
                          <span className="text-[#C45AFF] font-bold">{game.pricing.price}</span>
                          <span>•</span>
                          <div className="flex items-center gap-0.5 text-[#00D69A] font-mono tabular-nums">
                            <Star className="w-2.5 h-2.5 fill-[#00D69A]" />
                            <span>{game.rating.toFixed(1)}</span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          sound.playClick();
                          onRemoveBookmark(game);
                        }}
                        className="p-1.5 text-[#B8B4C2] hover:text-rose-400 rounded-lg transition-colors flex-shrink-0 cursor-pointer"
                        title="Remove from saved"
                        aria-label={`Remove ${game.name} from saved`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Drawer Footer Actions */}
          {bookmarkedGames.length > 0 && (
            <div className="pt-4 border-t border-[#38204F]">
              <button
                onClick={() => {
                  sound.playClick();
                  onClearAll();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-[#100C18] hover:bg-rose-950/50 text-rose-300 border border-[#38204F] hover:border-rose-500/50 text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All Bookmarks</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
