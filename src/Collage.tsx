import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent, ReactNode } from "react";
import { Icon, Sheet } from "./Controls";
import { asset, pad } from "./chapters";

export function Star({
  className = "",
  outline = false,
  style,
}: {
  className?: string;
  outline?: boolean;
  style?: CSSProperties;
}) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`star ${className}`} style={style}>
      <path
        d="M12 1.8l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9l7.1-.6z"
        fill={outline ? "none" : "currentColor"}
        stroke="currentColor"
        strokeWidth={outline ? 1.4 : 0}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Tape({
  className = "",
  variant = "dots",
}: {
  className?: string;
  variant?: string;
}) {
  return <span aria-hidden="true" className={`tape tape-${variant} ${className}`} />;
}

export function Torn({
  className = "",
  variant,
  children,
}: {
  className?: string;
  variant: "kraft" | "polka" | "paper";
  children?: ReactNode;
}) {
  return (
    <div className={`torn torn-${variant} ${className}`}>
      <span className="torn-bg" aria-hidden="true" />
      {children}
    </div>
  );
}

// A cutout portrait laid over the concrete wall used throughout the book.
export function Shot({ src, className = "" }: { src: string; className?: string }) {
  return (
    <span className={`shot ${className}`}>
      <img src={asset(src)} alt="" draggable={false} />
    </span>
  );
}

export function Caption({
  name,
  lines,
  accent,
}: {
  name: string;
  lines: string[][];
  accent: string;
}) {
  const [i, setI] = useState(0);
  const [cn, ko] = lines[i];
  return (
    <button
      className="caption-bar"
      style={{ "--accent": accent } as CSSProperties}
      onClick={() => setI((i + 1) % lines.length)}
      title={lines.length > 1 ? "点一下，换下一句" : undefined}
    >
      <span className="caption-name">{name}</span>
      <span className="caption-box" aria-live="polite">
        <strong key={i}>
          {[...cn].map((ch, k) => (
            <span key={k} style={{ animationDelay: `${k * 26}ms` }}>
              {ch}
            </span>
          ))}
        </strong>
        <small key={`ko${i}`}>{ko}</small>
      </span>
    </button>
  );
}

export function Gallery({
  photos,
  title,
  start,
  close,
}: {
  photos: string[];
  title: string;
  start: number;
  close: () => void;
}) {
  const [photo, setPhoto] = useState(start);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const drag = useRef({ x: 0, y: 0, left: 0, top: 0 });
  const count = photos.length;
  function zoom(value: number) {
    const next = Math.min(3, Math.max(1, value));
    setScale(next);
    if (next <= scale) setOffset({ x: 0, y: 0 });
  }
  function step(delta: number) {
    zoom(1);
    setPhoto((photo + delta + count) % count);
  }
  return (
    <Sheet className="gallery" label="相册" close={close} onStep={step}>
      <div className="eyebrow">
        {title} &nbsp;/&nbsp; {pad(photo + 1)} — {pad(count)}
      </div>
      <div
        className="viewer"
        style={{ cursor: scale > 1 ? "grab" : "zoom-in" }}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, y: e.clientY, left: offset.x, top: offset.y };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId) || scale === 1) return;
          const dx = ((scale - 1) * e.currentTarget.clientWidth) / 2;
          const dy = ((scale - 1) * e.currentTarget.clientHeight) / 2;
          setOffset({
            x: Math.max(-dx, Math.min(dx, drag.current.left + e.clientX - drag.current.x)),
            y: Math.max(-dy, Math.min(dy, drag.current.top + e.clientY - drag.current.y)),
          });
        }}
        onPointerUp={(e) => {
          const dx = e.clientX - drag.current.x;
          if (scale === 1 && Math.abs(dx) > 45 && count > 1) step(dx < 0 ? 1 : -1);
          else if (Math.abs(dx) < 4 && Math.abs(e.clientY - drag.current.y) < 4)
            zoom(scale === 1 ? 2 : 1);
        }}
      >
        <img
          key={photo}
          draggable={false}
          src={asset(photos[photo])}
          alt={`${title} · ${photo + 1}`}
          style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})` }}
        />
      </div>
      <div className="gallery-controls">
        <button aria-label="上一张" disabled={count < 2} onClick={() => step(-1)}>
          <Icon name="left" size={18} />
        </button>
        <span>
          <button disabled={scale === 1} aria-label="缩小" onClick={() => zoom(scale - 0.5)}>
            <Icon name="minus" size={16} />
          </button>
          <button aria-label="还原照片" onClick={() => zoom(1)}>
            {Math.round(scale * 100)}%
          </button>
          <button disabled={scale === 3} aria-label="放大" onClick={() => zoom(scale + 0.5)}>
            <Icon name="plus" size={16} />
          </button>
        </span>
        <button aria-label="下一张" disabled={count < 2} onClick={() => step(1)}>
          <Icon name="right" size={18} />
        </button>
      </div>
    </Sheet>
  );
}

// Eases a number toward its new value so totals feel counted, not swapped.
export function useCount(target: number) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const origin = from.current;
    const begin = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - begin) / 700);
      const next = Math.round(origin + (target - origin) * (1 - (1 - p) ** 3));
      from.current = next;
      setValue(next);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return value;
}

// Silver scratch-off layer. It is drawn once the hidden spread gets a real size.
export function Scratch({ children, label }: { children: ReactNode; label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const started = useRef(false);
  const moves = useRef(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const node = canvas.current!;
    const paint = () => {
      if (started.current) return;
      const { width, height } = node.getBoundingClientRect();
      if (!width) return;
      const dpr = window.devicePixelRatio || 1;
      node.width = width * dpr;
      node.height = height * dpr;
      const ctx = node.getContext("2d")!;
      ctx.scale(dpr, dpr);
      const g = ctx.createLinearGradient(0, 0, width, height);
      g.addColorStop(0, "#bfc0c8");
      g.addColorStop(0.45, "#f1f1f5");
      g.addColorStop(1, "#aeb0ba");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = "#6f7079";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `600 ${Math.max(9, height * 0.15)}px Arial, sans-serif`;
      ctx.fillText(label, width / 2, height / 2);
    };
    const observer = new ResizeObserver(paint);
    observer.observe(node);
    return () => observer.disconnect();
  }, [label]);
  function scrape(e: PointerEvent<HTMLCanvasElement>) {
    if (e.buttons !== 1 && e.pointerType === "mouse") return;
    started.current = true;
    const node = e.currentTarget;
    const rect = node.getBoundingClientRect();
    const ctx = node.getContext("2d")!;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(e.clientX - rect.left, e.clientY - rect.top, rect.height * 0.16, 0, Math.PI * 2);
    ctx.fill();
    if (++moves.current % 12) return;
    const data = ctx.getImageData(0, 0, node.width, node.height).data;
    let clear = 0;
    for (let i = 3; i < data.length; i += 64) if (data[i] === 0) clear++;
    if (clear / (data.length / 64) > 0.45) setDone(true);
  }
  return (
    <div className={`scratch ${done ? "done" : ""}`}>
      <div className="scratch-prize">{children}</div>
      <canvas
        ref={canvas}
        aria-hidden="true"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          scrape(e);
        }}
        onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && scrape(e)}
      />
      {!done && (
        <button className="sr-only" onClick={() => setDone(true)}>
          直接揭晓
        </button>
      )}
    </div>
  );
}
