import React, { useState } from 'react';
import { Briefcase, Trophy, Flame, Shield, Award, Users, CheckCircle, ArrowRight } from 'lucide-react';
import { sound } from '../../utils/sound';

export const CareerView: React.FC = () => {
  const [fanHype, setFanHype] = useState(78);
  const [respect, setRespect] = useState(84);
  const [currentChapter, setCurrentChapter] = useState(2);
  const [lastDecision, setLastDecision] = useState<string | null>(null);

  const chapters = [
    {
      id: 1,
      title: 'CHAPTER 1: THE UNDERGROUND GRIND',
      status: 'COMPLETED',
      description: 'Fought through warehouse circuits and gritty local promotions to earn an Apex tryout contract.',
      reward: 'UNLOCKED: Custom Ring Attire & 500 Legacy Cred'
    },
    {
      id: 2,
      title: 'CHAPTER 2: DEVELOPMENTAL GAUNTLET',
      status: 'ACTIVE NOW',
      description: 'Prove yourself against hungry contenders in weekly televised showcase clashes.',
      reward: 'GOAL: Defeat Rex Stone to earn a Contendership Match'
    },
    {
      id: 3,
      title: 'CHAPTER 3: MAIN EVENT IMMORTALITY',
      status: 'LOCKED',
      description: 'Headline the 70,000-seat Apex Dome in a 60-minute Iron Man Match for the World Title.',
      reward: 'GOAL: Win the Apex World Heavyweight Title'
    }
  ];

  const handleChoice = (action: 'face' | 'heel') => {
    sound.playNeonClick();
    if (action === 'face') {
      setFanHype((h) => Math.min(100, h + 8));
      setRespect((r) => Math.min(100, r + 5));
      setLastDecision('You shook hands with your opponent after the match, earning widespread fan adulation!');
    } else {
      setFanHype((h) => Math.min(100, h + 15));
      setRespect((r) => Math.max(20, r - 10));
      setLastDecision('You ambushed the champion with a steel chair, becoming the most hated superstar on the roster!');
    }
  };

  return (
    <div className="py-10 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Title Header */}
      <div className="mb-10 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400 mb-1">
          <Briefcase className="w-4 h-4 text-emerald-400" />
          <span>CAMPAIGN STORYLINE HUB</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
          CAREER MODE: <span className="text-emerald-400">ROAD TO GLORY</span>
        </h1>
        <p className="text-zinc-400 text-sm mt-1 max-w-2xl">
          Forge your legacy through locker room politics, intense televised rivalries, and grueling title pursuits.
        </p>
      </div>

      {/* Metrics Dashboard: Fan Hype, Locker Room Respect, Bankroll */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="glass-panel p-6 rounded-3xl border border-emerald-500/25">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black uppercase text-emerald-400 tracking-wider">GLOBAL FAN HYPE</span>
            <Flame className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-black text-white mb-2">{fanHype}%</div>
          <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-400 rounded-full transition-all" style={{ width: `${fanHype}%` }} />
          </div>
        </div>

        <div className="glass-panel p-6 rounded-3xl border border-emerald-500/25">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black uppercase text-emerald-400 tracking-wider">LOCKER ROOM RESPECT</span>
            <Shield className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-black text-white mb-2">{respect}%</div>
          <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden">
            <div className="h-full bg-blue-400 rounded-full transition-all" style={{ width: `${respect}%` }} />
          </div>
        </div>

        <div className="glass-panel p-6 rounded-3xl border border-emerald-500/25">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black uppercase text-emerald-400 tracking-wider">SEASON CONTRACT</span>
            <Trophy className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-white mb-1">TIER 2 PRO</div>
          <div className="text-xs text-zinc-400">Next renewal: 4 Match Weeks</div>
        </div>
      </div>

      {/* Story Campaign Chapters */}
      <div className="space-y-6 mb-10">
        <h2 className="text-xl font-black text-white uppercase tracking-tight">CAMPAIGN PROGRESSION</h2>
        <div className="space-y-4">
          {chapters.map((ch) => (
            <div
              key={ch.id}
              className={`glass-panel p-6 rounded-3xl border transition-all ${
                ch.status === 'ACTIVE NOW'
                  ? 'border-emerald-400 shadow-xl shadow-emerald-500/20 bg-emerald-950/30'
                  : 'border-emerald-500/20'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                      ch.status === 'COMPLETED' ? 'bg-emerald-500/20 text-emerald-300' : ch.status === 'ACTIVE NOW' ? 'bg-emerald-500 text-black' : 'bg-zinc-800 text-zinc-500'
                    }`}>
                      {ch.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-white uppercase">{ch.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-300 mt-1">{ch.description}</p>
                </div>
                <div className="sm:text-right shrink-0">
                  <div className="text-xs font-mono text-emerald-400 font-bold">{ch.reward}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Backstage Decision Promo */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-emerald-500/30">
        <div className="text-xs font-black uppercase tracking-wider text-emerald-400 mb-2">
          BACKSTAGE PROMO DECISION
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-white uppercase mb-3">
          POST-MATCH INTERVIEW WITH THE GENERAL MANAGER
        </h3>
        <p className="text-xs sm:text-sm text-zinc-300 mb-6 max-w-2xl">
          The GM offers you a main event title qualifier, but your rival demands you put your contract on the line. How do you respond?
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => handleChoice('face')}
            className="p-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-blue-500/40 text-left transition-colors"
          >
            <div className="text-xs font-bold text-blue-400 uppercase mb-1">HONORABLE PATH (FACE)</div>
            <div className="text-sm font-black text-white mb-1">"I respect the challenge. Let the best wrestler win."</div>
            <div className="text-[10px] text-zinc-400">+Respect, +Moderate Fan Surge</div>
          </button>

          <button
            onClick={() => handleChoice('heel')}
            className="p-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-red-500/40 text-left transition-colors"
          >
            <div className="text-xs font-bold text-red-400 uppercase mb-1">RUTHLESS PATH (HEEL)</div>
            <div className="text-sm font-black text-white mb-1">"He doesn't belong in my ring. I'll break his spirit."</div>
            <div className="text-[10px] text-zinc-400">++Huge Viral Hype, -Locker Respect</div>
          </button>
        </div>

        {lastDecision && (
          <div className="mt-4 p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-xs text-emerald-300">
            ★ {lastDecision}
          </div>
        )}
      </div>
    </div>
  );
};
