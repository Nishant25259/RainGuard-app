interface DropIconProps {
  size?: number;
  color?: string;
}

export default function DropIcon({ size = 32, color = '#00C2FF' }: DropIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2C12 2 4.5 9.5 4.5 15a7.5 7.5 0 0015 0c0-5.5-7.5-13-7.5-13z"
        fill={color} opacity="0.9"
      />
      <path
        d="M9 16a3 3 0 004 0"
        stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" strokeLinecap="round"
      />
    </svg>
  );
}