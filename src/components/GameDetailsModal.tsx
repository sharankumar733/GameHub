import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Star,
  ExternalLink,
  Bookmark,
  Check,
  Scale,
  ShieldCheck,
  ShieldAlert,
  Gamepad2,
  Monitor,
  Smartphone,
  Apple,
  Tv,
  Images,
  Edit3,
  Fingerprint,
} from 'lucide-react';
import { Game, Platform } from '../types';
import { GameImage } from './GameImage';
import { GameLogo } from './GameLogo';
import { sound } from '../utils/sound';
import { getGameStoreOptions } from '../utils/storeUrls';
import { gameDataLayer } from '../utils/gameDataLayer';
import { verifyGameMedia } from '../utils/imageVerification';

interface GameDetailsModalProps {
  game: Game | null;
  onClose: () => void;
  isBookmarked?: boolean | ((gameId: number | string) => boolean);
  onToggleBookmark: (game: Game) => void;
  isCompared?: boolean | ((gameId: number | string) => boolean);
  onToggleCompare?: (game: Game) => void;
  onSelectGame?: (game: Game) => void;
  isAdmin?: boolean;
  onEditInAdmin?: (game: Game) => void;
}

export const GameDetailsModal: React.FC<GameDetailsModalProps> = ({
  game,
  onClose,
  isBookmarked: checkIsBookmarked = false,
  onToggleBookmark,
  isCompared: checkIsCompared = false,
  onToggleCompare,
  onSelectGame,
  isAdmin = false,
  onEditInAdmin,
}) => {
  const [activeScreenshot, setActiveScreenshot] = useState<string | null>(null);

  useEffect(() => {
    setActiveScreenshot(null);
  }, [game?.id]);

  useEffect(() => {
    if (game) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [game]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeScreenshot) {
          setActiveScreenshot(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, activeScreenshot]);

  const media = useMemo(() => (game ? verifyGameMedia(game) : null), [game]);

  const relatedGames = useMemo(() => {
    if (!game) return [];
    const catalog = gameDataLayer.getAllGames();
    return catalog
      .filter((g) => String(g.id) !== String(game.id))
      .map((g) => {
        let score = 0;
        if (g.category === game.category) score += 4;
        if (g.developer === game.developer) score += 5;
        if (g.publisher === game.publisher) score += 2;
        if (g.imageVerificationStatus === 'Verified') score += 2;
        if (g.tags && game.tags) {
          const common = g.tags.filter((t) => game.tags?.includes(t)).length;
          score += common * 1.5;
        }
        return { game: g, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((item) => item.game);
  }, [game]);

  if (!game || !media) return null;

  const isBookmarked =
    typeof checkIsBookmarked === 'function'
      ? (checkIsBookmarked as (gameId: number | string) => boolean)(game.id)
      : Boolean(checkIsBookmarked);

  const isCompared =
    typeof checkIsCompared === 'function'
      ? (checkIsCompared as (gameId: number | string) => boolean)(game.id)
      : Boolean(checkIsCompared);

  const storeButtons = getGameStoreOptions(game);

  const getPlatformIcon = (plat: Platform) => {
    switch (plat) {
      case 'PC':
      case 'macOS':
      case 'Web':
        return <Monitor className="w-3.5 h-3.5 text-[#00D69A]" />;
      case 'PlayStation':
      case 'Xbox':
      case 'Nintendo Switch':
        return <Gamepad2 className="w-3.5 h-3.5 text-[#C45AFF]" />;
      case 'Android':
        return <Smartphone className="w-3.5 h-3.5 text-[#00D69A]" />;
      case 'iOS':
        return <Apple className="w-3.5 h-3.5 text-[#C45AFF]" />;
      default:
        return <Gamepad2 className="w-3.5 h-3.5 text-[#00D69A]" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div
        onClick={() => {
          sound.playClick();
          onClose();
        }}
        className="fixed inset-0 bg-[#050508]/92 backdrop-blur-xl"
      />

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl bg-[#0B0912] border border-[#A020F0]/55 rounded-3xl shadow-[0_25px_75px_rgba(0,0,0,0.95),0_0_45px_rgba(160,32,240,0.22)] overflow-hidden z-10 my-auto"
      >
        {/* Top Modal Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-[#38204F] bg-[#050508]/85 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#B8B4C2]">
            <span className="inline-flex items-center gap-1.5 font-mono font-bold text-[#C45AFF]">
              <Fingerprint className="w-3.5 h-3.5 text-[#00D69A]" />
              {media.gameId}
            </span>

            {media.externalGameId && media.externalProvider !== 'None' && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-[#B8B4C2]">
                  {media.externalProvider} #{media.externalGameId}
                </span>
              </>
            )}

            <span aria-hidden="true">·</span>
            <span
              className={`inline-flex items-center gap-1 font-semibold ${
                media.status === 'Verified' ? 'text-[#00D69A]' : 'text-[#C45AFF]'
              }`}
            >
              {media.status === 'Verified' ? (
                <ShieldCheck className="w-3.5 h-3.5" />
              ) : (
                <ShieldAlert className="w-3.5 h-3.5" />
              )}
              {media.status}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {isAdmin && onEditInAdmin && (
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onEditInAdmin(game);
                }}
                className="px-3.5 py-2 rounded-xl bg-[#A020F0]/25 hover:bg-[#A020F0]/40 border border-[#C45AFF]/60 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5 text-[#00D69A]" />
                <span>Edit in Admin</span>
              </button>
            )}

            {onToggleCompare && (
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onToggleCompare(game);
                }}
                className={`p-2 rounded-xl border text-xs transition-colors cursor-pointer ${
                  isCompared
                    ? 'bg-[#A020F0] text-white border-[#C45AFF]'
                    : 'bg-[#100C18] text-[#B8B4C2] hover:text-white border-[#38204F]'
                }`}
                title={isCompared ? 'In Compare' : 'Add to Compare'}
                aria-label="Compare game"
              >
                <Scale className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                sound.playBookmark();
                onToggleBookmark(game);
              }}
              className={`px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                isBookmarked
                  ? 'bg-[#00D69A]/15 border-[#00D69A] text-[#00D69A]'
                  : 'bg-[#100C18] border-[#38204F] text-white hover:border-[#00D69A]'
              }`}
              aria-label="Bookmark game"
            >
              {isBookmarked ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              <span>{isBookmarked ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="p-2 rounded-xl bg-[#100C18] hover:bg-[#A020F0]/25 text-[#B8B4C2] hover:text-white border border-[#38204F] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-5 sm:p-8 space-y-8 max-h-[85vh]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Column: Cover Artwork, Official Logo & Trailer */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#38204F] bg-[#100C18] shadow-xl">
                <GameImage
                  src={media.coverUrl}
                  alt={`${game.name} official cover`}
                  gameName={game.name}
                  gameId={media.gameId}
                  category={game.category}
                  verificationStatus={media.status}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050508]/85 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-amber-400 font-extrabold text-xs drop-shadow tabular-nums">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span>{game.rating.toFixed(1)} / 5.0</span>
                  <span className="text-[#B8B4C2] font-normal">
                    ({(game.reviewCount ?? 0).toLocaleString()} reviews)
                  </span>
                </div>
              </div>

              <div className="p-4 bg-[#100C18] rounded-2xl border border-[#38204F] flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <GameLogo
                    logoUrl={media.logoUrl}
                    gameName={game.name}
                    verificationStatus={media.status}
                  />
                </div>
                <span className="text-sm font-extrabold text-[#00D69A] shrink-0 tabular-nums">
                  {game.pricing.price}
                </span>
              </div>

              {game.trailerUrl && (
                <a
                  href={game.trailerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  className="w-full py-3 px-4 rounded-xl bg-[#100C18] hover:bg-[#A020F0]/22 border border-[#38204F] hover:border-[#C45AFF] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
                >
                  <Tv className="w-4 h-4 text-[#C45AFF]" />
                  <span>Watch Official Trailer</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#00D69A]" />
                </a>
              )}
            </div>

            {/* Right Column: Title, Specs, Description, Platforms & Stores */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#B8B4C2]">
                  <span className="text-[#00D69A] font-semibold">{media.gameEdition}</span>
                  <span aria-hidden="true">·</span>
                  <span>Released {game.releaseDate || game.releaseYear || 'TBA'}</span>
                  <span aria-hidden="true">·</span>
                  <span>Age {game.ageRating}</span>
                </div>
                <h1 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight leading-tight">
                  {game.name}
                </h1>
                <p className="text-sm text-[#B8B4C2]">
                  Developed by <strong className="text-white">{game.developer}</strong> · Published by{' '}
                  <strong className="text-[#C45AFF]">{game.publisher}</strong>
                </p>
              </div>

              {/* Clean Key Specs Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[#38204F]">
                <div>
                  <span className="text-[11px] font-medium text-[#B8B4C2] block">Rating</span>
                  <div className="flex items-center gap-1 text-amber-400 font-extrabold text-base mt-0.5 tabular-nums">
                    <Star className="w-4 h-4 fill-amber-400" />
                    <span>{game.rating.toFixed(1)}</span>
                  </div>
                </div>
                <div>
                  <span className="text-[11px] font-medium text-[#B8B4C2] block">Release Year</span>
                  <span className="font-bold text-white text-base mt-0.5 block tabular-nums">
                    {game.releaseYear || 'N/A'}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] font-medium text-[#B8B4C2] block">Pricing</span>
                  <span className="font-bold text-[#00D69A] text-base mt-0.5 block tabular-nums">
                    {game.pricing.price}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] font-medium text-[#B8B4C2] block">Category</span>
                  <span className="font-bold text-[#C45AFF] text-base mt-0.5 block truncate">
                    {game.category}
                  </span>
                </div>
              </div>

              {/* About */}
              <div className="space-y-1.5">
                <h2 className="font-display font-bold text-base text-white">About the Game</h2>
                <p className="text-[#B8B4C2] leading-relaxed text-sm">{game.description}</p>
              </div>

              {/* Platforms */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-[#00D69A] uppercase tracking-wider">Supported Platforms</h3>
                <div className="flex flex-wrap gap-3 text-xs font-semibold text-white">
                  {game.platforms.map((platform) => (
                    <span key={platform} className="inline-flex items-center gap-1.5">
                      {getPlatformIcon(platform)}
                      <span>{platform}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Official Storefronts */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display font-bold text-base text-white">Official Storefronts</h2>
                    <p className="text-xs text-[#B8B4C2]">Direct verified publisher and digital store links.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {storeButtons.map((store) => (
                    <a
                      key={store.key}
                      href={store.url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => sound.playClick()}
                      className="p-3.5 rounded-xl border border-[#38204F] hover:border-[#00D69A] bg-[#100C18] flex items-center justify-between font-bold text-xs sm:text-sm transition-all"
                      aria-label={`Get ${game.name} on ${store.name}`}
                    >
                      <div className="flex flex-col min-w-0 pr-2">
                        <span className="font-extrabold text-white truncate">{store.name}</span>
                        <span className="text-[11px] text-[#B8B4C2] font-normal">{store.badge}</span>
                      </div>
                      <div className="flex items-center gap-1 px-3 py-1.5 rounded-lg neon-glow-btn text-white text-xs font-extrabold flex-shrink-0">
                        <span>Get</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Verified In-Game Screenshots Gallery */}
          {media.screenshots.length > 0 && (
            <div className="pt-6 border-t border-[#38204F] space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-lg text-white flex items-center gap-2">
                  <Images className="w-4 h-4 text-[#00D69A]" />
                  <span>In-Game Screenshots</span>
                </h2>
                <span className="text-xs font-mono text-[#B8B4C2]">ID {media.gameId}</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {media.screenshots.map((shotUrl, idx) => (
                  <button
                    type="button"
                    key={`${media.gameId}-shot-${idx}`}
                    onClick={() => {
                      sound.playClick();
                      setActiveScreenshot(shotUrl);
                    }}
                    className="group relative aspect-video rounded-xl overflow-hidden border border-[#38204F] hover:border-[#C45AFF] bg-[#100C18] cursor-pointer transition-all"
                  >
                    <GameImage
                      src={shotUrl}
                      alt={`${game.name} official screenshot ${idx + 1}`}
                      gameName={game.name}
                      gameId={media.gameId}
                      category={game.category}
                      verificationStatus={media.status}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Related Titles */}
          {relatedGames.length > 0 && (
            <div className="pt-6 border-t border-[#38204F] space-y-4">
              <h2 className="font-display font-bold text-lg text-white">Similar Games</h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {relatedGames.map((similar) => {
                  const simMedia = verifyGameMedia(similar);
                  return (
                    <div
                      key={similar.id}
                      onClick={() => {
                        sound.playGameSelect();
                        if (onSelectGame) onSelectGame(similar);
                      }}
                      className="group rounded-xl overflow-hidden cursor-pointer transition-all border border-[#38204F] hover:border-[#C45AFF] bg-[#100C18]"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#050508]">
                        <GameImage
                          src={simMedia.coverUrl}
                          alt={similar.name}
                          gameName={similar.name}
                          gameId={simMedia.gameId}
                          category={similar.category}
                          verificationStatus={simMedia.status}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="p-3">
                        <h4 className="font-bold text-xs text-white truncate group-hover:text-[#00D69A] transition-colors">
                          {similar.name}
                        </h4>
                        <div className="flex items-center justify-between text-[11px] text-[#B8B4C2] mt-1">
                          <span className="truncate">{similar.category}</span>
                          <span className="text-[#C45AFF] font-bold shrink-0">{similar.pricing.price}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Screenshot Lightbox */}
      {activeScreenshot && (
        <div
          onClick={() => setActiveScreenshot(null)}
          className="fixed inset-0 z-[70] bg-[#050508]/95 backdrop-blur-md flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setActiveScreenshot(null)}
            className="absolute top-4 right-4 p-2.5 rounded-xl bg-[#100C18] border border-[#A020F0]/60 text-white hover:text-[#00D69A] cursor-pointer"
            aria-label="Close screenshot preview"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={activeScreenshot}
            alt={`${game.name} screenshot full view`}
            referrerPolicy="no-referrer"
            className="max-w-full max-h-[88vh] rounded-2xl border border-[#A020F0]/60 shadow-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};
