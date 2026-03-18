import type { JSX } from 'react';
import type { TabId } from '../types';

interface NavItem {
  id: TabId;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home',      label: 'Home'     },
  { id: 'coverage',  label: 'Coverage' },
  { id: 'payouts',   label: 'Payouts'  },
  { id: 'simulator', label: 'Simulate' },
  { id: 'trust',     label: 'Trust'    },
];

// SVG icons as a map
const NAV_ICONS: Record<TabId, JSX.Element> = {
  home: (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points="9 22 9 12 15 12 15 22" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  coverage: (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  payouts: (
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="2" y="5" width="20" height="14" rx="2" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M2 10h20" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  simulator: (
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" strokeWidth="1.8"/>
      <polyline points="12 6 12 12 16 14" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  trust: (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
};

interface BottomNavProps {
  active: TabId;
  onChange: (tab: TabId) => void;
}

export default function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav className="nav">
      {NAV_ITEMS.map(({ id, label }) => (
        <button
          key={id}
          className={`ni${active === id ? ' on' : ''}`}
          onClick={() => onChange(id)}
        >
          {NAV_ICONS[id]}
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}