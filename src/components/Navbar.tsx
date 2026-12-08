import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  Bookmark,
  Compass,
  Layers,
  Flame,
  Shuffle,
  X,
  Menu,
  Scale,
  Gamepad2,
  Users,
  Info,
  Star,
  Database,
  Volume2,
  VolumeX,
  ShieldCheck,
  LogIn,
  LogOut,
} from 'lucide-react';
import { GameHubLogo } from './GameHubLogo';
import { Game } from '../types';
import { gameDataLayer } from '../utils/gameDataLayer';
import { GameImage } from './GameImage';
import { sound } from '../utils/sound';
import { verifyGameMedia } from '../utils/imageVerification';
import type { User } from '../firebase';

export type NavigationTab =
  | 'browse'
  | 'categories'
  | 'platforms'
  | 'top100'
  | 'about'
  | 'team'
  | 'admin'
  | 'privacy'
  | 'terms'
  | 'disclaimer';

interface NavbarProps {
  currentTab: NavigationTab;
  setCurrentTab: (tab: NavigationTab) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  bookmarksCount: number;
  onOpenBookmarks: () => void;
  onRandomGame: () => void;
  onOpenCompare: () => void;
  compareCount: number;
  onSelectGame?: (game: Game) => void;
  onOpenImporter?: () => void;
  user?: User | null;
  isAdmin?: boolean;
  onSignIn?: () => void;
  onSignOut?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  searchQuery,
  setSearchQuery,
  bookmarksCount,
  onOpenBookmarks,
  onRandomGame,
  onOpenCompare,
  compareCount,
  onSelectGame,
  onOpenImporter,
  user,
  isAdmin = false,
  onSignIn,
  onSignOut,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inputValue, setInputValue] = useState(searchQuery);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(sound.getMuted());
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInputValue(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const handler = setTimeout(() => {
      if (inputValue !== searchQuery) {
        setSearchQuery(inputValue);
      }
    }, 120);
    return () => clearTimeout(handler);
  }, [inputValue, searchQuery, setSearchQuery]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setSuggestionsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const navLinks: { id: NavigationTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'browse', label: 'Discover', icon: Compass },
    { id: 'categories', label: 'Categories', icon: Layers },
    { id: 'platforms', label: 'Platforms', icon: Gamepad2 },
    { id: 'top100', label: 'Top 100', icon: Flame },
    { id: 'about', label: 'About', icon: Info },
    { id: 'team', label: 'Team', icon: Users },
    ...(isAdmin ? [{ id: 'admin' as NavigationTab, label: 'Admin', icon: ShieldCheck }] : []),
  ];

  const handleInputChange = (value: string) => {
    setInputValue(value);
    setSuggestionsOpen(Boolean(value.trim()));
    if (value.trim() && currentTab !== 'browse' && currentTab !== 'admin') {
      setCurrentTab('browse');
    }
  };

  const handleClear = () => {
    sound.playClick();
    setInputValue('');
    setSearchQuery('');
    setSuggestionsOpen(false);
  };

  const toggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    sound.setMuted(nextMute);
    if (!nextMute) sound.playClick();
  };

  const suggestions = useMemo(() => {
    const q = inputValue.trim().toLowerCase();
    if (!q || q.length < 2) return [];
    const matches: Game[] = [];
    const all = gameDataLayer.getAllGames();
    for (let i = 0; i < all.length; i++) {
      const g = all[i];
      if (g._searchKey ? g._searchKey.includes(q) : g.name.toLowerCase().includes(q)) {
        matches.push(g);
        if (matches.length >= 6) break;
      }
    }
    return matches;
  }, [inputValue]);

  return (
    <header className="sticky top-0 z-40 w-full transition-all">
      <div className="px-3 sm:px-6 pt-2.5 pb-2">
        <div className="max-w-7xl mx-auto glass-nav rounded-2xl px-3 sm:px-5 py-2.5 flex items-center justify-between gap-3 sm:gap-5 relative">
          {/* Left: Compact GAMEHUB Logo */}
          <button
            type="button"
            onClick={() => {
              sound.playTab();
              setCurrentTab('browse');
              handleClear();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="cursor-pointer group select-none flex-shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D69A] rounded-xl"
            aria-label="GAMEHUB Home"
          >
            <GameHubLogo variant="compact" size="md" />
          </button>

          {/* Center-Left: Desktop Search Bar */}
          <div ref={searchContainerRef} className="hidden md:flex flex-1 max-w-md relative">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-[#C45AFF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search 11,000+ verified games..."
                value={inputValue}
                onFocus={() => {
                  if (inputValue.trim().length >= 2) setSuggestionsOpen(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setSuggestionsOpen(false);
                  if (e.key === 'Enter') {
                    sound.playClick();
                    setSearchQuery(inputValue);
                    setSuggestionsOpen(false);
                  }
                }}
                onChange={(e) => handleInputChange(e.target.value)}
                className="w-full bg-[#050508] text-white placeholder-[#B8B4C2]/65 text-xs sm:text-sm rounded-xl pl-10 pr-9 py-2.5 border border-[#A020F0]/55 focus:outline-none focus:border-[#00D69A] focus:ring-2 focus:ring-[#A020F0]/35 transition-all shadow-[0_0_16px_rgba(160,32,240,0.16)]"
              />
              {inputValue && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B8B4C2] hover:text-[#00D69A] p-0.5 cursor-pointer"
                  title="Clear search"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Instant Suggestions Dropdown */}
            {suggestionsOpen && suggestions.length > 0 && (
              <div className="absolute top-full mt-2 left-0 right-0 glass-panel border border-[#A020F0]/55 rounded-2xl shadow-2xl overflow-hidden z-50 p-1.5">
                <div className="text-[11px] font-semibold text-[#B8B4C2] px-3 py-1.5 flex items-center justify-between border-b border-[#38204F]">
                  <span className="text-[#C45AFF]">Instant Suggestions</span>
                  <span className="text-[#00D69A]">Enter for all</span>
                </div>
                <div className="divide-y divide-[#38204F]/60">
                  {suggestions.map((game) => {
                    const media = verifyGameMedia(game);
                    return (
                      <div
                        key={game.id}
                        onClick={() => {
                          sound.playGameSelect();
                          if (onSelectGame) onSelectGame(game);
                          setSuggestionsOpen(false);
                        }}
                        className="flex items-center gap-3 p-2 hover:bg-[#A020F0]/15 rounded-xl cursor-pointer transition-colors group"
                      >
                        <div className="w-11 h-8 rounded-lg overflow-hidden bg-[#050508] flex-shrink-0 border border-[#38204F]">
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
                          <div className="font-bold text-xs text-white group-hover:text-[#00D69A] truncate transition-colors">
                            {game.name}
                          </div>
                          <div className="flex items-center gap-1.5 text-[11px] text-[#B8B4C2] mt-0.5">
                            <span className="text-[#00D69A] font-medium">{game.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#C45AFF] font-semibold">{game.pricing.price}</span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-0.5 text-amber-400 font-semibold tabular-nums">
                              <Star className="w-2.5 h-2.5 fill-amber-400" />
                              {game.rating.toFixed(1)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Center-Right: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = currentTab === link.id;
              return (
                <button
                  type="button"
                  key={link.id}
                  onClick={() => {
                    sound.playTab();
                    setCurrentTab(link.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`px-3 py-2 rounded-xl text-xs xl:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#A020F0]/22 text-white border border-[#C45AFF]/70 shadow-[0_0_16px_rgba(160,32,240,0.32)]'
                      : 'text-[#B8B4C2] hover:text-white border border-transparent hover:border-[#38204F] hover:bg-[#100C18]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#00D69A]' : 'text-[#C45AFF]'}`} />
                  <span>{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={toggleMute}
              title={isMuted ? 'Unmute sound effects' : 'Mute sound effects'}
              className="p-2 rounded-xl bg-[#050508] hover:bg-[#100C18] text-[#B8B4C2] hover:text-[#00D69A] transition-colors border border-[#38204F] hover:border-[#A020F0]/70 cursor-pointer"
              aria-label={isMuted ? 'Unmute Sound' : 'Mute Sound'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-[#B8B4C2]/60" /> : <Volume2 className="w-4 h-4 text-[#00D69A]" />}
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onRandomGame();
              }}
              title="Discover a random game"
              className="hidden xl:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#050508] hover:bg-[#100C18] text-white text-xs font-semibold transition-all border border-[#38204F] hover:border-[#C45AFF]/70 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5 text-[#C45AFF]" />
              <span>Random</span>
            </button>

            {compareCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onOpenCompare();
                }}
                className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-[#A020F0]/25 border border-[#C45AFF]/65 text-white text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Scale className="w-3.5 h-3.5 text-[#00D69A]" />
                <span className="hidden sm:inline">Compare</span>
                <span className="tabular-nums">({compareCount})</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onOpenBookmarks();
              }}
              className="relative p-2 rounded-xl bg-[#050508] hover:bg-[#100C18] text-white transition-colors border border-[#38204F] hover:border-[#00D69A]/70 cursor-pointer"
              title="Saved Games"
              aria-label="Saved Games"
            >
              <Bookmark className="w-4 h-4 text-[#00D69A]" />
              {bookmarksCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-[#00D69A] to-[#A020F0] text-white text-[10px] font-black min-w-5 h-5 px-1 rounded-full flex items-center justify-center tabular-nums shadow-[0_0_12px_rgba(160,32,240,0.5)]">
                  {bookmarksCount}
                </span>
              )}
            </button>

            {/* Sign In / Account Button */}
            {user ? (
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  if (isAdmin) {
                    setCurrentTab(currentTab === 'admin' ? 'browse' : 'admin');
                  } else if (onSignOut) {
                    onSignOut();
                  }
                }}
                title={isAdmin ? 'Open Admin Dashboard' : `Signed in as ${user.email}`}
                className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#100C18] hover:bg-[#A020F0]/25 border border-[#A020F0]/60 text-white text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer"
              >
                <ShieldCheck className={`w-3.5 h-3.5 ${isAdmin ? 'text-[#00D69A]' : 'text-[#C45AFF]'}`} />
                <span className="max-w-[90px] truncate">{isAdmin ? 'Admin' : user.displayName || 'Account'}</span>
              </button>
            ) : (
              onSignIn && (
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    onSignIn();
                  }}
                  className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl neon-glow-btn text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Sign In</span>
                </button>
              )
            )}

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="lg:hidden p-2 rounded-xl bg-[#100C18] text-[#C45AFF] hover:text-white border border-[#A020F0]/60 shadow-[0_0_14px_rgba(160,32,240,0.28)] cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden mt-2.5 max-w-7xl mx-auto">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-[#C45AFF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search 11,000+ verified games..."
              value={inputValue}
              onChange={(e) => handleInputChange(e.target.value)}
              className="w-full bg-[#0B0912] text-white placeholder-[#B8B4C2]/65 text-xs rounded-xl pl-10 pr-9 py-2.5 border border-[#A020F0]/60 focus:outline-none focus:border-[#00D69A] focus:ring-2 focus:ring-[#A020F0]/30 shadow-[0_0_14px_rgba(160,32,240,0.16)]"
            />
            {inputValue && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B8B4C2] hover:text-[#00D69A] p-1"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2.5 max-w-7xl mx-auto glass-panel rounded-2xl p-4 space-y-3 border border-[#A020F0]/55 shadow-2xl">
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = currentTab === link.id;
                return (
                  <button
                    type="button"
                    key={link.id}
                    onClick={() => {
                      sound.playTab();
                      setCurrentTab(link.id);
                      setMobileMenuOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`px-3 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                      isActive
                        ? 'bg-[#A020F0]/25 text-white border border-[#C45AFF]/70'
                        : 'text-[#B8B4C2] hover:bg-[#100C18] hover:text-white border border-[#38204F]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#00D69A]' : 'text-[#C45AFF]'}`} />
                    <span>{link.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2.5 border-t border-[#38204F] flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onRandomGame();
                  setMobileMenuOpen(false);
                }}
                className="flex-1 py-2.5 px-3 rounded-xl bg-[#050508] text-xs font-bold text-white flex items-center justify-center gap-2 border border-[#38204F]"
              >
                <Shuffle className="w-4 h-4 text-[#C45AFF]" />
                <span>Random</span>
              </button>

              {onOpenImporter && (
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    onOpenImporter();
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-[#050508] text-xs font-bold text-[#00D69A] flex items-center justify-center gap-2 border border-[#38204F]"
                >
                  <Database className="w-4 h-4" />
                  <span>Import</span>
                </button>
              )}

              {user ? (
                onSignOut && (
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      onSignOut();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full py-2.5 px-3 rounded-xl bg-[#100C18] text-xs font-bold text-[#B8B4C2] flex items-center justify-center gap-2 border border-[#38204F]"
                  >
                    <LogOut className="w-4 h-4 text-[#C45AFF]" />
                    <span>Sign Out ({user.email})</span>
                  </button>
                )
              ) : (
                onSignIn && (
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      onSignIn();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full py-2.5 px-3 rounded-xl neon-glow-btn text-xs font-bold text-white flex items-center justify-center gap-2"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Sign In with Google</span>
                  </button>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
