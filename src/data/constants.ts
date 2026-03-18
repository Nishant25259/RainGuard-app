import type { Payout, TrustFactor } from '../types';


export const ZONES: string[] = [
  'Andheri East',
  'Andheri West',
  'Bandra East',
  'Dadar',
  'Kurla',
  'Thane',
];


export const PLATFORMS: string[] = [
  'Swiggy',
  'Zomato',
  'Zepto',
  'Amazon',
  'Blinkit',
];

export const ZONE_RATE: Record<string, number> = {
  'Andheri East': 120,
  'Andheri West': 105,
  'Bandra East':  90,
  'Dadar':        110,
  'Kurla':        115,
  'Thane':        100,
};


export const RAIN_TRIGGER_MM = 50;

// coverage screen
export const EVENT_TRIGGERS = [
  { icon: '🌧', event: 'Heavy Rain',    trigger: 'Rainfall >50mm / 3hrs'     },
  { icon: '🌊', event: 'Flooding',      trigger: 'Rain + Traffic <10km/h'    },
  { icon: '🌡', event: 'Extreme Heat',  trigger: 'Temperature >45°C'         },
  { icon: '😷', event: 'Air Pollution', trigger: 'AQI >400'                  },
  { icon: '🚫', event: 'Curfew / Bandh',trigger: 'Government alert issued'   },
];

//  payout history 
export const PAYOUTS: Payout[] = [
  { id:1, event:'Heavy Rain',    zone:'Andheri East', amount:480, date:'14 Mar 2026', hrs:4, rate:120, trigger:'60mm rainfall'   },
  { id:2, event:'Flood Warning', zone:'Andheri East', amount:360, date:'08 Mar 2026', hrs:3, rate:120, trigger:'Traffic <8km/h'  },
  { id:3, event:'Heavy Rain',    zone:'Andheri East', amount:600, date:'28 Feb 2026', hrs:5, rate:120, trigger:'70mm rainfall'   },
  { id:4, event:'Heatwave Alert',zone:'Andheri East', amount:240, date:'15 Feb 2026', hrs:2, rate:120, trigger:'Temp >45°C'      },
];

// trust score
export const TRUST_FACTORS: TrustFactor[] = [
  { label: 'GPS Integrity',       score: 98, color: '#22C55E' },
  { label: 'Device Consistency',  score: 95, color: '#00C2FF' },
  { label: 'Work Pattern',        score: 88, color: '#A78BFA' },
  { label: 'Payout History',      score: 87, color: '#F59E0B' },
];


export const TRUST_SCORE: number = Math.round(
  TRUST_FACTORS.reduce((acc, f) => acc + f.score, 0) / TRUST_FACTORS.length
);