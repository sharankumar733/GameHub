import React, { useState } from 'react';
import { WRESTLERS } from '../../data/wrestlingData';
import { Wrestler, Division } from '../../types/wrestling';
import { Search, Trophy, Shield, Flame, CheckCircle2, ChevronRight, Filter } from 'lucide-react';
import { sound } from '../../utils/sound';

interface RosterViewProps {
  onInspectWrestler: (wrestler: Wrestler) => void;
  onSelectWrestler: (wrestler: Wrestler) => void;
  activeWrestlerId: string;
}

export const RosterView: React.FC<RosterViewProps> = ({
  onInspectWrestler,
  onSelectWrestler,
  activeWrestlerId
}) => {
  const [search, setSearch] = useState('');
  const [divisionFilter, setDivisionFilter] = useState<Division | 'ALL'>('ALL');
  const [alignmentFilter, setAlignmentFilter] = useState<'ALL' | 'Face' | 'Heel'>('ALL');

  const filtered = WRESTLERS.filter((w) => {
    const matchesSearch = w.name.toLowerCase().includes(search.toLowerCase()) || 
                          w.nickname.toLowerCase().includes(search.toLowerCase());
    const matchesDiv = divisionFilter === 'ALL' || w.division === divisionFilter;
    const matchesAlign = alignmentFilter === 'ALL' || w.alignment === alignmentFilter;
    return matchesSearch && matchesDiv && matchesAlign;
  });

  return (
    <div className="py-10 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Title & Filter Header */}
      <div className="mb-10 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400 mb-1">
          <Shield className="w-4 h-4 text-emerald-400" />
          <span>ROSTER DATABASE</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
          APEX SUPERSTARS <span className="text-emerald-400">ROSTER</span>
        </h1>
        <p className="text-zinc-400 text-sm mt-1 max-w-2xl">
          Browse all licensed fighters, inspect their complete combat move cards, or set your designated champion.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-emerald-500/25 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by superstar name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-black/60 rounded-xl border border-emerald-500/30 text-white placeholder-zinc-500 text-xs focus:outline-none focus:border-emerald-400"
          />
        </div>

        {/* Division Filters */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {(['ALL', 'Heavyweight', 'Women', 'Cruiserweight'] as const).map((div) => (
            <button
              key={div}
              onClick={() => {
                sound.playFilter();
                setDivisionFilter(div);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase transition-all ${
                divisionFilter === div
                  ? 'bg-emerald-500 text-black font-black shadow-md'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-emerald-500/20'
              }`}
            >
              {div === 'ALL' ? 'ALL DIVISIONS' : div}
            </button>
          ))}
        </div>
      </div>

      {/* Wrestler Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((wrestler) => {
          const isActive = wrestler.id === activeWrestlerId;
          return (
            <div
              key={wrestler.id}
              className={`glass-panel glass-panel-hover rounded-3xl overflow-hidden border p-4 flex flex-col justify-between group transition-all duration-300 ${
                isActive ? 'border-emerald-400 shadow-xl shadow-emerald-500/20' : 'border-emerald-500/20'
              }`}
            >
              {/* Wrestler Portrait */}
              <div className="relative w-full h-56 rounded-2xl overflow-hidden mb-4 border border-emerald-500/30 bg-black/40">
                <img
                  src={wrestler.portraitLarge}
                  alt={wrestler.name}
                  className="w-full h-full object-cover object-top filter brightness-95 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030604] via-transparent to-transparent" />

                {/* Rating Badge */}
                <div className="absolute top-2 left-2 px-2.5 py-1 rounded-xl bg-black/80 text-emerald-400 border border-emerald-500/40 text-xs font-black">
                  OVR {wrestler.overallRating}
                </div>

                {/* Championship Tag */}
                {wrestler.championshipStatus && (
                  <div className="absolute bottom-2 left-2 right-2 px-2 py-1 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-black uppercase text-center truncate backdrop-blur-md">
                    ★ {wrestler.championshipStatus}
                  </div>
                )}
              </div>

              {/* Wrestler Details */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
                    {wrestler.nickname}
                  </div>
                  <h3 className="text-base font-black text-white uppercase tracking-tight line-clamp-1 mb-1 group-hover:text-emerald-300 transition-colors">
                    {wrestler.name}
                  </h3>
                  <div className="text-xs text-zinc-400 mb-3">
                    {wrestler.division} • {wrestler.weight}
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2 pt-3 border-t border-emerald-500/15">
                  <button
                    onClick={() => {
                      sound.playNeonClick();
                      onInspectWrestler(wrestler);
                    }}
                    className="w-full py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-emerald-500/30 text-zinc-200 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>VIEW PROFILE</span>
                    <ChevronRight className="w-3.5 h-3.5 text-emerald-400" />
                  </button>

                  <button
                    onClick={() => {
                      sound.playSuccess();
                      onSelectWrestler(wrestler);
                    }}
                    className={`w-full py-2 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                      isActive
                        ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-400/60'
                        : 'neon-glow-btn text-black'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isActive ? 'ACTIVE' : 'SELECT'}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
