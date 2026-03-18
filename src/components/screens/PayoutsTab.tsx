import { PAYOUTS } from '../../data/constants';
import type { Worker, Payout } from '../../types';

interface PayoutsTabProps {
  worker: Worker;
}

function getEventIcon(event: string): string {
  if (event.includes('Rain'))  return '🌧';
  if (event.includes('Flood')) return '🌊';
  if (event.includes('Heat'))  return '🌡';
  return '⚡';
}

export default function PayoutsTab({ worker }: PayoutsTabProps) {
  const total = PAYOUTS.reduce((acc, p) => acc + p.amount, 0);
  const avgPerEvent = Math.round(total / PAYOUTS.length);

  return (
    <div className="anim-fade">
      <h2
        style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: 22,
          fontWeight: 800,
          marginBottom: 16,
        }}
      >
        Payouts
      </h2>

      {/* ── Total Earned Card ── */}
      <div
        className="card c-green"
        style={{ marginBottom: 14, textAlign: 'center', padding: '22px 16px' }}
      >
        <p style={{ color: '#8B98B8', fontSize: 12, marginBottom: 8 }}>
          Total Earned · Last 30 Days
        </p>
        <p
          style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: 46,
            fontWeight: 800,
            color: '#22C55E',
            lineHeight: 1,
          }}
        >
          ₹{total.toLocaleString('en-IN')}
        </p>
        <p style={{ color: '#4A5268', fontSize: 12, marginTop: 8 }}>
          {PAYOUTS.length} events · Avg ₹{avgPerEvent}/event
        </p>

        <div className="div" style={{ margin: '14px 0' }} />

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#22C55E',
            }}
          />
          <p style={{ color: '#22C55E', fontSize: 13, fontWeight: 500 }}>
            All via UPI · {worker.upi || 'your-upi@upi'}
          </p>
        </div>
      </div>

      {/* ── Transaction History ── */}
      <p className="sh">Transaction History</p>

      {PAYOUTS.map((payout: Payout, i: number) => (
        <div
          key={payout.id}
          className="card"
          style={{
            marginBottom: 10,
            animationDelay: `${i * 0.08}s`,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
            }}
          >
            {/* Left side */}
            <div style={{ flex: 1, marginRight: 12 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 4,
                }}
              >
                <span style={{ fontSize: 14 }}>
                  {getEventIcon(payout.event)}
                </span>
                <p
                  style={{
                    color: '#EEF2FF',
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  {payout.event}
                </p>
              </div>
              <p style={{ color: '#4A5268', fontSize: 12 }}>
                {payout.date} · {payout.zone}
              </p>
              <p style={{ color: '#8B98B8', fontSize: 11, marginTop: 4 }}>
                ₹{payout.rate}/hr × {payout.hrs} hrs · {payout.trigger}
              </p>
            </div>

            {/* Right side */}
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <p
                style={{
                  fontFamily: 'Syne, sans-serif',
                  fontSize: 22,
                  fontWeight: 800,
                  color: '#22C55E',
                  lineHeight: 1,
                }}
              >
                +₹{payout.amount}
              </p>
              <span
                className="badge b-paid"
                style={{ marginTop: 6, fontSize: 10 }}
              >
                PAID
              </span>
            </div>
          </div>
        </div>
      ))}

      <div style={{ height: 80 }} />
    </div>
  );
}