import React from 'react';

interface GameHubLogoProps {
  variant?: 'full' | 'compact' | 'icon' | 'badge';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showTagline?: boolean;
}

export const GameHubLogo: React.FC<GameHubLogoProps> = ({
  variant = 'full',
  size = 'md',
  className = '',
  showTagline = false,
}) => {
  const iconDimensions = {
    sm: 'w-8 h-8',
    md: 'w-9 h-9 sm:w-10 sm:h-10',
    lg: 'w-12 h-12 sm:w-14 sm:h-14',
    xl: 'w-20 h-20 sm:w-24 sm:h-24',
  }[size];

  const titleSizeClasses = {
    sm: 'text-sm sm:text-base',
    md: 'text-base sm:text-lg xl:text-xl',
    lg: 'text-xl sm:text-2xl',
    xl: 'text-2xl sm:text-3xl',
  }[size];

  const taglineSizeClasses = {
    sm: 'text-[8px] tracking-[0.2em]',
    md: 'text-[9px] tracking-[0.24em]',
    lg: 'text-[10px] tracking-[0.28em]',
    xl: 'text-xs tracking-[0.32em]',
  }[size];

  const BrandEmblem = (
    <div
      className={`${iconDimensions} relative flex-shrink-0 rounded-xl bg-[#0B0912] border border-[#A020F0]/70 flex items-center justify-center shadow-[0_0_18px_rgba(160,32,240,0.45),0_0_10px_rgba(0,214,154,0.22)] transition-transform duration-200 group-hover:scale-105`}
    >
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[72%] h-[72%]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="gamehubPrism" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00D69A" />
            <stop offset="52%" stopColor="#C45AFF" />
            <stop offset="100%" stopColor="#A020F0" />
          </linearGradient>
        </defs>
        <path
          d="M24 5L41 14.5V33.5L24 43L7 33.5V14.5L24 5Z"
          stroke="url(#gamehubPrism)"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 24H23.5M20.5 21V27"
          stroke="#00D69A"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="29.5" cy="22" r="2.1" fill="#C45AFF" />
        <circle cx="33" cy="26" r="2.1" fill="#00D69A" />
      </svg>
    </div>
  );

  if (variant === 'icon') {
    return <div className={`inline-flex items-center justify-center ${className}`}>{BrandEmblem}</div>;
  }

  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center gap-2.5 select-none group ${className}`}>
        {BrandEmblem}
        <span
          className={`font-display font-black tracking-tight leading-none text-white whitespace-nowrap ${titleSizeClasses}`}
        >
          GAME<span className="text-gamehub-gradient">HUB</span>
        </span>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 select-none group ${className}`}>
      {BrandEmblem}
      <div className="flex flex-col justify-center">
        <div
          className={`font-display font-black tracking-tight leading-none text-white whitespace-nowrap ${titleSizeClasses}`}
        >
          GAME<span className="text-gamehub-gradient drop-shadow-[0_0_12px_rgba(160,32,240,0.5)]">HUB</span>
        </div>
        {showTagline && (
          <div className={`font-semibold uppercase text-[#B8B4C2] mt-1 flex items-center gap-1.5 ${taglineSizeClasses}`}>
            <span>PLAY</span>
            <span className="text-[#00D69A]">·</span>
            <span>DISCOVER</span>
            <span className="text-[#C45AFF]">·</span>
            <span>OFFICIAL</span>
          </div>
        )}
      </div>
    </div>
  );
};
