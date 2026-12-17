import { useRef, useState } from 'react'
import type { ReactNode } from 'react'

const photos = [
  { file: 3, label: '衬衫领带 · 脸颊比心', tag: 'NO.01', position: '50% 15%' },
  { file: 1, label: '休息室 · 专注看手机', tag: 'NO.02', position: '50% 12%' },
  { file: 2, label: '黑皮衣 · 温柔正颜', tag: 'NO.03', position: '50% 10%' },
  { file: 4, label: '黑皮衣 · 侧眸凝视', tag: 'NO.04', position: '50% 10%' },
]

const quotes = [
  '“你不用每次都告诉我怎么做，我会自己注意到的。\n毕竟是你，我当然会多留意一点。”',
  '“话不用说得那么满，\n你皱一下眉，我就知道该往你那边靠一靠。”',
  '“别人只看你有没有笑，\n我比较在意你今天是不是真的觉得轻松。”',
]

const moodResponses = [
  { id: 'tired', label: '有点累', reply: '先不用说话了，靠过来歇十分钟，剩下的我来收尾。' },
  { id: 'quiet', label: '想安静', reply: '好，我就在旁边坐着，不打扰你，有事随时叫我。' },
  { id: 'sensitive', label: '小委屈', reply: '不用解释前因后果，我站在你这边，先抱一下。' },
  { id: 'cold', label: '有点凉', reply: '刚好看过天气，外套和温水我都提前带在身上了。' },
]

const initialNotes = [
  { id: 'water', label: 'WARM WATER / 温水不加冰', value: 'ALWAYS', checked: true },
  { id: 'mood', label: 'QUIET MOOD / 留意小情绪', value: 'NOTICED', checked: true },
  { id: 'pace', label: 'WALK PACE / 配合你的步速', value: 'GENTLE', checked: false },
  { id: 'message', label: 'GOODNIGHT / 睡前报备安心', value: '23:00', checked: false },
]

const initialTraits = [
  { id: 'careful', label: '细心观察', color: 'border-[#96b1c4] text-[#3d5c73] bg-[#f2f7fa]', active: true },
  { id: 'gentle', label: '温柔体贴', color: 'border-[#a7beae] text-[#3e614a] bg-[#f3f8f4]', active: true },
  { id: 'telepathy', label: '无需解释', color: 'border-[#cbb799] text-[#6d5738] bg-[#fbf8f2]', active: true },
]

const fieldNotesList = [
  [
    { k: '会注意的', v: '你忽然沉默下来的那一秒' },
    { k: '会备好的', v: '温热的饮品和安静的陪伴' },
    { k: '不用解释', v: '没说出口的小情绪我都懂' },
  ],
  [
    { k: '观察日记', v: '今天说话尾音比平时轻了一点' },
    { k: '贴心习惯', v: '提前记下你所有细小的偏好' },
    { k: '想告诉你的', v: '在我这里，你可以不用那么懂事' },
  ],
]

const icons: Record<string, ReactNode> = {
  book: <><path d="M12 6v14m0-14C9 3 5 3 2 4v14c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2Z"/><path d="M5 8h3m8 0h3"/></>,
  left: <path d="m14 6-6 6 6 6"/>,
  right: <path d="m10 6 6 6-6 6"/>,
  expand: <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>,
  close: <path d="m6 6 12 12M6 18 18 6"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  refresh: <><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></>,
}

function Ink({ name, size = 18, className }: { name: string; size?: number; className?: string }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className}>{icons[name]}</svg>
}

function Portrait({ index, className = '', decorative = false }: { index: number; className?: string; decorative?: boolean }) {
  const photo = photos[index]
  const [failed, setFailed] = useState(false)
  return failed
    ? <span aria-hidden={decorative} className={`grid place-items-center bg-[#eaeef0] p-2 text-center text-xs text-[#647078] ${className}`}>照片暂不可用</span>
    : <img className={className} style={{ objectPosition: photo.position }} src={`${import.meta.env.BASE_URL}doyoung/${photo.file}.png`} alt={decorative ? '' : `金道荣 · ${photo.label}`} onError={() => setFailed(true)} draggable={false}/>
}

