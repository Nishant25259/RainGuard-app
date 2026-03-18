import { TRUST_FACTORS, TRUST_SCORE } from '../../data/constants';

interface TrustStatus {
  label: string;
  c: string;
}

function getTrustStatus(score: number): TrustStatus {
  if (score >= 80) return { label: 'Instant Payout',  c: '#22C55E' };
  if (score >= 60) return { label: 'Verify Required', c: '#F59E0B' };
  return               { label: 'Manual Review',    c: '#EF4444' };
}

interface StatRow {
  l: string;
  v: string;
  c: string;
}

const STAT_ROWS: StatRow[] = [
  { l: 'Payouts received',        v: '4', c: '#22C55E' },
  { l: 'GPS anomalies detected',  v: '0', c: '#22C55E' },
  { l: 'Device changes',          v: '1', c: '#F59E0B' },
  { l: 'Fraud flags',             v: '0', c: '#22C55E' },
  { l: 'Manual reviews',          v: '0', c: '#22C55E' },
];

export default function TrustTab() {
  const score  = TRUST_SCORE;
  const status = getTrustStatus(score);

  // SVG gauge arc helpers
  const cx = 110, cy = 106, r = 72;
  const TOTAL_DEG = 270;
  const START_DEG = 225;

  const toRad  = (deg: number): number => (deg - 90) * (Math.PI / 180);
  const polar  = (deg: number): { x: number; y: number } => ({
    x: cx + r * Math.cos(toRad(deg)),
    y: cy + r * Math.sin(toRad(deg)),
  });

  const startPt   = polar(START_DEG);
  const fullPt    = polar(START_DEG + TOTAL_DEG);
  const scoreAngle = START_DEG + (score / 100) * TOTAL_DEG;
  const scorePt   = polar(scoreAngle);
  const scoreLarge = (score / 100) * TOTAL_DEG > 180 ? 1 : 0;

  const arcCmd = (
    px: number,
    py: number,
    large: 0 | 1
  ): string =>
    `M${startPt.x.toFixed(1)} ${startPt.y.toFixed(1)} A${r} ${r} 0 ${large} 1 ${px.toFixed(1)} ${py.toFixed(1)}`;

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
        Trust Score
      </h2>

      {/* ── Gauge Card ── */}
      <div
        className="card"
        style={{ textAlign: 'center', marginBottom: 12, padding: '22px 16px 16px' }}
      >
        <svg
          viewBox="0 0 220 160"
          style={{ width: '100%', maxWidth: 220, display: 'block', margin: '0 auto' }}
        >
          {/* Background track */}
          <path
            d={arcCmd(fullPt.x, fullPt.y, 1)}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="11"
            strokeLinecap="round"
          />
          {/* Score fill */}
          <path
            d={arcCmd(scorePt.x, scorePt.y, scoreLarge)}
            fill="none"
            stroke={status.c}
            strokeWidth="11"
            strokeLinecap="round"
          />
          {/* Score number */}
          <text
            x={cx}
            y={cy + 10}
            textAnchor="middle"
            fill="#EEF2FF"
            fontSize="34"
            fontFamily="Syne, sans-serif"
            fontWeight="800"
          >
            {score}
          </text>
          {/* /100 label */}
          <text
            x={cx}
            y={cy + 28}
            textAnchor="middle"
            fill="#8B98B8"
            fontSize="12"
            fontFamily="DM Sans, sans-serif"
          >
            /100
          </text>
        </svg>

        <span className="badge b-active" style={{ marginTop: 4 }}>
          ● {status.label}
        </span>
        <p style={{ color: '#4A5268', fontSize: 12, marginTop: 8 }}>
          Top 8% of workers in your zone
        </p>
      </div>

      {/* ── Score Breakdown ── */}
      <div className="card" style={{ marginBottom: 12 }}>
        <p className="sh">Score Breakdown</p>
        {TRUST_FACTORS.map((f, i) => (
          <div
            key={f.label}
            style={{ marginBottom: i < TRUST_FACTORS.length - 1 ? 14 : 0 }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 6,
              }}
            >
              <span style={{ color: '#EEF2FF', fontSize: 13 }}>{f.label}</span>
              <span style={{ color: f.color, fontSize: 13, fontWeight: 600 }}>
                {f.score}/100
              </span>
            </div>
            <div className="pbar">
              <div
                className="pfill"
                style={{ width: `${f.score}%`, background: f.color }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* ── Last 30 Days Stats ── */}
      <div className="card" style={{ marginBottom: 80 }}>
        <p className="sh">Last 30 Days</p>
        {STAT_ROWS.map((s) => (
          <div key={s.l} className="row pad">
            <span style={{ color: '#8B98B8', fontSize: 13 }}>{s.l}</span>
            <span
              style={{
                color: s.c,
                fontSize: 14,
                fontWeight: 700,
                fontFamily: 'Syne, sans-serif',
              }}
            >
              {s.v}
            </span>
          </div>
        ))}

        {/* Green notice */}
        <div
          style={{
            marginTop: 12,
            padding: '12px 14px',
            background: 'rgba(34,197,94,0.08)',
            borderRadius: 10,
            border: '0.5px solid rgba(34,197,94,0.2)',
          }}
        >
          <p style={{ color: '#22C55E', fontSize: 12 }}>
            ✓ No action needed · Your payouts process instantly
          </p>
        </div>
      </div>
    </div>
  );
}