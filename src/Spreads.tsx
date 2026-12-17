import { useEffect, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Icon, Sheet } from "./Controls";
import { Caption, Gallery, Scratch, Shot, Star, Tape, Torn, useCount } from "./Collage";
import { asset, chapters, pad } from "./chapters";
import type { Chapter } from "./chapters";

const money = (n: number) => n.toLocaleString("en-US");
const byId = (id: string) => chapters.find((c) => c.id === id)!;

function Page({
  side,
  className = "",
  label,
  folio,
  style,
  children,
}: {
  side: "left" | "right";
  className?: string;
  label: string;
  folio: number;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <section className={`page ${side}-page ${className}`} aria-label={label} style={style}>
      {children}
      <small className="folio">{pad(folio)}</small>
    </section>
  );
}

/* ---------- Shared left page: two stacked photos on the concrete wall ---------- */
function PhotoPage({
  person,
  folio,
  badge,
}: {
  person: Chapter;
  folio: number;
  badge?: ReactNode;
}) {
  const [top, setTop] = useState(0);
  const [gallery, setGallery] = useState<number | null>(null);
  const n = person.photos.length;
  const bottom = (top + 1) % n;
  const frame = (current: number, which: string) => (
    <button
      className="frame-photo"
      aria-label={`换一张照片，当前第 ${current + 1} 张`}
      onClick={() => setTop((top + 1) % n)}
    >
      {person.photos.map((src, i) => (
        <Shot key={src} src={src} className={i === current ? "on" : ""} />
      ))}
      <span className="sr-only">{which}</span>
    </button>
  );
  return (
    <Page side="left" className="photo-page" label={`左页：${person.name}的照片`} folio={folio}>
      <div className="frame frame-top">
        {frame(top, "上")}
        <span className="name-tag">
          {person.title}
          <br />· 2026
        </span>
        <span className="num-dot">1</span>
        <p className="hand-white">
          {person.hand.map((line, i) => (
            <span key={line} style={{ animationDelay: `${0.25 + i * 0.35}s` }}>
              {i === 1 && <Star className="mini" />}
              {line}
            </span>
          ))}
        </p>
        <Star className="s-white s1" />
        <Star className="s-blue s2" />
        <Star className="s-blue s3" />
        <button className="zoom-chip" onClick={() => setGallery(top)} aria-label="放大查看照片">
          <Icon name="expand" size={14} />
        </button>
      </div>
      <div className="frame frame-bottom">
        {frame(bottom, "下")}
        <span className="pink-bar" aria-hidden="true" />
        <p className="strips">
          {person.strips.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </p>
        {badge}
      </div>
      {gallery !== null && (
        <Gallery
          photos={person.photos}
          title={person.title}
          start={gallery}
          close={() => setGallery(null)}
        />
      )}
    </Page>
  );
}

/* ---------- Haruto ---------- */
const libRows = [
  ["4/02", "并肩散步"],
  ["4/09", "帮你拿高处的书"],
  ["4/16", "低头听你说话"],
];

function HarutoRight({ person, folio }: { person: Chapter; folio: number }) {
  const [poly, setPoly] = useState(2);
  const [rows, setRows] = useState([true, false, false]);
  const [you, setYou] = useState(162);
  const [envelope, setEnvelope] = useState<"closed" | "open" | "reading">("closed");
  const diff = 183 - you;
  return (
    <Page
      side="right"
      label="右页：渡边温斗的拼贴"
      folio={folio}
      style={{ "--paper": person.page } as CSSProperties}
    >
      <Star className="s-black" style={{ left: "5%", top: "4%", width: "4%" }} />
      <Star outline className="s-black" style={{ right: "7%", top: "5%", width: "4.5%" }} />
      <div className="polaroid hr-polaroid">
        <Tape className="tape-top" />
        <button
          onClick={() => setPoly((poly + 1) % person.photos.length)}
          aria-label="换一张拍立得"
        >
          <Shot key={poly} src={person.photos[poly]} className="on develop" />
        </button>
        <span className="poly-cap">HARUTO · 183</span>
        <Star className="s-blue corner" />
      </div>
      <Torn variant="kraft" className="hr-kraft">
        <div className="lib-card">
          <p>
            Title: <em>come closer</em>
          </p>
          <p>
            Author: <em>渡边温斗</em>
          </p>
          <div className="lib-table" role="group" aria-label="约会借阅卡">
            <span>Due</span>
            <span>Plan</span>
            <span>Y/N</span>
            {libRows.map(([date, plan], i) => (
              <div className="lib-row" key={date}>
                <span>{date}</span>
                <span>{plan}</span>
                <button
                  aria-pressed={rows[i]}
                  aria-label={`${plan}：${rows[i] ? "已答应" : "还没答应"}`}
                  onClick={() => setRows(rows.map((r, n) => (n === i ? !r : r)))}
                >
                  {rows[i] ? (
                    <span className="stamp-y">Y ♡</span>
                  ) : (
                    <span className="stamp-n">Y/N</span>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
        <svg className="arrow" viewBox="0 0 80 20" aria-hidden="true">
          <path
            d="M2 12c18-8 40 6 72-2m-8-6 8 6-9 5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </Torn>
      <p className="hand-blue hr-note">
        <span>
          <Star className="mini" />
          내가 더 잘
        </span>
        <span>봐줄 테니까 ~</span>
        <small>站过来一点，我看得更清楚</small>
      </p>
      <div className="measure">
        <div className="measure-head">
          <span>HEIGHT CHECK</span>
          <b>{diff > 0 ? `差 ${diff} cm` : "一样高？"}</b>
        </div>
        <div
          className="tape-strip"
          style={{ "--you": (you - 150) / 40, "--him": (183 - 150) / 40 } as CSSProperties}
        >
          <span className="mark him">他 183</span>
          <span className="mark you">你 {you}</span>
        </div>
        <input
          type="range"
          min={150}
          max={180}
          value={you}
          aria-label="你的身高"
          onChange={(e) => setYou(Number(e.target.value))}
        />
        <p key={diff >= 20 ? "a" : diff >= 12 ? "b" : "c"}>
          {diff >= 20
            ? "刚好可以靠在我肩上。"
            : diff >= 12
              ? "刚好够我低头看你。"
              : "嗯……那我弯腰一点就好。"}
        </p>
      </div>
      <Torn variant="polka" className="hr-polka">
        <button
          className={`envelope ${envelope !== "closed" ? "open" : ""}`}
          aria-label="打开信封"
          onClick={() => {
            setEnvelope("open");
            window.setTimeout(() => setEnvelope("reading"), 650);
          }}
        >
          <span className="env-back" />
          <span className="env-letter">for you</span>
          <span className="env-front" />
          <span className="env-flap" />
        </button>
        <Star outline className="s-white" style={{ right: "8%", bottom: "8%", width: "16%" }} />
      </Torn>
      {envelope === "reading" && (
        <Sheet className="letter-sheet" label="给你的信" close={() => setEnvelope("closed")}>
          <div className="eyebrow">A letter from Haruto</div>
          <h2>给你，</h2>
          <p>{person.letter}</p>
          <div className="sign">Haruto</div>
        </Sheet>
      )}
    </Page>
  );
}

/* ---------- Doyoung ---------- */
const transcript = [
  "喂，是我。",
  "你今天说话的声音，比平时轻一点。",
  "不用解释，我知道。",
  "我在你家楼下，带了温水。",
];
const marked: Record<number, string> = {
  3: "你说那天会很累，我提前订好了按摩。",
  14: "你随口提过一次的草莓蛋糕，记下了。",
  22: "你喜欢的那部电影，那天上映。",
};

function DoyoungLeft({ person, folio }: { person: Chapter; folio: number }) {
  const [call, setCall] = useState<"ring" | "talk" | "missed">("ring");
  const [secs, setSecs] = useState(0);
  const [day, setDay] = useState<number | null>(null);
  const [picked, setPicked] = useState<number[]>([]);
  useEffect(() => {
    if (call !== "talk") return;
    setSecs(0);
    const id = window.setInterval(() => setSecs((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [call]);
  return (
    <Page side="left" className="grid-page" label="左页：金道荣的来电" folio={folio}>
      <div className={`phone ${call === "ring" ? "ringing" : call}`}>
        <span className="clip" aria-hidden="true" />
        <div className="screen">
          {call === "ring" && (
            <>
              <Shot src={person.photos[1]} className="on wallpaper" />
              <div className="time">23:06</div>
              <div className="caller">
                <b>金道荣</b>
                <span>来电…</span>
              </div>
              <div className="call-actions">
                <button className="decline" onClick={() => setCall("missed")} aria-label="挂断">
                  <Icon name="close" size={16} />
                </button>
                <button className="accept" onClick={() => setCall("talk")} aria-label="接听">
                  <Icon name="phone" size={16} />
                </button>
              </div>
            </>
          )}
          {call === "talk" && (
            <>
              <div className="call-head">
                <b>金道荣</b>
                <span>0:{pad(secs)}</span>
              </div>
              <div className="transcript" aria-live="polite">
                {transcript.map((line, i) => (secs >= i * 2 ? <p key={line}>{line}</p> : null))}
              </div>
              <button className="decline hang" onClick={() => setCall("ring")} aria-label="挂断">
                <Icon name="close" size={16} />
              </button>
            </>
          )}
          {call === "missed" && (
            <>
              <div className="time small">23:07</div>
              <div className="notice">未接来电 · 金道荣</div>
              <div className="bubble">
                好，那我等你忙完。
                <br />
                记得喝温水。
              </div>
              <button className="redial" onClick={() => setCall("ring")}>
                回拨
              </button>
            </>
          )}
        </div>
      </div>
      <div className="headline">
        <span>他总是</span>
        <b>先注意到</b>
        <span>我没说出口的</span>
        <b className="pink">小情绪</b>
      </div>
      <div className="polaroid dl-polaroid">
        <Tape variant="plain" className="tape-top" />
        <Shot src={person.photos[0]} className="on" />
      </div>
      <div className="calendar">
        <div className="cal-head">
          <b>April</b>
          <span>他记得的日子</span>
        </div>
        <div className="cal-grid">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <span key={i} className="dow">
              {d}
            </span>
          ))}
          <span />
          <span />
          {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
            <button
              key={d}
              className={`${marked[d] ? "marked" : ""} ${picked.includes(d) ? "picked" : ""}`}
              aria-pressed={day === d}
              onClick={() => {
                setDay(d);
                if (!marked[d])
                  setPicked(picked.includes(d) ? picked.filter((p) => p !== d) : [...picked, d]);
              }}
            >
              {d}
            </button>
          ))}
        </div>
        <p className="cal-note" key={day ?? 0}>
          {day && marked[day]
            ? marked[day]
            : day
              ? "这天也圈起来了，他会记得。"
              : "点点看有记号的日子"}
        </p>
      </div>
    </Page>
  );
}

const moods = [
  ["有点累", "先不用说话了，靠过来歇十分钟，剩下的我来收尾。"],
  ["想安静", "好，我就在旁边坐着，不打扰你，有事随时叫我。"],
  ["小委屈", "不用解释前因后果，我站在你这边，先抱一下。"],
  ["有点冷", "刚好看过天气，外套和温水都提前带在身上了。"],
];

function DoyoungRight({ person, folio }: { person: Chapter; folio: number }) {
  const [mood, setMood] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [front, setFront] = useState(0);
  const pair = [person.photos[2], person.photos[3]];
  useEffect(() => {
    if (!loading) return;
    const id = window.setTimeout(() => setLoading(false), 1100);
    return () => window.clearTimeout(id);
  }, [loading]);
  return (
    <Page
      side="right"
      label="右页：金道荣的情绪清单"
      folio={folio}
      style={{ "--paper": person.page } as CSSProperties}
    >
      <Star className="s-black" style={{ left: "6%", top: "4.5%", width: "3.6%" }} />
      <Star className="s-blue" style={{ right: "9%", top: "36%", width: "3.6%" }} />
      <div className="yn-list dr-list">
        <div className="yn-title">
          <b>TODAY&apos;S MOOD</b>
          <span>不用解释，点一下就好</span>
        </div>
        {moods.map(([label], i) => (
          <button
            key={label}
            className="yn-row"
            aria-pressed={mood === i}
            onClick={() => {
              setMood(i);
              setLoading(true);
            }}
          >
            <span>{label}</span>
            <span className="yn">{mood === i ? "Y ♡" : "Y/N"}</span>
          </button>
        ))}
      </div>
      <div className={`retro dr-window ${mood === null ? "idle" : ""}`}>
        <div className="retro-bar">
          <span>DOYOUNG.EXE</span>
          <i />
        </div>
        <div className="retro-body" aria-live="polite">
          {mood === null ? (
            <p>等待中……</p>
          ) : loading ? (
            <>
              <p>正在读取你的小情绪</p>
              <div className="load">
                <span key={mood} />
              </div>
            </>
          ) : (
            <p className="reply" key={mood}>
              {moods[mood][1]}
            </p>
          )}
        </div>
      </div>
      <div className="dr-stack">
        {pair.map((src, i) => (
          <button
            key={src}
            className={`polaroid ${i === front ? "front" : "back"}`}
            onClick={() => setFront(1 - front)}
            aria-label="换到另一张拍立得"
          >
            <Shot src={src} className="on" />
            <span className="poly-cap">{i === 0 ? "DOYOUNG" : "2026 · 04"}</span>
          </button>
        ))}
        <Tape className="tape-top" />
      </div>
      <p className="hand-ink dr-note">
        <span>{person.hand[0]}</span>
        <span>{person.hand[1]}</span>
        <small>不用说出口，我知道。</small>
      </p>
    </Page>
  );
}

/* ---------- Hyun Suk ---------- */
const luxury = [
  { id: "bag", name: "小羊皮手提袋", price: 4800000, img: "collage/bag.webp" },
  { id: "perfume", name: "限定香水 100ml", price: 420000, img: "collage/perfume.webp" },
  { id: "ring", name: "单钻戒指 1ct", price: 12800000, img: "collage/ring.webp" },
  { id: "watch", name: "双色腕表", price: 9600000, img: "collage/watch.webp" },
];
const archive = [
  {
    tab: "晚餐",
    shop: "BISTRO SEINE",
    meta: "HANNAM · TABLE 07 · 19:30",
    items: [
      ["主厨套餐 ×2", 560000],
      ["2015 香槟", 890000],
      ["提拉米苏", 28000],
    ],
  },
  {
    tab: "酒店",
    shop: "THE GRAND SUITE",
    meta: "SEOUL · ROOM 3101",
    items: [
      ["顶层套房 · 1 晚", 2400000],
      ["客房香槟", 380000],
      ["早餐 ×2", 120000],
    ],
  },
  {
    tab: "珠宝",
    shop: "ATELIER BIJOU",
    meta: "CHEONGDAM · NO.0214",
    items: [
      ["南洋珍珠耳环", 3200000],
      ["刻字服务", 0],
    ],
  },
] as { tab: string; shop: string; meta: string; items: [string, number][] }[];
const base: [string, number][] = [
  ["靠窗双人位 · 晚餐", 278000],
  ["白芍药花束", 45000],
];

function HyunsukRight({ person, folio }: { person: Chapter; folio: number }) {
  const [picked, setPicked] = useState<string[]>(["bag"]);
  const [tab, setTab] = useState(0);
  const [pay, setPay] = useState<"idle" | "loading" | "approved">("idle");
  const [paid, setPaid] = useState(false);
  const live: [string, number][] = [
    ...base,
    ...luxury
      .filter((l) => picked.includes(l.id))
      .map((l) => [l.name, l.price] as [string, number]),
  ];
  const sheet =
    tab === 0 ? { shop: "MAISON LUNE", meta: "CHEONGDAM · TODAY", items: live } : archive[tab - 1];
  const total = useCount(sheet.items.reduce((s, [, p]) => s + p, 0));
  useEffect(() => {
    if (pay === "idle") return;
    const id = window.setTimeout(
      () => {
        if (pay === "loading") {
          setPay("approved");
          setPaid(true);
        } else setPay("idle");
      },
      pay === "loading" ? 1300 : 1500,
    );
    return () => window.clearTimeout(id);
  }, [pay]);
  return (
    <Page
      side="right"
      className="lux-page"
      label="右页：崔玹硕的账单"
      folio={folio}
      style={{ "--paper": person.page } as CSSProperties}
    >
      <div className="lux-head">
        <b>TODAY</b>
        <span>他买单 · 点选喜欢的</span>
      </div>
      {luxury.map((item) => {
        const on = picked.includes(item.id);
        return (
          <button
            key={item.id}
            className={`lux-item lux-${item.id} ${on ? "on" : ""}`}
            aria-pressed={on}
            aria-label={`${item.name}，₩${money(item.price)}`}
            onClick={() => {
              setTab(0);
              setPaid(false);
              setPicked(on ? picked.filter((p) => p !== item.id) : [...picked, item.id]);
            }}
          >
            <img src={asset(item.img)} alt="" draggable={false} />
            <span className="price-tag">{on ? "✓ 已加入" : `₩ ${money(item.price)}`}</span>
          </button>
        );
      })}
      <button
        className={`black-card ${pay === "loading" ? "swipe" : ""}`}
        onClick={() => pay === "idle" && setPay("loading")}
        aria-label="刷卡结账"
      >
        <span className="chip" />
        <span className="card-brand">BLACK</span>
        <span className="card-no">•••• 0214</span>
        <span className="card-name">CHOI HYUN SUK</span>
        <span className="card-hint">{paid ? "已结账" : "轻触刷卡"}</span>
      </button>
      <p className="hand-ink hs-note">
        <span>마음에 들면 가져.</span>
        <small>喜欢就拿着，账单不用你操心。</small>
      </p>
      <div className="receipt-wrap">
        <div className="receipt-tabs" role="tablist" aria-label="账单">
          {["今日", ...archive.map((a) => a.tab)].map((t, i) => (
            <button key={t} role="tab" aria-selected={tab === i} onClick={() => setTab(i)}>
              {t}
            </button>
          ))}
        </div>
        <div className="receipt" key={tab}>
          <span className="clip" aria-hidden="true" />
          <strong>{sheet.shop}</strong>
          <small>{sheet.meta}</small>
          <div className="r-lines">
            {sheet.items.map(([name, price]) => (
              <div key={name} className="r-line">
                <span>{name}</span>
                <span>{price ? money(price) : "—"}</span>
              </div>
            ))}
          </div>
          <div className="r-total">
            <span>TOTAL</span>
            <span>₩ {money(total)}</span>
          </div>
          <div className="barcode" aria-hidden="true" />
          <span className="r-foot">THANK YOU · KEEP THIS RECEIPT</span>
          {(tab > 0 || paid) && <span className="paid">PAID</span>}
        </div>
      </div>
      {pay !== "idle" && (
        <div className="retro lux-window" role="status">
          <div className="retro-bar">
            <span>PAYMENT.EXE</span>
            <i />
          </div>
          <div className="retro-body">
            {pay === "loading" ? (
              <>
                <p>正在为你结账……</p>
                <div className="load">
                  <span />
                </div>
              </>
            ) : (
              <p className="reply">APPROVED ✓ 今天都记在他账上。</p>
            )}
          </div>
        </div>
      )}
      <Star className="s-gold" style={{ left: "47%", top: "3%", width: "3.6%" }} />
      <Star outline className="s-black" style={{ left: "4%", top: "60%", width: "3.6%" }} />
    </Page>
  );
}

/* ---------- Jeongwoo ---------- */
function JeongwooLeft({ person, folio }: { person: Chapter; folio: number }) {
  const [order, setOrder] = useState([0, 1, 2, 3]);
  const [flash, setFlash] = useState(0);
  const [kit, setKit] = useState([true, false, false]);
  function shoot() {
    setFlash(flash + 1);
    setOrder((o) => [...o].sort(() => Math.random() - 0.5));
  }
  return (
    <Page side="left" className="kraft-page" label="左页：朴炡禹的大头贴" folio={folio}>
      <span className="cutie">surprise</span>
      <Torn variant="polka" className="jl-polka">
        <div className="booth">
          {order.map((i) =>
            i === 3 ? (
              <div key="you" className="booth-cell you">
                下一张
                <br />
                是你
              </div>
            ) : (
              <div key={i} className="booth-cell">
                <Shot src={person.photos[i]} className="on" />
              </div>
            ),
          )}
        </div>
        <Tape className="tape-top" />
        <Star className="s-blue" style={{ right: "6%", top: "44%", width: "9%" }} />
        <Star className="s-white" style={{ left: "6%", bottom: "6%", width: "8%" }} />
      </Torn>
      <button className="camera" onClick={shoot} aria-label="再拍一组">
        <span className="lens" />
        <b>咔嚓</b>
      </button>
      {flash > 0 && <span key={flash} className="flash" aria-hidden="true" />}
      <p className="hand-red jl-note">
        <span>{person.hand[0]}</span>
        <span>{person.hand[1]}</span>
        <small>问去哪？保密。</small>
      </p>
      <div className="sticky jl-sticky">
        <b>准备物</b>
        {["打扮漂亮", "空出今晚", "其他交给我"].map((t, i) => (
          <label key={t}>
            <input
              type="checkbox"
              checked={kit[i]}
              onChange={() => setKit(kit.map((k, n) => (n === i ? !k : k)))}
            />
            <span>{t}</span>
          </label>
        ))}
      </div>
      <div className="polaroid jl-polaroid">
        <Tape variant="pink" className="tape-top" />
        <Shot src={person.photos[1]} className="on" />
      </div>
    </Page>
  );
}

const surprise = [
  { q: "可以问今天去哪吗？", y: "不可以哦，到了就知道。", n: "乖。那就跟着我走。", lock: true },
  { q: "需要准备什么吗？", y: "只要打扮漂亮就好。", n: "什么都不用，人来就行。" },
  { q: "会有花吗？", y: "嘘——先别拆穿。", n: "那你可要失望了……才怪。" },
  { q: "几点出门？", y: "傍晚六点，我来接你。", n: "六点整，楼下见。" },
];

function JeongwooRight({
  person,
  folio,
  celebrate,
}: {
  person: Chapter;
  folio: number;
  celebrate: () => void;
}) {
  const [answers, setAnswers] = useState<(boolean | null)[]>([null, null, null, null]);
  const [shake, setShake] = useState(-1);
  const [opened, setOpened] = useState(0);
  function answer(i: number, yes: boolean) {
    setAnswers((list) => list.map((v, n) => (n === i ? yes : v)));
    // He refuses to spoil the destination: a "Y" shakes, then flips back to "N".
    if (surprise[i].lock && yes) {
      setShake(i);
      window.setTimeout(() => {
        setShake(-1);
        setAnswers((list) => list.map((v, n) => (n === i ? false : v)));
      }, 1400);
    }
  }
  return (
    <Page
      side="right"
      label="右页：朴炡禹的惊喜"
      folio={folio}
      style={{ "--paper": person.page } as CSSProperties}
    >
      <Star className="s-black" style={{ left: "6%", top: "4%", width: "3.6%" }} />
      <Star className="s-pink" style={{ right: "8%", top: "4.5%", width: "4%" }} />
      <div className="yn-list jr-list">
        <div className="yn-title">
          <b>SURPRISE CHECKLIST</b>
          <span>Y / N</span>
        </div>
        {surprise.map((row, i) => (
          <div key={row.q} className={`yn-row qa-row ${shake === i ? "shake" : ""}`}>
            <span>{row.q}</span>
            <span className="yn-pick">
              <button aria-pressed={answers[i] === true} onClick={() => answer(i, true)}>
                Y
              </button>
              <button aria-pressed={answers[i] === false} onClick={() => answer(i, false)}>
                N
              </button>
            </span>
            {answers[i] !== null && <em key={String(answers[i])}>{answers[i] ? row.y : row.n}</em>}
          </div>
        ))}
      </div>
      <div className="ticket">
        <div className="ticket-side">
          <b>ADMIT</b>
          <span>ONE</span>
        </div>
        <div className="ticket-main">
          <small>TODAY&apos;S DESTINATION · 今日目的地</small>
          <Scratch label="刮开看看 · SCRATCH">
            <b>汉江边 · 日落野餐</b>
            <span>+ 九点的小烟花</span>
          </Scratch>
        </div>
      </div>
      <button
        className={`giftbox ${opened ? "open" : ""}`}
        onClick={() => {
          setOpened(opened + 1);
          celebrate();
        }}
        aria-label="打开惊喜礼盒"
      >
        <span className="lid" />
        <span className="box" />
        <span className="ribbon-v" />
        <span className="gift-label">{opened ? "再撒一次花" : "拆开它"}</span>
      </button>
      <p className="hand-pink jr-note">
        <span>예쁘게만 하고 와.</span>
        <small>打扮漂亮就好，剩下的交给我</small>
      </p>
    </Page>
  );
}

/* ---------- Home (contents + condition picker) ---------- */
function HomeLeft({ go }: { go: (i: number) => void }) {
  return (
    <Page side="left" className="grid-page home-left" label="左页：目录" folio={1}>
      <Star className="s-blue" style={{ right: "10%", top: "6%", width: "4.5%" }} />
      <Star outline className="s-black" style={{ left: "8%", bottom: "12%", width: "4%" }} />
      <div className="headline home-title">
        <span>LOVE CONDITION</span>
        <b>恋爱条件手册</b>
        <span>2026 · 第一册</span>
      </div>
      <div className="toc">
        <div className="contents-head">
          <span>CONTENTS</span>
          <span>p.</span>
        </div>
        {chapters.map((c, i) => (
          <button
            key={c.id}
            className="contents-row"
            onClick={() => go(i + 1)}
            style={{ "--accent": c.accent } as CSSProperties}
          >
            <span className="c-num">{pad(i + 1)}</span>
            <span className="c-name">
              {c.name}
              <em>{c.latin}</em>
            </span>
            <span className="c-cond">{c.condition}</span>
            <i />
            <span className="c-page">{pad(2 * i + 3)}</span>
          </button>
        ))}
      </div>
      <p className="hand-blue home-hand">
        <span>pick your type →</span>
      </p>
    </Page>
  );
}

function HomeRight({ go }: { go: (i: number) => void }) {
  const [wants, setWants] = useState<string[]>([]);
  return (
    <Page
      side="right"
      label="右页：选择你的恋爱条件"
      folio={2}
      style={{ "--paper": "#fbeef1" } as CSSProperties}
    >
      <Star className="s-black" style={{ left: "6%", top: "5%", width: "3.6%" }} />
      <div className="picker-head">
        <b>你的恋爱条件是？</b>
        <span>可以多选，选完看看谁最符合</span>
      </div>
      <div className="chips">
        {chapters.map((c) => (
          <button
            key={c.id}
            aria-pressed={wants.includes(c.condition)}
            style={{ "--accent": c.accent } as CSSProperties}
            onClick={() =>
              setWants(
                wants.includes(c.condition)
                  ? wants.filter((w) => w !== c.condition)
                  : [...wants, c.condition],
              )
            }
          >
            {c.condition}
          </button>
        ))}
      </div>
      <div className="lineup">
        {chapters.map((c, i) => {
          const match = wants.includes(c.condition);
          return (
            <button
              key={c.id}
              className={`polaroid lineup-card ${wants.length && !match ? "dim" : ""} ${match ? "match" : ""}`}
              onClick={() => go(i + 1)}
              aria-label={`翻到${c.name}`}
              style={{ "--r": `${[-4, 3, -2, 5][i]}deg` } as CSSProperties}
            >
              <Shot src={c.photos[0]} className="on" />
              <span className="poly-cap">{c.name}</span>
              {match && <span className="match-stamp">MATCH</span>}
            </button>
          );
        })}
      </div>
      <Torn variant="kraft" className="home-kraft">
        <p>
          使用方法：
          <br />
          翻页 · 点照片 · 拆信封 · 刮奖券
          <br />
          每一页都藏着一点小心思。
        </p>
      </Torn>
    </Page>
  );
}

export default function Spread({
  index,
  go,
  celebrate,
}: {
  index: number;
  go: (i: number) => void;
  celebrate: () => void;
}) {
  if (index === 0)
    return (
      <>
        <HomeLeft go={go} />
        <HomeRight go={go} />
        <Caption
          name="恋爱条件手册 (2026)"
          accent="#e0457b"
          lines={[["选一个，你心动的条件。", "마음에 드는 조건을 골라 봐."]]}
        />
      </>
    );
  const person = chapters[index - 1];
  const left = 2 * index + 1;
  const right = left + 1;
  return (
    <>
      {person.id === "haruto" && (
        <>
          <PhotoPage person={person} folio={left} />
          <HarutoRight person={person} folio={right} />
        </>
      )}
      {person.id === "doyoung" && (
        <>
          <DoyoungLeft person={person} folio={left} />
          <DoyoungRight person={person} folio={right} />
        </>
      )}
      {person.id === "hyunsuk" && (
        <>
          <PhotoPage
            person={person}
            folio={left}
            badge={<span className="vip-badge">VIP · 2026</span>}
          />
          <HyunsukRight person={byId("hyunsuk")} folio={right} />
        </>
      )}
      {person.id === "jeongwoo" && (
        <>
          <JeongwooLeft person={person} folio={left} />
          <JeongwooRight person={person} folio={right} celebrate={celebrate} />
        </>
      )}
      <Caption name={`${person.name} (2026)`} accent={person.accent} lines={person.quotes} />
    </>
  );
}
