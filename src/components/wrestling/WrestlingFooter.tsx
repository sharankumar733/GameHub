import React from 'react';
import { Gamepad2, Shield, Heart, Radio, ChevronUp } from 'lucide-react';
import { sound } from '../../utils/sound';

export const WrestlingFooter: React.FC = () => {
  const scrollToTop = () => {
    sound.playNeonClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-20 border-t border-emerald-500/20 bg-[#020503] relative overflow-hidden py-12 px-4 sm:px-6">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-emerald-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
        
        {/* Brand Lockup */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-800 p-0.5 shadow-lg shadow-emerald-500/30">
            <div className="w-full h-full bg-[#030604] rounded-[10px] flex items-center justify-center">
              <Gamepad2 className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div>
            <div className="text-base font-black tracking-wider text-white">APEX TITAN: REVOLUTION</div>
            <div className="text-xs text-zinc-400">The Premier Cyber Wrestling Video Game Hub</div>
          </div>
        </div>

        {/* Server Status Cluster */}
        <div className="flex items-center gap-4 text-xs text-zinc-400 font-mono">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            MATCHMAKING ONLINE
          </span>
          <span>•</span>
          <span>NETCODE: ROLLBACK 0.8ms</span>
          <span>•</span>
          <span>SERVER US-EAST #4</span>
        </div>

        {/* Scroll To Top Button */}
        <button
          onClick={scrollToTop}
          className="p-3 rounded-2xl glass-panel border border-emerald-500/30 text-zinc-300 hover:text-emerald-400 hover:border-emerald-500/60 transition-all flex items-center gap-2 text-xs font-bold"
        >
          <span>BACK TO TOP</span>
          <ChevronUp className="w-4 h-4" />
        </button>

      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-emerald-500/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-500 gap-4">
        <div>
          © 2026 Apex Titan Interactive Inc. All Rights Reserved. Rated T for Teen (Violent Combat Entertainment).
        </div>
        <div className="flex items-center gap-4">
          <span className="hover:text-emerald-400 cursor-pointer">PRIVACY POLICY</span>
          <span className="hover:text-emerald-400 cursor-pointer">TERMS OF COMBAT</span>
          <span className="hover:text-emerald-400 cursor-pointer">COMMUNITY GUIDELINES</span>
        </div>
      </div>
    </footer>
  );
};
