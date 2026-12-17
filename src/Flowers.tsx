import { useMemo } from "react";
import type { CSSProperties } from "react";

const palette = [
  "#f7a8c0",
  "#e0457b",
  "#fff4f6",
  "#ffd1dc",
  "#f5c26b",
  "#c9b6f2",
  "#ffffff",
  "#f48fb1",
];

function Bloom({ kind, color }: { kind: number; color: string }) {
  if (kind === 0)
    // Five-petal blossom
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        {[0, 72, 144, 216, 288].map((r) => (
          <ellipse
            key={r}
            cx="20"
            cy="10"
            rx="7"
            ry="10"
            fill={color}
            transform={`rotate(${r} 20 20)`}
          />
        ))}
        <circle cx="20" cy="20" r="5" fill="#f5c26b" />
      </svg>
    );
  if (kind === 1)
    // Daisy
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <ellipse
            key={i}
            cx="20"
            cy="8"
            rx="3.2"
            ry="8"
            fill="#fffdf8"
            stroke="#eadfd6"
            strokeWidth=".6"
            transform={`rotate(${i * 36} 20 20)`}
          />
        ))}
        <circle cx="20" cy="20" r="5.5" fill="#f2b234" />
      </svg>
    );
  if (kind === 2)
    // Rose bud
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="14" fill={color} />
        <path
          d="M20 9c6 0 9 5 7 9-2 5-9 6-12 2-2-3 0-7 4-7 3 0 4 3 2 4"
          fill="none"
          stroke="#00000030"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  // Single petal
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 4C30 12 32 26 20 36 8 26 10 12 20 4Z" fill={color} />
      <path d="M20 9v22" stroke="#ffffff70" strokeWidth="1.2" />
    </svg>
  );
}

// 140 blooms fall across the whole desk; a new `burst` key replays the shower.
export default function Flowers({ burst }: { burst: number }) {
  const blooms = useMemo(
    () =>
      Array.from({ length: 140 }, (_, i) => ({
        kind: i % 4,
        color: palette[(i * 7) % palette.length],
        left: Math.random() * 100,
        size: 14 + Math.random() * 26,
        delay: Math.random() * 2.6,
        duration: 3.6 + Math.random() * 3.2,
        sway: (Math.random() - 0.5) * 22,
        spin: (Math.random() - 0.5) * 900,
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [burst],
  );
  if (!burst) return null;
  return (
    <div className="flowers" key={burst} aria-hidden="true">
      {blooms.map((b, i) => (
        <span
          key={i}
          style={
            {
              left: `${b.left}%`,
              width: b.size,
              height: b.size,
              animationDelay: `${b.delay}s`,
              animationDuration: `${b.duration}s`,
              "--sway": `${b.sway}vw`,
              "--spin": `${b.spin}deg`,
            } as CSSProperties
          }
        >
          <Bloom kind={b.kind} color={b.color} />
        </span>
      ))}
    </div>
  );
}
