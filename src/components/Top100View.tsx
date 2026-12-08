import React, { useState, useMemo } from 'react';
import {
  Trophy,
  Star,
  ExternalLink,
  Bookmark,
  Check,
  Search,
} from 'lucide-react';
import { gameDataLayer } from '../utils/gameDataLayer';
import { Game } from '../types';
import { GameImage } from './GameImage';
import { sound } from '../utils/sound';
import { getPrimaryStore } from '../utils/storeUrls';
import { verifyGameMedia } from '../utils/imageVerification';

interface Top100ViewProps {
  onSelectGame: (game: Game) => void;
  isBookmarked: (gameId: number | string) => boolean;
  onToggleBookmark: (game: Game) => void;
}

export const Top100View: React.FC<Top100ViewProps> = ({
  onSelectGame,
  isBookmarked,
  onToggleBookmark,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const sortedGames = useMemo(() => {
    return [...gameDataLayer.getAllGames()].sort((a, b) => {
      const aVer = a.imageVerificationStatus === 'Verified' ? 1 : 0;
      const bVer = b.imageVerificationStatus === 'Verified' ? 1 : 0;
      if (aVer !== bVer) return bVer - aVer;
      if (b.rating !== a.rating) return b.rating - a.rating;
      return (b.reviewCount ?? 0) - (a.reviewCount ?? 0);
    });
  }, []);

  const filteredLeaderboard = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return sortedGames.slice(0, 100);
    return sortedGames
      .filter((game) => {
        if (game._searchKey) return game._searchKey.includes(q);
        return game.name.toLowerCase().includes(q) || game.category.toLowerCase().includes(q);
      })
      .slice(0, 100);
  }, [sortedGames, searchQuery]);

  const getRankBadge = (rank: number) => {
    if (rank === 1) {
      return (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#00D69A] via-[#5CECC6] to-[#A020F0] text-[#050508] font-display font-black flex items-center justify-center text-xs sm:text-sm shadow-[0_0_16px_rgba(0,214,154,0.45)] flex-shrink-0 tabular-nums">
          #1
        </div>
      );
    }
    if (rank === 2) {
      return (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#C45AFF] to-[#A020F0] text-white font-display font-black flex items-center justify-center text-xs sm:text-sm flex-shrink-0 tabular-nums">
          #2
        </div>
      );
    }
    if (rank === 3) {
      return (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#100C18] border border-[#00D69A] text-[#00D69A] font-display font-black flex items-center justify-center text-xs sm:text-sm flex-shrink-0 tabular-nums">
          #3
        </div>
      );
    }
    return (
      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#050508] text-[#B8B4C2] font-bold flex items-center justify-center text-xs border border-[#38204F] flex-shrink-0 tabular-nums">
        #{rank}
      </div>
    );
  };

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[#00D69A] text-xs font-bold uppercase tracking-wider">
            <Trophy className="w-4 h-4 text-[#C45AFF]" />
            <span>GAMEHUB Hall of Fame</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            Top 100 <span className="text-gamehub-gradient">Leaderboard</span>
          </h2>
          <p className="text-[#B8B4C2] text-xs sm:text-sm max-w-2xl">
            Ranked by global player ratings and verified storefront presence.
          </p>
        </div>

        <div className="w-full md:w-72 relative">
          <Search className="w-4 h-4 text-[#C45AFF] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search leaderboard..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#0B0912] text-white placeholder-[#B8B4C2]/60 text-xs rounded-xl pl-10 pr-9 py-2.5 border border-[#A020F0]/55 focus:outline-none focus:border-[#00D69A] transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B8B4C2] hover:text-white cursor-pointer"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Top 3 Podium */}
      {!searchQuery && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {sortedGames.slice(0, 3).map((game, i) => {
            const rank = i + 1;
            const media = verifyGameMedia(game);
            return (
              <div
                key={game.id}
                onClick={() => {
                  sound.playGameSelect();
                  onSelectGame(game);
                }}
                className={`card-3d-wrapper relative rounded-2xl p-5 border cursor-pointer group overflow-hidden bg-[#100C18] ${
                  rank === 1 ? 'border-[#A020F0] shadow-[0_0_28px_rgba(160,32,240,0.28)]' : 'border-[#38204F]'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    {getRankBadge(rank)}
                    <span className="text-xs font-bold text-[#00D69A]">
                      {rank === 1 ? 'Champion' : rank === 2 ? 'Runner-Up' : '3rd Place'}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-[#C45AFF]">{game.category}</span>
                </div>

                <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden mb-3 bg-[#050508] border border-[#38204F]">
                  <GameImage
                    src={media.coverUrl}
                    alt={game.name}
                    gameName={game.name}
                    gameId={media.gameId}
                    category={game.category}
                    verificationStatus={media.status}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <h3 className="font-display font-extrabold text-lg text-white group-hover:text-[#00D69A] truncate transition-colors">
                  {game.name}
                </h3>

                <div className="flex items-center justify-between text-xs text-[#B8B4C2] mt-2 pt-2.5 border-t border-[#38204F]">
                  <span className="inline-flex items-center gap-1 text-amber-400 font-bold tabular-nums">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    {game.rating.toFixed(1)}
                  </span>
                  <span className="text-white font-semibold tabular-nums">{game.pricing.price}</span>
                  <span className="text-[11px] font-mono text-[#B8B4C2]">{media.gameId}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Ranked List */}
      {filteredLeaderboard.length === 0 ? (
        <div className="text-center py-16 glass-panel rounded-2xl space-y-3">
          <p className="text-sm text-[#B8B4C2]">No leaderboard matches for "{searchQuery}"</p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="px-4 py-2 rounded-xl neon-glow-btn text-white text-xs font-bold cursor-pointer"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredLeaderboard.map((game) => {
            const rank = sortedGames.findIndex((g) => g.id === game.id) + 1;
            const bookmarked = isBookmarked(game.id);
            const primaryStore = getPrimaryStore(game);
            const media = verifyGameMedia(game);

            return (
              <div
                key={game.id}
                className="group glass-panel glass-panel-hover rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#100C18]"
              >
                <div className="flex items-center gap-3.5 flex-1 min-w-0 w-full">
                  {getRankBadge(rank)}

                  <div
                    onClick={() => {
                      sound.playGameSelect();
                      onSelectGame(game);
                    }}
                    className="w-20 h-14 sm:w-24 sm:h-16 rounded-xl overflow-hidden bg-[#050508] flex-shrink-0 cursor-pointer border border-[#38204F]"
                  >
                    <GameImage
                      src={media.coverUrl}
                      alt={game.name}
                      gameName={game.name}
                      gameId={media.gameId}
                      category={game.category}
                      verificationStatus={media.status}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>

                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center gap-2 text-[11px] text-[#B8B4C2]">
                      <span className="text-[#00D69A] font-semibold">{game.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{media.gameId}</span>
                    </div>

                    <h3
                      onClick={() => {
                        sound.playGameSelect();
                        onSelectGame(game);
                      }}
                      className="font-display font-extrabold text-sm sm:text-base text-white hover:text-[#00D69A] cursor-pointer truncate transition-colors"
                    >
                      {game.name}
                    </h3>

                    <div className="flex items-center gap-2 text-xs text-[#B8B4C2] tabular-nums">
                      <span className="inline-flex items-center gap-1 text-amber-400 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        {game.rating.toFixed(1)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#C45AFF] font-semibold">{game.pricing.price}</span>
                      <span aria-hidden="true">·</span>
                      <span>{(game.reviewCount ?? 0).toLocaleString()} reviews</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      sound.playBookmark();
                      onToggleBookmark(game);
                    }}
                    className={`p-2 rounded-xl border text-xs transition-colors cursor-pointer ${
                      bookmarked
                        ? 'bg-[#00D69A]/15 border-[#00D69A] text-[#00D69A]'
                        : 'bg-[#050508] text-[#B8B4C2] hover:text-[#00D69A] border-[#38204F]'
                    }`}
                  >
                    {bookmarked ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                  </button>

                  <a
                    href={primaryStore.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sound.playClick()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl neon-glow-btn text-white text-xs font-extrabold whitespace-nowrap"
                    aria-label={`Get ${game.name} on ${primaryStore.name}`}
                  >
                    <span>Get</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
