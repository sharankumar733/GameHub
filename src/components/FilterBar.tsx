import React, { useMemo } from 'react';
import {
  RotateCcw,
  Grid3X3,
  List,
  ChevronDown,
  LayoutGrid,
} from 'lucide-react';
import { FilterState, Platform, GameCategory, PricingFilter, SortOption } from '../types';
import { categories, platforms } from '../data';
import { gameDataLayer } from '../utils/gameDataLayer';
import { sound } from '../utils/sound';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (filters: Partial<FilterState>) => void;
  onResetFilters?: () => void;
  totalGamesCount?: number;
  filteredGamesCount?: number;
  totalCount?: number;
  viewMode?: 'grid' | 'list' | 'compact';
  setViewMode?: (mode: 'grid' | 'list' | 'compact') => void;
  onViewModeChange?: (mode: 'grid' | 'list' | 'compact') => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onFilterChange,
  onResetFilters = () => {},
  totalGamesCount,
  filteredGamesCount,
  totalCount,
  viewMode = 'grid',
  setViewMode,
  onViewModeChange,
}) => {
  const changeViewMode = setViewMode || onViewModeChange || (() => {});
  const displayTotal = totalGamesCount ?? totalCount ?? 11000;
  const displayFiltered = filteredGamesCount ?? totalCount ?? 0;

  const isFiltered =
    filters.category !== 'All' ||
    filters.platform !== 'All' ||
    filters.pricing !== 'All' ||
    filters.searchQuery !== '';

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'popular', label: 'Most Popular' },
    { value: 'release-newest', label: 'Latest Games' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'name-asc', label: 'Name (A to Z)' },
    { value: 'name-desc', label: 'Name (Z to A)' },
  ];

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    const all = gameDataLayer.getAllGames();
    for (const g of all) {
      counts[g.category] = (counts[g.category] || 0) + 1;
    }
    return counts;
  }, [displayTotal]);

  const pricingOptions: { value: PricingFilter; label: string }[] = [
    { value: 'All', label: 'All Pricing' },
    { value: 'Free to Play', label: 'Free to Play' },
    { value: 'Under $15', label: 'Under $15' },
    { value: 'Under $30', label: 'Under $30' },
    { value: '$30+', label: 'Premium ($30+)' },
  ];

  return (
    <div className="glass-panel rounded-2xl p-4 mb-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <select
              value={filters.platform}
              onChange={(e) => {
                sound.playFilter();
                onFilterChange({ platform: e.target.value as Platform | 'All' });
              }}
              aria-label="Filter by platform"
              className="appearance-none bg-[#050508] text-white text-xs font-semibold pl-3.5 pr-9 py-2.5 rounded-xl border border-[#38204F] hover:border-[#A020F0] focus:outline-none focus:border-[#00D69A] cursor-pointer transition-colors"
            >
              <option value="All">All Platforms ({platforms.length})</option>
              {platforms.map((p) => (
                <option key={p.name} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#C45AFF] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={filters.pricing}
              onChange={(e) => {
                sound.playFilter();
                onFilterChange({ pricing: e.target.value as PricingFilter });
              }}
              aria-label="Filter by pricing"
              className="appearance-none bg-[#050508] text-white text-xs font-semibold pl-3.5 pr-9 py-2.5 rounded-xl border border-[#38204F] hover:border-[#A020F0] focus:outline-none focus:border-[#00D69A] cursor-pointer transition-colors"
            >
              {pricingOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#00D69A] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={filters.sortBy}
              onChange={(e) => {
                sound.playFilter();
                onFilterChange({ sortBy: e.target.value as SortOption });
              }}
              aria-label="Sort games"
              className="appearance-none bg-[#050508] text-white text-xs font-semibold pl-3.5 pr-9 py-2.5 rounded-xl border border-[#38204F] hover:border-[#A020F0] focus:outline-none focus:border-[#00D69A] cursor-pointer transition-colors"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#C45AFF] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {isFiltered && (
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onResetFilters();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-[#00D69A] hover:text-white bg-[#0B0912] hover:bg-[#A020F0]/25 border border-[#38204F] hover:border-[#00D69A]/70 transition-colors cursor-pointer"
              title="Reset all filters"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>

        {/* View Mode Segmented Switcher */}
        <div className="flex items-center gap-1 bg-[#050508] p-1 rounded-xl border border-[#38204F]">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              changeViewMode('grid');
            }}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-gradient-to-r from-[#00D69A] to-[#A020F0] text-white shadow-[0_0_12px_rgba(160,32,240,0.4)]'
                : 'text-[#B8B4C2] hover:text-white'
            }`}
            title="Grid view"
            aria-label="Grid view"
          >
            <LayoutGrid className="w-4 h-4" />
            <span className="hidden sm:inline">Grid</span>
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              changeViewMode('list');
            }}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              viewMode === 'list'
                ? 'bg-gradient-to-r from-[#00D69A] to-[#A020F0] text-white shadow-[0_0_12px_rgba(160,32,240,0.4)]'
                : 'text-[#B8B4C2] hover:text-white'
            }`}
            title="List view"
            aria-label="List view"
          >
            <List className="w-4 h-4" />
            <span className="hidden sm:inline">List</span>
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              changeViewMode('compact');
            }}
            className={`p-1.5 rounded-lg transition-all cursor-pointer ${
              viewMode === 'compact'
                ? 'bg-gradient-to-r from-[#00D69A] to-[#A020F0] text-white shadow-[0_0_12px_rgba(160,32,240,0.4)]'
                : 'text-[#B8B4C2] hover:text-white'
            }`}
            title="Compact view"
            aria-label="Compact view"
          >
            <Grid3X3 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Category Quick Filter Bar */}
      <div className="pt-3 border-t border-[#38204F]">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            type="button"
            onClick={() => {
              sound.playFilter();
              onFilterChange({ category: 'All' });
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 whitespace-nowrap flex items-center gap-2 cursor-pointer ${
              filters.category === 'All'
                ? 'bg-[#00D69A]/15 text-[#00D69A] border border-[#00D69A] shadow-[0_0_14px_rgba(0,214,154,0.22)]'
                : 'bg-[#050508] text-[#B8B4C2] hover:text-white border border-[#38204F] hover:border-[#A020F0]'
            }`}
          >
            <span>All Genres</span>
            <span className="font-mono text-[11px] opacity-80 tabular-nums">
              {(displayTotal ?? 0).toLocaleString()}
            </span>
          </button>

          {categories.map((cat) => {
            const trueCount = (categoryCounts[cat.name] || cat.gameCount || 0).toLocaleString();
            const isCatActive = filters.category === cat.name;
            return (
              <button
                type="button"
                key={cat.id}
                onClick={() => {
                  sound.playFilter();
                  onFilterChange({ category: isCatActive ? 'All' : (cat.name as GameCategory) });
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 whitespace-nowrap flex items-center gap-2 cursor-pointer ${
                  isCatActive
                    ? 'bg-[#00D69A]/15 text-[#00D69A] border border-[#00D69A] shadow-[0_0_14px_rgba(0,214,154,0.22)]'
                    : 'bg-[#050508] text-[#B8B4C2] hover:text-white border border-[#38204F] hover:border-[#A020F0]'
                }`}
              >
                <span>{cat.name}</span>
                <span className="font-mono text-[11px] opacity-75 tabular-nums">{trueCount}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Counter */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#B8B4C2]">
        <div className="tabular-nums">
          Showing <strong className="text-[#00D69A] font-bold">{(displayFiltered ?? 0).toLocaleString()}</strong> of{' '}
          <strong className="text-white font-bold">{(displayTotal ?? 0).toLocaleString()}</strong> verified games
        </div>
        {filters.searchQuery && (
          <div className="text-[#C45AFF] font-semibold truncate max-w-[220px] sm:max-w-none">
            Search: "{filters.searchQuery}"
          </div>
        )}
      </div>
    </div>
  );
};
