import React, { useState } from 'react';
import { CHAMPIONSHIPS } from '../../data/wrestlingData';
import { Championship } from '../../types/wrestling';
import { Trophy, Shield, Award, Sparkles, ChevronRight, Eye } from 'lucide-react';
import { sound } from '../../utils/sound';

interface ChampionshipShowcaseProps {
  onInspectChampionship: (champ: Championship) => void;
}

export const ChampionshipShowcase: React.FC<ChampionshipShowcaseProps> = ({ onInspectChampionship }) => {
  const [selectedBelt, setSelectedBelt] = useState<string>(CHAMPIONSHIPS[0].id);

  return (
    <section className="relative py-12 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400 mb-1">
            <Trophy className="w-4 h-4 text-emerald-400" />
            <span>HALL OF GOLD & GLORY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            CHAMPIONSHIP <span className="text-emerald-400">SHOWCASE</span>
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-zinc-400 max-w-md">
          The ultimate prizes in professional sports entertainment. Hand-crafted with authentic gold inlays and real-time defense records.
        </p>
      </div>

      {/* Floating Glass Belt Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {CHAMPIONSHIPS.map((belt) => {
          const isSelected = selectedBelt === belt.id;
          return (
            <div
              key={belt.id}
              onClick={() => {
                sound.playNeonClick();
                setSelectedBelt(belt.id);
              }}
              className={`glass-panel glass-panel-hover rounded-3xl p-6 border flex flex-col justify-between cursor-pointer transition-all duration-300 relative group overflow-hidden ${
                isSelected
                  ? 'border-emerald-400 shadow-2xl shadow-emerald-500/20 bg-emerald-950/40'
                  : 'border-emerald-500/20 hover:border-emerald-500/50'
              }`}
            >
              {/* Gold/Emerald Sheen Ambient Glow */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl group-hover:bg-emerald-400/20 transition-all pointer-events-none" />

              <div>
                {/* Brand Pill */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider bg-black/60 text-emerald-400 border border-emerald-500/30">
                    {belt.brand}
                  </span>
                  <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{belt.prestige} PTS</span>
                  </div>
                </div>

                {/* Dominant Belt Visual Artwork */}
                <div className="relative w-full h-44 rounded-2xl overflow-hidden mb-5 border border-emerald-500/30 bg-black/40 flex items-center justify-center p-2 group-hover:border-emerald-400/60 transition-all">
                  <img
                    src={belt.beltImage}
                    alt={belt.name}
                    className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 group-hover:brightness-105 transition-transform duration-500"
                  />
                  {/* Glowing reflections */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  {/* Floating Belt Emblem */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-20 h-20 rounded-full border border-amber-400/50 flex items-center justify-center bg-black/40 backdrop-blur-sm shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                      <Trophy className="w-8 h-8 text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
                    </div>
                  </div>
                </div>

                {/* Title Name */}
                <h3 className="text-lg font-black text-white uppercase tracking-tight line-clamp-2 mb-3 group-hover:text-emerald-300 transition-colors">
                  {belt.name}
                </h3>

                {/* Current Reign Holder */}
                <div className="p-3 rounded-2xl bg-zinc-950/70 border border-emerald-500/15 mb-4 flex items-center gap-3">
                  <img
                    src={belt.holderImage}
                    alt={belt.holderName}
                    className="w-10 h-10 rounded-xl object-cover border border-emerald-500/40"
                  />
                  <div className="overflow-hidden">
                    <div className="text-[10px] text-zinc-400 uppercase font-semibold">REIGNING CHAMPION</div>
                    <div className="text-xs font-bold text-white truncate">{belt.holderName}</div>
                  </div>
                </div>
              </div>

              {/* Reign Stats & Inspect Trigger */}
              <div>
                <div className="grid grid-cols-2 gap-2 text-center py-2.5 border-t border-emerald-500/20 mb-4 text-xs">
                  <div>
                    <span className="block text-[10px] text-zinc-400 font-semibold uppercase">REIGN</span>
                    <span className="font-black text-emerald-400">{belt.reignDays} DAYS</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-zinc-400 font-semibold uppercase">DEFENSES</span>
                    <span className="font-black text-white">{belt.defenses} RETENTIONS</span>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    sound.playNeonClick();
                    onInspectChampionship(belt);
                  }}
                  className="w-full py-2.5 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/40 text-emerald-300 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all focus:outline-none"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>INSPECT BELT</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
