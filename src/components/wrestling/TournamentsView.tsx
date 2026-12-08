import React, { useState } from 'react';
import { GitBranch, Trophy, Swords, RotateCcw, Sparkles, Play } from 'lucide-react';
import { sound } from '../../utils/sound';
import confetti from 'canvas-confetti';

export const TournamentsView: React.FC = () => {
  const [round, setRound] = useState<number>(1); // 1 = Quarterfinals, 2 = Semifinals, 3 = Finals, 4 = Champion crowned
  const [winner, setWinner] = useState<string | null>(null);

  const initialBracket = [
    { match: 'M1', p1: 'Titan Vance', p2: 'Marcus Blaze', winner: 'Titan Vance' },
    { match: 'M2', p1: 'Rex Stone', p2: 'Dante Cross', winner: 'Dante Cross' },
    { match: 'M3', p1: 'Valkyrie Vex', p2: 'Nyx Blackwood', winner: 'Valkyrie Vex' },
    { match: 'M4', p1: 'Ryuji Kage', p2: 'El Fuego Guerrero', winner: 'Ryuji Kage' },
  ];

  const advanceRound = () => {
    sound.playRingBell();
    if (round === 1) {
      setRound(2);
    } else if (round === 2) {
      setRound(3);
    } else if (round === 3) {
      setRound(4);
      setWinner('Titan Vance');
      sound.playCrowdCheer();
      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#22c55e', '#10b981', '#fbbf24']
        });
      } catch {}
    }
  };

  const resetTournament = () => {
    sound.playNeonClick();
    setRound(1);
    setWinner(null);
  };

  return (
    <div className="py-10 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400 mb-1">
            <GitBranch className="w-4 h-4 text-emerald-400" />
            <span>ANNUAL BRACKET GAUNTLET</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            THE APEX <span className="text-emerald-400">GOLD CUP</span>
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={resetTournament}
            className="p-2.5 rounded-xl bg-zinc-900 border border-emerald-500/30 text-zinc-300 hover:text-white transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          {round < 4 && (
            <button
              onClick={advanceRound}
              className="px-5 py-2.5 rounded-xl neon-glow-btn text-black font-black text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>SIMULATE NEXT ROUND</span>
            </button>
          )}
        </div>
      </div>

      {/* Champion Banner if Crowned */}
      {winner && (
        <div className="glass-panel p-6 rounded-3xl border-2 border-emerald-400 mb-8 text-center bg-gradient-to-r from-emerald-950 via-emerald-900/50 to-emerald-950 shadow-2xl">
          <Trophy className="w-12 h-12 text-amber-400 mx-auto mb-2 animate-bounce" />
          <div className="text-xs font-black uppercase text-amber-300 tracking-widest">
            2026 APEX CUP TOURNAMENT CHAMPION
          </div>
          <div className="text-3xl sm:text-4xl font-black text-white uppercase mt-1">
            {winner}
          </div>
          <div className="text-xs text-zinc-400 mt-2">
            Earned Guaranteed Title Shot at Apex WrestleWar IV!
          </div>
        </div>
      )}

      {/* Bracket Tree Visualizer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Round 1: Quarterfinals */}
        <div className="space-y-4">
          <div className="text-xs font-black text-emerald-400 uppercase tracking-wider mb-2">
            ROUND 1: QUARTERFINALS
          </div>
          {initialBracket.map((m, idx) => (
            <div key={idx} className="glass-panel p-4 rounded-2xl border border-emerald-500/20 text-xs">
              <div className="flex justify-between font-bold text-zinc-400 mb-1">
                <span>{m.match}</span>
                <span className="text-emerald-400 font-mono">1v1</span>
              </div>
              <div className={`py-1 px-2 rounded ${round > 1 && m.winner === m.p1 ? 'bg-emerald-950/80 text-emerald-300 font-black' : 'text-white'}`}>
                {m.p1}
              </div>
              <div className={`py-1 px-2 rounded mt-1 ${round > 1 && m.winner === m.p2 ? 'bg-emerald-950/80 text-emerald-300 font-black' : 'text-zinc-400'}`}>
                {m.p2}
              </div>
            </div>
          ))}
        </div>

        {/* Round 2: Semifinals */}
        <div className="space-y-8 my-auto">
          <div className="text-xs font-black text-emerald-400 uppercase tracking-wider mb-2">
            ROUND 2: SEMIFINALS
          </div>
          <div className="glass-panel p-4 rounded-2xl border border-emerald-500/30 text-xs">
            <div className="text-zinc-400 font-bold mb-2">SEMI A</div>
            <div className={`py-1.5 px-2 rounded ${round >= 2 ? (round > 2 ? 'bg-emerald-950/80 text-emerald-300 font-black' : 'text-white font-bold') : 'text-zinc-600'}`}>
              {round >= 2 ? 'Titan Vance' : 'TBD (Winner M1)'}
            </div>
            <div className={`py-1.5 px-2 rounded mt-1 ${round >= 2 ? 'text-zinc-400' : 'text-zinc-600'}`}>
              {round >= 2 ? 'Dante Cross' : 'TBD (Winner M2)'}
            </div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-emerald-500/30 text-xs">
            <div className="text-zinc-400 font-bold mb-2">SEMI B</div>
            <div className={`py-1.5 px-2 rounded ${round >= 2 ? (round > 2 ? 'bg-emerald-950/80 text-emerald-300 font-black' : 'text-white font-bold') : 'text-zinc-600'}`}>
              {round >= 2 ? 'Valkyrie Vex' : 'TBD (Winner M3)'}
            </div>
            <div className={`py-1.5 px-2 rounded mt-1 ${round >= 2 ? 'text-zinc-400' : 'text-zinc-600'}`}>
              {round >= 2 ? 'Ryuji Kage' : 'TBD (Winner M4)'}
            </div>
          </div>
        </div>

        {/* Round 3: Championship Finals */}
        <div className="space-y-4 my-auto">
          <div className="text-xs font-black text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Trophy className="w-4 h-4 text-amber-400" />
            GRAND FINALS
          </div>
          <div className="glass-panel p-6 rounded-3xl border-2 border-emerald-500/40 text-xs relative overflow-hidden">
            <div className="text-zinc-300 font-bold mb-3 uppercase tracking-wider text-[11px]">
              APEX CUP DECIDING BOUT
            </div>
            <div className={`py-2 px-3 rounded-xl mb-2 text-sm ${round >= 3 ? (round === 4 ? 'bg-emerald-500 text-black font-black' : 'text-white font-bold') : 'text-zinc-600'}`}>
              {round >= 3 ? 'Titan Vance' : 'TBD (Finalist 1)'}
            </div>
            <div className={`py-2 px-3 rounded-xl text-sm ${round >= 3 ? (round === 4 ? 'text-zinc-400' : 'text-white font-bold') : 'text-zinc-600'}`}>
              {round >= 3 ? 'Valkyrie Vex' : 'TBD (Finalist 2)'}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
