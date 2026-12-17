import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { CSSProperties } from "react";
import { chapters } from "./chapters";
import { Icon } from "./Controls";
import Cover from "./Cover";
import Flowers from "./Flowers";
import Spread from "./Spreads";

const compact = matchMedia("(max-width: 699px)");
function subscribeSize(update: () => void) {
  compact.addEventListener("change", update);
  return () => compact.removeEventListener("change", update);
}
const total = chapters.length + 1;
const tabs = ["目录", ...chapters.map((c) => c.name)];
const accents = ["#e0457b", ...chapters.map((c) => c.accent)];

type CoverState = "closed" | "opening" | "open" | "closing";

export default function App() {
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [cover, setCover] = useState<CoverState>("closed");
  const [flip, setFlip] = useState(false);
  const [burst, setBurst] = useState(0);
  const showered = useRef(false);
  const touch = useRef({ x: 0, y: 0, right: false });
  const stage = useRef<HTMLElement>(null);
  const [rightPage, setRightPage] = useState(false);
  const single = useSyncExternalStore(subscribeSize, () => compact.matches);
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  function openBook() {
    if (cover !== "closed") return;
    setCover("opening");
    requestAnimationFrame(() => requestAnimationFrame(() => setFlip(true)));
  }
  function closeBook() {
    if (cover !== "open") return;
    setFlip(true);
    setCover("closing");
    requestAnimationFrame(() => requestAnimationFrame(() => setFlip(false)));
  }
  useEffect(() => {
    if (cover !== "opening" && cover !== "closing") return;
    const id = window.setTimeout(
      () => {
        setCover(cover === "opening" ? "open" : "closed");
        if (cover === "closing") {
          setActive(0);
          setFlip(false);
        }
      },
      reduced() ? 20 : 1100,
    );
    return () => window.clearTimeout(id);
  }, [cover]);

  function go(index: number) {
    if (active === index || index < 0 || index >= total || leaving !== null) return;
    if (!reduced() && !single) setLeaving(active);
    setActive(index);
    stage.current?.scrollTo({ left: 0, behavior: "instant" });
    setRightPage(false);
  }

  useEffect(() => {
    if (leaving === null) return;
    const id = window.setTimeout(() => setLeaving(null), 740);
    return () => window.clearTimeout(id);
  }, [leaving]);

  // The first visit to Jeongwoo's spread scatters flowers on its own.
  useEffect(() => {
    if (cover !== "open" || chapters[active - 1]?.id !== "jeongwoo" || showered.current) return;
    showered.current = true;
    const id = window.setTimeout(() => setBurst((b) => b + 1), 650);
    return () => window.clearTimeout(id);
  }, [active, cover]);

  function step(delta: number) {
    if (cover === "closed") return delta > 0 && openBook();
    if (cover !== "open") return;
    if (active === 0 && delta < 0 && !(single && rightPage)) return closeBook();
    const node = stage.current!;
    if (single && delta > 0 !== rightPage) {
      node.scrollTo({ left: delta > 0 ? node.scrollWidth : 0, behavior: "smooth" });
    } else {
      if (active + delta >= total) return;
      go(active + delta);
      if (single && delta < 0)
        requestAnimationFrame(() => node.scrollTo({ left: node.scrollWidth, behavior: "instant" }));
    }
  }

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (document.querySelector("dialog[open]") || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.target instanceof HTMLInputElement && e.target.type !== "checkbox") return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        step(e.key === "ArrowLeft" ? -1 : 1);
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  // On phones the closed cover sits on the right-hand leaf.
  useEffect(() => {
    if (single && cover === "closed")
      requestAnimationFrame(() =>
        stage.current?.scrollTo({ left: stage.current.scrollWidth, behavior: "instant" }),
      );
  }, [single, cover]);

  const back = leaving !== null && active < leaving;
  const open = cover === "open";
  return (
    <div className="desk" style={{ "--ink": accents[active] } as CSSProperties}>
      <div className="reader" data-cover={cover}>
        <button
          aria-label={active === 0 ? "合上手册" : "上一页"}
          className="page-control previous"
          disabled={!open}
          onClick={() => step(-1)}
        >
          <Icon name="left" size={23} />
        </button>
        <main
          className="stage"
          ref={stage}
          aria-label="恋爱条件手册"
          onScroll={(e) =>
            setRightPage(e.currentTarget.scrollLeft > e.currentTarget.clientWidth * 0.35)
          }
          onTouchStart={(e) => {
            touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, right: rightPage };
          }}
          onTouchEnd={(e) => {
            if (!open || (e.target instanceof Element && e.target.closest("dialog, canvas, input")))
              return;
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
            {Array.from({ length: total }, (_, index) => (
              <div
                key={index}
                className={`spread ${active === index ? "current" : "outgoing"}`}
                hidden={index !== active && index !== leaving}
                inert={index !== active || !open}
              >
                <Spread index={index} go={go} celebrate={() => setBurst((b) => b + 1)} />
              </div>
            ))}
            {open && (
              <nav className="edge-tabs" aria-label="手册索引">
                {tabs.map((label, i) => (
                  <button
                    key={label}
                    aria-current={active === i ? "page" : undefined}
                    onClick={() => go(i)}
                    style={{ "--tab": accents[i] } as CSSProperties}
                  >
                    {label}
                  </button>
                ))}
                <button
                  className="close-tab"
                  onClick={closeBook}
                  style={{ "--tab": "#222" } as CSSProperties}
                >
                  合上
                </button>
              </nav>
            )}
            {!open && <Cover open={openBook} flipping={flip} />}
            <div className="binding" aria-hidden="true">
              {Array.from({ length: 8 }, (_, i) => (
                <div className="binder-loop" key={i}>
                  <i />
                  <i />
                </div>
              ))}
            </div>
          </div>
        </main>
        <button
          aria-label={cover === "closed" ? "打开手册" : "下一页"}
          className="page-control next"
          disabled={
            cover === "closed" ? false : !open || (active === total - 1 && (rightPage || !single))
          }
          onClick={() => step(1)}
        >
          <Icon name="right" size={23} />
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {open ? (active === 0 ? "目录" : `第 ${active} 章，${chapters[active - 1].name}`) : "封面"}
      </p>
      <Flowers burst={burst} />
    </div>
  );
}
