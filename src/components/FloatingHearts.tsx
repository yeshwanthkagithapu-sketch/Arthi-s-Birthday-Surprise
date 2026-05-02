import { useMemo } from 'react';

interface Heart {
  id: number;
  left: string;
  size: string;
  duration: string;
  delay: string;
  opacity: number;
  color: string;
}

const COLORS = ['#FF6B9D', '#FFAFC5', '#C4ABFF', '#FF1493', '#FFB3C6', '#E8DEFF'];

export default function FloatingHearts({ count = 18 }: { count?: number }) {
  const hearts: Heart[] = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 95 + 2}%`,
      size: `${Math.random() * 20 + 14}px`,
      duration: `${Math.random() * 6 + 7}s`,
      delay: `${Math.random() * 8}s`,
      opacity: Math.random() * 0.4 + 0.35,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    })),
  [count]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {hearts.map((h) => (
        <div
          key={h.id}
          className="float-heart absolute bottom-0"
          style={{
            left: h.left,
            fontSize: h.size,
            animationDuration: h.duration,
            animationDelay: h.delay,
            opacity: h.opacity,
            color: h.color,
          }}
        >
          ♥
        </div>
      ))}
    </div>
  );
}
