import { useEffect, useRef, useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import { Icon, Sheet } from "./Controls";
import { asset, bills, chapters, moods, pad } from "./chapters";
import type { Chapter } from "./chapters";

const money = (n: number) => n.toLocaleString("en-US");

// Eases a number toward its new value so totals feel counted, not swapped.
function useCount(target: number) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const origin = from.current;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 650);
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

function Gallery({
  person,
  photo,
  select,
  close,
}: {
  person: Chapter;
  photo: number;
  select: (i: number) => void;
  close: () => void;
}) {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const start = useRef({ x: 0, y: 0, left: 0, top: 0 });
  const count = person.photos.length;
  function zoom(value: number) {
    const next = Math.min(3, Math.max(1, value));
    setScale(next);
    if (next <= scale) setOffset({ x: 0, y: 0 });
  }
  function step(delta: number) {
    zoom(1);
    select((photo + delta + count) % count);
  }
  return (
    <Sheet className="gallery" label="相册" close={close} onStep={step}>
      <div className="eyebrow">
        {person.title} &nbsp;/&nbsp; {pad(photo + 1)} — {pad(count)}
      </div>
      <div
        className="viewer"
        style={{ cursor: scale > 1 ? "grab" : "zoom-in" }}
        onPointerDown={(e) => {
          start.current = { x: e.clientX, y: e.clientY, left: offset.x, top: offset.y };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId) || scale === 1) return;
          const dx = ((scale - 1) * e.currentTarget.clientWidth) / 2;
          const dy = ((scale - 1) * e.currentTarget.clientHeight) / 2;
          setOffset({
            x: Math.max(-dx, Math.min(dx, start.current.left + e.clientX - start.current.x)),
            y: Math.max(-dy, Math.min(dy, start.current.top + e.clientY - start.current.y)),
          });
        }}
        onPointerUp={(e) => {
          const dx = e.clientX - start.current.x;
          if (scale === 1 && Math.abs(dx) > 45 && count > 1) step(dx < 0 ? 1 : -1);
          else if (Math.abs(dx) < 4 && Math.abs(e.clientY - start.current.y) < 4)
            zoom(scale === 1 ? 2 : 1);
        }}
      >
        <img
          key={photo}
          draggable={false}
          src={asset(person.photos[photo])}
          alt={`${person.name} · ${person.captions[photo]}`}
          style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})` }}
        />
      </div>
      <div className="gallery-controls flex items-center justify-between">
        <button aria-label="上一张" disabled={count < 2} onClick={() => step(-1)}>
          <Icon name="left" size={18} />
        </button>
        <span className="flex items-center gap-1">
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

function Quotes({ person }: { person: Chapter }) {
  const [quote, setQuote] = useState(0);
  const n = person.quotes.length;
  return (
    <div className="quotes">
      <button className="quote" onClick={() => setQuote((quote + 1) % n)} disabled={n < 2}>
        <span aria-hidden="true" className="mark">
          “
        </span>
        <span className="lines" key={quote} aria-live="polite">
          {person.quotes[quote].split("\n").map((line, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.12}s` }}>
              {line}
            </span>
          ))}
        </span>
      </button>
      <div className="quote-foot">
        <div className="bars">
          {person.quotes.map((_, i) => (
            <button
              key={i}
              aria-label={`第 ${i + 1} 句`}
              aria-pressed={i === quote}
              onClick={() => setQuote(i)}
            />
          ))}
        </div>
        <span>{n > 1 ? "轻触句子，换下一句" : pad(1)}</span>
      </div>
    </div>
  );
}

function Profile({ person }: { person: Chapter }) {
  const [tasks, setTasks] = useState(() =>
    person.tasks.map((name, i) => ({ name, done: i === 0 })),
  );
  function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const field = e.currentTarget.elements.namedItem("task") as HTMLInputElement;
    const name = field.value.trim();
    if (!name) return;
    setTasks([...tasks, { name, done: false }]);
    field.value = "";
  }
  return (
    <div className="profile">
      <dl className="specs">
        {person.specs.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <div className="list-head">
        <span>Checklist</span>
        <span>
          {tasks.filter((t) => t.done).length} / {tasks.length}
        </span>
      </div>
      <div className="checklist">
        {tasks.map((task, i) => (
          <label key={i}>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() =>
                setTasks(tasks.map((t, n) => (n === i ? { ...t, done: !t.done } : t)))
              }
            />
            <span className="box">
              <Icon name="check" size={11} />
            </span>
            <span className="task">{task.name}</span>
          </label>
        ))}
      </div>
      <form className="add" onSubmit={add}>
        <input name="task" maxLength={24} placeholder="添一件小事" aria-label="新事项" />
        <button aria-label="添加">
          <Icon name="plus" size={14} />
        </button>
      </form>
    </div>
  );
}

