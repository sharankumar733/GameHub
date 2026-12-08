import React, { useState } from 'react';
import { SCHEDULED_MATCHES } from '../../data/wrestlingData';
import { ScheduledMatch } from '../../types/wrestling';
import { Swords, MapPin, Calendar, Clock, Trophy, Play, Radio, Flame, ShieldAlert } from 'lucide-react';
import { sound } from '../../utils/sound';

interface MatchCenterProps {
  onSimulateMatch: (match: ScheduledMatch) => void;
}

export const MatchCenter: React.FC<MatchCenterProps> = ({ onSimulateMatch }) => {
  const [activeMatchIndex, setActiveMatchIndex] = useState(0);
  const currentMatch = SCHEDULED_MATCHES[activeMatchIndex] || SCHEDULED_MATCHES[0];

  return (
    <section className="relative py-12 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400 mb-1">
            <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>GLOBAL FIGHT CARD CENTER</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            MATCH <span className="text-emerald-400">CENTER</span>
          </h2>
        </div>

        {/* Match Selectors */}
        <div className="flex items-center gap-2">
          {SCHEDULED_MATCHES.map((m, idx) => (
            <button
              key={m.id}
              onClick={() => {
                sound.playNeonClick();
                setActiveMatchIndex(idx);
              }}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                activeMatchIndex === idx
                  ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/30 font-black'
                  : 'glass-panel text-zinc-400 hover:text-white border border-emerald-500/20'
              }`}
            >
              {idx === 0 ? 'MAIN EVENT' : idx === 1 ? 'CO-MAIN' : 'CRUISERWEIGHT'}
            </button>
          ))}
        </div>
      </div>

      {/* Futuristic Main Match Glass Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-emerald-500/30 relative overflow-hidden shadow-2xl">
        
        {/* Match Title & Stipulation Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-emerald-500/20 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase text-emerald-400 tracking-wider">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>{currentMatch.status}</span>
              <span className="text-zinc-600">•</span>
              <span className="text-zinc-300">{currentMatch.event}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mt-1">
              {currentMatch.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 text-xs text-zinc-300">
            <span className="flex items-center gap-1.5 bg-black/50 px-3 py-1.5 rounded-xl border border-emerald-500/20">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              {currentMatch.arena}, {currentMatch.city}
            </span>
            <span className="flex items-center gap-1.5 bg-black/50 px-3 py-1.5 rounded-xl border border-emerald-500/20">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              {currentMatch.scheduledTime}
            </span>
          </div>
        </div>

        {/* Head-to-Head Clash Layout (Wrestler A vs Wrestler B) */}
        <div className="grid grid-cols-1 md:grid-cols-11 gap-6 items-center">
          
          {/* Wrestler A Card (md:col-span-5) */}
          <div className="md:col-span-5 flex flex-col sm:flex-row items-center gap-6 p-6 rounded-2xl bg-zinc-950/60 border border-emerald-500/25 relative overflow-hidden group">
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden shrink-0 border-2 border-emerald-500/50 shadow-lg">
              <img
                src={currentMatch.wrestlerA.portraitLarge}
                alt={currentMatch.wrestlerA.name}
                className="w-full h-full object-cover filter brightness-95 group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-black text-emerald-400 border border-emerald-500/40">
                OVR {currentMatch.wrestlerA.overallRating}
              </div>
            </div>

            <div className="text-center sm:text-left flex-1">
              <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
                {currentMatch.wrestlerA.nickname}
              </div>
              <h4 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight leading-tight">
                {currentMatch.wrestlerA.name}
              </h4>
              <div className="text-xs text-zinc-400 mt-1">
                {currentMatch.wrestlerA.careerWins}W - {currentMatch.wrestlerA.careerLosses}L
              </div>

              <div className="mt-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-[11px] font-mono font-bold text-emerald-300">
                <span>ODDS: {currentMatch.odds.a}</span>
              </div>
            </div>
          </div>

          {/* Central Glowing VS Element (md:col-span-1) */}
          <div className="md:col-span-1 flex flex-col items-center justify-center my-2 md:my-0">
            <div className="relative">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center font-black text-xl sm:text-2xl text-black shadow-[0_0_30px_rgba(34,197,94,0.7)] animate-pulse">
                VS
              </div>
              <div className="absolute -inset-1 rounded-full border border-emerald-300/40 animate-ping" />
            </div>
          </div>

          {/* Wrestler B Card (md:col-span-5) */}
          <div className="md:col-span-5 flex flex-col-reverse sm:flex-row items-center gap-6 p-6 rounded-2xl bg-zinc-950/60 border border-emerald-500/25 relative overflow-hidden group">
            <div className="text-center sm:text-right flex-1">
              <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
                {currentMatch.wrestlerB.nickname}
              </div>
              <h4 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight leading-tight">
                {currentMatch.wrestlerB.name}
              </h4>
              <div className="text-xs text-zinc-400 mt-1">
                {currentMatch.wrestlerB.careerWins}W - {currentMatch.wrestlerB.careerLosses}L
              </div>

              <div className="mt-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-[11px] font-mono font-bold text-emerald-300">
                <span>ODDS: {currentMatch.odds.b}</span>
              </div>
            </div>

            <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden shrink-0 border-2 border-emerald-500/50 shadow-lg">
              <img
                src={currentMatch.wrestlerB.portraitLarge}
                alt={currentMatch.wrestlerB.name}
                className="w-full h-full object-cover filter brightness-95 group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-black text-emerald-400 border border-emerald-500/40">
                OVR {currentMatch.wrestlerB.overallRating}
              </div>
            </div>
          </div>

        </div>

        {/* Match Footer Rules & Interactive Simulator Launch Button */}
        <div className="mt-8 pt-6 border-t border-emerald-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-zinc-400">
            <ShieldAlert className="w-4 h-4 text-emerald-400" />
            <span>STIPULATION: <strong className="text-white">{currentMatch.stipulation}</strong></span>
          </div>

          <button
            onClick={() => {
              sound.playRingBell();
              onSimulateMatch(currentMatch);
            }}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl neon-glow-btn text-black font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-xl hover:scale-105 transition-all focus:outline-none"
          >
            <Play className="w-4 h-4 fill-current text-black" />
            <span>VIEW MATCH / SIMULATE LIVE</span>
          </button>
        </div>

      </div>
    </section>
  );
};
