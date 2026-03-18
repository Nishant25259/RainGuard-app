import { useRef } from 'react';

interface Drop {
  left: string;
  height: string;
  delay: string;
  dur: string;
  op: string;
}

interface RainProps {
  count?: number;
}

export default function Rain({ count = 14 }: RainProps) {
  const drops = useRef<Drop[]>(
    Array.from({ length: count }, (_, i) => ({
      left:   `${(i * 100 / count) + Math.random() * 6}%`,
      height: `${8 + Math.random() * 8}px`,
      delay:  `${(Math.random() * 2).toFixed(2)}s`,
      dur:    `${(0.7 + Math.random() * 0.8).toFixed(2)}s`,
      op:     (0.3 + Math.random() * 0.5).toFixed(2),
    }))
  ).current;

  return (
    <div className="rain-bg">
      {drops.map((d, i) => (
        <div
          key={i}
          className="rdrop"
          style={{
            left: d.left,
            height: d.height,
            animationDelay: d.delay,
            animationDuration: d.dur,
            opacity: Number(d.op),
          }}
        />
      ))}
    </div>
  );
}