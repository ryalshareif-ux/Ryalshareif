import type { ResourceIconKey } from '../game/types';

interface ResourceIconProps {
  icon: ResourceIconKey;
  className?: string;
}

export function ResourceIcon({ icon, className = 'w-11 h-11' }: ResourceIconProps) {
  switch (icon) {
    case 'sun':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="sunGrad" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="60%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#D97706" />
            </radialGradient>
          </defs>
          <g stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round">
            <line x1="32" y1="6" x2="32" y2="13" />
            <line x1="32" y1="51" x2="32" y2="58" />
            <line x1="6" y1="32" x2="13" y2="32" />
            <line x1="51" y1="32" x2="58" y2="32" />
            <line x1="13.6" y1="13.6" x2="18.6" y2="18.6" />
            <line x1="45.4" y1="45.4" x2="50.4" y2="50.4" />
            <line x1="50.4" y1="13.6" x2="45.4" y2="18.6" />
            <line x1="18.6" y1="45.4" x2="13.6" y2="50.4" />
          </g>
          <circle cx="32" cy="32" r="15" fill="url(#sunGrad)" stroke="#B45309" strokeWidth="2" />
          <ellipse cx="27" cy="26" rx="4.5" ry="3" fill="#FEF9C3" opacity="0.7" />
        </svg>
      );

    case 'wind':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M12 24h28a7 7 0 1 0-7-7" fill="none" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
          <path d="M8 34h38a6.5 6.5 0 1 1-6.5 6.5" fill="none" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
          <path d="M16 44h16a5 5 0 1 1-5 5" fill="none" stroke="#0EA5E9" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );

    case 'water':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="waterGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="55%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>
          </defs>
          <path
            d="M32 8C24 20 14 31 14 41a18 18 0 0 0 36 0c0-10-10-21-18-33Z"
            fill="url(#waterGrad)"
            stroke="#0369A1"
            strokeWidth="2.5"
          />
          <path d="M24 41a8 8 0 0 0 8 8" fill="none" stroke="#E0F2FE" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'trees':
    case 'forest':
    case 'windbreak':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="27" y="42" width="10" height="14" rx="3" fill="#92400E" stroke="#78350F" strokeWidth="2" />
          <circle cx="32" cy="24" r="15" fill="#10B981" stroke="#047857" strokeWidth="2.2" />
          <circle cx="21" cy="33" r="11" fill="#34D399" stroke="#047857" strokeWidth="2.2" />
          <circle cx="43" cy="33" r="11" fill="#059669" stroke="#047857" strokeWidth="2.2" />
          <circle cx="27" cy="20" r="4" fill="#A7F3D0" opacity="0.65" />
        </svg>
      );

    case 'oil':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="17" y="13" width="30" height="40" rx="5" fill="#334155" stroke="#0F172A" strokeWidth="2.5" />
          <rect x="15" y="22" width="34" height="5" rx="2" fill="#475569" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="15" y="38" width="34" height="5" rx="2" fill="#475569" stroke="#0F172A" strokeWidth="1.5" />
          <path d="M32 25c-3 4.5-6 7.5-6 10.5a6 6 0 0 0 12 0c0-3-3-6-6-10.5Z" fill="#F59E0B" />
        </svg>
      );

    case 'coal':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <polygon points="14,42 20,22 36,16 50,26 48,46 28,50" fill="#334155" stroke="#0F172A" strokeWidth="2.5" />
          <polygon points="20,22 36,16 38,32 24,36" fill="#475569" />
          <polygon points="36,16 50,26 38,32" fill="#64748B" />
          <path d="M24 41l10-3" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'gas':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M32 9c8 11 16 19 16 30a16 16 0 0 1-32 0c0-6.5 3.5-12 7-16.5 0 4.5 2.5 6.5 4 7.5 1-8 3-14.5 5-21Z"
            fill="#38BDF8"
            stroke="#0369A1"
            strokeWidth="2.5"
          />
          <path d="M32 29c4 5 7 9 7 14a7 7 0 0 1-14 0c0-5 3-9 7-14Z" fill="#FEF08A" />
        </svg>
      );

    case 'iron':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <polygon points="10,44 18,22 46,22 54,44" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
          <polygon points="18,22 46,22 40,34 24,34" fill="#CBD5E1" />
          <polygon points="10,44 24,34 40,34 54,44" fill="#64748B" />
          <line x1="25" y1="27" x2="36" y2="27" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'faucet':
    case 'drip':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M12 24h26a8 8 0 0 1 8 8v5H36v-4H12V24Z" fill="#64748B" stroke="#334155" strokeWidth="2.2" />
          <rect x="20" y="13" width="14" height="5" rx="2.5" fill="#0284C7" />
          <rect x="25" y="18" width="4" height="6" fill="#475569" />
          <path d="M41 42c-3 4.5-6 7.5-6 10.5a6 6 0 0 0 12 0c0-3-3-6-6-10.5Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
        </svg>
      );

    case 'lamp':
    case 'solar':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M22 36a13 13 0 1 1 20 0c-2 2.5-3 5-3 8H25c0-3-1-5.5-3-8Z"
            fill="#FDE047"
            stroke="#CA8A04"
            strokeWidth="2.5"
          />
          <rect x="25" y="45" width="14" height="5" rx="2" fill="#94A3B8" stroke="#475569" strokeWidth="1.8" />
          <rect x="27" y="51" width="10" height="4" rx="2" fill="#64748B" />
          <path d="M28 24l4 6 4-6" fill="none" stroke="#CA8A04" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'river':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M14 14c12 8 28 8 36 16s-6 14-24 22" fill="none" stroke="#0EA5E9" strokeWidth="10" strokeLinecap="round" />
          <path d="M16 14c10 7 24 7 32 15s-5 12-20 19" fill="none" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" strokeDasharray="5 7" />
        </svg>
      );

    case 'trash':
    case 'recycle-sort':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="16" y="18" width="32" height="36" rx="5" fill="#10B981" stroke="#047857" strokeWidth="2.5" />
          <rect x="13" y="13" width="38" height="7" rx="3" fill="#34D399" stroke="#047857" strokeWidth="2.2" />
          <path d="M26 36l6-9 6 9h-12Z" fill="none" stroke="#ECFDF5" strokeWidth="2.8" strokeLinejoin="round" />
        </svg>
      );

    case 'recycle-collect':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="8" y="20" width="30" height="22" rx="4" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.2" />
          <path d="M38 26h11l7 8v8H38V26Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.2" />
          <circle cx="20" cy="46" r="6" fill="#334155" stroke="#0F172A" strokeWidth="2" />
          <circle cx="46" cy="46" r="6" fill="#334155" stroke="#0F172A" strokeWidth="2" />
        </svg>
      );

    case 'recycle-clean':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="34" r="18" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M22 34a10 10 0 0 1 17-7" fill="none" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M42 34a10 10 0 0 1-17 7" fill="none" stroke="#10B981" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="44" cy="18" r="4" fill="#38BDF8" />
          <circle cx="20" cy="18" r="3" fill="#7DD3FC" />
        </svg>
      );

    case 'recycle-new':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="16" y="14" width="32" height="38" rx="5" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
          <line x1="24" y1="24" x2="40" y2="24" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <line x1="24" y1="33" x2="40" y2="33" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <circle cx="45" cy="43" r="9" fill="#10B981" stroke="#047857" strokeWidth="2" />
          <path d="M41 43l3 3 5-6" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'contour':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M8 48c10-16 38-16 48 0H8Z" fill="#10B981" stroke="#047857" strokeWidth="2.2" />
          <path d="M14 40c10-12 26-12 36 0" fill="none" stroke="#A7F3D0" strokeWidth="3" strokeLinecap="round" />
          <path d="M20 32c7-8 17-8 24 0" fill="none" stroke="#D1FAE5" strokeWidth="3" strokeLinecap="round" />
          <circle cx="48" cy="16" r="6" fill="#FBBF24" />
        </svg>
      );
  }
}
