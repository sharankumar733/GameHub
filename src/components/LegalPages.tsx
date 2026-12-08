import React from 'react';
import { ShieldCheck, Lock, FileText, AlertTriangle, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { sound } from '../utils/sound';

interface LegalPagesProps {
  tab: 'about' | 'privacy' | 'terms' | 'disclaimer';
  onBackToBrowse: () => void;
}

export const LegalPages: React.FC<LegalPagesProps> = ({ tab, onBackToBrowse }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      <button
        type="button"
        onClick={() => {
          sound.playClick();
          onBackToBrowse();
        }}
        className="inline-flex items-center gap-2 text-xs font-bold text-[#00D69A] hover:text-[#C45AFF] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Game Discovery</span>
      </button>

      {tab === 'about' && (
        <div className="glass-panel rounded-3xl p-6 sm:p-10 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#050508] border border-[#A020F0]/50 flex items-center justify-center text-[#00D69A]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-white">About GAMEHUB</h2>
              <span className="text-xs text-[#B8B4C2]">The Verified Official Gaming Discovery Platform</span>
            </div>
          </div>

          <p className="text-[#B8B4C2] leading-relaxed text-sm sm:text-base">
            <strong className="text-white">GAMEHUB</strong> is a data-driven video game discovery portal connecting gamers with legitimate, official game releases across mobile (Android, iOS), PC (Steam, Epic Games), and consoles (PlayStation, Xbox, Nintendo Switch).
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-[#050508] border border-[#38204F] space-y-2">
              <div className="flex items-center gap-2 text-[#00D69A] font-bold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <span>100% Official Links</span>
              </div>
              <p className="text-xs text-[#B8B4C2]">
                Every store action routes directly to verified storefronts including Google Play, Apple App Store, Steam, Epic Games, PlayStation, Xbox, and Nintendo.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#050508] border border-[#38204F] space-y-2">
              <div className="flex items-center gap-2 text-[#C45AFF] font-bold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <span>Zero Piracy Commitment</span>
              </div>
              <p className="text-xs text-[#B8B4C2]">
                We strictly oppose copyright infringement. GAMEHUB does not host, distribute, or link to pirated ROMs, mod APKs, cracked executables, or unauthorized torrents.
              </p>
            </div>
          </div>
        </div>
      )}

      {tab === 'privacy' && (
        <div className="glass-panel rounded-3xl p-6 sm:p-10 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#050508] border border-[#A020F0]/50 flex items-center justify-center text-[#00D69A]">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-white">Privacy Policy</h2>
              <span className="text-xs text-[#B8B4C2]">Last updated: {new Date().toLocaleDateString()}</span>
            </div>
          </div>

          <div className="space-y-4 text-[#B8B4C2] text-sm leading-relaxed">
            <p>
              Your privacy matters to us. This Privacy Policy explains how <strong className="text-white">GAMEHUB</strong> collects, uses, and safeguards information when you browse our marketplace.
            </p>

            <h3 className="font-bold text-[#00D69A] text-base pt-2">1. Information Collection</h3>
            <p>
              You can browse GAMEHUB without creating an account. Local preferences and guest bookmarks stay in your browser storage. If you choose to sign in with Google, your saved bookmarks are stored privately under your authenticated account profile and are never sold to third-party advertisers.
            </p>

            <h3 className="font-bold text-[#00D69A] text-base pt-2">2. External Links to Official Stores</h3>
            <p>
              GAMEHUB links to external digital storefronts (such as Steam, Google Play, Apple App Store, PlayStation, Xbox, and Nintendo). Once you open an external storefront, you are subject to that platform's privacy policy.
            </p>

            <h3 className="font-bold text-[#00D69A] text-base pt-2">3. Contact Us</h3>
            <p>
              For privacy questions, contact our team at <code className="text-white">support@gamehub.io</code>.
            </p>
          </div>
        </div>
      )}

      {tab === 'terms' && (
        <div className="glass-panel rounded-3xl p-6 sm:p-10 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#050508] border border-[#A020F0]/50 flex items-center justify-center text-[#C45AFF]">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-white">Terms of Service</h2>
              <span className="text-xs text-[#B8B4C2]">Effective Date: {new Date().toLocaleDateString()}</span>
            </div>
          </div>

          <div className="space-y-4 text-[#B8B4C2] text-sm leading-relaxed">
            <p>
              By accessing and using <strong className="text-white">GAMEHUB</strong>, you agree to be bound by these terms of service.
            </p>

            <h3 className="font-bold text-[#00D69A] text-base pt-2">1. Use of Directory</h3>
            <p>
              GAMEHUB is provided for informational and game discovery purposes. Users agree not to scrape, disrupt infrastructure, or misuse platform services.
            </p>

            <h3 className="font-bold text-[#00D69A] text-base pt-2">2. Intellectual Property Rights</h3>
            <p>
              All game names, logos, artwork, screenshots, and trademarks displayed on GAMEHUB are the property of their respective developers, publishers, and trademark holders. GAMEHUB claims no ownership over third-party game assets.
            </p>

            <h3 className="font-bold text-[#00D69A] text-base pt-2">3. Disclaimer of Warranties</h3>
            <p>
              The platform and game listings are provided "as is" and "as available." GAMEHUB does not guarantee that third-party storefront pricing or availability will remain unchanged over time.
            </p>
          </div>
        </div>
      )}

      {tab === 'disclaimer' && (
        <div className="glass-panel rounded-3xl p-6 sm:p-10 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#050508] border border-[#A020F0]/50 flex items-center justify-center text-[#00D69A]">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-white">Zero-Piracy Policy & Disclaimer</h2>
              <span className="text-xs text-[#B8B4C2]">Strict Compliance Notice</span>
            </div>
          </div>

          <div className="space-y-4 text-[#B8B4C2] text-sm leading-relaxed">
            <div className="p-4 rounded-2xl bg-[#00D69A]/10 border border-[#00D69A]/45 text-[#00D69A] font-bold text-sm">
              Notice: GAMEHUB maintains a strict Zero-Tolerance Policy toward software piracy, illegal distribution, and unauthorized file hosting.
            </div>

            <p>
              GAMEHUB does <strong className="text-white">not</strong> host, seed, mirror, crack, or distribute any game binaries, ISOs, ROMs, torrents, or modified APKs. All acquisition links route strictly to legitimate publisher pages and authorized platforms:
            </p>

            <ul className="list-disc list-inside space-y-1.5 text-white/90 pl-2">
              <li>Steam (Valve Corporation)</li>
              <li>Epic Games Store (Epic Games, Inc.)</li>
              <li>Google Play Store (Google LLC)</li>
              <li>Apple App Store (Apple Inc.)</li>
              <li>PlayStation Store (Sony Interactive Entertainment)</li>
              <li>Xbox Games Store (Microsoft Corporation)</li>
              <li>Nintendo eShop (Nintendo Co., Ltd.)</li>
              <li>Official Verified Publisher Websites</li>
            </ul>

            <h3 className="font-bold text-[#00D69A] text-base pt-2">DMCA & Copyright Inquiries</h3>
            <p>
              If you believe any content or metadata on GAMEHUB infringes your intellectual property rights, contact our copyright team at <code className="text-white">legal@gamehub.io</code>.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
