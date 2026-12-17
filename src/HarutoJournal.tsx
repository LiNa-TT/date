import { useRef, useState } from 'react'
import type { ReactNode } from 'react'

const photos = [
  { file: 5, label: '牛仔外套 · 侧颜', tag: 'NO.01', position: '50% 15%' },
  { file: 2, label: '波点卫衣 · 比耶', tag: 'NO.02', position: '50% 12%' },
  { file: 1, label: '午后白衣 · 冰饮', tag: 'NO.03', position: '50% 18%' },
  { file: 3, label: '星芒比心 · 白T', tag: 'NO.04', position: '50% 12%' },
  { file: 4, label: '眼镜自拍 · 波点', tag: 'NO.05', position: '50% 8%' },
]

const quotes = [
  '“不是说喜欢高个子吗？\n站过来一点，看看我是不是刚好符合你的标准。”',
  '“不用踮脚，低头看你的时候，\n距离刚刚好。”',
  '“标准是你定的，\n不过我可以主动往你那边再靠近一点。”',
]

const receiptItems = [
  { id: 'height', label: 'HEIGHT / 个子高', value: '183cm+', checked: true },
  { id: 'closer', label: 'STEP CLOSER / 站近一点', value: '0.2m', checked: true },
  { id: 'drink', label: 'ICED LATTE / 冰拿铁', value: '¥28', checked: false },
  { id: 'walk', label: 'NIGHT WALK / 并肩散步', value: '21:30', checked: false },
]

const initialConditions = [
  { id: 'tall', label: '个子高', color: 'border-[#9ab0c9] text-[#456382] bg-[#f4f8fc]', active: true },
  { id: 'shoulder', label: '宽肩长腿', color: 'border-[#dca7b7] text-[#8a4b5f] bg-[#fdf5f7]', active: true },
  { id: 'closer', label: '站过来一点', color: 'border-[#d6be8a] text-[#7a602e] bg-[#fdfaf0]', active: false },
]

const fieldNotesList = [
  [
    { k: '会做的', v: '放慢脚步等你跟上' },
    { k: '不会做的', v: '让你一个人踮脚' },
    { k: '约会提议', v: '傍晚并肩散步、站近一点' },
  ],
  [
    { k: '会做的', v: '把高处的东西顺手拿给你' },
    { k: '不会做的', v: '让你在人海里找不到我' },
    { k: '约会提议', v: '一起喝冰饮、拍双人拍立得' },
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
  spark: <path d="M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z"/>,
}

function Ink({ name, size = 18, className }: { name: string; size?: number; className?: string }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className}>{icons[name]}</svg>
}

function Portrait({ index, className = '', decorative = false }: { index: number; className?: string; decorative?: boolean }) {
  const photo = photos[index]
  const [failed, setFailed] = useState(false)
  return failed
    ? <span aria-hidden={decorative} className={`grid place-items-center bg-[#eee9e1] p-2 text-center text-xs text-[#7c7366] ${className}`}>照片暂不可用</span>
    : <img className={className} style={{ objectPosition: photo.position }} src={`${import.meta.env.BASE_URL}haruto/${photo.file}.png`} alt={decorative ? '' : `渡边温斗 · ${photo.label}`} onError={() => setFailed(true)} draggable={false}/>
}

const pad2 = (n: number) => String(n).padStart(2, '0')

