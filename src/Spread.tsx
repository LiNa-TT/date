import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { Icon, Sheet } from "./Controls";
import { asset, chapters, moods, pad } from "./chapters";
import type { Chapter } from "./chapters";
import ReceiptAlbum, { ReceiptCutout, type ReceiptId } from "./Receipts";

function Print({ person, photo, scale = 1 }: { person: Chapter; photo: number; scale?: number }) {
  return (
    <span className={`print ${person.photos.length === 1 ? "landscape" : ""}`}>
      <img
        draggable={false}
        key={photo}
        src={asset(person.photos[photo])}
        alt={`${person.name} · ${person.captions[photo]}`}
        style={{ transform: `scale(${scale})` }}
      />
    </span>
  );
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
  function zoom(value: number) {
    setScale(Math.min(3, Math.max(1, value)));
    if (value <= scale) setOffset({ x: 0, y: 0 });
  }
  function step(delta: number) {
    zoom(1);
    select((photo + delta + person.photos.length) % person.photos.length);
  }
  return (
    <Sheet className="gallery" label="相册" close={close} onStep={step}>
      <div className="eyebrow">
        {person.title} &nbsp; / &nbsp; {pad(photo + 1)} of {pad(person.photos.length)}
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
          if (scale === 1 && Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
          else if (Math.abs(dx) < 4 && Math.abs(e.clientY - start.current.y) < 4)
            zoom(scale === 1 ? 2 : 1);
        }}
      >
        <div style={{ translate: `${offset.x}px ${offset.y}px` }}>
          <Print person={person} photo={photo} scale={scale} />
        </div>
      </div>
      <div className="gallery-controls flex items-center justify-between">
        {person.photos.length > 1 && (
          <button aria-label="上一张" onClick={() => step(-1)}>
            <Icon name="left" />
          </button>
        )}
        <button disabled={scale === 1} aria-label="缩小" onClick={() => zoom(scale - 0.5)}>
          <Icon name="minus" size={17} />
        </button>
        <button aria-label="还原照片" onClick={() => zoom(1)}>
          {scale * 100}%
        </button>
        <button disabled={scale === 3} aria-label="放大" onClick={() => zoom(scale + 0.5)}>
          <Icon name="plus" size={17} />
        </button>
        {person.photos.length > 1 && (
          <button aria-label="下一张" onClick={() => step(1)}>
            <Icon name="right" />
          </button>
        )}
      </div>
    </Sheet>
  );
}

