import React, { useState, useEffect } from 'react';
import { Gamepad2, ShieldAlert } from 'lucide-react';
import { ImageVerificationStatus } from '../types';
import { isTrustedGameImageUrl } from '../utils/imageVerification';

interface GameImageProps {
  src?: string;
  alt: string;
  className?: string;
  aspectRatio?: 'poster' | 'banner' | 'square' | 'video';
  gameName: string;
  gameId?: string;
  category?: string;
  verificationStatus?: ImageVerificationStatus;
}

export const GameImage: React.FC<GameImageProps> = React.memo(({
  src,
  alt,
  className = '',
  gameName,
  gameId,
  category = 'Action',
  verificationStatus,
}) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [src]);

  const isBlockedByStatus =
    verificationStatus === 'Rejected' ||
    verificationStatus === 'Missing picture' ||
    verificationStatus === 'Pending verification';
  const isTrusted = isTrustedGameImageUrl(src);

  if (!src || failed || isBlockedByStatus || !isTrusted) {
    return (
      <div
        className={`w-full h-full bg-[#100C18] border border-[#38204F] flex flex-col items-center justify-between p-3.5 relative overflow-hidden select-none ${className}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(160,32,240,0.24),transparent_68%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(0,214,154,0.16),transparent_55%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(5,5,8,0.88))] pointer-events-none" />

        <div className="w-full flex items-center justify-between gap-2 z-10 text-[10px]">
          <span className="font-mono font-bold tracking-wider text-[#C45AFF] truncate">
            {gameId || 'GAMEHUB'}
          </span>
          <span className="font-semibold text-[#00D69A] shrink-0">
            {category}
          </span>
        </div>

        <div className="text-center z-10 my-auto px-2 space-y-2">
          <div className="w-10 h-10 mx-auto rounded-xl bg-[#0B0912]/90 border border-[#A020F0]/55 flex items-center justify-center shadow-[0_0_16px_rgba(160,32,240,0.38)]">
            <Gamepad2 className="w-5 h-5 text-[#00D69A]" />
          </div>
          <p className="font-display font-extrabold text-xs sm:text-sm text-white line-clamp-2 leading-snug drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
            {gameName}
          </p>
        </div>

        <div className="w-full flex items-center justify-center gap-1 text-[10px] font-medium text-[#B8B4C2] z-10">
          <ShieldAlert className="w-3 h-3 text-[#C45AFF] shrink-0" />
          <span className="truncate">
            {verificationStatus === 'Rejected'
              ? 'Artwork Rejected'
              : verificationStatus === 'Pending verification'
              ? 'Pending Verification'
              : 'Official Cover Pending'}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#0B0912] ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 bg-[#100C18] animate-pulse flex items-center justify-center">
          <Gamepad2 className="w-6 h-6 text-[#A020F0]/45" />
        </div>
      )}

      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-all duration-300 ${
          loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
        }`}
      />
    </div>
  );
});
