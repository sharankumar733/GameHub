import React, { useState, useEffect } from 'react';
import { ScheduledMatch, Wrestler } from '../../types/wrestling';
import { X, Trophy, Swords, Zap, Flame, Shield, RotateCcw, Volume2, Sparkles } from 'lucide-react';
import { sound } from '../../utils/sound';
import confetti from 'canvas-confetti';

interface MatchSimulatorModalProps {
  match: ScheduledMatch;
  onClose: () => void;
}

export const MatchSimulatorModal: React.FC<MatchSimulatorModalProps> = ({ match, onClose }) => {
  const [healthA, setHealthA] = useState(100);
  const [healthB, setHealthB] = useState(100);
  const [staminaA, setStaminaA] = useState(100);
  const [staminaB, setStaminaB] = useState(100);
  const [hypeMeter, setHypeMeter] = useState(25);
  const [combatLog, setCombatLog] = useState<string[]>([
    `[BELL] The referee rings the bell! ${match.wrestlerA.name} and ${match.wrestlerB.name} circle the center of the ring!`,
    `[ARENA] The stadium crowd erupts into a thunderous roar for ${match.title}!`
  ]);
  const [isPinning, setIsPinning] = useState(false);
  const [pinCount, setPinCount] = useState(0);
  const [winner, setWinner] = useState<Wrestler | null>(null);

  // Trigger crowd cheer on initial open
  useEffect(() => {
    sound.playCrowdCheer();
  }, []);

  const addLog = (text: string) => {
    setCombatLog((prev) => [text, ...prev.slice(0, 15)]);
  };

  // Move Actions
  const handleGrapple = (attacker: 'A' | 'B') => {
    sound.playImpactSlam();
    const damage = Math.floor(Math.random() * 12) + 8;
    if (attacker === 'A') {
      const newH = Math.max(0, healthB - damage);
      setHealthB(newH);
      setStaminaA((s) => Math.max(10, s - 8));
      setHypeMeter((h) => Math.min(100, h + 12));
      addLog(`💥 ${match.wrestlerA.name} executes a snap overhead belly-to-belly suplex! (-${damage} HP)`);
      if (newH <= 0) triggerPinfall('A');
    } else {
      const newH = Math.max(0, healthA - damage);
      setHealthA(newH);
      setStaminaB((s) => Math.max(10, s - 8));
      setHypeMeter((h) => Math.min(100, h + 12));
      addLog(`💥 ${match.wrestlerB.name} delivers a thunderous German suplex with a bridge! (-${damage} HP)`);
      if (newH <= 0) triggerPinfall('B');
    }
  };

  const handleAerialStrike = (attacker: 'A' | 'B') => {
    sound.playImpactSlam();
    const damage = Math.floor(Math.random() * 18) + 12;
    if (attacker === 'A') {
      const newH = Math.max(0, healthB - damage);
      setHealthB(newH);
      setHypeMeter((h) => Math.min(100, h + 20));
      sound.playCrowdCheer();
      addLog(`🚀 ${match.wrestlerA.name} leaps off the top turnbuckle with a flying missile dropkick! (-${damage} HP)`);
      if (newH <= 0) triggerPinfall('A');
    } else {
      const newH = Math.max(0, healthA - damage);
      setHealthA(newH);
      setHypeMeter((h) => Math.min(100, h + 20));
      sound.playCrowdCheer();
      addLog(`🚀 ${match.wrestlerB.name} springs off the top rope with a diving crossbody slam! (-${damage} HP)`);
      if (newH <= 0) triggerPinfall('B');
    }
  };

  const handleFinisher = (attacker: 'A' | 'B') => {
    sound.playImpactSlam();
    sound.playCrowdCheer();
    const damage = Math.floor(Math.random() * 30) + 25;
    if (attacker === 'A') {
      const newH = Math.max(0, healthB - damage);
      setHealthB(newH);
      setHypeMeter(100);
      addLog(`🔥 OMG! ${match.wrestlerA.name} nails ${match.wrestlerA.finisher}! The ring canvas shakes!`);
      setTimeout(() => triggerPinfall('A'), 800);
    } else {
      const newH = Math.max(0, healthA - damage);
      setHealthA(newH);
      setHypeMeter(100);
      addLog(`🔥 UNBELIEVABLE! ${match.wrestlerB.name} hits ${match.wrestlerB.finisher} out of nowhere!`);
      setTimeout(() => triggerPinfall('B'), 800);
    }
  };

  const triggerPinfall = (whoPins: 'A' | 'B') => {
    if (winner || isPinning) return;
    setIsPinning(true);
    setPinCount(0);
    addLog(`📢 The referee slides into position! THE COVER!`);

    // 1 Count
    setTimeout(() => {
      setPinCount(1);
      sound.playPinfallCount(1);
      addLog(`🔔 ONE!`);

      // 2 Count
      setTimeout(() => {
        setPinCount(2);
        sound.playPinfallCount(2);
        addLog(`🔔 TWO!`);

        // Check kickout chance if target still has high health
        const targetHealth = whoPins === 'A' ? healthB : healthA;
        if (targetHealth > 35 && Math.random() > 0.4) {
          setIsPinning(false);
          setPinCount(0);
          sound.playCrowdCheer();
          addLog(`⚡ HE KICKS OUT! AT TWO AND NINE-TENTHS! THE MATCH CONTINUES!`);
        } else {
          // 3 Count & Victory!
          setTimeout(() => {
            setPinCount(3);
            sound.playPinfallCount(3);
            sound.playRingBell();
            sound.playCrowdCheer();
            const w = whoPins === 'A' ? match.wrestlerA : match.wrestlerB;
            setWinner(w);
            setIsPinning(false);
            addLog(`🏆 THREE! DING DING DING! HERE IS YOUR WINNER... ${w.name}!`);

            // Confetti celebration
            try {
              confetti({
                particleCount: 80,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#22c55e', '#10b981', '#fbbf24', '#ffffff']
              });
            } catch {}
          }, 1000);
        }
      }, 1000);
    }, 1000);
  };

  const resetMatch = () => {
    sound.playRingBell();
    setHealthA(100);
    setHealthB(100);
    setStaminaA(100);
    setStaminaB(100);
    setHypeMeter(20);
    setWinner(null);
    setIsPinning(false);
    setPinCount(0);
    setCombatLog([`[RESTART] Match reset. Bell sounds for another round!`]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-4xl glass-panel rounded-3xl border border-emerald-500/40 p-5 sm:p-8 shadow-2xl shadow-emerald-950/80 my-auto">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-emerald-500/20 mb-6">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-2 rounded-xl bg-emerald-950/80 text-emerald-400 border border-emerald-500/40">
              <Swords className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] text-emerald-400 uppercase font-bold tracking-widest">
                LIVE INTERACTIVE OCTAGON SIMULATOR
              </div>
              <h3 className="text-lg sm:text-xl font-black text-white uppercase tracking-tight">
                {match.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={resetMatch}
              title="Restart Simulation"
              className="p-2 rounded-xl bg-zinc-900 border border-emerald-500/30 text-zinc-300 hover:text-emerald-400 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-zinc-900 border border-emerald-500/30 text-zinc-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 3D Ring Arena Display with Active Health & Stamina Meters */}
        <div className="relative rounded-2xl bg-[#040805] border border-emerald-500/30 p-4 sm:p-6 mb-6 overflow-hidden">
          
          {/* Ambient Lighting */}
          <div className="absolute inset-0 bg-radial from-emerald-500/10 via-transparent to-transparent pointer-events-none" />

          {/* Wrestlers Head-to-Head HUD */}
          <div className="grid grid-cols-2 gap-4 sm:gap-8 relative z-10 mb-6">
            
            {/* Wrestler A HUD */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <img
                  src={match.wrestlerA.portraitLarge}
                  alt={match.wrestlerA.name}
                  className="w-12 h-12 rounded-xl object-cover border border-emerald-500/50 shadow-md"
                />
                <div className="overflow-hidden">
                  <div className="text-[10px] text-emerald-400 font-bold uppercase truncate">{match.wrestlerA.nickname}</div>
                  <div className="text-sm sm:text-base font-black text-white uppercase truncate">{match.wrestlerA.name}</div>
                </div>
              </div>

              {/* Health Bar */}
              <div className="space-y-1 mb-2">
                <div className="flex justify-between text-[10px] font-mono font-bold text-zinc-300">
                  <span>HEALTH</span>
                  <span className={healthA < 30 ? 'text-red-400 animate-pulse' : 'text-emerald-400'}>{healthA}%</span>
                </div>
                <div className="w-full h-3 bg-zinc-900 rounded-full overflow-hidden border border-emerald-500/20 p-0.5">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      healthA > 50 ? 'bg-gradient-to-r from-emerald-500 to-green-400' : healthA > 25 ? 'bg-amber-400' : 'bg-red-500'
                    }`}
                    style={{ width: `${healthA}%` }}
                  />
                </div>
              </div>

              {/* Stamina Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-mono text-zinc-400">
                  <span>STAMINA</span>
                  <span>{staminaA}%</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-400 rounded-full transition-all duration-300" style={{ width: `${staminaA}%` }} />
                </div>
              </div>
            </div>

            {/* Wrestler B HUD */}
            <div className="text-right">
              <div className="flex items-center justify-end gap-3 mb-2">
                <div className="overflow-hidden">
                  <div className="text-[10px] text-emerald-400 font-bold uppercase truncate">{match.wrestlerB.nickname}</div>
                  <div className="text-sm sm:text-base font-black text-white uppercase truncate">{match.wrestlerB.name}</div>
                </div>
                <img
                  src={match.wrestlerB.portraitLarge}
                  alt={match.wrestlerB.name}
                  className="w-12 h-12 rounded-xl object-cover border border-emerald-500/50 shadow-md"
                />
              </div>

              {/* Health Bar */}
              <div className="space-y-1 mb-2">
                <div className="flex justify-between text-[10px] font-mono font-bold text-zinc-300">
                  <span className={healthB < 30 ? 'text-red-400 animate-pulse' : 'text-emerald-400'}>{healthB}%</span>
                  <span>HEALTH</span>
                </div>
                <div className="w-full h-3 bg-zinc-900 rounded-full overflow-hidden border border-emerald-500/20 p-0.5">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ml-auto ${
                      healthB > 50 ? 'bg-gradient-to-r from-green-400 to-emerald-500' : healthB > 25 ? 'bg-amber-400' : 'bg-red-500'
                    }`}
                    style={{ width: `${healthB}%` }}
                  />
                </div>
              </div>

              {/* Stamina Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-mono text-zinc-400">
                  <span>{staminaB}%</span>
                  <span>STAMINA</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-400 rounded-full transition-all duration-300 ml-auto" style={{ width: `${staminaB}%` }} />
                </div>
              </div>
            </div>

          </div>

          {/* Stadium Crowd Hype Meter */}
          <div className="py-2 px-3 rounded-xl bg-zinc-950/80 border border-emerald-500/20 flex items-center justify-between gap-3 text-xs mb-4">
            <span className="flex items-center gap-1.5 font-bold text-emerald-400 uppercase tracking-wider text-[11px]">
              <Flame className="w-4 h-4 text-emerald-400 animate-pulse" />
              CROWD ADRENALINE:
            </span>
            <div className="flex-1 h-2 bg-zinc-900 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 via-green-400 to-amber-400 transition-all duration-500"
                style={{ width: `${hypeMeter}%` }}
              />
            </div>
            <span className="font-mono font-bold text-white text-[11px]">{hypeMeter}%</span>
          </div>

          {/* Pinfall Announcement Overlay */}
          {isPinning && (
            <div className="py-4 rounded-2xl bg-amber-500/20 border border-amber-400/50 text-center animate-pulse mb-4">
              <div className="text-xs font-black uppercase tracking-widest text-amber-300">REFEREE PINFALL COUNT</div>
              <div className="text-5xl font-black text-white tracking-widest font-mono">
                {pinCount === 0 ? 'COVER!' : pinCount === 1 ? 'ONE!' : pinCount === 2 ? 'TWO!' : 'THREE!'}
              </div>
            </div>
          )}

          {/* Victory Trophy Card */}
          {winner && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950 via-emerald-900/60 to-emerald-950 border-2 border-emerald-400 text-center mb-4 shadow-xl">
              <Trophy className="w-8 h-8 text-amber-400 mx-auto mb-1 animate-bounce" />
              <div className="text-xs font-black uppercase tracking-widest text-emerald-300">VICTORY DECISION</div>
              <div className="text-xl sm:text-2xl font-black text-white uppercase">{winner.name} WINS!</div>
              <div className="text-xs text-zinc-300 mt-1">Declared Winner by Pinfall • Crowd Rating: 5 Stars ★★★★★</div>
            </div>
          )}

          {/* Action Battle Controls */}
          {!winner && !isPinning && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {/* Wrestler A Moves */}
              <div className="p-3 rounded-xl bg-zinc-950/70 border border-emerald-500/20 space-y-2">
                <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                  {match.wrestlerA.name.split(' ')[0]} ATTACK ACTIONS
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleGrapple('A')}
                    className="py-2 px-3 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/30 text-white font-bold text-xs uppercase flex items-center justify-center gap-1 transition-all"
                  >
                    <span>Grapple Slam</span>
                  </button>
                  <button
                    onClick={() => handleAerialStrike('A')}
                    className="py-2 px-3 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/30 text-white font-bold text-xs uppercase flex items-center justify-center gap-1 transition-all"
                  >
                    <span>Aerial Strike</span>
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleFinisher('A')}
                    className="py-2 px-3 rounded-lg bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-black font-black text-xs uppercase flex items-center justify-center gap-1 shadow-md transition-all"
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>FINISHER</span>
                  </button>
                  <button
                    onClick={() => triggerPinfall('A')}
                    className="py-2 px-3 rounded-lg bg-amber-500/30 hover:bg-amber-500/50 border border-amber-400/40 text-amber-300 font-black text-xs uppercase flex items-center justify-center gap-1 transition-all"
                  >
                    <span>PINFALL COVER</span>
                  </button>
                </div>
              </div>

              {/* Wrestler B Moves */}
              <div className="p-3 rounded-xl bg-zinc-950/70 border border-emerald-500/20 space-y-2">
                <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider text-right">
                  {match.wrestlerB.name.split(' ')[0]} ATTACK ACTIONS
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleGrapple('B')}
                    className="py-2 px-3 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/30 text-white font-bold text-xs uppercase flex items-center justify-center gap-1 transition-all"
                  >
                    <span>Grapple Slam</span>
                  </button>
                  <button
                    onClick={() => handleAerialStrike('B')}
                    className="py-2 px-3 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/30 text-white font-bold text-xs uppercase flex items-center justify-center gap-1 transition-all"
                  >
                    <span>Aerial Strike</span>
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleFinisher('B')}
                    className="py-2 px-3 rounded-lg bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-black font-black text-xs uppercase flex items-center justify-center gap-1 shadow-md transition-all"
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>FINISHER</span>
                  </button>
                  <button
                    onClick={() => triggerPinfall('B')}
                    className="py-2 px-3 rounded-lg bg-amber-500/30 hover:bg-amber-500/50 border border-amber-400/40 text-amber-300 font-black text-xs uppercase flex items-center justify-center gap-1 transition-all"
                  >
                    <span>PINFALL COVER</span>
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Live Play-by-Play Combat Feed */}
        <div className="p-3.5 rounded-2xl bg-black/60 border border-emerald-500/20">
          <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-2">
            PLAY-BY-PLAY COMMENTARY LOG
          </div>
          <div className="space-y-1.5 max-h-32 overflow-y-auto font-mono text-xs pr-2">
            {combatLog.map((log, index) => (
              <div
                key={index}
                className={index === 0 ? 'text-emerald-300 font-semibold' : 'text-zinc-400 text-[11px]'}
              >
                {log}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
