
interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'cyan' | 'green' | 'amber';
  className?: string;   
}

const VARIANTS: Record<string, string> = {
  default: 'bg-[#0D1220] border-white/7',
  cyan:    'bg-gradient-to-br from-[#0D1220] to-[#0A1628] border-cyan-400/28',
  green:   'bg-[#0D1220] border-green-500/25',
  amber:   'bg-gradient-to-br from-[#0D1220] to-[#120F08] border-amber-500/28',
};

export default function Card({
  children,
  variant = 'default',
  className = '',
}: CardProps) {
  return (
    <div className={`
      rounded-[18px] border p-4 mb-2.5
      ${VARIANTS[variant]}
      ${className}
    `}>
      {children}
    </div>
  );
}