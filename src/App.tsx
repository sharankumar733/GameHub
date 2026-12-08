import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Game, Platform, FilterState } from './types';
import { gameDataLayer } from './utils/gameDataLayer';
import { sound } from './utils/sound';
import {
  auth,
  onAuthStateChanged,
  signInWithGoogle,
  signOutUser,
  checkIsAdmin,
  loadUserBookmarksFromFirebase,
  saveUserBookmarksToFirebase,
  User,
} from './firebase';

// Components
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar, NavigationTab } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { FilterBar } from './components/FilterBar';
import { GameCard } from './components/GameCard';
import { GameDetailsModal } from './components/GameDetailsModal';
import { GameImporterModal } from './components/GameImporterModal';
import { AdminPanel } from './components/AdminPanel';
import { CategoriesView } from './components/CategoriesView';
import { PlatformsView } from './components/PlatformsView';
import { Top100View } from './components/Top100View';
import { AboutView } from './components/AboutView';
import { TeamView } from './components/TeamView';
import { BookmarksDrawer } from './components/BookmarksDrawer';
import { CompareGamesModal } from './components/CompareGamesModal';
import { LegalPages } from './components/LegalPages';
import { Footer } from './components/Footer';

export default function App() {
  // GAMEHUB Splash Loading Screen
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 680);
    return () => clearTimeout(timer);
  }, []);

  // Auth & Admin state
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminEditTarget, setAdminEditTarget] = useState<Game | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Master catalog state from GameDataLayer (includes live Firestore overrides)
  const [activeCatalog, setActiveCatalog] = useState<Game[]>(() => gameDataLayer.getAllGames());

  // Navigation tab
  const [currentTab, setCurrentTab] = useState<NavigationTab>('browse');

  // Search and filter criteria
  const [filters, setFilters] = useState<FilterState>({
    category: 'All',
    platform: 'All',
    pricing: 'All',
    sortBy: 'popular',
    searchQuery: '',
  });

  // Display mode
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'compact'>('grid');
  const [visibleCount, setVisibleCount] = useState(32);

  // Modals & Drawers
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [isImporterOpen, setIsImporterOpen] = useState(false);
  const [isBookmarksOpen, setIsBookmarksOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  // Bookmarks persistence (synced with localStorage & Firestore /users/{uid})
  const [bookmarkedIds, setBookmarkedIds] = useState<(number | string)[]>(() => {
    try {
      const saved = localStorage.getItem('gamehub_bookmarks');
      return saved ? JSON.parse(saved) : [1, 2, 7];
    } catch {
      return [1, 2, 7];
    }
  });

  // Comparison list (up to 4 games)
  const [comparedIds, setComparedIds] = useState<(number | string)[]>([]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage((curr) => (curr === msg ? null : curr)), 3500);
  }, []);

  // Firebase Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        const adminStatus = await checkIsAdmin(nextUser);
        setIsAdmin(adminStatus);
        const cloudBookmarks = await loadUserBookmarksFromFirebase(nextUser);
        if (cloudBookmarks && cloudBookmarks.length > 0) {
          setBookmarkedIds(
            cloudBookmarks.map((id) => (/^\d+$/.test(id) ? Number(id) : id))
          );
        }
      } else {
        setIsAdmin(false);
      }
    });
    return () => unsubscribe();
  }, []);

  // Sync live catalog updates (including Firestore admin edits)
  useEffect(() => {
    const unsubscribe = gameDataLayer.subscribe(() => {
      const updated = gameDataLayer.getAllGames();
      setActiveCatalog(updated);
      setSelectedGame((curr) => {
        if (!curr) return null;
        return updated.find((g) => g.gameId === curr.gameId || String(g.id) === String(curr.id)) || curr;
      });
    });
    return () => unsubscribe();
  }, []);

  // Sync bookmarks to localStorage & Firestore
  useEffect(() => {
    try {
      localStorage.setItem('gamehub_bookmarks', JSON.stringify(bookmarkedIds));
    } catch {
      // ignore quota errors
    }
    if (user) {
      void saveUserBookmarksToFirebase(user, bookmarkedIds);
    }
  }, [bookmarkedIds, user]);

  // Featured verified games for the hero banner
  const featuredGames = useMemo(() => {
    return activeCatalog
      .filter(
        (g) =>
          g.featured &&
          g.imageVerificationStatus === 'Verified' &&
          Boolean(g.gameCover || g.images?.poster)
      )
      .slice(0, 6);
  }, [activeCatalog]);

  // Filtered and sorted games
  const filteredGames = useMemo(() => {
    let result = activeCatalog;

    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.trim().toLowerCase();
      result = result.filter((game) => {
        if (game._searchKey) {
          return game._searchKey.includes(q);
        }
        return (
          game.name.toLowerCase().includes(q) ||
          (game.gameId || '').toLowerCase().includes(q) ||
          game.category.toLowerCase().includes(q) ||
          game.developer.toLowerCase().includes(q) ||
          (game.tags && game.tags.some((t) => t.toLowerCase().includes(q)))
        );
      });
    }

    if (filters.category !== 'All') {
      result = result.filter((game) => game.category === filters.category);
    }

    if (filters.platform !== 'All') {
      result = result.filter(
        (game) => Array.isArray(game.platforms) && game.platforms.includes(filters.platform as Platform)
      );
    }

    if (filters.pricing !== 'All') {
      result = result.filter((game) => {
        if (filters.pricing === 'Free to Play') return game.pricing.type === 'Free to Play';
        const numPrice =
          typeof game.pricing.price === 'number'
            ? game.pricing.price
            : parseFloat(String(game.pricing.price).replace(/[^0-9.]/g, '')) || 0;
        if (filters.pricing === 'Under $15') return numPrice > 0 && numPrice < 15;
        if (filters.pricing === 'Under $30') return numPrice >= 15 && numPrice < 30;
        if (filters.pricing === '$30+') return numPrice >= 30;
        return true;
      });
    }

    result = [...result].sort((a, b) => {
      if (filters.sortBy === 'popular') {
        // Prioritize verified games with real official art at top of default Popular view
        const aVer = a.imageVerificationStatus === 'Verified' ? 1 : 0;
        const bVer = b.imageVerificationStatus === 'Verified' ? 1 : 0;
        if (aVer !== bVer) return bVer - aVer;
        return (b.reviewCount || 0) - (a.reviewCount || 0);
      }
      if (filters.sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      if (filters.sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (filters.sortBy === 'name-desc') return b.name.localeCompare(a.name);
      if (filters.sortBy === 'release-newest') return (b.releaseYear || 0) - (a.releaseYear || 0);
      return 0;
    });

    return result;
  }, [activeCatalog, filters]);

  const bookmarkedGames = useMemo(() => {
    return activeCatalog.filter((g) => bookmarkedIds.includes(g.id));
  }, [activeCatalog, bookmarkedIds]);

  const comparedGames = useMemo(() => {
    return activeCatalog.filter((g) => comparedIds.includes(g.id));
  }, [activeCatalog, comparedIds]);

  const handleFilterChange = useCallback((newFilters: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setVisibleCount(32);
  }, []);

  const handleResetFilters = useCallback(() => {
    setFilters({
      category: 'All',
      platform: 'All',
      pricing: 'All',
      sortBy: 'popular',
      searchQuery: '',
    });
    setVisibleCount(32);
  }, []);

  const handleToggleBookmark = useCallback((game: Game) => {
    setBookmarkedIds((prev) => {
      if (prev.includes(game.id)) {
        return prev.filter((id) => id !== game.id);
      }
      return [...prev, game.id];
    });
  }, []);

  const isBookmarked = useCallback(
    (id: number | string) => bookmarkedIds.includes(id),
    [bookmarkedIds]
  );

  const handleToggleCompare = useCallback(
    (game: Game) => {
      setComparedIds((prev) => {
        if (prev.includes(game.id)) {
          return prev.filter((id) => id !== game.id);
        }
        if (prev.length >= 4) {
          showToast('You can compare a maximum of 4 games at once.');
          return prev;
        }
        return [...prev, game.id];
      });
    },
    [showToast]
  );

  const isCompared = useCallback(
    (id: number | string) => comparedIds.includes(id),
    [comparedIds]
  );

  const handleRandomGame = useCallback(() => {
    const verifiedPool = activeCatalog.filter((g) => g.imageVerificationStatus === 'Verified');
    const pool = verifiedPool.length > 0 ? verifiedPool : activeCatalog;
    if (pool.length === 0) return;
    const randomIndex = Math.floor(Math.random() * pool.length);
    setSelectedGame(pool[randomIndex]);
  }, [activeCatalog]);

  const handleSignIn = useCallback(async () => {
    try {
      const signedIn = await signInWithGoogle();
      if (signedIn) {
        const adminStatus = await checkIsAdmin(signedIn);
        showToast(
          adminStatus
            ? `Signed in as Admin (${signedIn.email})`
            : `Signed in as ${signedIn.displayName || signedIn.email}`
        );
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Sign-in cancelled.');
    }
  }, [showToast]);

  const handleSignOut = useCallback(async () => {
    await signOutUser();
    if (currentTab === 'admin') setCurrentTab('browse');
    showToast('Signed out cleanly.');
  }, [currentTab, showToast]);

  const handleLoadMore = () => {
    sound.playClick();
    setVisibleCount((prev) => prev + 32);
  };

  return (
    <div className="min-h-screen bg-[#050508] text-white flex flex-col selection:bg-[#00D69A] selection:text-[#050508]">
      {/* GAMEHUB Loading Screen */}
      <LoadingScreen visible={showSplash} />

      {/* Non-blocking Toast Banner */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-[80] max-w-sm glass-panel bg-[#100C18]/95 border border-[#00D69A]/60 px-4 py-3 rounded-2xl text-xs font-bold text-[#00D69A] shadow-[0_0_24px_rgba(0,214,154,0.22)] animate-in fade-in slide-in-from-bottom-4">
          {toastMessage}
        </div>
      )}

      {/* Navigation Bar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        searchQuery={filters.searchQuery}
        setSearchQuery={(query) => handleFilterChange({ searchQuery: query })}
        bookmarksCount={bookmarkedIds.length}
        onOpenBookmarks={() => setIsBookmarksOpen(true)}
        onRandomGame={handleRandomGame}
        onOpenCompare={() => setIsCompareOpen(true)}
        compareCount={comparedIds.length}
        onSelectGame={(game) => setSelectedGame(game)}
        onOpenImporter={() => setIsImporterOpen(true)}
        user={user}
        isAdmin={isAdmin}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
      />

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6">
        {currentTab === 'browse' && (
          <div className="space-y-6">
            {!filters.searchQuery && (
              <HeroBanner
                featuredGames={featuredGames}
                onSelectGame={(game) => setSelectedGame(game)}
                isBookmarked={isBookmarked}
                onToggleBookmark={handleToggleBookmark}
              />
            )}

            <FilterBar
              filters={filters}
              onFilterChange={handleFilterChange}
              onResetFilters={handleResetFilters}
              totalGamesCount={activeCatalog.length}
              filteredGamesCount={filteredGames.length}
              viewMode={viewMode}
              setViewMode={setViewMode}
            />

            {filteredGames.length === 0 ? (
              <div className="text-center py-20 glass-panel bg-[#100C18]/90 border border-[#38204F] rounded-3xl space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-[#0B0912] border border-[#A020F0]/50 flex items-center justify-center mx-auto text-[#C45AFF]">
                  <span className="text-2xl font-mono font-bold">0</span>
                </div>
                <h3 className="font-display font-black text-xl text-white">No games matched your criteria</h3>
                <p className="text-xs sm:text-sm text-[#B8B4C2] max-w-md mx-auto">
                  Try adjusting your category, platform, pricing filters, or search keywords.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-5 py-2.5 rounded-xl neon-glow-btn text-white font-black text-xs uppercase cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="space-y-8">
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6'
                      : viewMode === 'compact'
                      ? 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3'
                      : 'space-y-3'
                  }
                >
                  {filteredGames.slice(0, visibleCount).map((game) => (
                    <GameCard
                      key={game.gameId || game.id}
                      game={game}
                      onSelectGame={(g) => setSelectedGame(g)}
                      isBookmarked={isBookmarked(game.id)}
                      onToggleBookmark={handleToggleBookmark}
                      isCompared={isCompared(game.id)}
                      onToggleCompare={handleToggleCompare}
                      viewMode={viewMode}
                    />
                  ))}
                </div>

                {visibleCount < filteredGames.length && (
                  <div className="text-center pt-4">
                    <button
                      onClick={handleLoadMore}
                      className="px-8 py-3.5 rounded-2xl bg-[#100C18] hover:bg-[#191127] border border-[#38204F] hover:border-[#A020F0] text-[#C45AFF] hover:text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-[0_0_24px_rgba(160,32,240,0.18)] transition-all cursor-pointer font-mono tabular-nums"
                    >
                      Load More Games (+32) • Showing {Math.min(visibleCount, filteredGames.length).toLocaleString()} of {filteredGames.length.toLocaleString()}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {currentTab === 'categories' && (
          <CategoriesView
            onSelectCategory={(category) => {
              handleFilterChange({ category });
              setCurrentTab('browse');
            }}
          />
        )}

        {currentTab === 'platforms' && (
          <PlatformsView
            onSelectPlatform={(platform) => {
              handleFilterChange({ platform });
              setCurrentTab('browse');
            }}
            onSelectGame={(game) => setSelectedGame(game)}
          />
        )}

        {currentTab === 'top100' && (
          <Top100View
            onSelectGame={(game) => setSelectedGame(game)}
            isBookmarked={isBookmarked}
            onToggleBookmark={handleToggleBookmark}
          />
        )}

        {currentTab === 'about' && (
          <AboutView
            onNavigateToBrowse={() => setCurrentTab('browse')}
            onNavigateToTeam={() => setCurrentTab('team')}
          />
        )}

        {currentTab === 'team' && (
          <TeamView
            onNavigateToBrowse={() => setCurrentTab('browse')}
            onNavigateToAbout={() => setCurrentTab('about')}
          />
        )}

        {currentTab === 'admin' && (
          <AdminPanel
            games={activeCatalog}
            user={user}
            isAdmin={isAdmin}
            onSignIn={handleSignIn}
            onSignOut={handleSignOut}
            initialEditGame={adminEditTarget}
            onClearInitialEdit={() => setAdminEditTarget(null)}
          />
        )}

        {(currentTab === 'privacy' || currentTab === 'terms' || currentTab === 'disclaimer') && (
          <LegalPages
            tab={currentTab}
            onBackToBrowse={() => setCurrentTab('browse')}
          />
        )}
      </main>

      {/* Modals & Drawers */}
      {selectedGame && (
        <GameDetailsModal
          game={selectedGame}
          onClose={() => setSelectedGame(null)}
          onSelectGame={(g) => setSelectedGame(g)}
          isBookmarked={isBookmarked(selectedGame.id)}
          onToggleBookmark={handleToggleBookmark}
          onToggleCompare={handleToggleCompare}
          isCompared={isCompared(selectedGame.id)}
          isAdmin={isAdmin}
          onEditInAdmin={(g) => {
            setSelectedGame(null);
            setAdminEditTarget(g);
            setCurrentTab('admin');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {isImporterOpen && (
        <GameImporterModal
          isOpen={isImporterOpen}
          onClose={() => setIsImporterOpen(false)}
          onImportComplete={() => {
            setActiveCatalog(gameDataLayer.getAllGames());
          }}
        />
      )}

      <BookmarksDrawer
        isOpen={isBookmarksOpen}
        onClose={() => setIsBookmarksOpen(false)}
        bookmarkedGames={bookmarkedGames}
        onRemoveBookmark={handleToggleBookmark}
        onClearAll={() => setBookmarkedIds([])}
        onSelectGame={(g) => setSelectedGame(g)}
      />

      <CompareGamesModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        comparedGames={comparedGames}
        onRemoveGame={handleToggleCompare}
        onClearAll={() => setComparedIds([])}
        onSelectGame={(g) => setSelectedGame(g)}
      />

      <Footer
        onSelectCategory={(cat) => {
          handleFilterChange({ category: cat });
          setCurrentTab('browse');
        }}
        onSelectPlatform={(plat) => {
          handleFilterChange({ platform: plat });
          setCurrentTab('browse');
        }}
        onSelectTab={(tab) => setCurrentTab(tab)}
      />
    </div>
  );
}
