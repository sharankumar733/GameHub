import React from 'react';
import { Wrestler } from '../../types/wrestling';
import { X, Trophy, Shield, Zap, Flame, Award, CheckCircle2, Music } from 'lucide-react';
import { sound } from '../../utils/sound';

interface WrestlerProfileModalProps {
  wrestler: Wrestler;
  onClose: () => void;
  onSelectAsActive: (wrestler: Wrestler) => void;
  isActive: boolean;
}

export const WrestlerProfileModal: React.FC<WrestlerProfileModalProps> = ({
  wrestler,
  onClose,
  onSelectAsActive,
  isActive
}) => {
  const statKeys: { key: keyof typeof wrestler.stats; label: string }[] = [
    { key: 'striking', label: 'STRIKING POWER' },
    { key: 'grappling', label: 'GRAPPLING TECH' },
    { key: 'submission', label: 'SUBMISSION FINESSE' },
    { key: 'durability', label: 'DURABILITY / ARMOR' },
    { key: 'agility', label: 'AERIAL AGILITY' },
    { key: 'charisma', label: 'CROWD CHARISMA' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-4xl glass-panel rounded-3xl border border-emerald-500/40 p-5 sm:p-8 shadow-2xl shadow-emerald-950/80 my-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-zinc-900 border border-emerald-500/30 text-zinc-300 hover:text-white transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Portrait & Rating */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[320px] aspect-[4/5] rounded-3xl overflow-hidden border-2 border-emerald-500/40 shadow-[0_0_35px_rgba(34,197,94,0.3)] mb-4">
              <img
                src={wrestler.portraitLarge}
                alt={wrestler.name}
                className="w-full h-full object-cover object-top filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030604] via-transparent to-transparent opacity-80" />

              {/* Overall Rating Pill */}
              <div className="absolute top-3 left-3 glass-panel px-3 py-1.5 rounded-xl border border-emerald-500/50">
                <span className="text-[10px] block font-black uppercase text-emerald-400">OVERALL</span>
                <span className="text-2xl font-black text-white">{wrestler.overallRating}</span>
              </div>

              {/* Alignment Badge */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-bold">
                <span className="px-2.5 py-1 rounded-lg bg-black/70 text-white border border-white/10">
                  {wrestler.height} • {wrestler.weight}
                </span>
                <span className={`px-2.5 py-1 rounded-lg border ${
                  wrestler.alignment === 'Face' ? 'bg-blue-950/80 text-blue-300 border-blue-500/40' : 'bg-red-950/80 text-red-300 border-red-500/40'
                }`}>
                  {wrestler.alignment.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Select Active Superstar Button */}
            <button
              onClick={() => {
                sound.playSuccess();
                onSelectAsActive(wrestler);
              }}
              className={`w-full max-w-[320px] py-3.5 rounded-xl font-black text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg ${
                isActive
                  ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-400/60'
                  : 'neon-glow-btn text-black'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isActive ? 'CURRENT ACTIVE SUPERSTAR' : 'SET AS MAIN SUPERSTAR'}</span>
            </button>
          </div>

          {/* Right Column: Bio, Radar Stats, Moves */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              {wrestler.championshipStatus && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black tracking-wider uppercase mb-2">
                  <Trophy className="w-3.5 h-3.5 text-amber-400" />
                  <span>{wrestler.championshipStatus}</span>
                </div>
              )}
              <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                {wrestler.nickname}
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                {wrestler.name}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 mt-2 leading-relaxed">
                {wrestler.bio}
              </p>
            </div>

            {/* Career Record & Hometown */}
            <div className="grid grid-cols-3 gap-3 p-3 rounded-2xl bg-zinc-950/60 border border-emerald-500/20 text-center text-xs">
              <div>
                <span className="text-[10px] text-zinc-400 block uppercase font-semibold">HOMETOWN</span>
                <span className="font-bold text-white">{wrestler.hometown}</span>
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 block uppercase font-semibold">CAREER RECORD</span>
                <span className="font-bold text-emerald-400">{wrestler.careerWins}W - {wrestler.careerLosses}L</span>
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 block uppercase font-semibold">WIN RATE</span>
                <span className="font-bold text-white">
                  {Math.round((wrestler.careerWins / (wrestler.careerWins + wrestler.careerLosses)) * 100)}%
                </span>
              </div>
            </div>

            {/* Attributes Breakdown */}
            <div>
              <div className="text-xs font-black uppercase text-emerald-400 tracking-wider mb-3">
                COMBAT PERFORMANCE ATTRIBUTES
              </div>
              <div className="space-y-2.5">
                {statKeys.map((item) => {
                  const val = wrestler.stats[item.key];
                  return (
                    <div key={item.key} className="space-y-1">
                      <div className="flex justify-between text-[11px] font-mono font-bold text-zinc-300">
                        <span>{item.label}</span>
                        <span className="text-emerald-400">{val} / 100</span>
                      </div>
                      <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden border border-emerald-500/10">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-500 to-green-400 rounded-full transition-all duration-500"
                          style={{ width: `${val}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Signature & Finisher Arsenal */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-zinc-950/70 border border-emerald-500/20">
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-red-400 uppercase tracking-wider mb-1">
                  <Flame className="w-3.5 h-3.5" />
                  <span>PRIMARY FINISHER</span>
                </div>
                <div className="text-xs font-black text-white">{wrestler.finisher}</div>
              </div>

              <div className="p-3 rounded-xl bg-zinc-950/70 border border-emerald-500/20">
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-1">
                  <Zap className="w-3.5 h-3.5" />
                  <span>SIGNATURE MOVE</span>
                </div>
                <div className="text-xs font-black text-white">{wrestler.signatureMove}</div>
              </div>
            </div>

            {/* Entrance Theme Audio info */}
            <div className="p-3 rounded-xl bg-black/50 border border-emerald-500/20 flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-zinc-400">
                <Music className="w-4 h-4 text-emerald-400" />
                <span>ENTRANCE THEME: <strong className="text-white">{wrestler.themeSong}</strong></span>
              </span>
              <button
                onClick={() => sound.playCrowdCheer()}
                className="px-2.5 py-1 rounded-lg bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-bold text-[10px] uppercase hover:bg-emerald-900"
              >
                PREVIEW ENTRANCE
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