function Distance({ value, set }: { value: number; set: (v: number) => void }) {
  const line =
    value <= 0.3
      ? "刚刚好。低头就能看见你。"
      : value <= 0.9
        ? "再近一点，就能比一比了。"
        : "不是说喜欢高个子吗？站过来一点。";
  return (
    <div className="distance">
      <div className="metric">
        <span>{value.toFixed(1)}</span>
        <small>m</small>
      </div>
      <p key={line}>{line}</p>
      <input
        type="range"
        dir="rtl"
        min=".1"
        max="1.5"
        step=".1"
        value={value}
        aria-label="和他的距离"
        style={{ "--fill": `${((1.5 - value) / 1.4) * 100}%` } as CSSProperties}
        onChange={(e) => set(Number(e.target.value))}
      />
      <div className="range-labels">
        <span>1.5 m</span>
        <span>0.1 m</span>
      </div>
      <button className="text-link" onClick={() => set(value <= 0.2 ? 1.5 : 0.1)}>
        {value <= 0.2 ? "退回原处" : "站过来一点"}
        <Icon name="right" size={13} />
      </button>
    </div>
  );
}

function Mood() {
  const [mood, setMood] = useState<number | null>(null);
  return (
    <div className="mood">
      <span className="hint">今天没说出口的小情绪</span>
      {moods.map(([label], i) => (
        <button key={i} aria-pressed={mood === i} onClick={() => setMood(i)}>
          <span>{label}</span>
          <Icon name="right" size={13} />
        </button>
      ))}
      <p className="reply" key={mood ?? -1} aria-live="polite">
        {mood === null ? "选一个就好，不用解释。" : moods[mood][1]}
      </p>
    </div>
  );
}

function Bill() {
  const [which, setWhich] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const bill = bills[which];
  const total = useCount(bill.items.reduce((sum, [, price]) => sum + price, 0));
  return (
    <div className="bill">
      <div className="segmented" role="group" aria-label="选择账单">
        {bills.map((b, i) => (
          <button
            key={b.shop}
            aria-pressed={i === which}
            onClick={() => {
              setWhich(i);
              setFlipped(false);
            }}
          >
            {b.label}
          </button>
        ))}
        <span style={{ translate: `${which * 100}% 0` }} />
      </div>
      <button
        className={`bill-card ${flipped ? "flipped" : ""}`}
        onClick={() => setFlipped(!flipped)}
        aria-label={flipped ? `${bill.note}。翻回正面` : undefined}
      >
        <span className="bill-front" aria-hidden={flipped}>
          <strong>{bill.shop}</strong>
          <small>{bill.meta}</small>
          <span className="bill-lines" key={which}>
            {bill.items.map(([item, price], i) => (
              <span key={item} style={{ animationDelay: `${i * 0.08}s` }}>
                <span>{item}</span>
                <i />
                <span>{price ? money(price) : "—"}</span>
              </span>
            ))}
          </span>
          <span className="bill-total">
            <span>TOTAL</span>
            <span>₩ {money(total)}</span>
          </span>
          <span className="bill-tip">轻触翻面</span>
        </span>
        <span className="bill-back" aria-hidden={!flipped}>
          {bill.note}
          <em>Hyun Suk</em>
        </span>
      </button>
    </div>
  );
}

const duskNames = ["薰衣草", "玫瑰", "蜜桃", "琥珀"];
function Dusk({ hue, set }: { hue: number; set: (v: number) => void }) {
  const name = duskNames[Math.min(3, Math.floor((hue + 40) / 20))];
  return (
    <div className="distance">
      <div className="metric dusk-name">
        <span key={name}>{name}</span>
      </div>
      <p>拖动滑块，给左页的晚霞换一种颜色。</p>
      <input
        type="range"
        min="-40"
        max="39"
        value={hue}
        aria-label="晚霞色调"
        style={{ "--fill": `${((hue + 40) / 79) * 100}%` } as CSSProperties}
        onChange={(e) => set(Number(e.target.value))}
      />
      <div className="range-labels">
        <span>薰衣草</span>
        <span>琥珀</span>
      </div>
    </div>
  );
}

function Letter({ person }: { person: Chapter }) {
  const [sent, setSent] = useState<string | null>(null);
  return (
    <div className="letter">
      {person.letter.split("\n\n").map((p, i) => (
        <p key={i} style={{ animationDelay: `${i * 0.14}s` }}>
          {p}
        </p>
      ))}
      <div className="signature">{person.title}</div>
      {sent ? (
        <p className="sent">
          <span>你回：{sent}</span>
          <button onClick={() => setSent(null)}>重写</button>
        </p>
      ) : (
        <form
          className="add"
          onSubmit={(e) => {
            e.preventDefault();
            const field = e.currentTarget.elements.namedItem("reply") as HTMLInputElement;
            if (field.value.trim()) setSent(field.value.trim());
          }}
        >
          <input name="reply" maxLength={30} placeholder="回他一句…" aria-label="回信" />
          <button aria-label="寄出">
            <Icon name="right" size={14} />
          </button>
        </form>
      )}
    </div>
  );
}

