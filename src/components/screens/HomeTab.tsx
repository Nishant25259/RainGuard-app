import { ZONE_RATE, TRUST_SCORE } from '../../data/constants';
import type { Worker } from '../../types';
import Rain from '../Rain';
import PulseDot from '../PulseDot';

interface HomeTabProps {
  worker: Worker;
}

export default function HomeTab({ worker }: HomeTabProps) {
  const rate = ZONE_RATE[worker.zone] ?? 120;

  return (
    <div className="anim-fade">
      {/* ── Header ── */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: 18,
        }}
      >
        <div>
          <p style={{ color: '#8B98B8', fontSize: 13, marginBottom: 2 }}>
            Good evening,
          </p>
          <h2
            style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 24,
              fontWeight: 800,
              color: '#EEF2FF',
              lineHeight: 1.1,
            }}
          >
            {worker.name.split(' ')[0]} 👋
          </h2>
          <p style={{ color: '#4A5268', fontSize: 12, marginTop: 3 }}>
            {worker.zone} · {worker.platform}
          </p>
        </div>

        {/* Coverage Badge */}
        <div
          style={{
            background: 'rgba(34,197,94,0.1)',
            border: '0.5px solid rgba(34,197,94,0.28)',
            borderRadius: 12,
            padding: '8px 12px',
            textAlign: 'center',
          }}
        >
          <p
            style={{
              color: '#22C55E',
              fontSize: 10,
              letterSpacing: '0.6px',
              textTransform: 'uppercase',
            }}
          >
            Coverage
          </p>
          <p
            style={{
              color: '#22C55E',
              fontSize: 15,
              fontWeight: 700,
              fontFamily: 'Syne, sans-serif',
            }}
          >
            ACTIVE
          </p>
        </div>
      </div>

      {/* ── Live Disruption Alert ── */}
      <div
        className="card c-amber"
        style={{ position: 'relative', overflow: 'hidden', marginBottom: 10, padding: 16 }}
      >
        <Rain count={18} />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 10,
            position: 'relative',
          }}
        >
          <PulseDot />
          <span
            style={{
              color: '#F59E0B',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            Live Disruption · {worker.zone}
          </span>
        </div>

        <p
          style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: 18,
            fontWeight: 800,
            color: '#EEF2FF',
            position: 'relative',
            marginBottom: 6,
          }}
        >
          Heavy Rain Alert — Mumbai
        </p>

        <div style={{ display: 'flex', gap: 16, position: 'relative' }}>
          {[
            { l: 'Rainfall', v: '60mm', c: '#00C2FF' },
            { l: 'Traffic', v: '<8km/h', c: '#F59E0B' },
            { l: 'Orders', v: '↓70%', c: '#EF4444' },
          ].map((m) => (
            <div key={m.l}>
              <p
                style={{
                  color: m.c,
                  fontSize: 14,
                  fontWeight: 700,
                  fontFamily: 'Syne, sans-serif',
                }}
              >
                {m.v}
              </p>
              <p style={{ color: '#4A5268', fontSize: 10, marginTop: 1 }}>{m.l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Tonight's Payout ── */}
      <div className="card c-cyan" style={{ marginBottom: 10 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: 12,
          }}
        >
          <p style={{ color: '#8B98B8', fontSize: 12 }}>
            Predicted Payout — Tonight
          </p>
          <span className="badge b-alert">LIVE</span>
        </div>

        <p
          style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: 44,
            fontWeight: 800,
            color: '#00C2FF',
            lineHeight: 1,
            marginBottom: 6,
          }}
        >
          ₹{rate * 4}
        </p>
        <p style={{ color: '#4A5268', fontSize: 12, marginBottom: 12 }}>
          4 hrs × ₹{rate}/hr · Auto-trigger at 10 PM
        </p>

        <div className="div" style={{ margin: '0 0 12px' }} />

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <p style={{ color: '#8B98B8', fontSize: 12 }}>
            → {worker.upi || 'your-upi-id@upi'}
          </p>
          <p style={{ color: '#00C2FF', fontSize: 12, fontWeight: 500 }}>
            Instant on trigger
          </p>
        </div>
      </div>

      {/* ── Stats Row ── */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 8,
          marginBottom: 10,
        }}
      >
        <div className="card" style={{ margin: 0 }}>
          <p style={{ color: '#8B98B8', fontSize: 11, marginBottom: 6 }}>
            This Month
          </p>
          <p
            style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 24,
              fontWeight: 800,
              color: '#22C55E',
            }}
          >
            ₹1,680
          </p>
          <p style={{ color: '#4A5268', fontSize: 11, marginTop: 2 }}>
            4 payouts
          </p>
        </div>

        <div className="card" style={{ margin: 0 }}>
          <p style={{ color: '#8B98B8', fontSize: 11, marginBottom: 6 }}>
            Trust Score
          </p>
          <p
            style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 24,
              fontWeight: 800,
              color: '#00C2FF',
            }}
          >
            {TRUST_SCORE}
          </p>
          <p style={{ color: '#4A5268', fontSize: 11, marginTop: 2 }}>
            Instant eligible
          </p>
        </div>
      </div>

      {/* ── Last Payout ── */}
      <div className="card" style={{ marginBottom: 80 }}>
        <p className="sh">Last Payout</p>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <p
              style={{
                color: '#EEF2FF',
                fontSize: 14,
                fontWeight: 500,
                marginBottom: 3,
              }}
            >
              Heavy Rain Alert
            </p>
            <p style={{ color: '#4A5268', fontSize: 12 }}>
              14 Mar 2026 · 4 hrs · {worker.zone}
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p
              style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: 20,
                fontWeight: 800,
                color: '#22C55E',
              }}
            >
              +₹480
            </p>
            <span className="badge b-paid" style={{ fontSize: 10 }}>
              PAID
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}