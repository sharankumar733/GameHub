import React, { useState, useMemo } from 'react';
import {
  Layers,
  ChevronRight,
  Search,
  X,
} from 'lucide-react';
import { categories } from '../data/categories';
import { allGames } from '../data';
import { GameCategory } from '../types';
import { GameImage } from './GameImage';
import { verifyGameMedia } from '../utils/imageVerification';
import { sound } from '../utils/sound';

interface CategoriesViewProps {
  onSelectCategory: (category: GameCategory) => void;
}

export const CategoriesView: React.FC<CategoriesViewProps> = ({ onSelectCategory }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return categories;

    return categories.filter((cat) => {
      const name = String(cat.name || '').toLowerCase();
      const desc = String(cat.description || '').toLowerCase();
      return name.includes(q) || desc.includes(q);
    });
  }, [searchQuery]);

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300 pb-8">
      {/* View Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[#00D69A] text-xs font-black uppercase tracking-widest">
            <Layers className="w-4 h-4 text-[#C45AFF]" />
            <span>GAMEHUB Genres</span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight">
            Browse by{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C45AFF] via-[#A020F0] to-[#00D69A]">
              Category
            </span>
          </h2>
          <p className="text-[#B8B4C2] text-xs sm:text-sm max-w-2xl">
            Explore all 18 curated gaming genres featuring{' '}
            <span className="font-mono font-bold text-white tabular-nums">
              {(allGames?.length ?? 11000).toLocaleString()}
            </span>{' '}
            verified titles across mobile, PC, and consoles.
          </p>
        </div>

        {/* Search genres */}
        <div className="w-full md:w-72 relative">
          <Search className="w-4 h-4 text-[#C45AFF] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#0B0912] text-white placeholder-[#B8B4C2]/60 text-xs rounded-xl pl-10 pr-9 py-2.5 border border-[#38204F] focus:outline-none focus:border-[#A020F0] focus:shadow-[0_0_16px_rgba(160,32,240,0.3)] transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B8B4C2] hover:text-white cursor-pointer"
              aria-label="Clear category search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {filteredCategories.map((cat, idx) => {
          const gamesInCat = allGames.filter((g) => g.category === cat.name);
          const verifiedFirst = [...gamesInCat].sort(
            (a, b) =>
              (b.imageVerificationStatus === 'Verified' ? 1 : 0) -
              (a.imageVerificationStatus === 'Verified' ? 1 : 0)
          );
          const sampleGames = verifiedFirst.slice(0, 3);
          const catCount = cat.gameCount || gamesInCat.length || 500;
          const isEven = idx % 2 === 0;

          return (
            <div
              key={cat.id}
              onClick={() => {
                sound.playClick();
                onSelectCategory(cat.name as GameCategory);
              }}
              className="group glass-panel glass-panel-hover card-3d-hover rounded-2xl sm:rounded-3xl p-5 border border-[#38204F] hover:border-[#A020F0] transition-all duration-300 cursor-pointer flex flex-col justify-between bg-[#100C18]/95"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl sm:text-3xl p-2 rounded-2xl bg-[#0B0912] border border-[#38204F] group-hover:border-[#A020F0]/60 group-hover:scale-105 transition-all">
                      {cat.icon || '🎮'}
                    </span>
                    <div>
                      <h3 className="font-display font-black text-base sm:text-lg text-white group-hover:text-[#00D69A] transition-colors">
                        {cat.name}
                      </h3>
                      <span
                        className={`text-[11px] font-mono font-bold tabular-nums ${
                          isEven ? 'text-[#00D69A]' : 'text-[#C45AFF]'
                        }`}
                      >
                        {catCount.toLocaleString()} {catCount === 1 ? 'Game' : 'Games'}
                      </span>
                    </div>
                  </div>

                  <div className="w-8 h-8 rounded-xl bg-[#0B0912] border border-[#38204F] group-hover:border-[#00D69A]/60 flex items-center justify-center text-[#B8B4C2] group-hover:text-[#00D69A] transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>

                <p className="text-xs text-[#B8B4C2] line-clamp-2 leading-relaxed mb-4">
                  {cat.description}
                </p>

                {/* Sample Verified Games Mini Showcase */}
                {sampleGames.length > 0 && (
                  <div className="space-y-1.5 pt-3 border-t border-[#38204F]/70">
                    <span className="text-[10px] text-[#B8B4C2]/80 uppercase font-bold tracking-wider block">
                      Featured in this genre
                    </span>
                    <div className="flex items-center gap-2">
                      {sampleGames.map((g) => {
                        const media = verifyGameMedia(g);
                        return (
                          <div
                            key={media.gameId}
                            className="w-11 h-11 rounded-xl overflow-hidden bg-[#050508] border border-[#38204F] flex-shrink-0"
                            title={g.name}
                          >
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
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-[#38204F]/70 flex items-center justify-between text-xs font-bold text-[#B8B4C2] group-hover:text-[#00D69A] transition-colors">
                <span>View All Titles</span>
                <span className="text-[#C45AFF] font-black group-hover:translate-x-0.5 transition-transform">
                  →
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
