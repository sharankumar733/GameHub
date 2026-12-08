import React, { useState, useEffect } from 'react';
import { Play, Users, Swords, Trophy, Newspaper, Sparkles, Shield, Flame } from 'lucide-react';
import { sound } from '../../utils/sound';
import { WrestlingNavTab } from './WrestlingNavbar';

interface CinematicHeroProps {
  onPlayNow: () => void;
  onNavigate: (tab: WrestlingNavTab) => void;
}

export const CinematicHero: React.FC<CinematicHeroProps> = ({ onPlayNow, onNavigate }) => {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePos({ x, y });
  };

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="relative min-h-[85vh] sm:min-h-[88vh] flex items-center justify-center overflow-hidden px-4 sm:px-6 py-12 select-none"
    >
      {/* Dynamic Background Arena Canvas & Spotlights */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Deep Black Backdrop with Dark Green Atmospheric Base */}
        <div className="absolute inset-0 bg-[#030604] bg-opacity-95" />

        {/* Cinematic Arena Spotlights (Parallax shift with mouse) */}
        <div 
          className="absolute -top-[20%] left-[15%] w-[600px] h-[900px] bg-gradient-to-b from-emerald-500/20 via-emerald-700/10 to-transparent blur-3xl transform origin-top transition-transform duration-700 ease-out"
          style={{
            transform: `rotate(${(mousePos.x - 0.5) * 30 - 15}deg) scale(${1 + mousePos.y * 0.1})`
          }}
        />
        <div 
          className="absolute -top-[20%] right-[15%] w-[600px] h-[900px] bg-gradient-to-b from-green-400/20 via-emerald-800/10 to-transparent blur-3xl transform origin-top transition-transform duration-700 ease-out"
          style={{
            transform: `rotate(${(mousePos.x - 0.5) * -30 + 15}deg) scale(${1 + (1 - mousePos.y) * 0.1})`
          }}
        />

        {/* Central Ring Ground Spotlight */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-radial from-emerald-500/15 via-emerald-950/20 to-transparent blur-2xl transition-all duration-500"
          style={{
            transform: `translate(calc(-50% + ${(mousePos.x - 0.5) * 40}px), calc(-50% + ${(mousePos.y - 0.5) * 40}px))`
          }}
        />

        {/* Stylized 3D Cyber Wrestling Ring (Vector Graphic with Neon Emerald Ropes) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-4xl opacity-40">
          <svg viewBox="0 0 1000 350" className="w-full h-auto drop-shadow-[0_0_25px_rgba(34,197,94,0.4)]">
            <defs>
              <linearGradient id="ringGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22c55e" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#4ade80" stopOpacity="1" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="matGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0a1a0f" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#030804" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            {/* Ring Canvas */}
            <polygon points="500,60 880,180 500,300 120,180" fill="url(#matGrad)" stroke="rgba(34,197,94,0.4)" strokeWidth="3" />
            {/* Center Apex Emblem */}
            <polygon points="500,140 560,180 500,220 440,180" fill="none" stroke="rgba(74,222,128,0.5)" strokeWidth="2" strokeDasharray="4 2" />
            {/* Turnbuckle Posts */}
            <line x1="120" y1="180" x2="120" y2="70" stroke="#22c55e" strokeWidth="6" strokeLinecap="round" />
            <line x1="880" y1="180" x2="880" y2="70" stroke="#22c55e" strokeWidth="6" strokeLinecap="round" />
            <line x1="500" y1="60" x2="500" y2="0" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
            <line x1="500" y1="300" x2="500" y2="190" stroke="#4ade80" strokeWidth="6" strokeLinecap="round" />
            {/* Top, Middle, Bottom Glowing Ring Ropes */}
            <line x1="120" y1="80" x2="500" y2="10" stroke="url(#ringGlow)" strokeWidth="3" />
            <line x1="500" y1="10" x2="880" y2="80" stroke="url(#ringGlow)" strokeWidth="3" />
            <line x1="880" y1="80" x2="500" y2="200" stroke="url(#ringGlow)" strokeWidth="3.5" />
            <line x1="500" y1="200" x2="120" y2="80" stroke="url(#ringGlow)" strokeWidth="3.5" />

            <line x1="120" y1="110" x2="500" y2="30" stroke="url(#ringGlow)" strokeWidth="2" opacity="0.8" />
            <line x1="500" y1="30" x2="880" y2="110" stroke="url(#ringGlow)" strokeWidth="2" opacity="0.8" />
            <line x1="880" y1="110" x2="500" y2="230" stroke="url(#ringGlow)" strokeWidth="2.5" opacity="0.8" />
            <line x1="500" y1="230" x2="120" y2="110" stroke="url(#ringGlow)" strokeWidth="2.5" opacity="0.8" />

            <line x1="120" y1="140" x2="500" y2="50" stroke="url(#ringGlow)" strokeWidth="2" opacity="0.6" />
            <line x1="500" y1="50" x2="880" y2="140" stroke="url(#ringGlow)" strokeWidth="2" opacity="0.6" />
            <line x1="880" y1="140" x2="500" y2="260" stroke="url(#ringGlow)" strokeWidth="2" opacity="0.6" />
            <line x1="500" y1="260" x2="120" y2="140" stroke="url(#ringGlow)" strokeWidth="2" opacity="0.6" />
          </svg>
        </div>

        {/* Ambient Fog / Smoke drifting particles */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(3,6,4,0.85)_100%)]" />
      </div>

      {/* Hero Foreground Content */}
      <div 
        className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center justify-center transition-transform duration-300 ease-out"
        style={{
          transform: `perspective(1000px) rotateX(${(mousePos.y - 0.5) * -8}deg) rotateY(${(mousePos.x - 0.5) * 8}deg)`
        }}
      >
        {/* Status Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm font-semibold tracking-wider mb-6 shadow-lg shadow-emerald-950/50 backdrop-blur-md">
          <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" style={{ animationDuration: '6s' }} />
          <span>SEASON 4 LIVE: NEON REVOLUTION</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          <span className="text-zinc-400 text-xs font-normal">PATCH 2.4 READY</span>
        </div>

        {/* Game Main Title (Dramatic AAA Gaming Typography) */}
        <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase mb-4 leading-none">
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400 drop-shadow-sm">
            APEX TITAN
          </span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-green-300 to-emerald-500 drop-shadow-[0_0_35px_rgba(34,197,94,0.6)]">
            REVOLUTION
          </span>
        </h1>

        {/* Tagline */}
        <p className="max-w-2xl mx-auto text-sm sm:text-lg md:text-xl text-zinc-300 font-medium tracking-wide mb-8 sm:mb-10 text-balance leading-relaxed">
          The Next-Gen Combat Entertainment Experience. Step into the squared circle with hyper-responsive physics, authentic chain wrestling, and real-time arena crowd reactions.
        </p>

        {/* Primary Call to Action: Prominent PLAY NOW Glass Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-10 w-full max-w-md sm:max-w-none">
          <button
            onClick={() => {
              sound.playRingBell();
              onPlayNow();
            }}
            className="w-full sm:w-auto relative group overflow-hidden px-8 sm:px-10 py-4 sm:py-5 rounded-2xl neon-glow-btn text-black font-black text-lg sm:text-xl tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-3 shadow-2xl focus:outline-none"
          >
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <Play className="w-6 h-6 fill-current text-black group-hover:scale-110 transition-transform" />
            <span>PLAY NOW</span>
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-black/20 text-black border border-black/10">
              FREE PASS
            </span>
          </button>
        </div>

        {/* Secondary Glass Buttons Row: ROSTERS, MATCHES, CHAMPIONSHIPS, NEWS */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 max-w-3xl mx-auto">
          <button
            onClick={() => {
              sound.playTab();
              onNavigate('roster');
            }}
            className="glass-panel glass-panel-hover glass-reflection px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold tracking-wider text-zinc-200 hover:text-emerald-300 flex items-center gap-2 transition-all focus:outline-none"
          >
            <Users className="w-4 h-4 text-emerald-400" />
            <span>ROSTERS</span>
          </button>

          <button
            onClick={() => {
              sound.playTab();
              onNavigate('matches');
            }}
            className="glass-panel glass-panel-hover glass-reflection px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold tracking-wider text-zinc-200 hover:text-emerald-300 flex items-center gap-2 transition-all focus:outline-none"
          >
            <Swords className="w-4 h-4 text-emerald-400" />
            <span>MATCHES</span>
          </button>

          <button
            onClick={() => {
              sound.playTab();
              onNavigate('championships');
            }}
            className="glass-panel glass-panel-hover glass-reflection px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold tracking-wider text-zinc-200 hover:text-emerald-300 flex items-center gap-2 transition-all focus:outline-none"
          >
            <Trophy className="w-4 h-4 text-emerald-400" />
            <span>CHAMPIONSHIPS</span>
          </button>

          <button
            onClick={() => {
              sound.playTab();
              onNavigate('news');
            }}
            className="glass-panel glass-panel-hover glass-reflection px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold tracking-wider text-zinc-200 hover:text-emerald-300 flex items-center gap-2 transition-all focus:outline-none"
          >
            <Newspaper className="w-4 h-4 text-emerald-400" />
            <span>NEWS</span>
          </button>
        </div>

        {/* Feature Highlights Ticker */}
        <div className="mt-12 sm:mt-14 pt-6 border-t border-emerald-500/20 grid grid-cols-2 md:grid-cols-4 gap-4 text-center max-w-4xl mx-auto w-full">
          <div>
            <div className="text-xl sm:text-2xl font-black text-emerald-400">120 FPS</div>
            <div className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold">ULTRA REFRESH COMBAT</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-black text-white">45+ ARENAS</div>
            <div className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold">GLOBAL STADIUMS</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-black text-emerald-400">ROLLBACK</div>
            <div className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold">ZERO-LAG NETCODE</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-black text-white">CROSS-PLAY</div>
            <div className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold">PC & CONSOLES</div>
          </div>
        </div>

      </div>
    </section>
  );
};
