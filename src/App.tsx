import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { CSSProperties } from "react";
import { chapters, pad } from "./chapters";
import { Icon } from "./Controls";
import Spread from "./Spread";

const compact = matchMedia("(max-width: 699px)");
function subscribeSize(update: () => void) {
  compact.addEventListener("change", update);
  return () => compact.removeEventListener("change", update);
}

export default function App() {
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [saved, setSaved] = useState<number[]>([]);
  const touch = useRef({ x: 0, y: 0, right: false });
  const stage = useRef<HTMLElement>(null);
  const [rightPage, setRightPage] = useState(false);
  const single = useSyncExternalStore(subscribeSize, () => compact.matches);

  function go(index: number) {
    if (active === index || !chapters[index] || leaving !== null) return;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches && !single) setLeaving(active);
    setActive(index);
    stage.current?.scrollTo({ left: 0, behavior: "instant" });
    setRightPage(false);
  }

  useEffect(() => {
    if (leaving === null) return;
    const id = window.setTimeout(() => setLeaving(null), 740);
    return () => window.clearTimeout(id);
  }, [leaving]);

  function step(delta: number) {
    const node = stage.current!;
    if (single && delta > 0 !== rightPage) {
      node.scrollTo({ left: delta > 0 ? node.scrollWidth : 0, behavior: "smooth" });
    } else {
      if (!chapters[active + delta]) return;
      go(active + delta);
      if (single && delta < 0)
        requestAnimationFrame(() => node.scrollTo({ left: node.scrollWidth, behavior: "instant" }));
    }
  }

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (document.querySelector("dialog[open]") || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        step(e.key === "ArrowLeft" ? -1 : 1);
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  const back = leaving !== null && active < leaving;
  return (
    <div className="desk" style={{ "--ink": chapters[active].accent } as CSSProperties}>
      <div className="reader">
        <button
          aria-label="上一页"
          className="page-control previous"
          disabled={active === 0 && !(single && rightPage)}
          onClick={() => step(-1)}
        >
          <Icon name="left" size={23} />
        </button>
        <main
          className="stage"
          ref={stage}
          aria-label="双页手账"
          onScroll={(e) =>
            setRightPage(e.currentTarget.scrollLeft > e.currentTarget.clientWidth * 0.35)
          }
          onTouchStart={(e) => {
            touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, right: rightPage };
          }}
          onTouchEnd={(e) => {
            if (e.target instanceof Element && e.target.closest("dialog")) return;
            const dx = e.changedTouches[0].clientX - touch.current.x;
            const dy = e.changedTouches[0].clientY - touch.current.y;
            if (
              (!single || touch.current.right === dx < 0) &&
              Math.abs(dx) > Math.max(60, Math.abs(dy) * 2)
            )
              go(active + (dx < 0 ? 1 : -1));
          }}
        >
          <div className={`book ${leaving === null ? "" : back ? "turn-back" : "turn-next"}`}>
            {chapters.map((person, index) => (
              <div
                key={person.title}
                className={`spread ${active === index ? "current" : "outgoing"}`}
                hidden={index !== active && index !== leaving}
                inert={index !== active}
                style={{ "--ink": person.accent } as CSSProperties}
              >
                <Spread
                  index={index}
                  saved={saved.includes(index)}
                  toggleSave={() =>
                    setSaved((prev) =>
                      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
                    )
                  }
                />
              </div>
            ))}
            <nav className="edge-tabs" aria-label="人物索引">
              {chapters.map((chapter, i) => (
                <button
                  key={chapter.title}
                  aria-current={active === i ? "page" : undefined}
                  onClick={() => go(i)}
                  style={{ "--tab": chapter.accent } as CSSProperties}
                >
                  <span>{pad(i + 1)}</span>
                  {chapter.name}
                </button>
              ))}
            </nav>
            <div className="binding" aria-hidden="true">
              {Array.from({ length: 10 }, (_, i) => (
                <div className="binder-loop" key={i}>
                  <i />
                  <i />
                </div>
              ))}
            </div>
          </div>
        </main>
        <button
          aria-label="下一页"
          className="page-control next"
          disabled={active === chapters.length - 1 && (rightPage || !single)}
          onClick={() => step(1)}
        >
          <Icon name="right" size={23} />
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        第 {active + 1} 章，{chapters[active].name}
      </p>
    </div>
  );
}
