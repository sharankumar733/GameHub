import React, { useState, memo, useMemo } from 'react';
import {
  Star,
  ExternalLink,
  Bookmark,
  Check,
  Scale,
  Info,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react';
import { Game } from '../types';
import { GameImage } from './GameImage';
import { sound } from '../utils/sound';
import { getGameStoreOptions, getPrimaryStore } from '../utils/storeUrls';
import { verifyGameMedia } from '../utils/imageVerification';

interface GameCardProps {
  game: Game;
  onSelectGame: (game: Game) => void;
  isBookmarked?: boolean;
  onToggleBookmark?: (game: Game) => void;
  isCompared?: boolean;
  onToggleCompare?: (game: Game) => void;
  viewMode?: 'grid' | 'list' | 'compact';
}

export const GameCard: React.FC<GameCardProps> = memo(({
  game,
  onSelectGame,
  isBookmarked = false,
  onToggleBookmark,
  isCompared = false,
  onToggleCompare,
  viewMode = 'grid',
}) => {
  const [storeMenuOpen, setStoreMenuOpen] = useState(false);
  const media = useMemo(() => verifyGameMedia(game), [game]);

  const handleSelect = () => {
    sound.playGameSelect();
    onSelectGame(game);
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    sound.playBookmark();
    if (onToggleBookmark) onToggleBookmark(game);
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.stopPropagation();
    sound.playClick();
    if (onToggleCompare) onToggleCompare(game);
  };

  const primaryStore = getPrimaryStore(game);
  const availableStores = getGameStoreOptions(game);

  // LIST VIEW
  if (viewMode === 'list') {
    return (
      <article className="group glass-panel glass-panel-hover rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#100C18]">
        <div className="flex items-center gap-4 min-w-0 flex-1 w-full">
          <div
            onClick={handleSelect}
            className="w-24 h-16 sm:w-28 sm:h-[72px] rounded-xl overflow-hidden bg-[#050508] flex-shrink-0 cursor-pointer border border-[#38204F] group-hover:border-[#C45AFF]/70 transition-colors"
          >
            <GameImage
              src={media.coverUrl}
              alt={`${game.name} official artwork`}
              gameName={game.name}
              gameId={media.gameId}
              category={game.category}
              verificationStatus={media.status}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium text-[#B8B4C2]">
              <span className="text-[#00D69A] font-semibold">{game.category}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#C45AFF] font-bold tabular-nums">{game.pricing.price}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[10px]">{media.gameId}</span>
            </div>

            <h3
              onClick={handleSelect}
              className="font-display font-extrabold text-base sm:text-lg text-white group-hover:text-[#00D69A] cursor-pointer truncate tracking-tight transition-colors"
            >
              {game.name}
            </h3>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#B8B4C2]">
              <span className="inline-flex items-center gap-1 text-amber-400 font-bold tabular-nums">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                {game.rating.toFixed(1)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate max-w-[160px] text-white/90">{game.developer}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{game.platforms.slice(0, 3).join(', ')}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center flex-shrink-0">
          {onToggleCompare && (
            <button
              type="button"
              onClick={handleCompare}
              className={`p-2.5 rounded-xl border text-xs transition-colors cursor-pointer ${
                isCompared
                  ? 'bg-[#A020F0] text-white border-[#C45AFF] shadow-[0_0_12px_rgba(160,32,240,0.45)]'
                  : 'bg-[#050508] text-[#B8B4C2] hover:text-white border-[#38204F] hover:border-[#A020F0]'
              }`}
              title={isCompared ? 'Remove from compare' : 'Add to compare'}
              aria-label={`Compare ${game.name}`}
            >
              <Scale className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={handleBookmark}
            className={`p-2.5 rounded-xl border text-xs transition-colors cursor-pointer ${
              isBookmarked
                ? 'bg-[#00D69A]/15 border-[#00D69A] text-[#00D69A]'
                : 'bg-[#050508] text-[#B8B4C2] hover:text-[#00D69A] border-[#38204F]'
            }`}
            title={isBookmarked ? 'Saved' : 'Save'}
            aria-label={`Bookmark ${game.name}`}
          >
            {isBookmarked ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={handleSelect}
            className="px-3.5 py-2.5 rounded-xl bg-[#050508] hover:bg-[#A020F0]/25 text-white text-xs font-bold border border-[#38204F] hover:border-[#C45AFF] transition-colors whitespace-nowrap cursor-pointer"
          >
            Details
          </button>

          <a
            href={primaryStore?.url || '#'}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              sound.playClick();
              if (!primaryStore?.url) {
                e.preventDefault();
                handleSelect();
              }
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl neon-glow-btn text-white text-xs font-extrabold tracking-wide whitespace-nowrap"
            aria-label={`Get ${game.name} from ${primaryStore?.name || 'official store'}`}
          >
            <span>Get Game</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </article>
    );
  }

  // GRID & COMPACT CARD VIEW
  return (
    <div className="perspective-1000 w-full h-full">
      <article
        onMouseEnter={() => sound.playHover()}
        className="card-3d-wrapper group rounded-2xl overflow-hidden flex flex-col justify-between h-full border border-[#38204F] bg-[#100C18] shadow-[0_12px_32px_rgba(0,0,0,0.65)] w-full select-none"
      >
        <div className="w-full flex flex-col">
          {/* 1. Verified Game Artwork (16:10 uniform aspect ratio) */}
          <div
            className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0912] cursor-pointer"
            onClick={handleSelect}
          >
            <GameImage
              src={media.coverUrl}
              alt={`${game.name} official game cover`}
              gameName={game.name}
              gameId={media.gameId}
              category={game.category}
              verificationStatus={media.status}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#100C18] via-transparent to-transparent opacity-90 pointer-events-none" />

            {/* Subtle Verified Rating Scrim Bottom Left */}
            <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between pointer-events-none">
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-400 drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] tabular-nums">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                {game.rating.toFixed(1)}
              </span>

              {media.status === 'Verified' && (
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-[#00D69A] drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]">
                  <ShieldCheck className="w-3 h-3" />
                  {media.gameId}
                </span>
              )}
            </div>
          </div>

          {/* 2. Clean Metadata Kicker, Highlighted Game Title & Platforms */}
          <div
            className="p-4 pb-2 cursor-pointer space-y-1.5"
            onClick={handleSelect}
          >
            <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
              <span className="text-[#00D69A] truncate">{game.category}</span>
              <span className="text-[#C45AFF] font-bold shrink-0 tabular-nums">{game.pricing.price}</span>
            </div>

            <h3 className="font-display font-extrabold text-sm sm:text-base text-white group-hover:text-[#00D69A] transition-colors line-clamp-1 tracking-tight">
              {game.name}
            </h3>

            <div className="flex items-center justify-between gap-2 text-[11px] text-[#B8B4C2]">
              <span className="truncate">{game.developer}</span>
              <span className="shrink-0 text-[10px] font-medium text-[#B8B4C2]/90">
                {game.platforms.slice(0, 2).map((p) => (p === 'Nintendo Switch' ? 'Switch' : p)).join(' · ')}
                {game.platforms.length > 2 ? ` +${game.platforms.length - 2}` : ''}
              </span>
            </div>
          </div>

          {/* 3. Concise Synopsis */}
          {viewMode !== 'compact' && (
            <div className="px-4 pb-2">
              <p className="text-xs text-[#B8B4C2]/85 line-clamp-2 leading-relaxed">
                {game.description}
              </p>
            </div>
          )}
        </div>

        {/* 4. Action Footer */}
        <div className="p-4 pt-3 mt-1 border-t border-[#38204F]/80 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleSelect}
            className="flex-1 py-2 px-3 rounded-xl bg-[#0B0912] hover:bg-[#A020F0]/22 text-white text-xs font-bold transition-all text-center flex items-center justify-center gap-1.5 border border-[#38204F] hover:border-[#C45AFF]/70 cursor-pointer whitespace-nowrap"
            aria-label={`View details for ${game.name}`}
          >
            <Info className="w-3.5 h-3.5 text-[#00D69A] shrink-0" />
            <span>Details</span>
          </button>

          <button
            type="button"
            onClick={handleBookmark}
            className={`p-2 rounded-xl border text-xs transition-colors flex-shrink-0 cursor-pointer ${
              isBookmarked
                ? 'bg-[#00D69A]/15 border-[#00D69A] text-[#00D69A]'
                : 'bg-[#0B0912] border-[#38204F] text-[#B8B4C2] hover:text-[#00D69A]'
            }`}
            title={isBookmarked ? 'Saved' : 'Save'}
            aria-label={`Bookmark ${game.name}`}
          >
            {isBookmarked ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>

          <div className="relative flex-shrink-0">
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setStoreMenuOpen(!storeMenuOpen);
              }}
              className="py-2 px-3 rounded-xl neon-glow-btn text-white text-xs font-extrabold tracking-wide flex items-center gap-1 whitespace-nowrap cursor-pointer"
              aria-label={`Get official store options for ${game.name}`}
            >
              <span>Get</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {storeMenuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setStoreMenuOpen(false)} />
                <div className="absolute right-0 bottom-full mb-2 w-52 glass-panel border border-[#A020F0]/60 rounded-xl shadow-2xl p-1.5 z-50 space-y-1">
                  <div className="text-[11px] font-bold text-[#C45AFF] px-2.5 py-1.5 border-b border-[#38204F]">
                    Official Storefronts
                  </div>
                  {availableStores.length > 0 ? (
                    availableStores.map((store) => (
                      <a
                        key={store.name}
                        href={store.url!}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          sound.playClick();
                          setStoreMenuOpen(false);
                        }}
                        className="flex items-center justify-between px-2.5 py-2 text-xs font-semibold text-white hover:bg-[#A020F0]/20 hover:text-[#00D69A] rounded-lg transition-colors"
                      >
                        <span>{store.name}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#00D69A]" />
                      </a>
                    ))
                  ) : (
                    <div className="px-2.5 py-2 text-xs text-[#B8B4C2]">
                      Open Details for store links.
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </article>
    </div>
  );
});