function Diary({ person, open, close }: { person: Chapter; open: boolean; close: () => void }) {
  const [notes, setNotes] = useState(false);
  const [checks, setChecks] = useState(() =>
    person.tasks.map((name, i) => ({ name, done: i === 0 || i === (person.journal ? 2 : 1) })),
  );
  const [stamped, setStamped] = useState(false);
  const [journal, setJournal] = useState(person.journal);
  const [note, setNote] = useState(person.note);
  const [editing, setEditing] = useState(false);
  const [dayMood, setDayMood] = useState("闪闪发光");
  const [traits, setTraits] = useState(person.traits);
  if (!open) return null;
  function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = String(new FormData(event.currentTarget).get("task")).trim();
    if (name) {
      setChecks([...checks, { name, done: false }]);
      event.currentTarget.reset();
    }
  }
  return (
    <Sheet className="diary" label={`${person.name}的手记`} close={close}>
      <div className="eyebrow">Field notes &nbsp; / &nbsp; {person.title}</div>
      <h2>{person.name}的手记</h2>
      {person.journal ? (
        <>
          <div className="flex items-center justify-between gap-2">
            <time>{new Date().toLocaleDateString("zh-CN")}</time>
            <select
              aria-label="今日心情"
              value={dayMood}
              onChange={(e) => setDayMood(e.target.value)}
            >
              {["晴朗", "平静", "想休息", "闪闪发光"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
          {editing ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                setJournal(String(data.get("journal")));
                setNote(String(data.get("note")));
                setEditing(false);
              }}
            >
              <textarea
                rows={4}
                name="journal"
                autoFocus
                defaultValue={journal}
                aria-label="日常记录"
              />
              <textarea name="note" defaultValue={note} aria-label="便签" />
              <button type="submit">保存手记</button>　
              <button type="button" onClick={() => setEditing(false)}>
                取消
              </button>
            </form>
          ) : (
            <>
              <p>{journal}</p>
              <p className="italic">{note}</p>
              <button onClick={() => setEditing(true)}>编辑手记</button>
            </>
          )}
        </>
      ) : (
        <>
          <div className="flex flex-wrap gap-4">
            {person.traits.map((trait) => (
              <button
                className="trait"
                key={trait}
                aria-pressed={traits.includes(trait)}
                onClick={() =>
                  setTraits(
                    traits.includes(trait)
                      ? traits.filter((item) => item !== trait)
                      : [...traits, trait],
                  )
                }
              >
                <Icon name="check" size={14} />
                {trait}
              </button>
            ))}
          </div>
          <button className="field" onClick={() => setNotes(!notes)}>
            <span className="flex items-center justify-between">
              观察笔记 &nbsp; {notes ? "02" : "01"} / 02
              <Icon name="right" size={17} />
            </span>
            <p key={String(notes)}>{(notes ? person.more : person.notes)?.join("\n")}</p>
          </button>
        </>
      )}
      <div className="check-title flex justify-between">
        <span>日常清单</span>
        <span>
          {checks.filter((t) => t.done).length} / {checks.length}
        </span>
      </div>
      {checks.map(({ name, done }, i) => (
        <label key={i} className="check-item flex items-center gap-3">
          <input
            type="checkbox"
            checked={done}
            onChange={() =>
              setChecks(checks.map((task, n) => (n === i ? { name, done: !done } : task)))
            }
          />
          <span>{name}</span>
        </label>
      ))}
      <form className="add-row flex items-center gap-2" onSubmit={add}>
        <input
          name="task"
          aria-label="新事项"
          className="min-w-0 grow"
          placeholder="添一件小事…"
          maxLength={70}
          required
        />
        <button aria-label="添加小事">
          <Icon name="plus" />
        </button>
      </form>
      <button
        className="stamp"
        aria-label="盖章"
        aria-pressed={stamped}
        onClick={() => setStamped(!stamped)}
      >
        {stamped ? "NOTED" : "盖章"}
      </button>
    </Sheet>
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
  const [quote, setQuote] = useState(0);
  const [mode, setMode] = useState<"gallery" | "letter" | "diary" | ReceiptId | null>(null);
  const [mood, setMood] = useState<number | null>(null);
  const [distance, setDistance] = useState(1.5);
  const [markNotice, setMarkNotice] = useState(false);
  const close = () => setMode(null);
  const scale = 1 + (1.5 - distance) * 0.24;
  const nextPhoto = (delta: number) => setPhoto((photo + delta + count) % count);
  return (
    <>
      <section className="page left-page" aria-label={`左页：${person.name}的相册`}>
        <div className="polaroid">
          <span className="tape" />
          <button
            className="main-picture"
            onClick={() => setMode("gallery")}
            aria-label={`放大${person.captions[photo]}`}
          >
            <Print person={person} photo={photo} scale={scale} />
            <span className="zoom-symbol">
              <Icon name="expand" size={18} />
            </span>
          </button>
          <div className="photo-caption">
            <span className="signature">{person.signature ?? person.title}</span>
            {count > 1 && (
              <div className="photo-steps">
                <button aria-label="上一张照片" onClick={() => nextPhoto(-1)}>
                  <Icon name="left" size={17} />
                </button>
                <span aria-live="polite">
                  {pad(photo + 1)} / {pad(count)}
                </span>
                <button aria-label="下一张照片" onClick={() => nextPhoto(1)}>
                  <Icon name="right" size={17} />
                </button>
              </div>
            )}
          </div>
        </div>
        {person.receipts ? (
          <ReceiptCutout id="boutique" open={() => setMode("boutique")} />
        ) : (
          <div className="flower" aria-hidden="true">
            <img src={asset("paper/flowers.webp")} alt="" />
            <span className="tape" />
          </div>
        )}
        <small className="folio">{pad(2 * index + 1)}</small>
      </section>
      <section className="page right-page" aria-label={`右页：${person.name}的手账`}>
        <div className="eyebrow chapter-no">Chapter {pad(index + 1)}</div>
        <button
          className="ribbon"
          aria-label={saved ? "移除书签" : "添加书签"}
          aria-pressed={saved}
          onClick={() => {
            toggleSave();
            setMarkNotice(true);
          }}
          title={saved ? "移除书签" : "添加书签"}
        >
          <Icon name="bookmark" fill={saved} />
          {markNotice && (
            <span role="status" key={String(saved)} onAnimationEnd={() => setMarkNotice(false)}>
              {saved ? "已加入书签" : "已移除书签"}
            </span>
          )}
        </button>
        <div className={person.receipts ? "profile full-name" : "profile"}>
          <h1>{person.title}</h1>
          <span>{person.name}</span>
        </div>
        <div className="qualities">
          {person.traits.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="quote">
          <span aria-hidden="true" className="quote-mark">
            “
          </span>
          {person.quotes.length > 1 ? (
            <button
              aria-label="切换下一句语录"
              onClick={() => setQuote((quote + 1) % person.quotes.length)}
            >
              <span key={quote} aria-live="polite">
                {person.quotes[quote]}
              </span>
            </button>
          ) : (
            <p>{person.quotes[0]}</p>
          )}
          {person.quotes.length > 1 && (
            <div className="quote-steps">
              {person.quotes.map((_, i) => (
                <button
                  key={i}
                  aria-label={`语录 ${i + 1}`}
                  aria-pressed={i === quote}
                  onClick={() => setQuote(i)}
                />
              ))}
            </div>
          )}
        </div>
        <div className="keepsakes">
          {person.receipts && <ReceiptCutout id="dinner" open={() => setMode("dinner")} />}
          {count > 1 ? (
            (person.receipts ? [1] : [1, 2]).map((delta) => {
              const next = (photo + delta) % count;
              return (
                <button
                  className="snapshot"
                  key={delta}
                  aria-label={`切换主图：${person.captions[next]}`}
                  onClick={() => nextPhoto(delta)}
                >
                  <Print person={person} photo={next} />
                </button>
              );
            })
          ) : (
            <button className="fragment" onClick={() => setMode("diary")}>
              {person.note}
            </button>
          )}
          <button className="envelope" aria-label="打开给你的信" onClick={() => setMode("letter")}>
            <span className="letter-edge">{person.title}</span>
            <img src={asset("paper/letter.webp")} alt="" />
            <span className="inscription">For you</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 64 38"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            >
              <path d="M60 5Q42 35 5 22m10-6L4 22l9 10" />
            </svg>
          </button>
        </div>
        <div className="page-foot">
          <button onClick={() => setMode("diary")}>
            <Icon name="pen" size={16} />
            翻阅手记
            <Icon name="diagonal" size={13} />
          </button>
          <span />
          {person.receipts && (
            <button onClick={() => setMode("dinner")}>
              <Icon name="receipt" size={16} />
              查看账单
              <Icon name="diagonal" size={13} />
            </button>
          )}
          <small className="folio">{pad(2 * index + 2)}</small>
        </div>
      </section>
      {mode === "gallery" && (
        <Gallery person={person} photo={photo} select={setPhoto} close={close} />
      )}
      {mode === "letter" && (
        <Sheet label="给你的信" className="letter" close={close}>
          <div className="eyebrow">A letter from {person.title}</div>
          <h2>给你，</h2>
          <p>{person.letter}</p>
          {index === 0 && (
            <div className="distance">
              <div className="flex items-center justify-between">
                <button onClick={() => setDistance(distance <= 0.2 ? 1.5 : 0.1)}>
                  {distance <= 0.2 ? "退回原处" : "站过来一点"}
                </button>
                <span>{distance.toFixed(1)} m</span>
              </div>
              <input
                aria-label="调整照片距离"
                type="range"
                dir="rtl"
                value={distance}
                onChange={(e) => setDistance(Number(e.target.value))}
                min=".1"
                max="1.5"
                step=".1"
              />
              <div className="mini-preview">
                <Print person={person} photo={photo} scale={scale} />
              </div>
            </div>
          )}
          {index === 1 && (
            <div className="moods">
              <span>今天没说出口的小情绪</span>
              <div className="flex flex-wrap gap-4">
                {moods.map(([label], i) => (
                  <button key={i} aria-pressed={i === mood} onClick={() => setMood(i)}>
                    {label}
                  </button>
                ))}
              </div>
              {mood !== null && (
                <p key={mood} aria-live="polite">
                  {moods[mood][1]}
                </p>
              )}
            </div>
          )}
          <div className="signature">{person.signature ?? person.title}</div>
        </Sheet>
      )}
      <Diary person={person} open={mode === "diary"} close={close} />
      {(mode === "dinner" || mode === "boutique") && <ReceiptAlbum initial={mode} close={close} />}
    </>
  );
}
