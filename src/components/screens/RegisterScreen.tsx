import { useState } from 'react';
import { ZONES, PLATFORMS, ZONE_RATE } from '../../data/constants';
import type { Worker } from '../../types';
import DropIcon from '../DropIcon';
import PulseDot from '../PulseDot';

interface RegisterScreenProps {
  onRegister: (worker: Worker) => void;
}

const CHEVRON_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none'%3E%3Cpath d='M6 9l6 6 6-6' stroke='%238B98B8' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E")`;

export default function RegisterScreen({ onRegister }: RegisterScreenProps) {
  const [form, setForm] = useState<Worker>({
    name: '',
    phone: '',
    platform: 'Swiggy',
    zone: ZONES[0],
    upi: '',
  });

  const set = (key: keyof Worker, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const submit = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.upi.trim()) return;
    onRegister(form);
  };

  const rate = ZONE_RATE[form.zone] ?? 120;

  return (
    <div className="reg-scroll">
      {/* ── Header ── */}
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div
          style={{
            width: 64,
            height: 64,
            background: 'rgba(0,194,255,0.1)',
            border: '1.5px solid rgba(0,194,255,0.28)',
            borderRadius: 20,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 14px',
          }}
        >
          <DropIcon size={32} />
        </div>
        <h1
          style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: 26,
            fontWeight: 800,
            color: '#EEF2FF',
            letterSpacing: '-0.3px',
          }}
        >
          RainGuard<span style={{ color: '#00C2FF' }}>.ai</span>
        </h1>
        <p style={{ color: '#8B98B8', fontSize: 13, marginTop: 5 }}>
          Income protection for gig workers
        </p>
      </div>

      {/* ── Live Ticker ── */}
      <div
        style={{
          background: 'var(--amber-dim)',
          border: '0.5px solid rgba(245,158,11,0.3)',
          borderRadius: 12,
          padding: '10px 14px',
          marginBottom: 26,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <PulseDot />
        <p
          style={{
            color: '#F59E0B',
            fontSize: 12,
            fontWeight: 500,
            lineHeight: 1.4,
          }}
        >
          Live alert · Mumbai · Heavy rain active · ₹120/hr protection triggered
        </p>
      </div>

      {/* ── Form ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Full Name */}
        <div>
          <label className="label">Full Name</label>
          <input
            className="inp"
            placeholder="e.g. Ravi Kumar"
            value={form.name}
            onChange={(e) => set('name', e.target.value)}
          />
        </div>

        {/* Phone */}
        <div>
          <label className="label">Phone Number</label>
          <input
            className="inp"
            placeholder="+91 98765 43210"
            type="tel"
            value={form.phone}
            onChange={(e) => set('phone', e.target.value)}
          />
        </div>

        {/* Platform Pills */}
        <div>
          <label className="label">Delivery Platform</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {PLATFORMS.map((p) => (
              <button
                key={p}
                onClick={() => set('platform', p)}
                style={{
                  padding: '8px 14px',
                  borderRadius: 20,
                  fontSize: 13,
                  fontWeight: 500,
                  cursor: 'pointer',
                  border: 'none',
                  transition: 'all 0.18s',
                  background:
                    form.platform === p
                      ? 'rgba(0,194,255,0.18)'
                      : 'rgba(255,255,255,0.04)',
                  color: form.platform === p ? '#00C2FF' : '#8B98B8',
                  outline:
                    form.platform === p
                      ? '1px solid rgba(0,194,255,0.4)'
                      : '1px solid rgba(255,255,255,0.06)',
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Delivery Zone */}
        <div>
          <label className="label">Delivery Zone</label>
          <select
            className="inp"
            value={form.zone}
            onChange={(e) => set('zone', e.target.value)}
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

        {/* UPI */}
        <div>
          <label className="label">UPI ID</label>
          <input
            className="inp"
            placeholder="yourname@upi"
            value={form.upi}
            onChange={(e) => set('upi', e.target.value)}
          />
        </div>

        {/* Premium Summary */}
        <div
          style={{
            background: 'rgba(0,194,255,0.06)',
            border: '0.5px solid rgba(0,194,255,0.14)',
            borderRadius: 13,
            padding: '14px 16px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 12,
          }}
        >
          {[
            { label: 'Your Share', val: '₹40', sub: '/week' },
            { label: 'Platform', val: '₹20', sub: '/week' },
            { label: 'Protection', val: `₹${rate}`, sub: '/hr' },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <p
                style={{
                  fontFamily: 'Syne, sans-serif',
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#00C2FF',
                  lineHeight: 1,
                }}
              >
                {s.val}
                <span
                  style={{
                    fontSize: 11,
                    color: '#4A5268',
                    fontFamily: 'DM Sans, sans-serif',
                  }}
                >
                  {s.sub}
                </span>
              </p>
              <p style={{ fontSize: 10, color: '#8B98B8', marginTop: 4 }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button
          className="btn-p"
          onClick={submit}
          style={{ marginTop: 4 }}
        >
          Activate Protection →
        </button>
        <p style={{ textAlign: 'center', color: '#4A5268', fontSize: 12 }}>
          No claims · No paperwork · Instant UPI payout
        </p>
      </div>
    </div>
  );
}