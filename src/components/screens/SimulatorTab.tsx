import { useState } from 'react';
import { ZONES, ZONE_RATE } from '../../data/constants';
import type { Worker } from '../../types';
import Rain from '../Rain';

interface SimulatorTabProps {
  worker: Worker;
}

const CHEVRON_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none'%3E%3Cpath d='M6 9l6 6 6-6' stroke='%238B98B8' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E")`;

interface BreakdownRow {
  l: string;
  v: string;
  s: string;
}

export default function SimulatorTab({ worker }: SimulatorTabProps) {
  const [zone, setZone]   = useState<string>(worker.zone);
  const [rain, setRain]   = useState<number>(60);
  const [hrs, setHrs]     = useState<number>(4);

  const rate     = ZONE_RATE[zone] ?? 120;
  const eligible = rain >= 50;
  const payout   = eligible ? rate * hrs : 0;
  const drop     = Math.min(90, Math.round((rain / 100) * 90));

  const breakdownRows: BreakdownRow[] = [
    { l: 'Base Rate',      v: `₹${rate}/hr`, s: zone                    },
    { l: 'Rainfall',       v: `${rain}mm`,   s: 'Trigger exceeded ✓'    },
    { l: 'Est. Order Drop',v: `${drop}%`,    s: 'Historical model'      },
    { l: 'Duration',       v: `${hrs} hrs`,  s: 'Working window'        },
  ];

  return (
    <div className="anim-fade">
      <h2
        style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: 22,
          fontWeight: 800,
          marginBottom: 4,
        }}
      >
        Payout Simulator
      </h2>
      <p style={{ color: '#8B98B8', fontSize: 13, marginBottom: 18 }}>
        Estimate payout for any disruption scenario
      </p>

      {/* ── Payout Result Card ── */}
      <div
        style={{
          background: eligible
            ? 'linear-gradient(145deg,rgba(0,194,255,0.14) 0%,#0D1220 100%)'
            : 'var(--bg-card)',
          border: `1px solid ${eligible ? 'rgba(0,194,255,0.3)' : 'rgba(255,255,255,0.06)'}`,
          borderRadius: 20,
          padding: 22,
          marginBottom: 14,
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          transition: 'all 0.4s',
        }}
      >
        {eligible && <Rain count={14} />}

        <p
          style={{
            color: '#8B98B8',
            fontSize: 12,
            marginBottom: 10,
            position: 'relative',
          }}
        >
          Estimated Payout
        </p>

        <p
          style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: 54,
            fontWeight: 800,
            lineHeight: 1,
            color: eligible ? '#00C2FF' : '#4A5268',
            position: 'relative',
            transition: 'color 0.4s',
          }}
        >
          ₹{payout}
        </p>

        <p
          style={{
            color: eligible ? '#8B98B8' : '#EF4444',
            fontSize: 12,
            marginTop: 10,
            position: 'relative',
          }}
        >
          {eligible
            ? `₹${rate}/hr × ${hrs} hrs · ${zone}`
            : `Rainfall ${rain}mm below 50mm threshold — no trigger`}
        </p>
      </div>

      {/* ── Controls Card ── */}
      <div className="card" style={{ marginBottom: 12 }}>
        {/* Zone Selector */}
        <div style={{ marginBottom: 16 }}>
          <label className="label">Delivery Zone</label>
          <select
            className="inp"
            value={zone}
            onChange={(e) => setZone(e.target.value)}
            style={{
              backgroundImage: CHEVRON_SVG,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 14px center',
              paddingRight: 38,
            }}
          >
            {ZONES.map((z) => (
              <option key={z} value={z}>
                {z}
              </option>
            ))}
          </select>
        </div>

        {/* Rainfall Slider */}
        <div style={{ marginBottom: 16 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 8,
            }}
          >
            <label className="label" style={{ marginBottom: 0 }}>
              Rainfall Intensity
            </label>
            <span
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: rain >= 50 ? '#00C2FF' : '#8B98B8',
                fontFamily: 'Syne, sans-serif',
              }}
            >
              {rain}mm {rain >= 50 ? '⚡' : ''}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={rain}
            onChange={(e) => setRain(Number(e.target.value))}
          />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <span style={{ fontSize: 10, color: '#4A5268' }}>0mm</span>
            <span style={{ fontSize: 10, color: '#F59E0B' }}>
              Trigger: 50mm
            </span>
            <span style={{ fontSize: 10, color: '#4A5268' }}>100mm</span>
          </div>
        </div>

        {/* Working Hours Slider */}
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 8,
            }}
          >
            <label className="label" style={{ marginBottom: 0 }}>
              Working Hours
            </label>
            <span
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: '#EEF2FF',
                fontFamily: 'Syne, sans-serif',
              }}
            >
              {hrs} hrs
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={8}
            step={1}
            value={hrs}
            onChange={(e) => setHrs(Number(e.target.value))}
          />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: 5,
            }}
          >
            <span style={{ fontSize: 10, color: '#4A5268' }}>1 hr</span>
            <span style={{ fontSize: 10, color: '#4A5268' }}>8 hrs</span>
          </div>
        </div>
      </div>

      {/* ── Breakdown Card (only when eligible) ── */}
      {eligible && (
        <div className="card" style={{ marginBottom: 80 }}>
          <p className="sh">Calculation Breakdown</p>

          {breakdownRows.map((b) => (
            <div key={b.l} className="row pad">
              <span style={{ color: '#8B98B8', fontSize: 13 }}>{b.l}</span>
              <div style={{ textAlign: 'right' }}>
                <span style={{ color: '#EEF2FF', fontSize: 13, fontWeight: 500 }}>
                  {b.v}
                </span>
                <p style={{ color: '#4A5268', fontSize: 10, marginTop: 1 }}>
                  {b.s}
                </p>
              </div>
            </div>
          ))}

          {/* Final Total */}
          <div
            style={{
              marginTop: 12,
              padding: '12px 0 0',
              borderTop: '0.5px solid rgba(0,194,255,0.2)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ color: '#EEF2FF', fontSize: 14, fontWeight: 500 }}>
                Final Payout
              </span>
              <p
                style={{
                  fontFamily: 'Syne, sans-serif',
                  fontSize: 22,
                  fontWeight: 800,
                  color: '#00C2FF',
                }}
              >
                ₹{payout}
              </p>
            </div>
            <p style={{ color: '#4A5268', fontSize: 11, marginTop: 3 }}>
              ₹{rate} × {hrs} = ₹{payout} via UPI
            </p>
          </div>
        </div>
      )}

      {!eligible && <div style={{ height: 80 }} />}
    </div>
  );
}