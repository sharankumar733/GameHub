import React from 'react';
import {
  Palette,
  Code2,
  Users,
  Gamepad2,
  Check,
  Award,
} from 'lucide-react';

interface TeamViewProps {
  onNavigateToBrowse: () => void;
  onNavigateToAbout: () => void;
}

export const TeamView: React.FC<TeamViewProps> = ({
  onNavigateToBrowse,
}) => {
  return (
    <div className="space-y-12 pb-12">
      <div className="text-center max-w-2xl mx-auto space-y-3 pt-4">
        <div className="inline-flex items-center gap-2 text-[#00D69A] text-xs font-bold uppercase tracking-wider">
          <Users className="w-4 h-4 text-[#C45AFF]" />
          <span>The Minds Behind GAMEHUB</span>
        </div>

        <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
          Creators & <span className="text-gamehub-gradient">Team</span>
        </h1>

        <p className="text-[#B8B4C2] text-sm sm:text-base leading-relaxed">
          The product and engineering team dedicated to building a verified, anti-piracy video game marketplace experience for players worldwide.
        </p>
      </div>

      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-[#C45AFF]" />
          <span className="text-xs font-bold uppercase tracking-wider text-[#00D69A]">
            Platform Leadership
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="relative rounded-3xl glass-panel p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div className="relative flex-shrink-0">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#00D69A] via-[#C45AFF] to-[#A020F0] p-0.5 shadow-lg">
                    <div className="w-full h-full rounded-[14px] bg-[#050508] flex items-center justify-center text-white font-display font-black text-2xl">
                      SK
                    </div>
                  </div>
                  <div className="absolute -bottom-2 -right-2 p-1.5 rounded-xl bg-[#00D69A] text-[#050508] border-2 border-[#050508]">
                    <Palette className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </div>
                <span className="text-xs font-bold text-[#C45AFF]">Creator & Designer</span>
              </div>

              <div className="space-y-1">
                <h2 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
                  SHARANKUMAR
                </h2>
                <div className="text-xs font-semibold text-[#00D69A]">
                  Founder · Lead UI/UX Designer · Product Architect
                </div>
              </div>

              <div className="space-y-3 text-sm text-[#B8B4C2] leading-relaxed">
                <p>
                  As the primary creator and creative director of GAMEHUB, <strong className="text-white">Sharankumar</strong> formulated the vision, futuristic neon marketplace identity, user flows, and anti-piracy ethos of the entire catalog.
                </p>
                <ul className="space-y-1.5 text-xs">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#00D69A] flex-shrink-0" />
                    <span>Designed the futuristic dark violet and emerald glassmorphic marketplace</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#00D69A] flex-shrink-0" />
                    <span>Curated 18 core genres and official multi-platform store routing</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#00D69A] flex-shrink-0" />
                    <span>Established the unique game ID and zero-piracy verification standards</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-[#38204F] flex items-center justify-between text-xs">
              <span className="text-[#B8B4C2]">Executive & Design</span>
              <span className="text-[#00D69A] font-bold">GAMEHUB Core Team</span>
            </div>
          </div>

          <div className="relative rounded-3xl glass-panel p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div className="relative flex-shrink-0">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#A020F0] via-[#C45AFF] to-[#00D69A] p-0.5 shadow-lg">
                    <div className="w-full h-full rounded-[14px] bg-[#050508] flex items-center justify-center text-white font-display font-black text-2xl">
                      GH
                    </div>
                  </div>
                  <div className="absolute -bottom-2 -right-2 p-1.5 rounded-xl bg-[#A020F0] text-white border-2 border-[#050508]">
                    <Code2 className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </div>
                <span className="text-xs font-bold text-[#00D69A]">Engineering Division</span>
              </div>

              <div className="space-y-1">
                <h2 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
                  GAMEHUB ENG LABS
                </h2>
                <div className="text-xs font-semibold text-[#C45AFF]">
                  Full-Stack Engineering · Firebase Cloud · Verification Systems
                </div>
              </div>

              <div className="space-y-3 text-sm text-[#B8B4C2] leading-relaxed">
                <p>
                  The engineering wing powers instant search across 11,000+ titles, real-time Firestore catalog management, unique game ID validation, and verified storefront links.
                </p>
                <ul className="space-y-1.5 text-xs">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#C45AFF] flex-shrink-0" />
                    <span>Real-time Firebase Firestore synchronization and role-based admin controls</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#C45AFF] flex-shrink-0" />
                    <span>Strict image-to-game-ID validation blocking mismatched or broken URLs</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#C45AFF] flex-shrink-0" />
                    <span>Automated store URL integrity and responsive cross-device UX</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-[#38204F] flex items-center justify-between text-xs">
              <span className="text-[#B8B4C2]">Infrastructure & Security</span>
              <span className="text-[#C45AFF] font-bold">GAMEHUB Core Team</span>
            </div>
          </div>
        </div>
      </section>

      <div className="rounded-3xl glass-panel p-8 text-center space-y-4 max-w-2xl mx-auto">
        <h3 className="font-display font-extrabold text-xl text-white">
          Ready to discover your next favorite game?
        </h3>
        <p className="text-xs text-[#B8B4C2]">
          Browse 11,000+ verified titles across Mobile, PC, and Consoles.
        </p>
        <button
          type="button"
          onClick={onNavigateToBrowse}
          className="px-6 py-3 rounded-xl neon-glow-btn text-white font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
        >
          <Gamepad2 className="w-4 h-4" />
          <span>Start Exploring</span>
        </button>
      </div>
    </div>
  );
};
