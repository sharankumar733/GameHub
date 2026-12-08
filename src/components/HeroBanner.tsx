import React, { useState, useEffect, useMemo } from 'react';
import {
  ExternalLink,
  Info,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Check,
  Star,
  Tv,
  ShieldCheck,
} from 'lucide-react';
import { Game } from '../types';
import { GameImage } from './GameImage';
import { GameLogo } from './GameLogo';
import { sound } from '../utils/sound';
import { getPrimaryStore } from '../utils/storeUrls';
import { verifyGameMedia } from '../utils/imageVerification';

interface HeroBannerProps {
  featuredGames: Game[];
  onSelectGame: (game: Game) => void;
  isBookmarked: (gameId: number | string) => boolean;
  onToggleBookmark: (game: Game) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  featuredGames,
  onSelectGame,
  isBookmarked,
  onToggleBookmark,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (currentIndex >= featuredGames.length) {
      setCurrentIndex(0);
    }
  }, [featuredGames.length, currentIndex]);

  useEffect(() => {
    if (isPaused || featuredGames.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredGames.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [featuredGames.length, isPaused]);

  const activeGame = featuredGames[currentIndex] || featuredGames[0];
  const media = useMemo(() => (activeGame ? verifyGameMedia(activeGame) : null), [activeGame]);

  if (!activeGame || !media) return null;

  const bookmarked = isBookmarked(activeGame.id);
  const primaryStore = getPrimaryStore(activeGame);

  const handleDetails = () => {
    sound.playGameSelect();
    onSelectGame(activeGame);
  };

  const handleBookmark = () => {
    sound.playBookmark();
    onToggleBookmark(activeGame);
  };

  const handleNav = (direction: 'next' | 'prev') => {
    sound.playClick();
    if (direction === 'next') {
      setCurrentIndex((prev) => (prev + 1) % featuredGames.length);
    } else {
      setCurrentIndex((prev) => (prev === 0 ? featuredGames.length - 1 : prev - 1));
    }
  };

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#A020F0]/50 bg-[#0B0912] shadow-[0_20px_56px_rgba(0,0,0,0.88),0_0_40px_rgba(160,32,240,0.2)] mb-6 sm:mb-8 group"
      aria-label="Featured Game Spotlight"
    >
      {/* Neon Purple & Emerald Ambient Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#00D69A]/14 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-8 w-96 h-96 bg-[#A020F0]/22 rounded-full blur-3xl pointer-events-none" />

      {/* Verified Background Cover Image with High-Contrast Scrim */}
      <div className="relative h-[410px] sm:h-[460px] md:h-[510px] w-full overflow-hidden">
        <GameImage
          src={media.bannerUrl}
          alt={`${activeGame.name} official spotlight artwork`}
          gameName={activeGame.name}
          gameId={media.gameId}
          category={activeGame.category}
          verificationStatus={media.status}
          className="w-full h-full object-cover filter brightness-[0.48] transition-transform duration-700 scale-105 group-hover:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-[#050508]/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050508] via-[#050508]/80 to-transparent" />
      </div>

      {/* Spotlight Foreground Content */}
      <div className="absolute inset-0 p-5 sm:p-8 md:p-10 flex flex-col justify-end">
        <div className="max-w-3xl space-y-3 sm:space-y-4">
          {/* Clean Metadata Kicker Row */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold">
            <span className="text-[#00D69A] font-bold tracking-wide uppercase">
              Featured Spotlight
            </span>
            <span className="text-[#38204F]" aria-hidden="true">·</span>
            <span className="text-[#C45AFF]">{activeGame.category}</span>
            <span className="text-[#38204F]" aria-hidden="true">·</span>
            <span className="text-white font-bold tabular-nums">{activeGame.pricing.price}</span>
            <span className="text-[#38204F]" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-amber-400 font-bold tabular-nums">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              {activeGame.rating.toFixed(1)}
            </span>
            <span className="text-[#38204F] hidden sm:inline" aria-hidden="true">·</span>
            <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] text-[#B8B4C2]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00D69A]" />
              {media.gameId}
            </span>
          </div>

          {/* Official Game Logo (when verified) + Balanced Display Headline */}
          <div className="space-y-2">
            {media.canDisplayLogo && (
              <div className="h-9 sm:h-11 max-w-xs">
                <GameLogo
                  logoUrl={media.logoUrl}
                  gameName={activeGame.name}
                  verificationStatus={media.status}
                />
              </div>
            )}
            <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-white leading-[1.1] max-w-2xl [text-wrap:balance] drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)]">
              {activeGame.name}
            </h1>
          </div>

          <p className="text-[#B8B4C2] text-xs sm:text-sm md:text-base line-clamp-2 max-w-2xl leading-relaxed">
            {activeGame.description}
          </p>

          {/* Platforms & Developer Line */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#B8B4C2]">
            <span className="text-[#00D69A] font-semibold">Platforms:</span>
            <span className="text-white font-medium">{activeGame.platforms.slice(0, 5).join(' · ')}</span>
            <span className="text-[#38204F] hidden sm:inline" aria-hidden="true">/</span>
            <span className="text-[#C45AFF] font-semibold hidden sm:inline">{activeGame.developer}</span>
          </div>

          {/* Primary & Secondary Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2">
            <a
              href={primaryStore.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl neon-glow-btn text-white font-extrabold text-xs sm:text-sm tracking-wide whitespace-nowrap shrink-0"
              aria-label={`Get ${activeGame.name} on ${primaryStore.name}`}
            >
              <span>Official Store ({primaryStore.name})</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={handleDetails}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-[#100C18]/90 hover:bg-[#A020F0]/25 text-white font-bold text-xs sm:text-sm border border-[#A020F0]/55 hover:border-[#00D69A] transition-all whitespace-nowrap shrink-0 cursor-pointer"
              aria-label={`View details for ${activeGame.name}`}
            >
              <Info className="w-4 h-4 text-[#00D69A]" />
              <span>View Details</span>
            </button>

            {activeGame.trailerUrl && (
              <a
                href={activeGame.trailerUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="hidden md:inline-flex items-center gap-1.5 px-4 py-2.5 sm:py-3 rounded-xl bg-[#0B0912]/90 hover:bg-[#100C18] text-[#B8B4C2] hover:text-white font-bold text-xs sm:text-sm border border-[#38204F] transition-all whitespace-nowrap shrink-0"
              >
                <Tv className="w-4 h-4 text-[#C45AFF]" />
                <span>Trailer</span>
              </a>
            )}

            <button
              type="button"
              onClick={handleBookmark}
              className={`p-2.5 sm:p-3 rounded-xl border transition-all cursor-pointer ${
                bookmarked
                  ? 'bg-[#A020F0]/30 border-[#C45AFF] text-white shadow-[0_0_16px_rgba(160,32,240,0.4)]'
                  : 'bg-[#0B0912]/90 border-[#38204F] text-[#B8B4C2] hover:text-[#00D69A] hover:border-[#00D69A]/60'
              }`}
              title={bookmarked ? 'Remove Bookmark' : 'Save Game'}
              aria-label="Bookmark featured game"
            >
              {bookmarked ? <Check className="w-4 h-4 text-[#00D69A]" /> : <Bookmark className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Carousel Controls */}
      {featuredGames.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => handleNav('prev')}
            className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#0B0912]/85 hover:bg-[#A020F0]/40 text-white border border-[#A020F0]/55 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all z-10 cursor-pointer"
            aria-label="Previous featured game"
          >
            <ChevronLeft className="w-5 h-5 text-[#00D69A]" />
          </button>
          <button
            type="button"
            onClick={() => handleNav('next')}
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#0B0912]/85 hover:bg-[#A020F0]/40 text-white border border-[#A020F0]/55 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all z-10 cursor-pointer"
            aria-label="Next featured game"
          >
            <ChevronRight className="w-5 h-5 text-[#C45AFF]" />
          </button>

          <div className="absolute bottom-4 right-5 sm:right-8 flex items-center gap-1.5 z-10">
            {featuredGames.map((_, idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => {
                  sound.playClick();
                  setCurrentIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === currentIndex
                    ? 'w-7 bg-gradient-to-r from-[#00D69A] to-[#C45AFF] shadow-[0_0_10px_rgba(196,90,255,0.65)]'
                    : 'w-2 bg-[#38204F] hover:bg-[#C45AFF]/70'
                }`}
                aria-label={`Slide to featured game ${idx + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
};
