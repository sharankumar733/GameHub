import React from 'react';
import { GAME_MODES } from '../../data/wrestlingData';
import { GameModeInfo } from '../../types/wrestling';
import { Zap, Trophy, Award, GitBranch, Flame, Globe, Play, Users } from 'lucide-react';
import { sound } from '../../utils/sound';

interface GameModesGridProps {
  onSelectMode: (mode: GameModeInfo) => void;
}

export const GameModesGrid: React.FC<GameModesGridProps> = ({ onSelectMode }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Zap': return Zap;
      case 'Trophy': return Trophy;
      case 'Award': return Award;
      case 'GitBranch': return GitBranch;
      case 'Flame': return Flame;
      case 'Globe': return Globe;
      default: return Play;
    }
  };

  return (
    <section className="relative py-12 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">
          <Zap className="w-4 h-4" />
          <span>OFFICIAL MATCH REGULATIONS</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">
          CHOOSE YOUR <span className="text-emerald-400">COMBAT MODE</span>
        </h2>
        <p className="text-sm sm:text-base text-zinc-400">
          From adrenaline-fueled quick exhibitions to the grueling 30-superstar Royal Rumble, dominate in every arena discipline.
        </p>
      </div>

      {/* 6-Card Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {GAME_MODES.map((mode, index) => {
          const Icon = getIcon(mode.iconName);
          return (
            <div
              key={mode.id}
              className="glass-panel glass-panel-hover glass-card-tilt rounded-3xl overflow-hidden border border-emerald-500/25 flex flex-col justify-between group transition-all duration-300 relative shadow-xl hover:shadow-2xl hover:shadow-emerald-950/70"
            >
              {/* Artwork Banner with Glass Vignette */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden">
                <img
                  src={mode.image}
                  alt={mode.title}
                  className="w-full h-full object-cover filter brightness-75 group-hover:scale-105 group-hover:brightness-90 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030604] via-[#030604]/40 to-transparent" />

                {/* Badge Overlay */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-black/70 text-emerald-400 border border-emerald-500/40 backdrop-blur-md">
                    {mode.badge}
                  </span>
                </div>

                {/* Index Watermark */}
                <div className="absolute top-3 right-4 text-3xl font-black text-emerald-400/20 group-hover:text-emerald-400/40 transition-colors">
                  0{index + 1}
                </div>

                {/* Icon Floating Badge */}
                <div className="absolute bottom-3 left-4 p-2.5 rounded-2xl bg-emerald-950/90 border border-emerald-500/50 text-emerald-400 shadow-lg group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-black text-emerald-400 uppercase tracking-widest mb-1">
                    {mode.subtitle}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-2 group-hover:text-emerald-300 transition-colors">
                    {mode.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 line-clamp-3 leading-relaxed mb-4">
                    {mode.description}
                  </p>
                </div>

                <div>
                  {/* Players spec */}
                  <div className="flex items-center justify-between text-xs text-zinc-400 py-2.5 border-t border-emerald-500/15 mb-4">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Users className="w-3.5 h-3.5 text-emerald-400" />
                      {mode.players}
                    </span>
                    <span className="text-[10px] text-zinc-500 font-mono">STIPULATIONS: 35+</span>
                  </div>

                  {/* PLAY / ENTER Button */}
                  <button
                    onClick={() => {
                      sound.playNeonClick();
                      onSelectMode(mode);
                    }}
                    className="w-full py-3 rounded-xl neon-glow-btn text-black font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 group-hover:scale-[1.01] transition-transform focus:outline-none"
                  >
                    <Play className="w-4 h-4 fill-current text-black" />
                    <span>PLAY / ENTER</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
