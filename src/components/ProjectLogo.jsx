import React, { useId, useState } from 'react';

const SIZE_CLASSES = {
  xs: 'w-7 h-7 rounded-lg',
  sm: 'w-8 h-8 rounded-xl',
  md: 'w-11 h-11 rounded-xl',
  lg: 'w-14 h-14 rounded-2xl',
  xl: 'w-16 h-16 rounded-2xl'
};

const LOGO_THEMES = {
  syncware: {
    label: 'Syncware',
    bgClass: 'bg-white dark:bg-slate-900 border-[#e2e8f4] dark:border-[#1e2947]',
    glowClass: 'shadow-orange-500/10'
  },
  angolaid: {
    label: 'AngolaID',
    bgClass: 'bg-white border-[#e2e8f4] dark:border-[#1e2947]',
    glowClass: 'shadow-red-500/10'
  },
  everywatch: {
    label: 'EveryWatch',
    bgClass: 'bg-[#03012C] border-[#1e1b4b] dark:border-indigo-500/35',
    glowClass: 'shadow-indigo-950/30'
  },
  ecomfinance: {
    label: 'EcomFinance Analytics',
    bgClass: 'bg-gradient-to-br from-emerald-500/15 via-blue-500/10 to-indigo-500/15 border-emerald-500/35 dark:border-emerald-400/30',
    glowClass: 'shadow-emerald-500/10'
  },
  solartube: {
    label: 'SolarTube',
    bgClass: 'bg-gradient-to-br from-orange-500/15 via-amber-500/15 to-red-500/10 border-orange-500/35 dark:border-amber-400/35',
    glowClass: 'shadow-amber-500/15'
  },
  weybee: {
    label: 'WeyBee Solutions',
    bgClass: 'bg-gradient-to-br from-blue-600/15 via-indigo-600/15 to-slate-900/10 dark:from-blue-500/20 dark:to-indigo-500/20 border-blue-500/35 dark:border-blue-400/35',
    glowClass: 'shadow-blue-500/10'
  }
};