export default function Spread({
  index,
  saved,
  toggleSave,
}: {
  index: number;
  saved: boolean;
  toggleSave: () => void;
}) {
  const person = chapters[index];
  const count = person.photos.length;
  const [photo, setPhoto] = useState(0);
  const [tab, setTab] = useState(0);
  const [gallery, setGallery] = useState(false);
  const [distance, setDistance] = useState(1.5);
  const [hue, setHue] = useState(0);
  const drag = useRef({ x: 0, moved: false });
  const tabs = ["语录", "档案", person.special.label, "信"];
  const kind = person.special.kind;
  const zoom = kind === "distance" ? 1 + (1.5 - distance) * 0.2 : 1;

  return (
    <>
      <section className="page left-page" aria-label={`左页：${person.name}的照片`}>
        <header className="page-head">
          <span>Vol. {pad(index + 1)}</span>
          <span>{person.korean}</span>
        </header>
        <div
          className="frame"
          style={{ "--zoom": zoom, "--hue": `${hue}deg` } as CSSProperties}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty("--tx", String((e.clientX - r.left) / r.width - 0.5));
            e.currentTarget.style.setProperty("--ty", String((e.clientY - r.top) / r.height - 0.5));
          }}
          onPointerLeave={(e) => {
            e.currentTarget.style.setProperty("--tx", "0");
            e.currentTarget.style.setProperty("--ty", "0");
          }}
        >
          <button
            aria-label={`放大查看：${person.captions[photo]}`}
            onPointerDown={(e) => (drag.current = { x: e.clientX, moved: false })}
            onPointerUp={(e) => {
              const dx = e.clientX - drag.current.x;
              if (Math.abs(dx) > 40 && count > 1) {
                drag.current.moved = true;
                setPhoto((photo + (dx < 0 ? 1 : -1) + count) % count);
              }
            }}
            onClick={() => {
              if (!drag.current.moved) setGallery(true);
              drag.current.moved = false;
            }}
          >
            {person.photos.map((src, i) => (
              <img
                key={src}
                src={asset(src)}
                alt=""
                draggable={false}
                className={i === photo ? "on" : ""}
              />
            ))}
            <span className="frame-hint">
              <Icon name="expand" size={13} /> View
            </span>
          </button>
        </div>
        <footer className="frame-foot">
          <span className="caption" key={photo}>
            {person.captions[photo]}
          </span>
          {count > 1 && (
            <div className="ticks">
              {person.photos.map((_, i) => (
                <button
                  key={i}
                  aria-label={`第 ${i + 1} 张：${person.captions[i]}`}
                  aria-pressed={i === photo}
                  onClick={() => setPhoto(i)}
                />
              ))}
            </div>
          )}
          <span className="count">
            {pad(photo + 1)} / {pad(count)}
          </span>
        </footer>
        <small className="folio">{pad(2 * index + 1)}</small>
      </section>

      <section className="page right-page" aria-label={`右页：${person.name}的手账`}>
        <header className="page-head">
          <span>
            No. {pad(index + 1)} — {person.name}
          </span>
          <button
            className="keep"
            aria-pressed={saved}
            aria-label={saved ? "移除收藏" : "收藏这一页"}
            onClick={toggleSave}
          >
            <Icon name="bookmark" size={13} fill={saved} />
            <span>{saved ? "已收藏" : "收藏"}</span>
          </button>
        </header>
        <h1 className="name">{person.title}</h1>
        <p className="subname">
          {person.name}
          <span>{person.traits.join(" / ")}</span>
        </p>
        <div
          className="tabs"
          role="tablist"
          aria-label="手账内容"
          style={{ "--i": tab, "--n": tabs.length } as CSSProperties}
          onKeyDown={(e) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            e.stopPropagation();
            const next = (tab + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
            setTab(next);
            document.getElementById(`tab-${index}-${next}`)?.focus();
          }}
        >
          {tabs.map((label, i) => (
            <button
              key={label}
              role="tab"
              id={`tab-${index}-${i}`}
              aria-selected={tab === i}
              aria-controls={`panel-${index}-${i}`}
              tabIndex={tab === i ? 0 : -1}
              onClick={() => setTab(i)}
            >
              {label}
            </button>
          ))}
          <span className="tab-line" />
        </div>
        {tabs.map((label, i) => (
          <div
            key={label}
            className="panel"
            role="tabpanel"
            id={`panel-${index}-${i}`}
            aria-labelledby={`tab-${index}-${i}`}
            hidden={tab !== i}
          >
            {i === 0 && <Quotes person={person} />}
            {i === 1 && <Profile person={person} />}
            {i === 2 && kind === "distance" && <Distance value={distance} set={setDistance} />}
            {i === 2 && kind === "mood" && <Mood />}
            {i === 2 && kind === "bill" && <Bill />}
            {i === 2 && kind === "dusk" && <Dusk hue={hue} set={setHue} />}
            {i === 3 && <Letter person={person} />}
          </div>
        ))}
        <small className="folio">{pad(2 * index + 2)}</small>
      </section>
      {gallery && (
        <Gallery person={person} photo={photo} select={setPhoto} close={() => setGallery(false)} />
      )}
    </>
  );
}
