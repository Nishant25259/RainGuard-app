
interface BadgeProps {
  variant: 'active' | 'paid' | 'alert' | 'cyan' | 'paused';
  children: React.ReactNode;
}


const STYLES: Record<BadgeProps['variant'], string> = {
  active: 'bg-green-500/10  text-green-400  border border-green-500/30',
  paid:   'bg-green-500/10  text-green-400  border border-green-500/25',
  alert:  'bg-amber-500/10  text-amber-400  border border-amber-500/30',
  cyan:   'bg-cyan-500/10   text-cyan-400   border border-cyan-500/30',
  paused: 'bg-red-500/10    text-red-400    border border-red-500/25',
};

export default function Badge({ variant, children }: BadgeProps) {
  return (
    <span className={`
      inline-flex items-center gap-1
      px-2.5 py-0.5 rounded-full
      text-[11px] font-semibold tracking-wide
      whitespace-nowrap
      ${STYLES[variant]}
    `}>
      {children}
    </span>
  );
}