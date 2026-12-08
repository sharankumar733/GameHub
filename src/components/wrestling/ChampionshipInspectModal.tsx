import React from 'react';
import { Championship } from '../../types/wrestling';
import { X, Trophy, Shield, Calendar, Award, Sparkles } from 'lucide-react';

interface ChampionshipInspectModalProps {
  championship: Championship;
  onClose: () => void;
}

export const ChampionshipInspectModal: React.FC<ChampionshipInspectModalProps> = ({
  championship,
  onClose
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-3xl glass-panel rounded-3xl border border-emerald-500/40 p-5 sm:p-8 shadow-2xl shadow-emerald-950/80 my-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-zinc-900 border border-emerald-500/30 text-zinc-300 hover:text-white transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/40">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] text-emerald-400 uppercase font-black tracking-widest">
              OFFICIAL TITLE SPECIFICATION ARCHIVE
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
              {championship.name}
            </h2>
          </div>
        </div>

        {/* Belt Showcase Display */}
        <div className="relative w-full h-56 rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/60 mb-6 flex items-center justify-center">
          <img
            src={championship.beltImage}
            alt={championship.name}
            className="w-full h-full object-cover filter brightness-95"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-bold">
            <span className="px-3 py-1.5 rounded-xl bg-black/80 text-emerald-400 border border-emerald-500/30">
              BRAND: {championship.brand}
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/40 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              PRESTIGE: {championship.prestige} / 100
            </span>
          </div>
        </div>

        {/* Current Reign Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-zinc-950/70 border border-emerald-500/20 text-center mb-6">
          <div>
            <span className="text-[10px] text-zinc-400 block uppercase font-semibold">REIGNING CHAMPION</span>
            <span className="font-black text-white text-sm">{championship.holderName}</span>
          </div>
          <div>
            <span className="text-[10px] text-zinc-400 block uppercase font-semibold">CURRENT REIGN LENGTH</span>
            <span className="font-black text-emerald-400 text-sm">{championship.reignDays} CONSECUTIVE DAYS</span>
          </div>
          <div>
            <span className="text-[10px] text-zinc-400 block uppercase font-semibold">SUCCESSFUL DEFENSES</span>
            <span className="font-black text-white text-sm">{championship.defenses} RETENTIONS</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-6">
          {championship.description}
        </p>

        {/* Title Defense History Log */}
        <div>
          <div className="text-xs font-black uppercase text-emerald-400 tracking-wider mb-3">
            HISTORIC TITLE REIGNS
          </div>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {championship.history.map((h, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-black/40 border border-emerald-500/15 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-zinc-500 font-bold">#{i + 1}</span>
                  <div>
                    <div className="font-black text-white uppercase">{h.wrestler}</div>
                    <div className="text-[10px] text-zinc-400">{h.event} • {h.date}</div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-mono font-bold text-emerald-400">{h.daysHeld} DAYS</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
