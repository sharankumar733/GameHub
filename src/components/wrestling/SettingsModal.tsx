import React, { useState } from 'react';
import { X, Volume2, VolumeX, Monitor, Gamepad, Sparkles, Sliders } from 'lucide-react';
import { sound } from '../../utils/sound';

interface SettingsModalProps {
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  const [volume, setVolume] = useState(() => Math.round(sound.getVolume() * 100));
  const [isMuted, setIsMuted] = useState(() => sound.getMuted());
  const [highPerfMode, setHighPerfMode] = useState(true);
  const [hologramShaders, setHologramShaders] = useState(true);

  const handleVolumeChange = (newVal: number) => {
    setVolume(newVal);
    sound.setVolume(newVal / 100);
    if (isMuted && newVal > 0) {
      setIsMuted(false);
      sound.setMuted(false);
    }
  };

  const handleMuteToggle = () => {
    const next = !isMuted;
    setIsMuted(next);
    sound.setMuted(next);
    if (!next) sound.playNeonClick();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-2xl glass-panel rounded-3xl border border-emerald-500/40 p-5 sm:p-8 shadow-2xl shadow-emerald-950/80 my-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-zinc-900 border border-emerald-500/30 text-zinc-300 hover:text-white transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-2xl bg-emerald-950/80 text-emerald-400 border border-emerald-500/40">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] text-emerald-400 uppercase font-black tracking-widest">
              SYSTEM CONFIGURATION
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
              GAME HUB SETTINGS
            </h2>
          </div>
        </div>

        {/* Settings Sections */}
        <div className="space-y-6">
          
          {/* Audio Controls */}
          <div className="p-4 rounded-2xl bg-zinc-950/60 border border-emerald-500/20 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase text-emerald-400 tracking-wider flex items-center gap-2">
                <Volume2 className="w-4 h-4" />
                AUDIO & SYNTHESIZER SFX
              </span>
              <button
                onClick={handleMuteToggle}
                className="px-3 py-1 rounded-lg text-xs font-bold bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-900 transition-colors"
              >
                {isMuted ? 'UNMUTE' : 'MUTE SFX'}
              </button>
            </div>

            <div>
              <div className="flex justify-between text-xs text-zinc-300 mb-1.5 font-medium">
                <span>Master Volume</span>
                <span className="font-mono text-emerald-400 font-bold">{isMuted ? 'MUTED' : `${volume}%`}</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={isMuted ? 0 : volume}
                onChange={(e) => handleVolumeChange(parseInt(e.target.value, 10))}
                className="w-full accent-emerald-500 h-2 bg-zinc-800 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Graphics & Shaders */}
          <div className="p-4 rounded-2xl bg-zinc-950/60 border border-emerald-500/20 space-y-4">
            <span className="text-xs font-black uppercase text-emerald-400 tracking-wider flex items-center gap-2">
              <Monitor className="w-4 h-4" />
              GRAPHICS & DISPLAY
            </span>

            <div className="flex items-center justify-between text-xs">
              <div>
                <div className="font-bold text-white">120 FPS High Refresh Combat Mode</div>
                <div className="text-zinc-400 text-[11px]">Enables hyper-responsive frame pacing on 120Hz/144Hz monitors</div>
              </div>
              <input
                type="checkbox"
                checked={highPerfMode}
                onChange={(e) => setHighPerfMode(e.target.checked)}
                className="w-4 h-4 accent-emerald-500 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between text-xs border-t border-emerald-500/10 pt-3">
              <div>
                <div className="font-bold text-white">Green Arena Hologram Shaders</div>
                <div className="text-zinc-400 text-[11px]">Renders dynamic laser reflections and ring post glows</div>
              </div>
              <input
                type="checkbox"
                checked={hologramShaders}
                onChange={(e) => setHologramShaders(e.target.checked)}
                className="w-4 h-4 accent-emerald-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Controls Reference */}
          <div className="p-4 rounded-2xl bg-zinc-950/60 border border-emerald-500/20 space-y-3">
            <span className="text-xs font-black uppercase text-emerald-400 tracking-wider flex items-center gap-2">
              <Gamepad className="w-4 h-4" />
              COMBAT CONTROLS CHEAT SHEET
            </span>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2 rounded-lg bg-black/50 border border-emerald-500/15 flex justify-between">
                <span className="text-zinc-400">Grapple Strike:</span>
                <span className="font-mono font-bold text-white">X / Square</span>
              </div>
              <div className="p-2 rounded-lg bg-black/50 border border-emerald-500/15 flex justify-between">
                <span className="text-zinc-400">Heavy Slam:</span>
                <span className="font-mono font-bold text-white">Y / Triangle</span>
              </div>
              <div className="p-2 rounded-lg bg-black/50 border border-emerald-500/15 flex justify-between">
                <span className="text-zinc-400">Reversal Counter:</span>
                <span className="font-mono font-bold text-emerald-400">RT / R2</span>
              </div>
              <div className="p-2 rounded-lg bg-black/50 border border-emerald-500/15 flex justify-between">
                <span className="text-zinc-400">Apex Finisher:</span>
                <span className="font-mono font-bold text-amber-400">RT + Y</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
