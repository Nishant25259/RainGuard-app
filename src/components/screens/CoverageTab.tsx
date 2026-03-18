import { useState } from 'react';
import { ZONE_RATE } from '../../data/constants';
import type { Worker } from '../../types';
import Rain from '../Rain';

interface CoverageTabProps {
  worker: Worker;
}

interface Trigger {
  icon: string;
  event: string;
  trigger: string;
}

const EVENT_TRIGGERS: Trigger[] = [
  { icon: '🌧', event: 'Heavy Rain',    trigger: 'Rainfall >50mm / 3hrs'         },
  { icon: '🌊', event: 'Flooding',      trigger: 'Rain + Traffic <10km/h'        },
  { icon: '🌡', event: 'Extreme Heat',  trigger: 'Temperature >45°C'             },
  { icon: '😷', event: 'Air Pollution', trigger: 'AQI >400'                      },
  { icon: '🚫', event: 'Curfew / Bandh',trigger: 'Government alert issued'       },
];

export default function CoverageTab({ worker }: CoverageTabProps) {
  const [active, setActive] = useState<boolean>(true);
  const rate = ZONE_RATE[worker.zone] ?? 120;

  return (
    <div className="anim-fade">
      <h2
        style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: 22,
          fontWeight: 800,
          marginBottom: 18,
        }}
      >
        My Coverage
      </h2>

      {/* ── Policy Card ── */}
      <div
        style={{
          background: 'linear-gradient(145deg,#0D1220 0%,#081628 100%)',
          border: `1px solid ${active ? 'rgba(0,194,255,0.3)' : 'rgba(255,255,255,0.07)'}`,
          borderRadius: 20,
          padding: 20,
          marginBottom: 12,
          position: 'relative',
          overflow: 'hidden',
          transition: 'border-color 0.4s',
        }}
      >
        {active && <Rain count={12} />}

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            position: 'relative',
            marginBottom: 16,
          }}
        >
          <div>
            <p style={{ color: '#8B98B8', fontSize: 12, marginBottom: 4 }}>
              Weekly Policy
            </p>
            <h3
              style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: 20,
                fontWeight: 800,
                color: '#EEF2FF',
              }}
            >
              {worker.platform} Partner
            </h3>
            <p style={{ color: '#4A5268', fontSize: 13, marginTop: 3 }}>
              {worker.zone}
            </p>
          </div>
          <span className={`badge ${active ? 'b-active' : 'b-pause'}`}>
            {active ? '● ACTIVE' : '○ PAUSED'}
          </span>
        </div>

        <div
          className="div"
          style={{ margin: '0 0 14px', position: 'relative' }}
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 12,
            position: 'relative',
          }}
        >
          {[
            { l: 'Your Share', v: '₹40', s: '/week' },
            { l: 'Platform',   v: '₹20', s: '/week' },
            { l: 'Rate',       v: `₹${rate}`, s: '/hr' },
          ].map((s) => (
            <div key={s.l}>
              <p
                style={{
                  fontFamily: 'Syne, sans-serif',
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#EEF2FF',
                  lineHeight: 1,
                }}
              >
                {s.v}
                <span
                  style={{
                    fontSize: 11,
                    color: '#4A5268',
                    fontFamily: 'DM Sans, sans-serif',
                  }}
                >
                  {s.s}
                </span>
              </p>
              <p style={{ color: '#8B98B8', fontSize: 11, marginTop: 4 }}>
                {s.l}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Toggle Button ── */}
      <button
        className={active ? 'btn-danger' : 'btn-success'}
        onClick={() => setActive((a) => !a)}
        style={{ marginBottom: 12 }}
      >
        {active ? 'Pause Coverage' : 'Resume Coverage'}
      </button>

      {/* ── Event Triggers ── */}
      <div className="card" style={{ marginBottom: 12 }}>
        <p className="sh">Event Triggers</p>
        {EVENT_TRIGGERS.map((t) => (
          <div
            key={t.event}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '10px 0',
              borderBottom: '0.5px solid rgba(255,255,255,0.04)',
            }}
          >
            <span style={{ fontSize: 16, width: 22, textAlign: 'center' }}>
              {t.icon}
            </span>
            <div style={{ flex: 1 }}>
              <p style={{ color: '#EEF2FF', fontSize: 13, fontWeight: 500 }}>
                {t.event}
              </p>
              <p style={{ color: '#4A5268', fontSize: 11, marginTop: 1 }}>
                {t.trigger}
              </p>
            </div>
            <span className="badge b-active" style={{ fontSize: 10 }}>
              ON
            </span>
          </div>
        ))}
      </div>

      {/* ── Coverage Window ── */}
      <div className="card" style={{ marginBottom: 80 }}>
        <p className="sh">Coverage Window</p>

        {[
          { l: 'Working hours', v: '6:00 PM – 10:00 PM', c: '#EEF2FF' },
          { l: 'Zone',          v: worker.zone,           c: '#00C2FF' },
          { l: 'Renewal',       v: 'Every Monday',        c: '#EEF2FF' },
        ].map((row) => (
          <div key={row.l} className="row pad">
            <span style={{ color: '#8B98B8', fontSize: 13 }}>{row.l}</span>
            <span style={{ color: row.c, fontSize: 13, fontWeight: 500 }}>
              {row.v}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}