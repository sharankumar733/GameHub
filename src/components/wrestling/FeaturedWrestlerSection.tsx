import React, { useState } from 'react';
import { Wrestler } from '../../types/wrestling';
import { WRESTLERS } from '../../data/wrestlingData';
import { Trophy, Flame, Shield, Zap, CheckCircle2, ChevronRight, Award } from 'lucide-react';
import { sound } from '../../utils/sound';

interface FeaturedWrestlerSectionProps {
  activeWrestler: Wrestler;
  onSelectWrestler: (wrestler: Wrestler) => void;
  onViewProfile: (wrestler: Wrestler) => void;
}

export const FeaturedWrestlerSection: React.FC<FeaturedWrestlerSectionProps> = ({
  activeWrestler,
  onSelectWrestler,
  onViewProfile
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const wrestler = WRESTLERS[currentIdx] || activeWrestler;

  const handleNext = (idx: number) => {
    sound.playNeonClick();
    setCurrentIdx(idx);
  };

  const isCurrentActive = activeWrestler.id === wrestler.id;

  return (
    <section className="relative py-12 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400 mb-1">
            <Shield className="w-4 h-4" />
            <span>FEATURED SUPERSTAR SPOTLIGHT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            TITANS OF THE <span className="text-emerald-400">OCTAGON RING</span>
          </h2>
        </div>

        {/* Superstar Selector Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          {WRESTLERS.slice(0, 5).map((w, idx) => (
            <button
              key={w.id}
              onClick={() => handleNext(idx)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                currentIdx === idx
                  ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/30 font-black'
                  : 'bg-emerald-950/40 text-zinc-400 hover:text-white border border-emerald-500/20'
              }`}
            >
              {w.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main 3D Layered Glass Profile Card */}
      <div className="relative pt-12 sm:pt-16">
        {/* The Glass Container */}
        <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-emerald-500/30 relative overflow-hidden shadow-2xl">
          
          {/* Subtle Ambient Back-glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Wrestler Data & Stats (lg:col-span-7) */}
            <div className="lg:col-span-7 relative z-10">
              
              {/* Championship Status Header */}
              {wrestler.championshipStatus && (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500/20 to-emerald-500/20 border border-amber-400/40 text-amber-300 text-xs font-black tracking-wider uppercase mb-4 shadow-md">
                  <Trophy className="w-4 h-4 text-amber-400 animate-pulse" />
                  <span>{wrestler.championshipStatus}</span>
                </div>
              )}

              {/* Wrestler Name & Nickname */}
              <div className="mb-4">
                <div className="text-emerald-400 font-bold text-sm tracking-widest uppercase mb-1">
                  {wrestler.nickname}
                </div>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight uppercase leading-none">
                  {wrestler.name}
                </h3>
              </div>

              {/* Quick Specs Bar */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 py-3 border-y border-emerald-500/20 mb-6 text-xs sm:text-sm">
                <div>
                  <span className="text-zinc-400 block text-[10px] uppercase tracking-wider font-semibold">WEIGHT CLASS</span>
                  <span className="text-white font-bold">{wrestler.weightClass}</span>
                </div>
                <div className="w-px h-8 bg-emerald-500/20" />
                <div>
                  <span className="text-zinc-400 block text-[10px] uppercase tracking-wider font-semibold">HOMETOWN</span>
                  <span className="text-white font-bold">{wrestler.hometown}</span>
                </div>
                <div className="w-px h-8 bg-emerald-500/20" />
                <div>
                  <span className="text-zinc-400 block text-[10px] uppercase tracking-wider font-semibold">RECORD</span>
                  <span className="text-emerald-400 font-bold">{wrestler.careerWins}W - {wrestler.careerLosses}L</span>
                </div>
                <div className="w-px h-8 bg-emerald-500/20" />
                <div>
                  <span className="text-zinc-400 block text-[10px] uppercase tracking-wider font-semibold">ALIGNMENT</span>
                  <span className={`font-bold ${wrestler.alignment === 'Face' ? 'text-blue-400' : 'text-red-400'}`}>
                    {wrestler.alignment.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Signatures & Finishers */}
              <div className="space-y-3 mb-8">
                <div className="p-3 rounded-2xl bg-zinc-950/60 border border-emerald-500/20 flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-red-500/20 text-red-400 shrink-0 mt-0.5">
                    <Flame className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">PRIMARY FINISHER</div>
                    <div className="text-sm font-black text-white">{wrestler.finisher}</div>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-zinc-950/60 border border-emerald-500/20 flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">SIGNATURE MOVE</div>
                    <div className="text-sm font-black text-white">{wrestler.signatureMove}</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons: VIEW PROFILE & SELECT WRESTLER */}
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
                <button
                  onClick={() => {
                    sound.playNeonClick();
                    onViewProfile(wrestler);
                  }}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl glass-panel glass-panel-hover text-zinc-200 hover:text-emerald-300 font-bold text-sm tracking-wider uppercase flex items-center justify-center gap-2 border border-emerald-500/30 transition-all focus:outline-none"
                >
                  <span>VIEW FULL PROFILE</span>
                  <ChevronRight className="w-4 h-4 text-emerald-400" />
                </button>

                <button
                  onClick={() => {
                    sound.playSuccess();
                    onSelectWrestler(wrestler);
                  }}
                  className={`w-full sm:w-auto px-7 py-3.5 rounded-xl font-black text-sm tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-lg focus:outline-none ${
                    isCurrentActive
                      ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-400/60 cursor-default'
                      : 'neon-glow-btn text-black'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isCurrentActive ? 'ACTIVE SUPERSTAR' : 'SELECT WRESTLER'}</span>
                </button>
              </div>

            </div>

            {/* Right Column: Layered 3D Portrait Extending Slightly Outside Glass Card */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              
              {/* OVR Rating Floating Glass Badge */}
              <div className="absolute top-2 left-2 z-20 glass-panel rounded-2xl p-3 sm:p-4 border border-emerald-500/40 shadow-xl shadow-emerald-950/60">
                <div className="text-[10px] font-black uppercase tracking-widest text-emerald-400">OVERALL</div>
                <div className="text-3xl sm:text-4xl font-black text-white tracking-tighter leading-none">
                  {wrestler.overallRating}
                </div>
              </div>

              {/* Layered 3D Portrait Image */}
              <div className="relative w-full max-w-[340px] sm:max-w-[400px] aspect-[4/5] rounded-3xl overflow-hidden border-2 border-emerald-500/40 shadow-[0_0_40px_rgba(34,197,94,0.3)] group">
                <img 
                  src={wrestler.portraitLarge} 
                  alt={wrestler.name}
                  className="w-full h-full object-cover object-top filter brightness-95 contrast-105 group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Emerald Gradient Overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#030604] via-transparent to-transparent opacity-80" />

                {/* Sub-label inside portrait */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs">
                  <span className="font-bold text-white bg-black/60 px-3 py-1 rounded-lg backdrop-blur-md border border-white/10">
                    {wrestler.height} • {wrestler.weight}
                  </span>
                  <span className="font-black text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-lg backdrop-blur-md border border-emerald-500/30">
                    APEX TIER
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
