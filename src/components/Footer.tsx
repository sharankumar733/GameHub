import React from 'react';
import { ShieldCheck, ArrowUp } from 'lucide-react';
import { categories } from '../data/categories';
import { GameCategory, Platform } from '../types';
import { GameHubLogo } from './GameHubLogo';
import { NavigationTab } from './Navbar';
import { sound } from '../utils/sound';

interface FooterProps {
  onSelectCategory: (cat: GameCategory) => void;
  onSelectPlatform: (plat: Platform) => void;
  onSelectTab: (tab: NavigationTab) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onSelectTab,
}) => {
  const scrollToTop = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-20 border-t border-[#38204F] bg-[#0B0912] text-[#B8B4C2] text-xs">
      <div className="border-b border-[#38204F]/70 bg-[#050508]/80 py-6 px-4">
        <div className="container mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#100C18] border border-[#A020F0]/50 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#00D69A]" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">100% Official Storefronts & Verified Artwork</h4>
              <p className="text-[#B8B4C2] text-xs">
                Unique game ID verification, authentic publisher artwork, and zero piracy.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#100C18] text-white hover:text-[#00D69A] border border-[#38204F] hover:border-[#A020F0] font-semibold transition-colors flex-shrink-0 cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4 text-[#C45AFF]" />
          </button>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
        <div className="space-y-4 lg:col-span-2">
          <button
            type="button"
            onClick={() => {
              onSelectTab('browse');
              scrollToTop();
            }}
            className="cursor-pointer inline-block text-left"
          >
            <GameHubLogo variant="full" size="md" showTagline={true} />
          </button>

          <p className="text-[#B8B4C2] max-w-sm leading-relaxed text-xs">
            GAMEHUB is a verified gaming marketplace and directory connecting players with 11,000+ PC, console, and mobile titles via direct official storefronts.
          </p>

          <p className="text-[11px] text-[#B8B4C2]/70">
            © {new Date().getFullYear()} GAMEHUB. All rights reserved.
          </p>
        </div>

        <div className="space-y-3">
          <h5 className="font-bold text-[#C45AFF] text-xs uppercase tracking-wider">Navigation</h5>
          <ul className="space-y-2">
            {[
              { id: 'browse', label: 'Discover Games' },
              { id: 'categories', label: 'All Categories' },
              { id: 'platforms', label: 'All Platforms' },
              { id: 'top100', label: 'Top 100 Leaderboard' },
              { id: 'about', label: 'About GAMEHUB' },
              { id: 'team', label: 'Our Team' },
            ].map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectTab(link.id as NavigationTab);
                    scrollToTop();
                  }}
                  className="hover:text-[#00D69A] transition-colors text-left cursor-pointer"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h5 className="font-bold text-[#C45AFF] text-xs uppercase tracking-wider">Popular Genres</h5>
          <ul className="space-y-2">
            {categories.slice(0, 6).map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat.name as GameCategory);
                    onSelectTab('browse');
                    scrollToTop();
                  }}
                  className="hover:text-[#00D69A] transition-colors text-left cursor-pointer"
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h5 className="font-bold text-[#C45AFF] text-xs uppercase tracking-wider">Legal</h5>
          <ul className="space-y-2">
            {[
              { id: 'privacy', label: 'Privacy Policy' },
              { id: 'terms', label: 'Terms of Service' },
              { id: 'disclaimer', label: 'Zero-Piracy Policy' },
            ].map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectTab(item.id as NavigationTab);
                    scrollToTop();
                  }}
                  className="hover:text-[#00D69A] transition-colors text-left cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          <p className="pt-2 text-[11px] text-[#B8B4C2]/65">
            All game trademarks, logos, and covers belong to their respective publishers and developers.
          </p>
        </div>
      </div>
    </footer>
  );
};