export default function HarutoJournal({ onChapter, chapters }: { onChapter: (index: number) => void; chapters: string[] }) {
  const [mainPhoto, setMainPhoto] = useState(0)
  const [sidePhoto, setSidePhoto] = useState(1)
  const [quoteIdx, setQuoteIdx] = useState(0)
  const [noteIdx, setNoteIdx] = useState(0)
  const [distance, setDistance] = useState(1.1) // 1.5m -> 0.1m
  const [receipt, setReceipt] = useState(receiptItems)
  const [conditions, setConditions] = useState(initialConditions)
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

  function toggleReceipt(id: string) {
    setReceipt(prev => prev.map(item => item.id === id ? { ...item, checked: !item.checked } : item))
  }

  function toggleCondition(id: string) {
    setConditions(prev => prev.map(c => c.id === id ? { ...c, active: !c.active } : c))
  }

  const checkedCount = receipt.filter(r => r.checked).length
  const heroScale = 1 + ((1.5 - distance) / 1.4) * 0.12

  return <div className="min-h-screen bg-[linear-gradient(135deg,#f8f4f1_0%,#efe2e6_52%,#e7d4dc_100%)] text-[#3a332d]">
    {/* 顶部手账切换导航 */}
    <header className="border-b border-[#e5d9d3] bg-[#fcfaf7]/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1376px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2.5 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-[12px] border border-[#dfd2c3] bg-[#f7efe4] text-[#8d6e47] shadow-xs"><Ink name="book" size={20}/></span>
          <div>
            <div className="text-xl leading-none font-bold tracking-[-.025em] [font-family:var(--font-editorial)]">The Journal Club</div>
            <div className="mt-1 font-mono text-xs tracking-[.16em] text-[#8c7e6e]">FOUR KEEPERS · LOVE OPTIONS</div>
          </div>
        </div>
        <nav aria-label="切换人物手账" className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {chapters.map((name, index) => (
            <button
              key={name}
              id={index === 0 ? 'haruto-chapter' : undefined}
              type="button"
              aria-current={index === 0 ? 'page' : undefined}
              onClick={() => onChapter(index)}
              className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border px-3 text-sm transition-all sm:px-3.5 ${
                index === 0
                  ? 'border-[#c5aa82] bg-[#f8efe1] font-semibold text-[#6e522e] shadow-xs'
                  : 'border-[#e6ddd5] bg-white/80 text-[#72675d] hover:border-[#c5aa82] hover:text-[#453a30]'
              }`}
            >
              <span className="font-mono text-xs opacity-75">{pad2(index + 1)}</span>
              {name}
            </button>
          ))}
        </nav>
      </div>
    </header>

    {/* 柔光波点桌面 */}
    <main className="min-h-[calc(100vh-61px)] bg-[radial-gradient(#ffffff90_1.3px,transparent_1.3px)] [background-size:20px_20px] px-3 py-6 sm:px-8 sm:py-9">
      <div className="mx-auto max-w-[1180px]">

        {/* 展开的奶白左右双页手账本 */}
        <div className="relative isolate grid rounded-[20px] border border-[#e6ded3] bg-[#fcfaf3] shadow-[0_14px_38px_-12px_#785e6438,0_2px_6px_#785e6418] md:grid-cols-2">

          {/* ==================== 左页：奶白杂志画报 + 拍立得 + 粉边小票 ==================== */}
          <section aria-label="左页：人物画报与小票" className="relative flex min-h-[610px] flex-col justify-between overflow-hidden rounded-t-[20px] bg-[linear-gradient(90deg,#fcfaf3_0%,#fcfaf3_92%,#efe9dd_100%)] px-5 pt-5 pb-6 sm:px-8 sm:pt-6 md:rounded-t-none md:rounded-l-[20px]">
            {/* 纸面细横线分隔 */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-[32%] h-px bg-[#ece5d8]"/>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-[64%] h-px bg-[#ece5d8]"/>
            {/* 右上角大号镂空水印 01 */}
            <div aria-hidden="true" className="pointer-events-none absolute top-3 right-8 select-none font-serif text-[118px] leading-none font-bold text-[#eee6d8]/80 [font-family:var(--font-editorial)]">01</div>
            <span aria-hidden="true" className="pointer-events-none absolute top-11 right-10 text-xl text-[#b6935c]">★</span>

            {/* 顶部栏 */}
            <div className="relative z-10 flex items-center justify-between font-mono text-[11px] tracking-[.22em] text-[#8d7d6b]">
              <span>LOVE OPTIONS</span>
              <span>NO.01 / 04</span>
            </div>

            {/* 人物名头 + 主拍立得 */}
            <div className="relative z-10 mt-4 grid grid-cols-1 gap-4 sm:grid-cols-[0.95fr_1.05fr] sm:items-center">
              {/* 左侧排版名头 */}
              <div className="space-y-2.5">
                <div className="font-mono text-xs tracking-[.15em] text-[#9b8c7b]">와타나베 하루토</div>
                <h1 className="text-[36px] leading-[.94] font-bold tracking-[-.02em] text-[#2c2622] sm:text-[42px] [font-family:var(--font-editorial)]">
                  WATA<br/>NABE<br/>HARUTO
                </h1>
                <div>
                  <div className="font-serif-cn text-lg font-bold tracking-widest text-[#564c43]">渡边温斗</div>
                  <svg aria-hidden="true" viewBox="0 0 120 10" className="mt-0.5 h-2.5 w-28 text-[#c9b492]"><path d="M2 6q15-6 30 0t30 0 30 0 26 0" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                </div>
                <p className="inline-block rounded bg-[#f4efe6] px-2 py-0.5 text-xs tracking-wide text-[#766859]">
                  个子高 · 183cm+ · 温柔靠近
                </p>

                {/* 轻盈的“站过来一点”距离滑块 */}
                <div className="mt-2 rounded-xl border border-[#e6ddd0] bg-white/80 p-2.5 shadow-2xs">
                  <div className="flex items-center justify-between text-[11px] font-medium text-[#6c5f52]">
                    <span>站过来一点</span>
                    <span className="font-mono font-bold text-[#8c6b43]">{distance.toFixed(1)}m</span>
                  </div>
                  <input
                    type="range"
                    aria-label="站过来一点距离滑块"
                    min={0.1}
                    max={1.5}
                    step={0.1}
                    value={distance}
                    onChange={e => setDistance(Number(e.target.value))}
                    className="mt-1.5 h-1.5 w-full cursor-pointer accent-[#b38e5d]"
                  />
                  <div className="mt-1 flex items-center justify-between text-[10px] text-[#948678]">
                    <span>{distance <= 0.3 ? '已站到身边 · 刚刚好' : '拖动拉近距离'}</span>
                    <button type="button" onClick={() => setDistance(d => d <= 0.2 ? 1.1 : 0.1)} className="font-semibold text-[#8c6b43] hover:underline">
                      {distance <= 0.2 ? '退后' : '一键靠近'}
                    </button>
                  </div>
                </div>
              </div>

              {/* 右侧主拍立得：蓝灰衬纸 + 金色长尾夹 + 胶带 */}
              <div className="relative mx-auto w-[215px] sm:w-full max-w-[235px]">
                {/* 浅蓝衬纸 */}
                <div aria-hidden="true" className="absolute inset-0 -translate-x-2 -translate-y-1.5 -rotate-4 rounded-[4px] bg-[#c8dcef] shadow-xs"/>
                {/* 牛皮胶带 */}
                <div aria-hidden="true" className="absolute top-6 -left-5 z-10 h-4 w-12 -rotate-35 bg-[#e3d3bc]/90"/>
                {/* 金色长尾夹 */}
                <div aria-hidden="true" className="absolute -top-3.5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center">
                  <span className="h-3 w-4 rounded-t-full border-2 border-[#b49456]"/>
                  <span className="h-2.5 w-7 rounded-xs bg-[linear-gradient(180deg,#d8bc7d,#a78648)] shadow-xs"/>
                </div>

                <button
                  type="button"
                  onClick={() => view(mainPhoto)}
                  aria-label={`放大查看 ${photos[mainPhoto].label}`}
                  className="group relative z-10 block w-full rotate-2 rounded-[4px] border border-[#e7dfd4] bg-white p-2.5 pb-3 shadow-[0_8px_20px_#62524322] transition-transform duration-300 hover:rotate-0"
                >
                  <span className="relative block aspect-[0.86] overflow-hidden rounded-[2px] bg-[#f4f1ea]">
                    <span className="block h-full w-full transition-transform duration-300 ease-out" style={{ transform: `scale(${heroScale})` }}>
                      <Portrait index={mainPhoto} className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" decorative/>
                    </span>
                    <span className="absolute right-1.5 bottom-1.5 grid size-7 place-items-center rounded-full bg-white/85 text-[#5e5246] opacity-0 shadow-xs transition-opacity group-hover:opacity-100">
                      <Ink name="expand" size={14}/>
                    </span>
                  </span>
                  <span className="mt-2 block text-center font-mono text-xs tracking-[.18em] text-[#7a6d60]">
                    WATANABE HARUTO
                  </span>
                </button>
              </div>
            </div>

            {/* 底部：粉白边框复古小票 + 右下角高度水印 */}
            <div className="relative z-10 mt-5 flex flex-wrap items-end justify-between gap-4">
              <div className="w-full max-w-[260px] -rotate-1 rounded-[4px] border-[4px] border-[#f4d7df] bg-white p-3 shadow-[0_6px_16px_#785e641f]">
                <div className="border-b border-dashed border-[#dfd6cc] pb-1.5 text-center">
                  <div className="font-mono text-xs font-bold tracking-[.16em] text-[#3a332d]">HARUTO ARCHIVE</div>
                  <div className="font-mono text-[10px] tracking-widest text-[#948679]">HEIGHT STANDARD · TAP TO CHECK</div>
                </div>
                <ul className="mt-2 space-y-1">
                  {receipt.map(item => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => toggleReceipt(item.id)}
                        aria-pressed={item.checked}
                        className="flex w-full items-center justify-between gap-2 rounded px-1 py-0.5 text-left font-mono text-[11px] transition-colors hover:bg-[#fdf5f7]"
                      >
                        <span className="flex items-center gap-1.5">
                          <span className={`grid size-3.5 place-items-center rounded-[2px] border ${item.checked ? 'border-[#b96d81] bg-[#b96d81] text-white' : 'border-[#cbbcb8] bg-white text-transparent'}`}>
                            <Ink name="check" size={10}/>
                          </span>
                          <span className={item.checked ? 'text-[#9e8e88] line-through' : 'text-[#423933]'}>{item.label}</span>
                        </span>
                        <span className="text-[10px] font-semibold text-[#7d6f62]">{item.value}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 flex items-center justify-between border-t border-dashed border-[#dfd6cc] pt-1.5">
                  <div aria-hidden="true" className="flex h-3.5 items-stretch gap-[1.5px]">
                    {[2, 1, 2, 1, 3, 1, 1, 2, 1, 2, 3, 1, 2, 1].map((w, i) => (
                      <span key={i} className="bg-[#524840]" style={{ width: `${w}px` }}/>
                    ))}
                  </div>
                  <span className="font-mono text-[10px] text-[#9b8984]">{checkedCount}/{receipt.length} · TAP</span>
                </div>
              </div>

              <div className="hidden text-right sm:block">
                <div className="font-serif-cn text-3xl font-bold tracking-widest text-[#e5dccd]">高个子</div>
                <div className="font-mono text-[10px] tracking-[.22em] text-[#b4a696]">183CM+ STANDARD</div>
              </div>
            </div>
          </section>

          {/* ==================== 右页：奶白条件卡 + 语录框 + 暖黄 FIELD NOTES + 5张小拍立得 ==================== */}
          <section aria-label="右页：恋爱条件、语录与精选拍立得" className="relative flex min-h-[610px] flex-col justify-between overflow-hidden rounded-b-[20px] border-t border-dashed border-[#e8dfd1] bg-[linear-gradient(90deg,#efe8dc_0%,#fcfaf3_7%)] px-5 pt-5 pb-6 sm:px-8 sm:pt-6 md:rounded-t-none md:rounded-r-[20px] md:border-t-0">
            {/* 纸面细横线分隔 */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-[32%] h-px bg-[#ece5d8]"/>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-[64%] h-px bg-[#ece5d8]"/>
            {/* 边缘页段小字 */}
            <div aria-hidden="true" className="pointer-events-none absolute top-[28%] right-2.5 font-mono text-[9px] tracking-widest text-[#b5a998] [writing-mode:vertical-rl]">1 / 3</div>
            <div aria-hidden="true" className="pointer-events-none absolute top-[60%] right-2.5 font-mono text-[9px] tracking-widest text-[#b5a998] [writing-mode:vertical-rl]">2 / 3</div>

            {/* 顶部栏 */}
            <div className="relative z-10 flex items-center justify-between font-mono text-[11px] tracking-[.22em] text-[#8d7d6b]">
              <span>MY CONDITION</span>
              <span>01 / 04</span>
            </div>

            {/* 姓名 + 条件标签 + 右上角倾斜小拍立得 */}
            <div className="relative z-10 mt-4 flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="font-mono text-xs text-[#9c8d7d]">와타나베 하루토</div>
                <h2 className="mt-0.5 text-2xl font-bold tracking-tight text-[#2f2823] sm:text-[26px] [font-family:var(--font-editorial)]">WATANABE HARUTO</h2>
                <div className="text-sm text-[#76685a]">渡边温斗</div>

                <div className="mt-4">
                  <div className="font-mono text-[10px] font-semibold tracking-[.2em] text-[#8c7c6b]">LOVE CONDITION</div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {conditions.map(c => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => toggleCondition(c.id)}
                        aria-pressed={c.active}
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition-all ${c.color} ${c.active ? 'shadow-2xs' : 'opacity-55'}`}
                      >
                        <span className="grid size-3 place-items-center rounded-[2px] border border-current text-[9px]">
                          {c.active ? '✓' : ''}
                        </span>
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 右上角小拍立得 */}
              <div className="relative hidden w-[108px] shrink-0 sm:block">
                <div aria-hidden="true" className="absolute -top-2 left-1/2 z-10 h-3 w-12 -translate-x-1/2 -rotate-3 bg-[#e4d4be]/90"/>
                <button
                  type="button"
                  onClick={() => setSidePhoto(stepPhoto(sidePhoto, 1))}
                  aria-label="切换右上角拍立得"
                  className="block w-full rotate-4 rounded-[3px] border border-[#e6ddd1] bg-white p-1.5 pb-2.5 shadow-[0_6px_14px_#62524322] transition-transform hover:rotate-0"
                >
                  <span className="relative block aspect-square overflow-hidden bg-[#f4f1ea]">
                    <Portrait index={sidePhoto} className="h-full w-full object-cover object-top" decorative/>
                  </span>
                </button>
              </div>
            </div>

            {/* 语录白卡（浅暖金边框 + 点击换句） */}
            <div className="relative z-10 mt-4">
              <button
                type="button"
                onClick={() => setQuoteIdx(i => (i + 1) % quotes.length)}
                className="group relative w-full rounded-[4px] border border-[#e6dccb] bg-[radial-gradient(circle_at_35%_55%,#fff9e6_0%,#ffffff_70%)] p-4 text-left shadow-[0_4px_14px_#785e4612] transition-all hover:border-[#cbb692]"
              >
                <span aria-hidden="true" className="font-serif text-2xl leading-none text-[#d3b685]">“</span>
                <p key={quoteIdx} className="mt-1 font-serif-cn text-[15px] leading-relaxed font-medium whitespace-pre-line text-[#443b34] sm:text-base motion-safe:animate-[pop-spring_.28s_ease-out]">
                  {quotes[quoteIdx]}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] tracking-wider text-[#9c8972] group-hover:text-[#735c3d]">
                  <Ink name="refresh" size={11}/> 点击切换语录 ({quoteIdx + 1}/{quotes.length})
                </span>
              </button>
            </div>

            {/* 暖黄 FIELD NOTES 横条 */}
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

            {/* 5 张迷你拍立得横排（点击切换左页主图） */}
            <div className="relative z-10 mt-4">
              <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="选择渡边温斗照片">
                {photos.map((item, idx) => (
                  <button
                    key={item.file}
                    type="button"
                    onClick={() => setMainPhoto(idx)}
                    aria-label={`切换主图：${item.label}`}
                    aria-pressed={mainPhoto === idx}
                    className={`group relative w-14 rounded-[3px] border bg-white p-1 pb-2 shadow-[0_4px_10px_#62524322] transition-all hover:-translate-y-1 ${
                      mainPhoto === idx ? '-rotate-2 border-[#b59257] ring-2 ring-[#d8be90]/60' : 'rotate-2 border-[#e6ddd1] opacity-85 hover:opacity-100'
                    }`}
                  >
                    <span className="block aspect-[0.85] overflow-hidden bg-[#f4f1ea]">
                      <Portrait index={idx} className="h-full w-full object-cover object-top" decorative/>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 底部英文手写条 + 虚线圆章 + 圆角页码 */}
            <div className="relative z-10 mt-4 flex items-end justify-between gap-3">
              <div className="flex-1 space-y-2">
                <div className="border border-[#ece3d5] bg-[#faf7f0] px-3 py-1.5 font-serif text-xs italic tracking-wide text-[#7c6e5f] [font-family:var(--font-editorial)]">
                  tall · gentle · right beside you
                </div>
                <div aria-hidden="true" className="flex h-3 items-stretch gap-[3px] opacity-35">
                  {Array.from({ length: 24 }, (_, i) => (
                    <span key={i} className="w-px bg-[#6e6050]"/>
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
                      ? '-rotate-12 border-[#b96d81] bg-[#fdf2f5] font-bold text-[#9c485f] motion-safe:animate-[stamp-in_.32s_ease-out]'
                      : 'border-[#c8b9a3] bg-white/70 text-[#8c7c6b] hover:border-[#8c6b43]'
                  }`}
                >
                  {stamped ? <>FIT<br/>100%</> : <>NO.<br/>01</>}
                </button>
                <span className="grid size-7 place-items-center rounded-full bg-[#9a7b4c] font-mono text-[11px] font-bold text-white shadow-xs">
                  01
                </span>
              </div>
            </div>
          </section>

          {/* ==================== 中间银白金属圆扣活页环（7枚，参考图风格） ==================== */}
          <div aria-hidden="true" className="pointer-events-none absolute top-[7%] bottom-[7%] left-1/2 z-20 hidden w-[36px] -translate-x-1/2 flex-col justify-between md:flex">
            {Array.from({ length: 7 }, (_, index) => (
              <div key={index} className="relative mx-auto size-8 rounded-full border border-[#c9c7c3] bg-[radial-gradient(circle_at_35%_30%,#ffffff_0%,#e4e6ea_45%,#b4b8c0_100%)] shadow-[0_3px_6px_#5e534b38,inset_0_1px_2px_#ffffff]">
                <span className="absolute inset-[7px] rounded-full bg-[radial-gradient(circle_at_60%_65%,#d7dade_0%,#f7f8fa_100%)] shadow-[inset_0_1px_2px_#8c9099]"/>
              </div>
            ))}
          </div>
        </div>

        {/* 底部翻页栏（参考图底部分页样式） */}
        <footer className="mt-5 flex items-center justify-center gap-4 text-sm text-[#74665b]">
          <button
            type="button"
            disabled
            className="grid size-9 place-items-center rounded-full border border-[#e3d7ce] bg-white/70 text-[#b4a79c] disabled:cursor-not-allowed"
            aria-label="上一位"
          >
            <Ink name="left" size={16}/>
          </button>
          <span className="font-mono text-xs tracking-[.22em] text-[#7a6b62]">01–02 / 08</span>
          <button
            type="button"
            onClick={() => onChapter(1)}
            className="grid size-9 place-items-center rounded-full border border-[#dfd2c6] bg-white/90 text-[#5c4f44] shadow-2xs transition-colors hover:border-[#9a7b4c]"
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
      aria-label="渡边温斗照片预览"
      onClose={() => opener.current?.focus()}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          setZoom(stepPhoto(zoom, event.key === 'ArrowLeft' ? -1 : 1))
        }
      }}
      className="m-auto w-[min(92%,460px)] max-w-none overflow-visible rounded-2xl border border-[#e4dbd0] bg-[#fcfaf3] p-3.5 text-[#3a332d] shadow-2xl backdrop:bg-[#2b232088]"
    >
      <div className="flex items-center justify-between gap-2 pb-2.5 pl-1">
        <span className="font-mono text-xs font-bold tracking-[.15em] text-[#6d5d4e]">HARUTO · {photos[zoom].tag}</span>
        <button type="button" autoFocus aria-label="关闭照片预览" onClick={() => dialog.current?.close()} className="grid size-8 place-items-center rounded-full border border-[#dfd6c9] bg-white hover:border-[#9a7b4c]">
          <Ink name="close" size={15}/>
        </button>
      </div>
      <div className="relative grid h-[min(62vh,460px)] place-items-center overflow-hidden rounded-lg border border-[#ece4d8] bg-[#f4efe6]">
        <Portrait key={zoom} index={zoom} className="h-full max-h-[min(62vh,460px)] w-full object-contain motion-safe:animate-[photo-in_.28s_ease-out]"/>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <button type="button" onClick={() => setZoom(stepPhoto(zoom, -1))} aria-label="预览上一张" className="grid size-9 place-items-center rounded-full border border-[#dfd6c9] bg-white hover:border-[#9a7b4c]"><Ink name="left" size={16}/></button>
        <span className="font-mono text-xs text-[#6d5d4e]" aria-live="polite">{pad2(zoom + 1)} / 05 · {photos[zoom].label}</span>
        <button type="button" onClick={() => setZoom(stepPhoto(zoom, 1))} aria-label="预览下一张" className="grid size-9 place-items-center rounded-full border border-[#dfd6c9] bg-white hover:border-[#9a7b4c]"><Ink name="right" size={16}/></button>
      </div>
    </dialog>
  </div>
}
