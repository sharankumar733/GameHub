import React, { useState, useEffect } from 'react';
import { ImageVerificationStatus } from '../types';
import { isTrustedGameImageUrl } from '../utils/imageVerification';

interface GameLogoProps {
  logoUrl?: string;
  gameName?: string;
  title?: string;
  category?: string;
  verificationStatus?: ImageVerificationStatus;
  className?: string;
}

export const GameLogo: React.FC<GameLogoProps> = React.memo(({
  logoUrl,
  gameName,
  title,
  verificationStatus,
  className = '',
}) => {
  const displayName = gameName || title || 'Untitled Game';
  const [logoFailed, setLogoFailed] = useState(false);

  useEffect(() => {
    setLogoFailed(false);
  }, [logoUrl]);

  const isBlockedByStatus =
    verificationStatus === 'Rejected' ||
    verificationStatus === 'Missing picture' ||
    verificationStatus === 'Pending verification';

  const canRenderLogo =
    Boolean(logoUrl) && !logoFailed && !isBlockedByStatus && isTrustedGameImageUrl(logoUrl);

  if (canRenderLogo && logoUrl) {
    return (
      <div className={`h-8 sm:h-9 w-full flex items-center justify-start overflow-hidden ${className}`}>
        <img
          src={logoUrl}
          alt={`${displayName} official logo`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setLogoFailed(true)}
          className="max-h-full max-w-[160px] sm:max-w-[180px] object-contain object-left filter brightness-110 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
        />
      </div>
    );
  }

  return (
    <div className={`h-8 sm:h-9 w-full flex items-center justify-start ${className}`}>
      <span className="font-display font-extrabold text-xs sm:text-sm md:text-base text-white group-hover:text-[#00D69A] transition-colors tracking-tight line-clamp-1">
        {displayName}
      </span>
    </div>
  );
});