const pad2 = (n: number) => String(n).padStart(2, '0')

export default function DoyoungJournal({ onChapter, chapters }: { onChapter: (index: number) => void; chapters: string[] }) {
  const [mainPhoto, setMainPhoto] = useState(0)
  const [sidePhoto, setSidePhoto] = useState(1)
  const [quoteIdx, setQuoteIdx] = useState(0)
  const [noteIdx, setNoteIdx] = useState(0)
  const [moodIdx, setMoodIdx] = useState(0)
  const [notes, setNotes] = useState(initialNotes)
  const [traits, setTraits] = useState(initialTraits)
  const [stamped, setStamped] = useState(false)

  const [zoom, setZoom] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement | null>(null)

  const stepPhoto = (idx: number, delta: number) => (idx + delta + photos.length) % photos.length

  function view(index: number) {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setZoom(index)
    dialog.current?.showModal()
  }

  function toggleNote(id: string) {
    setNotes(prev => prev.map(item => item.id === id ? { ...item, checked: !item.checked } : item))
  }

  function toggleTrait(id: string) {
    setTraits(prev => prev.map(t => t.id === id ? { ...t, active: !t.active } : t))
  }

  const checkedCount = notes.filter(n => n.checked).length

  return <div className="min-h-screen bg-[linear-gradient(135deg,#f5f7f8_0%,#e8eff2_52%,#dde7ec_100%)] text-[#2f3538]">
    {/* 顶部手账切换导航 */}
    <header className="border-b border-[#dbe2e6] bg-[#fbfcfd]/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1376px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2.5 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-[12px] border border-[#cfd9df] bg-[#edf3f6] text-[#4c6a7d] shadow-xs"><Ink name="book" size={20}/></span>
          <div>
            <div className="text-xl leading-none font-bold tracking-[-.025em] [font-family:var(--font-editorial)]">The Journal Club</div>
            <div className="mt-1 font-mono text-xs tracking-[.16em] text-[#74828b]">FOUR KEEPERS · QUIET CARE</div>
          </div>
        </div>
        <nav aria-label="切换人物手账" className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {chapters.map((name, index) => (
            <button
              key={name}
              id={index === 1 ? 'doyoung-chapter' : undefined}
              type="button"
              aria-current={index === 1 ? 'page' : undefined}
              onClick={() => onChapter(index)}
              className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border px-3 text-sm transition-all sm:px-3.5 ${
                index === 1
                  ? 'border-[#90adc0] bg-[#e9f1f5] font-semibold text-[#335163] shadow-xs'
                  : 'border-[#dce2e6] bg-white/80 text-[#667178] hover:border-[#90adc0] hover:text-[#2f3538]'
              }`}
            >
              <span className="font-mono text-xs opacity-75">{pad2(index + 1)}</span>
              {name}
            </button>
          ))}
        </nav>
      </div>
    </header>

    {/* 清透波点桌面 */}
    <main className="min-h-[calc(100vh-61px)] bg-[radial-gradient(#ffffff96_1.3px,transparent_1.3px)] [background-size:20px_20px] px-3 py-6 sm:px-8 sm:py-9">
      <div className="mx-auto max-w-[1180px]">

        {/* 展开的奶白左右双页手账本 */}
        <div className="relative isolate grid rounded-[20px] border border-[#e2e0d8] bg-[#fcfaf3] shadow-[0_14px_38px_-12px_#4b616e33,0_2px_6px_#4b616e18] md:grid-cols-2">

          {/* ==================== 左页：奶白杂志画报 + 情绪感知互动 + 观察小票 ==================== */}
          <section aria-label="左页：金道荣画报与观察记录" className="relative flex min-h-[610px] flex-col justify-between overflow-hidden rounded-t-[20px] bg-[linear-gradient(90deg,#fcfaf3_0%,#fcfaf3_92%,#eef0eb_100%)] px-5 pt-5 pb-6 sm:px-8 sm:pt-6 md:rounded-t-none md:rounded-l-[20px]">
            {/* 纸面细横线分隔 */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-[32%] h-px bg-[#eae6dc]"/>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-[64%] h-px bg-[#eae6dc]"/>
            {/* 右上角大号镂空水印 02 */}
            <div aria-hidden="true" className="pointer-events-none absolute top-3 right-8 select-none font-serif text-[118px] leading-none font-bold text-[#e7ecee]/85 [font-family:var(--font-editorial)]">02</div>
            <span aria-hidden="true" className="pointer-events-none absolute top-11 right-10 text-xl text-[#7a9ab0]">★</span>

            {/* 顶部栏 */}
            <div className="relative z-10 flex items-center justify-between font-mono text-[11px] tracking-[.22em] text-[#7a868d]">
              <span>QUIET CARE</span>
              <span>NO.02 / 04</span>
            </div>

            {/* 人物名头 + 主拍立得 */}
            <div className="relative z-10 mt-4 grid grid-cols-1 gap-4 sm:grid-cols-[0.95fr_1.05fr] sm:items-center">
              <div className="space-y-2.5">
                <div className="font-mono text-xs tracking-[.15em] text-[#849096]">김도영</div>
                <h1 className="text-[36px] leading-[.94] font-bold tracking-[-.02em] text-[#282e32] sm:text-[42px] [font-family:var(--font-editorial)]">
                  KIM<br/>DO<br/>YOUNG
                </h1>
                <div>
                  <div className="font-serif-cn text-lg font-bold tracking-widest text-[#465157]">金道荣</div>
                  <svg aria-hidden="true" viewBox="0 0 120 10" className="mt-0.5 h-2.5 w-28 text-[#9cb4c4]"><path d="M2 6q15-6 30 0t30 0 30 0 26 0" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                </div>
                <p className="inline-block rounded bg-[#eff3f5] px-2 py-0.5 text-xs tracking-wide text-[#5a6c76]">
                  细心 · 温柔 · 观察力强
                </p>

                {/* 互动：没说出口的小情绪感知器 */}
                <div className="mt-2 rounded-xl border border-[#dce4e8] bg-white/85 p-2.5 shadow-2xs">
                  <div className="text-[11px] font-medium text-[#52626b]">今天没说出口的小情绪</div>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {moodResponses.map((m, idx) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMoodIdx(idx)}
                        aria-pressed={moodIdx === idx}
                        className={`rounded-full border px-2 py-0.5 text-[11px] transition-colors ${
                          moodIdx === idx
                            ? 'border-[#6d8fa3] bg-[#e9f1f5] font-semibold text-[#314c5c]'
                            : 'border-[#e0e5e8] bg-white text-[#75828a] hover:border-[#9eb6c4]'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                  <p key={moodIdx} className="mt-2 border-t border-dashed border-[#e2e7ea] pt-1.5 font-serif-cn text-[11px] leading-relaxed text-[#465761] motion-safe:animate-[pop-spring_.24s_ease-out]">
                    道荣：{moodResponses[moodIdx].reply}
                  </p>
                </div>
              </div>

              {/* 右侧主拍立得：鼠尾草绿衬纸 + 银色长尾夹 */}
              <div className="relative mx-auto w-[215px] sm:w-full max-w-[235px]">
                <div aria-hidden="true" className="absolute inset-0 -translate-x-2 -translate-y-1.5 -rotate-4 rounded-[4px] bg-[#cfe0d5] shadow-xs"/>
                <div aria-hidden="true" className="absolute top-6 -left-5 z-10 h-4 w-12 -rotate-35 bg-[#dce5ea]/90"/>
                <div aria-hidden="true" className="absolute -top-3.5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center">
                  <span className="h-3 w-4 rounded-t-full border-2 border-[#8c9ba6]"/>
                  <span className="h-2.5 w-7 rounded-xs bg-[linear-gradient(180deg,#c5cfd6,#8e9ba4)] shadow-xs"/>
                </div>

                <button
                  type="button"
                  onClick={() => view(mainPhoto)}
                  aria-label={`放大查看 ${photos[mainPhoto].label}`}
                  className="group relative z-10 block w-full rotate-2 rounded-[4px] border border-[#e3e5e0] bg-white p-2.5 pb-3 shadow-[0_8px_20px_#4b5c6622] transition-transform duration-300 hover:rotate-0"
                >
                  <span className="relative block aspect-[0.86] overflow-hidden rounded-[2px] bg-[#f2f4f5]">
                    <Portrait index={mainPhoto} className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" decorative/>
                    <span className="absolute right-1.5 bottom-1.5 grid size-7 place-items-center rounded-full bg-white/85 text-[#495760] opacity-0 shadow-xs transition-opacity group-hover:opacity-100">
                      <Ink name="expand" size={14}/>
                    </span>
                  </span>
                  <span className="mt-2 block text-center font-mono text-xs tracking-[.18em] text-[#6d7a82]">
                    KIM DOYOUNG
                  </span>
                </button>
              </div>
            </div>

            {/* 底部：雾蓝边框细心观察小票 + 右下角水印 */}
            <div className="relative z-10 mt-5 flex flex-wrap items-end justify-between gap-4">
              <div className="w-full max-w-[265px] -rotate-1 rounded-[4px] border-[4px] border-[#d7e5ee] bg-white p-3 shadow-[0_6px_16px_#4b616e1c]">
                <div className="border-b border-dashed border-[#d7dfe4] pb-1.5 text-center">
                  <div className="font-mono text-xs font-bold tracking-[.16em] text-[#2f3538]">OBSERVATION LOG</div>
                  <div className="font-mono text-[10px] tracking-widest text-[#7c8a92]">QUIET DETAILS · TAP TO CHECK</div>
                </div>
                <ul className="mt-2 space-y-1">
                  {notes.map(item => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => toggleNote(item.id)}
                        aria-pressed={item.checked}
                        className="flex w-full items-center justify-between gap-2 rounded px-1 py-0.5 text-left font-mono text-[11px] transition-colors hover:bg-[#f2f7fa]"
                      >
                        <span className="flex items-center gap-1.5">
                          <span className={`grid size-3.5 place-items-center rounded-[2px] border ${item.checked ? 'border-[#5a7d93] bg-[#5a7d93] text-white' : 'border-[#bcc9d1] bg-white text-transparent'}`}>
                            <Ink name="check" size={10}/>
                          </span>
                          <span className={item.checked ? 'text-[#89979e] line-through' : 'text-[#353d42]'}>{item.label}</span>
                        </span>
                        <span className="text-[10px] font-semibold text-[#667882]">{item.value}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 flex items-center justify-between border-t border-dashed border-[#d7dfe4] pt-1.5">
                  <div aria-hidden="true" className="flex h-3.5 items-stretch gap-[1.5px]">
                    {[2, 1, 2, 1, 3, 1, 1, 2, 1, 2, 3, 1, 2, 1].map((w, i) => (
                      <span key={i} className="bg-[#4b5861]" style={{ width: `${w}px` }}/>
                    ))}
                  </div>
                  <span className="font-mono text-[10px] text-[#7c8a92]">{checkedCount}/{notes.length} · TAP</span>
                </div>
              </div>

              <div className="hidden text-right sm:block">
                <div className="font-serif-cn text-3xl font-bold tracking-widest text-[#dce5ea]">多留意</div>
                <div className="font-mono text-[10px] tracking-[.22em] text-[#9aa8b0]">ALWAYS NOTICING</div>
              </div>
            </div>
          </section>

          {/* ==================== 右页：奶白条件卡 + 核心语录 + 观察备忘 + 4张拍立得 ==================== */}
          <section aria-label="右页：性格特质、语录与精选拍立得" className="relative flex min-h-[610px] flex-col justify-between overflow-hidden rounded-b-[20px] border-t border-dashed border-[#e1e5e6] bg-[linear-gradient(90deg,#ecefe9_0%,#fcfaf3_7%)] px-5 pt-5 pb-6 sm:px-8 sm:pt-6 md:rounded-t-none md:rounded-r-[20px] md:border-t-0">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-[32%] h-px bg-[#eae6dc]"/>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-[64%] h-px bg-[#eae6dc]"/>
            <div aria-hidden="true" className="pointer-events-none absolute top-[28%] right-2.5 font-mono text-[9px] tracking-widest text-[#a8b2b8] [writing-mode:vertical-rl]">1 / 3</div>
            <div aria-hidden="true" className="pointer-events-none absolute top-[60%] right-2.5 font-mono text-[9px] tracking-widest text-[#a8b2b8] [writing-mode:vertical-rl]">2 / 3</div>

            {/* 顶部栏 */}
            <div className="relative z-10 flex items-center justify-between font-mono text-[11px] tracking-[.22em] text-[#7a868d]">
              <span>MY OBSERVATION</span>
              <span>02 / 04</span>
            </div>

            {/* 姓名 + 特质标签 + 右上角小拍立得 */}
            <div className="relative z-10 mt-4 flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="font-mono text-xs text-[#849096]">김도영</div>
                <h2 className="mt-0.5 text-2xl font-bold tracking-tight text-[#282e32] sm:text-[26px] [font-family:var(--font-editorial)]">KIM DOYOUNG</h2>
                <div className="text-sm text-[#5f6b72]">金道荣</div>

                <div className="mt-4">
                  <div className="font-mono text-[10px] font-semibold tracking-[.2em] text-[#7a868d]">PERSONALITY</div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {traits.map(t => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => toggleTrait(t.id)}
                        aria-pressed={t.active}
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition-all ${t.color} ${t.active ? 'shadow-2xs' : 'opacity-55'}`}
                      >
                        <span className="grid size-3 place-items-center rounded-[2px] border border-current text-[9px]">
                          {t.active ? '✓' : ''}
                        </span>
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 右上角小拍立得 */}
              <div className="relative hidden w-[108px] shrink-0 sm:block">
                <div aria-hidden="true" className="absolute -top-2 left-1/2 z-10 h-3 w-12 -translate-x-1/2 -rotate-3 bg-[#d9e4ea]/90"/>
                <button
                  type="button"
                  onClick={() => setSidePhoto(stepPhoto(sidePhoto, 1))}
                  aria-label="切换右上角拍立得"
                  className="block w-full rotate-4 rounded-[3px] border border-[#e3e5e0] bg-white p-1.5 pb-2.5 shadow-[0_6px_14px_#4b5c6622] transition-transform hover:rotate-0"
                >
                  <span className="relative block aspect-square overflow-hidden bg-[#f2f4f5]">
                    <Portrait index={sidePhoto} className="h-full w-full object-cover object-top" decorative/>
                  </span>
                </button>
              </div>
            </div>

            {/* 核心语录白卡 */}
            <div className="relative z-10 mt-4">
              <button
                type="button"
                onClick={() => setQuoteIdx(i => (i + 1) % quotes.length)}
                className="group relative w-full rounded-[4px] border border-[#dce4e8] bg-[radial-gradient(circle_at_35%_55%,#f3f8fb_0%,#ffffff_70%)] p-4 text-left shadow-[0_4px_14px_#4b616e12] transition-all hover:border-[#9eb7c7]"
              >
                <span aria-hidden="true" className="font-serif text-2xl leading-none text-[#9ab4c4]">“</span>
                <p key={quoteIdx} className="mt-1 font-serif-cn text-[15px] leading-relaxed font-medium whitespace-pre-line text-[#374045] sm:text-base motion-safe:animate-[pop-spring_.28s_ease-out]">
                  {quotes[quoteIdx]}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] tracking-wider text-[#7d8d96] group-hover:text-[#456273]">
                  <Ink name="refresh" size={11}/> 点击切换语录 ({quoteIdx + 1}/{quotes.length})
                </span>
              </button>
            </div>

            {/* 暖黄/浅青 FIELD NOTES 备忘条 */}
            <div className="relative z-10 mt-3.5 rounded-[4px] bg-[#fae9a8] px-4 py-3 text-[#4d4129] shadow-[0_2px_8px_#a1833a18]">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold tracking-[.22em] text-[#7e6a3c]">FIELD NOTES</span>
                <button type="button" onClick={() => setNoteIdx(i => (i + 1) % fieldNotesList.length)} className="font-mono text-[10px] font-semibold text-[#7e6a3c] hover:underline">
                  SWITCH {noteIdx + 1}/{fieldNotesList.length}
                </button>
              </div>
              <div className="space-y-1 text-xs">
                {fieldNotesList[noteIdx].map(row => (
                  <div key={row.k} className="flex items-baseline gap-2">
                    <span className="shrink-0 text-[#6e5b35]">{row.k}</span>
                    <span className="flex-1 border-b border-dotted border-[#c4ae74]"/>
                    <span className="shrink-0 font-medium text-[#3b301c]">{row.v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4 张迷你拍立得横排 */}
            <div className="relative z-10 mt-4">
              <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="选择金道荣照片">
                {photos.map((item, idx) => (
                  <button
                    key={item.file}
                    type="button"
                    onClick={() => setMainPhoto(idx)}
                    aria-label={`切换主图：${item.label}`}
                    aria-pressed={mainPhoto === idx}
                    className={`group relative w-14 rounded-[3px] border bg-white p-1 pb-2 shadow-[0_4px_10px_#4b5c6622] transition-all hover:-translate-y-1 ${
                      mainPhoto === idx ? '-rotate-2 border-[#6a8ea3] ring-2 ring-[#a9c3d4]/60' : 'rotate-2 border-[#e3e5e0] opacity-85 hover:opacity-100'
                    }`}
                  >
                    <span className="block aspect-[0.85] overflow-hidden bg-[#f2f4f5]">
                      <Portrait index={idx} className="h-full w-full object-cover object-top" decorative/>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 底部英文手写条 + 虚线圆章 + 圆角页码 */}
            <div className="relative z-10 mt-4 flex items-end justify-between gap-3">
              <div className="flex-1 space-y-2">
                <div className="border border-[#e3e7e9] bg-[#f7f9fa] px-3 py-1.5 font-serif text-xs italic tracking-wide text-[#667680] [font-family:var(--font-editorial)]">
                  quiet care · gentle eyes · always noticing
                </div>
                <div aria-hidden="true" className="flex h-3 items-stretch gap-[3px] opacity-35">
                  {Array.from({ length: 24 }, (_, i) => (
                    <span key={i} className="w-px bg-[#586770]"/>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setStamped(s => !s)}
                  aria-pressed={stamped}
                  className={`grid size-12 place-items-center rounded-full border border-dashed font-mono text-[10px] leading-tight transition-all ${
                    stamped
                      ? '-rotate-12 border-[#5a7d93] bg-[#eef5f9] font-bold text-[#38586c] motion-safe:animate-[stamp-in_.32s_ease-out]'
                      : 'border-[#b8c6ce] bg-white/70 text-[#72828c] hover:border-[#5a7d93]'
                  }`}
                >
                  {stamped ? <>NOTICED<br/>100%</> : <>NO.<br/>02</>}
                </button>
                <span className="grid size-7 place-items-center rounded-full bg-[#5b7c91] font-mono text-[11px] font-bold text-white shadow-xs">
                  02
                </span>
              </div>
            </div>
          </section>

          {/* ==================== 中间银白金属圆扣活页环（7枚） ==================== */}
          <div aria-hidden="true" className="pointer-events-none absolute top-[7%] bottom-[7%] left-1/2 z-20 hidden w-[36px] -translate-x-1/2 flex-col justify-between md:flex">
            {Array.from({ length: 7 }, (_, index) => (
              <div key={index} className="relative mx-auto size-8 rounded-full border border-[#c9c7c3] bg-[radial-gradient(circle_at_35%_30%,#ffffff_0%,#e4e6ea_45%,#b4b8c0_100%)] shadow-[0_3px_6px_#4b5c6633,inset_0_1px_2px_#ffffff]">
                <span className="absolute inset-[7px] rounded-full bg-[radial-gradient(circle_at_60%_65%,#d7dade_0%,#f7f8fa_100%)] shadow-[inset_0_1px_2px_#8c9099]"/>
              </div>
            ))}
          </div>
        </div>

        {/* 底部翻页栏 */}
        <footer className="mt-5 flex items-center justify-center gap-4 text-sm text-[#66747d]">
          <button
            type="button"
            onClick={() => onChapter(0)}
            className="grid size-9 place-items-center rounded-full border border-[#d6dfe4] bg-white/90 text-[#495760] shadow-2xs transition-colors hover:border-[#5b7c91]"
            aria-label="上一位：渡边温斗"
          >
            <Ink name="left" size={16}/>
          </button>
          <span className="font-mono text-xs tracking-[.22em] text-[#66747d]">03–04 / 08</span>
          <button
            type="button"
            onClick={() => onChapter(2)}
            className="grid size-9 place-items-center rounded-full border border-[#d6dfe4] bg-white/90 text-[#495760] shadow-2xs transition-colors hover:border-[#5b7c91]"
            aria-label="下一位"
          >
            <Ink name="right" size={16}/>
          </button>
        </footer>
      </div>
    </main>

    {/* 大图预览弹窗 */}
    <dialog
      ref={dialog}
      aria-label="金道荣照片预览"
      onClose={() => opener.current?.focus()}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          setZoom(stepPhoto(zoom, event.key === 'ArrowLeft' ? -1 : 1))
        }
      }}
      className="m-auto w-[min(92%,460px)] max-w-none overflow-visible rounded-2xl border border-[#dce4e8] bg-[#fcfaf3] p-3.5 text-[#2f3538] shadow-2xl backdrop:bg-[#232b3088]"
    >
      <div className="flex items-center justify-between gap-2 pb-2.5 pl-1">
        <span className="font-mono text-xs font-bold tracking-[.15em] text-[#526570]">DOYOUNG · {photos[zoom].tag}</span>
        <button type="button" autoFocus aria-label="关闭照片预览" onClick={() => dialog.current?.close()} className="grid size-8 place-items-center rounded-full border border-[#d6dfe4] bg-white hover:border-[#5b7c91]">
          <Ink name="close" size={15}/>
        </button>
      </div>
      <div className="relative grid h-[min(62vh,460px)] place-items-center overflow-hidden rounded-lg border border-[#e3e7e9] bg-[#eef2f4]">
        <Portrait key={zoom} index={zoom} className="h-full max-h-[min(62vh,460px)] w-full object-contain motion-safe:animate-[photo-in_.28s_ease-out]"/>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <button type="button" onClick={() => setZoom(stepPhoto(zoom, -1))} aria-label="预览上一张" className="grid size-9 place-items-center rounded-full border border-[#d6dfe4] bg-white hover:border-[#5b7c91]"><Ink name="left" size={16}/></button>
        <span className="font-mono text-xs text-[#526570]" aria-live="polite">{pad2(zoom + 1)} / 04 · {photos[zoom].label}</span>
        <button type="button" onClick={() => setZoom(stepPhoto(zoom, 1))} aria-label="预览下一张" className="grid size-9 place-items-center rounded-full border border-[#d6dfe4] bg-white hover:border-[#5b7c91]"><Ink name="right" size={16}/></button>
      </div>
    </dialog>
  </div>
}