export default function ProjectLogo({ projectId, size = 'md', className = '' }) {
  const uid = useId().replace(/:/g, '');
  const [angolaFallback, setAngolaFallback] = useState(false);
  const theme = LOGO_THEMES[projectId] || LOGO_THEMES.syncware;
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  const renderGlyph = () => {
    switch (projectId) {
      case 'syncware':
        return (
          <svg viewBox="-2 -2 98 78" className="w-[78%] h-[78%]" fill="none" aria-label="Syncware Logo">
            <circle cx="37" cy="37" r="34" stroke="#ff6a28" strokeWidth="4.6" />
            <circle cx="47" cy="37" r="34" stroke="#ff6a28" strokeWidth="4.6" />
            <circle cx="57" cy="37" r="34" stroke="#ff6a28" strokeWidth="4.6" />
          </svg>
        );

      case 'angolaid':
        return (
          <img
            src={angolaFallback ? '/logos/angola-id.png' : '/logos/angola-id-hires.webp'}
            onError={() => setAngolaFallback(true)}
            alt="AngolaID Logo"
            className="w-[88%] h-[88%] object-contain rounded-md"
            loading="lazy"
          />
        );

      case 'everywatch':
        return (
          <svg viewBox="0 0 100 100" className="w-[82%] h-[82%]" fill="none" aria-label="EveryWatch Logo">
            <circle cx="50" cy="50" r="42" stroke="#FFFFFF" strokeWidth="4.5" />
            <g transform="translate(20.5, 33.2) scale(0.28)">
              <path
                fill="#FFFFFF"
                d="M0.7 27.3h64.4l-5.6-13.8H0.7v92.7h66.5l-5.5-13.8H18V66.2h33.2l-5.4-13.3H18.1V27.2Z"
              />
            </g>
            <g transform="translate(-111.4, 33.2) scale(0.28)">
              <path
                fill="#FFFFFF"
                d="M670.3 13.8a6 6 0 00-3.8 1.2c-1 .7-1.7 1.7-2 2.7L649 73c-.7 2.7-1.3 5.8-1.9 9.1-.7-3.4-1.5-6.5-2.4-9.1l-19.4-59.3h-9.5c-1.5 0-2.7.4-3.7 1.2-1 .8-1.7 1.7-2 2.7L591.8 73a65.3 65.3 0 00-2.4 9.5 253.8 253.8 0 00-2-9.5l-15.8-55.4a5 5 0 00-2-2.8 6 6 0 00-3.7-1h-14.4l28.7 92.5h15.6L616.2 43a30 30 0 001.6-5.6 42 42 0 001.6 5.6l20.2 63.3H655l29-92.6h-13.5z"
              />
            </g>
          </svg>
        );

      case 'ecomfinance':
        return (
          <svg viewBox="0 0 40 40" className="w-[68%] h-[68%]" fill="none" aria-label="EcomFinance Analytics Logo">
            <defs>
              <linearGradient id={`ef-${uid}`} x1="6" y1="34" x2="34" y2="6" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#059669" />
                <stop offset="55%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#4f46e5" />
              </linearGradient>
            </defs>
            <rect x="6" y="6" width="28" height="28" rx="7" stroke={`url(#ef-${uid})`} strokeWidth="2.4" fill={`url(#ef-${uid})`} fillOpacity="0.12" />
            <rect x="11.5" y="21" width="3.8" height="8" rx="1.4" fill="#10b981" />
            <rect x="18.1" y="16.5" width="3.8" height="12.5" rx="1.4" fill="#3b82f6" />
            <rect x="24.7" y="11.5" width="3.8" height="17.5" rx="1.4" fill="#6366f1" />
            <path d="M11 16L18.5 11.5L23 13.5L29 8.5" stroke="#34d399" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );

      case 'solartube':
        return (
          <svg viewBox="0 0 40 40" className="w-[68%] h-[68%]" fill="none" aria-label="SolarTube Logo">
            <defs>
              <linearGradient id={`st-${uid}`} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="50%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#ef4444" />
              </linearGradient>
            </defs>
            <path
              d="M20 4.5V7.5M20 32.5V35.5M4.5 20H7.5M32.5 20H35.5M9.1 9.1L11.3 11.3M28.7 28.7L30.9 30.9M30.9 9.1L28.7 11.3M11.3 28.7L9.1 30.9"
              stroke="#f59e0b"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <circle cx="20" cy="20" r="10.2" stroke={`url(#st-${uid})`} strokeWidth="2.4" fill={`url(#st-${uid})`} fillOpacity="0.14" />
            <path
              d="M17.2 15.2C17.2 14.5 18 14.1 18.6 14.5L25.6 19.2C26.1 19.6 26.1 20.4 25.6 20.8L18.6 25.5C18 25.9 17.2 25.5 17.2 24.8V15.2Z"
              fill={`url(#st-${uid})`}
            />
          </svg>
        );

      case 'weybee':
      default:
        return (
          <svg viewBox="0 0 40 40" className="w-[68%] h-[68%]" fill="none" aria-label="WeyBee Solutions Logo">
            <defs>
              <linearGradient id={`wb-${uid}`} x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#818cf8" />
              </linearGradient>
            </defs>
            <path
              d="M20 5L32.5 12.2V26.8L20 34L7.5 26.8V12.2L20 5Z"
              stroke={`url(#wb-${uid})`}
              strokeWidth="2.4"
              fill={`url(#wb-${uid})`}
              fillOpacity="0.15"
              strokeLinejoin="round"
            />
            <path
              d="M12.5 15.5L16.2 25L20 17.5L23.8 25L27.5 15.5"
              stroke={`url(#wb-${uid})`}
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
    }
  };

  return (
    <div
      className={`inline-flex items-center justify-center border shadow-sm shrink-0 select-none overflow-hidden ${sizeClass} ${theme.bgClass} ${theme.glowClass} ${className}`}
      title={theme.label}
    >
      {renderGlyph()}
    </div>
  );
}
