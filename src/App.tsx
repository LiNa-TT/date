import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { CSSProperties } from "react";
import { asset, chapters, pad } from "./chapters";
import { Icon, Sheet } from "./Controls";
import Spread from "./Spread";

const compact = matchMedia("(max-width: 699px)");
function subscribeSize(update: () => void) {
  compact.addEventListener("change", update);
  return () => compact.removeEventListener("change", update);
}

function Sound() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  async function toggle() {
    const track = audio.current!;
    if (!track.paused) return track.pause();
    track.volume = 0.5;
    try {
      await track.play();
      setError(false);
    } catch {
      setError(true);
    }
  }
  return (
    <button
      className="flex items-center gap-2.5"
      onClick={toggle}
      aria-label="背景音乐"
      aria-pressed={playing}
    >
      <audio
        preload="none"
        ref={audio}
        src={asset("paper/nocturne.mp3")}
        loop
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <span className="wave">
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
      <span>{error ? "重试" : playing ? "暂停" : "音乐"}</span>
    </button>
  );
}

export default function App() {
  const [active, setActive] = useState(2);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [saved, setSaved] = useState<number[]>([]);
  const [indexOpen, setIndexOpen] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const touch = useRef({ x: 0, y: 0 });
  const stage = useRef<HTMLElement>(null);
  const [rightPage, setRightPage] = useState(false);
  const mobile = useSyncExternalStore(subscribeSize, () => compact.matches);
  const single = mobile && !focusMode;
  const viewLabel = mobile
    ? focusMode
      ? "单页细读"
      : "双页总览"
    : focusMode
      ? "退出沉浸阅读"
      : "沉浸阅读";

  function go(index: number) {
    setIndexOpen(false);
    if (active === index && single) {
      stage.current?.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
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
      go(active + delta);
      if (single && delta < 0)
        requestAnimationFrame(() => node.scrollTo({ left: node.scrollWidth, behavior: "instant" }));
    }
  }

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (document.querySelector("dialog[open]") || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "Escape") setFocusMode(false);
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
    <div
      className={`desk ${focusMode ? "focused" : ""}`}
      style={{ "--ink": chapters[active].accent } as CSSProperties}
    >
      <header className="masthead flex items-center justify-between">
        <div className="brand flex items-center gap-3">
          <Icon name="book" size={27} /> The Journal Club
        </div>
        <div className="tools flex items-center">
          <Sound />
          <span className="divider" />
          <button onClick={() => setIndexOpen(true)} className="flex items-center gap-2.5">
            <Icon name="grid" size={17} />
            目录
          </button>
          <span className="divider" />
          <button onClick={() => setFocusMode(!focusMode)} aria-label={viewLabel} title={viewLabel}>
            <Icon name={focusMode ? "shrink" : "expand"} size={21} />
          </button>
        </div>
      </header>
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
            touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          }}
          onTouchEnd={(e) => {
            if (e.target instanceof Element && e.target.closest("dialog")) return;
            const dx = e.changedTouches[0].clientX - touch.current.x;
            const dy = e.changedTouches[0].clientY - touch.current.y;
            if (
              e.currentTarget.scrollWidth <= e.currentTarget.clientWidth + 4 &&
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
        {single && (
          <div className="page-hint">
            <button
              aria-label="查看左页"
              aria-pressed={!rightPage}
              onClick={() => stage.current?.scrollTo({ left: 0, behavior: "smooth" })}
            />
            <button
              aria-label="查看右页"
              aria-pressed={rightPage}
              onClick={() =>
                stage.current?.scrollTo({ left: stage.current.scrollWidth, behavior: "smooth" })
              }
            />
          </div>
        )}
      </div>
      <nav className="chapters flex items-center justify-center" aria-label="人物章节">
        {chapters.map((chapter, i) => (
          <button key={i} aria-current={active === i ? "page" : undefined} onClick={() => go(i)}>
            <span>{pad(i + 1)}</span>
            {chapter.name}
          </button>
        ))}
      </nav>
      <p className="sr-only" aria-live="polite">
        第 {active + 1} 章，{chapters[active].name}
      </p>
      {indexOpen && (
        <Sheet label="手账目录" className="chapter-index" close={() => setIndexOpen(false)}>
          <div className="eyebrow">The Journal Club</div>
          <h2>手账目录</h2>
          {chapters.map((chapter, i) => (
            <button
              key={chapter.title}
              className="contents-row"
              onClick={() => go(i)}
              aria-current={active === i ? "page" : undefined}
            >
              <img src={asset(chapter.photos[0])} alt="" />
              <span>
                {chapter.name}
                <em>{chapter.title}</em>
              </span>
              {saved.includes(i) && <Icon name="bookmark" size={16} fill />}
              <small>
                {pad(2 * i + 1)} — {pad(2 * i + 2)}
              </small>
            </button>
          ))}
        </Sheet>
      )}
    </div>
  );
}
