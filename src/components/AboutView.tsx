import React from 'react';
import {
  ShieldCheck,
  Gamepad2,
  CheckCircle2,
  Zap,
  Compass,
  Award,
} from 'lucide-react';

interface AboutViewProps {
  onNavigateToBrowse: () => void;
  onNavigateToTeam: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  onNavigateToBrowse,
  onNavigateToTeam,
}) => {
  return (
    <div className="space-y-12 pb-12">
      <div className="relative rounded-3xl glass-panel p-8 sm:p-12 overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-[#A020F0]/18 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 rounded-full bg-[#00D69A]/14 blur-3xl pointer-events-none" />

        <div className="max-w-3xl space-y-6 relative z-10">
          <div className="text-xs font-bold uppercase tracking-widest text-[#00D69A]">
            Discover · Verify · Play
          </div>

          <div className="space-y-3">
            <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight">
              About <span className="text-gamehub-gradient">GAMEHUB</span>
            </h1>
            <p className="text-[#B8B4C2] text-base sm:text-lg leading-relaxed">
              The verified gaming marketplace and discovery directory connecting players with official game releases across Mobile, PC, and major Consoles.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onNavigateToBrowse}
              className="px-6 py-3 rounded-xl neon-glow-btn text-white font-extrabold text-sm flex items-center gap-2 cursor-pointer"
            >
              <Gamepad2 className="w-4 h-4" />
              <span>Explore 11,000+ Games</span>
            </button>
            <button
              type="button"
              onClick={onNavigateToTeam}
              className="px-6 py-3 rounded-xl bg-[#050508] hover:bg-[#A020F0]/22 text-white font-bold text-sm border border-[#38204F] hover:border-[#C45AFF] transition-all cursor-pointer"
            >
              <span>Meet the Creators</span>
            </button>
          </div>
        </div>
      </div>

      <section className="space-y-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[#00D69A] text-xs font-bold uppercase tracking-wider">
            <Compass className="w-4 h-4 text-[#C45AFF]" />
            <span>Platform Overview</span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
            Built for Authentic <span className="text-gamehub-gradient">Game Discovery</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-4">
            <h3 className="font-display font-bold text-xl text-white">What is GAMEHUB?</h3>
            <p className="text-[#B8B4C2] text-sm leading-relaxed">
              <strong className="text-white">GAMEHUB</strong> is a unified, curated video game marketplace directory designed to simplify how gamers discover, evaluate, and acquire titles. Every listed game carries a unique database ID and direct links to legitimate digital storefronts.
            </p>
            <p className="text-[#B8B4C2] text-sm leading-relaxed">
              From competitive multiplayer battle royales and immersive RPG epics to mobile runners and sports simulations, every profile provides verified metadata, pricing models, and multi-platform availability.
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-4">
            <h3 className="font-display font-bold text-xl text-white">The Problem We Solve</h3>
            <p className="text-[#B8B4C2] text-sm leading-relaxed">
              Finding official games online can be cluttered with fake download buttons, pirated APKs, and mismatched artwork.
            </p>
            <p className="text-[#B8B4C2] text-sm leading-relaxed">
              GAMEHUB solves this by enforcing unique game ID verification and routing every store action exclusively to authorized platforms like Steam, Epic Games, Google Play, Apple App Store, PlayStation Store, Xbox Store, and Nintendo eShop.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl glass-panel space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#050508] border border-[#38204F] flex items-center justify-center">
              <Gamepad2 className="w-5 h-5 text-[#00D69A]" />
            </div>
            <h4 className="font-bold text-white text-base">For All Platforms</h4>
            <p className="text-xs text-[#B8B4C2] leading-relaxed">
              Tailored for mobile players on Android and iOS, PC enthusiasts on Steam & Epic, and console gamers across PlayStation, Xbox, and Nintendo Switch.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-panel space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#050508] border border-[#38204F] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-[#C45AFF]" />
            </div>
            <h4 className="font-bold text-white text-base">100% Anti-Piracy</h4>
            <p className="text-xs text-[#B8B4C2] leading-relaxed">
              Zero cracked files, zero ROMs, and zero unauthorized downloads. Every link routes strictly to official publisher store pages.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-panel space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#050508] border border-[#38204F] flex items-center justify-center">
              <Zap className="w-5 h-5 text-[#00D69A]" />
            </div>
            <h4 className="font-bold text-white text-base">Fast & Cloud-Synced</h4>
            <p className="text-xs text-[#B8B4C2] leading-relaxed">
              Instant search across 11,000+ titles, real-time Firebase catalog updates, and optional Google Sign-In to sync saved bookmarks across devices.
            </p>
          </div>
        </div>
      </section>

      <section className="glass-panel rounded-3xl p-8 sm:p-10 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#050508] border border-[#A020F0]/50 flex items-center justify-center">
            <Award className="w-6 h-6 text-[#00D69A]" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#00D69A]">Core Purpose</span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-white">Our Mission</h2>
          </div>
        </div>

        <p className="text-[#B8B4C2] text-sm sm:text-base leading-relaxed">
          Our mission at <strong className="text-white">GAMEHUB</strong> is to build the web's most trustworthy, accurate, and refined video game catalog.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-[#050508] border border-[#38204F] space-y-1.5">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <CheckCircle2 className="w-4 h-4 text-[#00D69A]" />
              <span>Verified Artwork & Metadata</span>
            </div>
            <p className="text-xs text-[#B8B4C2]">
              Every game cover, logo, and screenshot is strictly mapped to its unique game ID so titles and editions are never mixed.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#050508] border border-[#38204F] space-y-1.5">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <CheckCircle2 className="w-4 h-4 text-[#C45AFF]" />
              <span>Supporting Developers</span>
            </div>
            <p className="text-xs text-[#B8B4C2]">
              Routing players exclusively to licensed publishers and official digital storefronts directly supports game studios worldwide.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
