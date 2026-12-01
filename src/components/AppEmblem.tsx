import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';

interface AppEmblemProps {
  appId: string;
}

export function AppEmblem({ appId }: AppEmblemProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [appId]);

  const appEntry = siteConfig.apps.find((app) => app.id === appId);
  const iconSrc =
    appEntry && 'iconPath' in appEntry && typeof appEntry.iconPath === 'string'
      ? appEntry.iconPath
      : null;

  if (iconSrc && !imgError) {
    const borderAccent =
      appId === 'quran-orbit' || appId === 'purenature-sound'
        ? 'border-[#10B981]/35'
        : 'border-[#D4AF37]/35';

    return (
      <div
        className={`w-14 h-14 rounded-2xl bg-[#09152E] border ${borderAccent} overflow-hidden shrink-0 shadow-sm`}
      >
        <img
          src={iconSrc}
          alt={`${appEntry?.name ?? 'App'} icon`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-center"
        />
      </div>
    );
  }

  switch (appId) {
    case 'quran-orbit':
      return (
        <div className="w-14 h-14 rounded-2xl bg-[#09152E] border border-[#10B981]/35 flex items-center justify-center shrink-0">
          <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="24" cy="24" r="19" stroke="#10B981" strokeWidth="1.4" strokeOpacity="0.45" />
            <circle cx="24" cy="24" r="14" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.35" strokeDasharray="18 5" />
            <path
              d="M27.5 14.2C22.4 14.9 18.5 19.3 18.5 24.6C18.5 30.4 23.2 35.1 29 35.1C31.2 35.1 33.2 34.4 34.9 33.3C32.4 34.9 29.3 35.4 26.2 34.4C21.1 32.8 18.2 27.4 19.8 22.3C20.9 18.6 23.9 15.8 27.5 14.2Z"
              fill="#D4AF37"
            />
            <path
              d="M29.8 19.5L30.9 22.1L33.7 22.4L31.6 24.3L32.2 27.1L29.8 25.6L27.4 27.1L28 24.3L25.9 22.4L28.7 22.1L29.8 19.5Z"
              fill="#10B981"
            />
          </svg>
        </div>
      );

    case 'smart-wallet-pro':
      return (
        <div className="w-14 h-14 rounded-2xl bg-[#09152E] border border-[#D4AF37]/35 flex items-center justify-center shrink-0">
          <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="24" cy="24" r="19" stroke="#D4AF37" strokeWidth="1.4" strokeOpacity="0.4" />
            <path
              d="M24 11L35 15.5V23.8C35 30.5 30.3 36.4 24 38.2C17.7 36.4 13 30.5 13 23.8V15.5L24 11Z"
              stroke="#D4AF37"
              strokeWidth="1.8"
              fill="#D4AF37"
              fillOpacity="0.12"
            />
            <rect x="18.5" y="20" width="11" height="8.5" rx="1.8" stroke="#F8FAFC" strokeWidth="1.5" />
            <path d="M21 20V18.5C21 16.8 22.3 15.5 24 15.5C25.7 15.5 27 16.8 27 18.5V20" stroke="#D4AF37" strokeWidth="1.5" />
            <circle cx="24" cy="24.3" r="1.3" fill="#D4AF37" />
          </svg>
        </div>
      );

    case 'purenature-sound':
      return (
        <div className="w-14 h-14 rounded-2xl bg-[#09152E] border border-[#10B981]/35 flex items-center justify-center shrink-0">
          <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="24" cy="24" r="19" stroke="#10B981" strokeWidth="1.4" strokeOpacity="0.4" />
            <rect x="13" y="21" width="2.4" height="6" rx="1.2" fill="#D4AF37" />
            <rect x="17.8" y="16" width="2.4" height="16" rx="1.2" fill="#10B981" />
            <rect x="22.8" y="12" width="2.4" height="24" rx="1.2" fill="#D4AF37" />
            <rect x="27.8" y="16" width="2.4" height="16" rx="1.2" fill="#10B981" />
            <rect x="32.6" y="20" width="2.4" height="8" rx="1.2" fill="#D4AF37" />
          </svg>
        </div>
      );

    case 'myview':
    default:
      return (
        <div className="w-14 h-14 rounded-2xl bg-[#09152E] border border-[#D4AF37]/35 flex items-center justify-center shrink-0">
          <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="24" cy="24" r="19" stroke="#D4AF37" strokeWidth="1.4" strokeOpacity="0.4" />
            <rect x="12.5" y="15.5" width="23" height="17" rx="2.5" stroke="#D4AF37" strokeWidth="1.7" fill="#D4AF37" fillOpacity="0.1" />
            <path d="M16.5 15.5V32.5M31.5 15.5V32.5" stroke="#D4AF37" strokeWidth="1.3" strokeOpacity="0.65" />
            <path d="M21.5 20.3L28.5 24L21.5 27.7V20.3Z" fill="#F8FAFC" />
          </svg>
        </div>
      );
  }
}
