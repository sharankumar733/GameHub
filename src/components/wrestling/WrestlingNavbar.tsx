import React, { useState } from 'react';
import { 
  Shield, 
  Users, 
  Swords, 
  Trophy, 
  Briefcase, 
  GitBranch, 
  Newspaper, 
  Settings, 
  Volume2, 
  VolumeX, 
  Menu, 
  X,
  Radio,
  Gamepad2,
  ChevronRight
} from 'lucide-react';
import { sound } from '../../utils/sound';

export type WrestlingNavTab = 'home' | 'roster' | 'matches' | 'championships' | 'career' | 'tournaments' | 'news';

interface WrestlingNavbarProps {
  currentTab: WrestlingNavTab;
  onSelectTab: (tab: WrestlingNavTab) => void;
  onOpenSettings: () => void;
  activeWrestlerName?: string;
  onOpenProfile?: () => void;
}

export const WrestlingNavbar: React.FC<WrestlingNavbarProps> = ({
  currentTab,
  onSelectTab,
  onOpenSettings,
  activeWrestlerName = 'Titan Vance',
  onOpenProfile
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(() => sound.getMuted());

  const navItems: { id: WrestlingNavTab; label: string; icon: React.ElementType }[] = [
    { id: 'home', label: 'HOME', icon: Shield },
    { id: 'roster', label: 'ROSTER', icon: Users },
    { id: 'matches', label: 'MATCHES', icon: Swords },
    { id: 'championships', label: 'CHAMPIONSHIPS', icon: Trophy },
    { id: 'career', label: 'CAREER', icon: Briefcase },
    { id: 'tournaments', label: 'TOURNAMENTS', icon: GitBranch },
    { id: 'news', label: 'NEWS', icon: Newspaper },
  ];

  const handleTabClick = (tab: WrestlingNavTab) => {
    sound.playTab();
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  const toggleSound = () => {
    const next = !isMuted;
    setIsMuted(next);
    sound.setMuted(next);
    if (!next) {
      sound.playNeonClick();
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full px-3 sm:px-6 py-2.5 sm:py-3.5 transition-all duration-300">
      <div className="max-w-7xl mx-auto">
        <nav className="glass-nav rounded-2xl px-3 sm:px-6 py-2 sm:py-3 flex items-center justify-between border border-emerald-500/25 shadow-2xl shadow-emerald-950/40 relative">
          
          {/* Brand Logo & Live Status */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <button 
              onClick={() => handleTabClick('home')}
              className="flex items-center gap-2 sm:gap-3 group focus:outline-none"
            >
              <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-800 p-0.5 shadow-lg shadow-emerald-500/30 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-[#030604] rounded-[10px] flex items-center justify-center">
                  <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 group-hover:rotate-12 transition-transform" />
                </div>
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm sm:text-base font-black tracking-wider text-white">APEX TITAN</span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">2026</span>
                </div>
                <div className="hidden xs:flex items-center gap-1.5 text-[10px] text-zinc-400">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="font-semibold text-emerald-300/90">148,290 ONLINE</span>
                  <span className="text-zinc-600">•</span>
                  <span className="text-zinc-400">US-EAST</span>
                </div>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-1 lg:gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 group ${
                    isActive
                      ? 'text-emerald-300 bg-emerald-950/70 border border-emerald-500/50 shadow-md shadow-emerald-500/20'
                      : 'text-zinc-300 hover:text-white hover:bg-emerald-950/30 border border-transparent'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 transition-transform group-hover:scale-110 ${isActive ? 'text-emerald-400' : 'text-zinc-400'}`} />
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-emerald-400 rounded-full shadow-[0_0_8px_#22c55e]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Action Cluster (Audio, Profile, Settings, Hamburger) */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
              className="p-1.5 sm:p-2 rounded-xl bg-zinc-900/80 border border-emerald-500/20 text-zinc-300 hover:text-emerald-400 hover:border-emerald-500/50 transition-colors focus:outline-none"
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-zinc-500" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>

            {/* Active Superstar Badge */}
            <button
              onClick={onOpenProfile}
              title="Current Selected Superstar Profile"
              className="hidden sm:flex items-center gap-2 pl-2 pr-3 py-1 rounded-xl bg-emerald-950/50 border border-emerald-500/30 hover:border-emerald-400/60 transition-all text-left"
            >
              <div className="w-6 h-6 rounded-lg bg-emerald-600/30 border border-emerald-400/40 flex items-center justify-center font-bold text-xs text-emerald-300">
                ★
              </div>
              <div className="leading-none">
                <div className="text-[10px] text-emerald-400 font-semibold uppercase">ACTIVE TITAN</div>
                <div className="text-xs font-bold text-white truncate max-w-[100px]">{activeWrestlerName}</div>
              </div>
            </button>

            {/* Settings Trigger */}
            <button
              onClick={() => {
                sound.playNeonClick();
                onOpenSettings();
              }}
              title="Game Hub Settings"
              className="p-1.5 sm:p-2 rounded-xl bg-zinc-900/80 border border-emerald-500/20 text-zinc-300 hover:text-emerald-400 hover:border-emerald-500/50 transition-colors focus:outline-none"
            >
              <Settings className="w-4 h-4" />
            </button>

            {/* Mobile / Tablet Menu Button - Fixed & Safely In-Screen */}
            <button
              onClick={() => {
                sound.playNeonClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              aria-label="Toggle navigation menu"
              className="xl:hidden p-2 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-900/50 transition-colors focus:outline-none shadow-md"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu (Safely positioned with bounds, high z-index, no clipping) */}
        {mobileMenuOpen && (
          <div className="xl:hidden mt-2 p-3 rounded-2xl glass-panel border border-emerald-500/30 shadow-2xl shadow-emerald-950/60 animate-in fade-in slide-in-from-top-3 duration-200">
            <div className="grid grid-cols-2 gap-2 mb-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                      isActive 
                        ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/50 shadow-[0_0_12px_rgba(34,197,94,0.2)]'
                        : 'text-zinc-300 hover:bg-emerald-950/40 hover:text-white border border-white/5'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-zinc-400'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Superstar Quick Info */}
            <div className="pt-2 border-t border-emerald-500/20 flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-xs text-zinc-300">Superstar: <strong className="text-emerald-400">{activeWrestlerName}</strong></span>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenProfile?.();
                }}
                className="text-xs text-emerald-400 hover:underline flex items-center gap-1"
              >
                Profile <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
