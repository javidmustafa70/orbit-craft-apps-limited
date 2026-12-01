import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';

interface LogoMarkProps {
  size?: 'sm' | 'nav' | 'md' | 'lg';
  className?: string;
}

export function LogoMark({ size = 'sm', className = '' }: LogoMarkProps) {
  const [imgError, setImgError] = useState(false);

  const dimensions =
    size === 'lg'
      ? 'w-24 h-24 sm:w-32 sm:h-32 rounded-2xl'
      : size === 'md'
        ? 'w-14 h-14 rounded-xl'
        : size === 'nav'
          ? 'w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-xl'
          : 'w-11 h-11 rounded-xl';

  if (imgError) {
    return (
      <div
        className={`${dimensions} ${className} bg-[#0F1B3D] border border-[#D4AF37]/40 flex items-center justify-center shrink-0 overflow-hidden`}
        aria-label={`${siteConfig.studioName} orbital emblem`}
      >
        <svg viewBox="0 0 64 64" className="w-4/5 h-4/5" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="orbitSphere" cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="60%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#926F1A" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="12" fill="url(#orbitSphere)" />
          <ellipse
            cx="32"
            cy="32"
            rx="26"
            ry="10"
            transform="rotate(-32 32 32)"
            stroke="#D4AF37"
            strokeWidth="2.4"
          />
          <ellipse
            cx="32"
            cy="32"
            rx="21"
            ry="14"
            transform="rotate(-20 32 32)"
            stroke="#10B981"
            strokeWidth="1.5"
            strokeDasharray="34 10"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`${dimensions} ${className} bg-[#081026] border border-[#D4AF37]/35 shrink-0 overflow-hidden shadow-sm`}
    >
      <img
        src={siteConfig.logoPath}
        alt={`${siteConfig.studioName} emblem`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover object-center"
      />
    </div>
  );
}
