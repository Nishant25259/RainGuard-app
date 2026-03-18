interface PulseDotProps {
  color?: string;
}

export default function PulseDot({ color = '#F59E0B' }: PulseDotProps) {
  return (
    <div style={{
      width: 8, height: 8, borderRadius: '50%',
      background: color,
      animation: 'pulse-dot 1.3s ease-in-out infinite',
      flexShrink: 0,
    }} />
  );
}