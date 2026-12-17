import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

const photos = [
  { file: 5, label: '牛仔外套 · 侧颜', tag: 'NO.05 / DENIM', position: '50% 15%' },
  { file: 2, label: '波点卫衣 · 对镜比耶', tag: 'NO.02 / MIRROR', position: '50% 12%' },
  { file: 1, label: '午后白衣 · 冰饮', tag: 'NO.01 / CAFE', position: '50% 18%' },
  { file: 3, label: '星芒比心 · 白T', tag: 'NO.03 / STAR', position: '50% 12%' },
  { file: 4, label: '眼镜自拍 · 墨绿波点', tag: 'NO.04 / SELFIE', position: '50% 8%' },
]

const quotes = [
  {
    cn: '不是说喜欢高个子吗？站过来一点，看看我是不是刚好符合你的标准。',
    en: 'Not into tall guys? Step a little closer — see if I fit your standard.',
  },
  {
    cn: '不用踮脚，低头看你的时候，距离刚刚好。',
    en: 'No need to stand on tiptoe. When I look down at you, the distance is just right.',
  },
  {
    cn: '标准是你定的，不过我可以主动往你那边再靠近一点。',
    en: 'You set the standard, though I don’t mind stepping a bit closer.',
  },
]

const initialChecks = [
  { id: 'tall', item: 'HEIGHT / 个子高', note: '183cm+', done: true },
  { id: 'closer', item: 'DISTANCE / 站近一点', note: '0.2m', done: false },
  { id: 'coffee', item: 'ICED AMERICANO / 冰美式', note: '¥28', done: true },
  { id: 'walk', item: 'WALK HOME / 散步回家', note: '23:14', done: false },
]

const calls = [
  { time: '23:10', label: 'HARUTO (3)', msg: '“下楼了吗？我在路灯这边等你。”' },
  { time: '23:12', label: 'HARUTO (7)', msg: '“风有点凉，把外套留给你穿。”' },
  { time: '23:14', label: 'HARUTO (13)', msg: '“接一下吧，再不下来我就要数到三了。”' },
]

const icons: Record<string, ReactNode> = {
  book: <><path d="M12 6v14m0-14C9 3 5 3 2 4v14c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2Z"/><path d="M5 8h3m8 0h3"/></>,
  left: <path d="m14 6-6 6 6 6"/>,
  right: <path d="m10 6 6 6-6 6"/>,
  expand: <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>,
  close: <path d="m6 6 12 12M6 18 18 6"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z"/>,
  filter: <><circle cx="12" cy="12" r="9"/><path d="M12 3v18M12 8l6.5-3.5M12 13l7.5-4M12 18l5.5-3"/></>,
  ruler: <><path d="M3 7h18v10H3z"/><path d="M7 7v4m4-4v3m4-3v4m4-4v3"/></>,
  stamp: <><path d="M5 20h14M7 16h10l-1-4H8l-1 4Z"/><path d="M10 12V7a2 2 0 1 1 4 0v5"/></>,
  refresh: <><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></>,
}

function Ink({ name, size = 18, className }: { name: string; size?: number; className?: string }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className}>{icons[name]}</svg>
}

function Star({ className }: { className: string }) {
  return <svg aria-hidden="true" viewBox="0 0 38 38" className={`pointer-events-none ${className}`} fill="none"><path d="M19 2c-.5 10-5.2 15.5-17 17 11.8 1.5 16.5 7 17 17 .5-10 5.2-15.5 17-17C24.2 17.5 19.5 12 19 2Z" fill="currentColor"/></svg>
}

function Portrait({ index, className = '', decorative = false, mono = false }: { index: number; className?: string; decorative?: boolean; mono?: boolean }) {
  const photo = photos[index]
  const [failed, setFailed] = useState(false)
  return failed
    ? <span aria-hidden={decorative} className={`grid place-items-center bg-[#2c2d33] p-2 text-center text-xs text-[#c7c5cc] ${className}`}>照片暂不可用</span>
    : <img className={`${className} ${mono ? 'grayscale contrast-125' : ''}`} style={{ objectPosition: photo.position }} src={`${import.meta.env.BASE_URL}haruto/${photo.file}.png`} alt={decorative ? '' : `渡边温斗 · ${photo.label}`} onError={() => setFailed(true)} draggable={false}/>
}

const pageNumber = (n: number) => String(n).padStart(2, '0')

export default function HarutoJournal({ onChapter, chapters }: { onChapter: (index: number) => void; chapters: string[] }) {
  // 左页状态
  const [heroIndex, setHeroIndex] = useState(0)
  const [mono, setMono] = useState(false)
  const [distance, setDistance] = useState(1.2) // 1.5m -> 0.1m
  const [quoteIndex, setQuoteIndex] = useState(0)

  // 右页状态
  const [polaroidIndex, setPolaroidIndex] = useState(1)
  const [checks, setChecks] = useState(initialChecks)
  const [approved, setApproved] = useState(false)
  const [answeredCall, setAnsweredCall] = useState<number | null>(2)
  const [scanStep, setScanStep] = useState(10) // 0..10
  const [scanning, setScanning] = useState(false)

  // 大图弹窗
  const [zoom, setZoom] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement | null>(null)

  const stepPhoto = (idx: number, delta: number) => (idx + delta + photos.length) % photos.length

  useEffect(() => {
    if (!scanning) return
    if (scanStep >= 10) {
      setScanning(false)
      return
    }
    const timer = window.setTimeout(() => setScanStep(s => s + 1), 90)
    return () => window.clearTimeout(timer)
  }, [scanning, scanStep])

  function rerunScan() {
    setScanStep(1)
    setScanning(true)
  }

  function view(index: number) {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setZoom(index)
    dialog.current?.showModal()
  }

  function toggleCheck(id: string) {
    setChecks(prev => prev.map(item => item.id === id ? { ...item, done: !item.done } : item))
  }

  const doneCount = checks.filter(c => c.done).length
  const closenessRatio = Math.round(((1.5 - distance) / 1.4) * 100)
  const matchScore = Math.min(100, Math.round(72 + (doneCount / checks.length) * 14 + closenessRatio * 0.14))
  const heroScale = 1 + ((1.5 - distance) / 1.4) * 0.13
  const currentQuote = quotes[quoteIndex]

  return <div className="min-h-screen bg-[#eceae6] text-[#1f1f24]">
    {/* 顶部手账切换导航 */}
    <header className="border-b border-[#d5d2cc] bg-[#f7f5f2]">
      <div className="mx-auto flex max-w-[1376px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2.5 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="grid size-10 rotate-[-4deg] place-items-center rounded-[10px] border border-[#19191d] bg-[#1e1e23] text-[#f3f1ed] shadow-[2px_2px_0_#9a968e]"><Ink name="book" size={20}/></span>
          <div>
            <div className="text-xl leading-none font-bold tracking-[-.035em] [font-family:var(--font-editorial)]">The Journal Club</div>
            <div className="mt-1 font-mono text-xs tracking-[.16em] text-[#66635e]">04 KEEPERS · COLLAGE ARCHIVE</div>
          </div>
        </div>
        <nav aria-label="切换人物手账" className="flex flex-wrap items-center gap-1 sm:gap-2">
          {chapters.map((name, index) => (
            <button
              key={name}
              id={index === 0 ? 'haruto-chapter' : undefined}
              type="button"
              aria-current={index === 0 ? 'page' : undefined}
              onClick={() => onChapter(index)}
              className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border px-3 text-sm transition-colors sm:px-3.5 ${
                index === 0
                  ? 'border-[#1f1f24] bg-[#1f1f24] font-semibold text-[#f7f5f2]'
                  : 'border-[#d8d4cd] bg-white/70 text-[#55524d] hover:border-[#1f1f24] hover:text-[#1f1f24]'
              }`}
            >
              <span className="font-mono text-xs opacity-75">{pageNumber(index + 1)}</span>
              {name}
            </button>
          ))}
        </nav>
      </div>
    </header>

    {/* 桌面波点纸背景 */}
    <main className="min-h-[calc(100vh-61px)] bg-[radial-gradient(#2c2b3036_1.15px,transparent_1.15px)] [background-size:18px_18px] px-3 py-6 sm:px-8 sm:py-8">
      <div className="mx-auto max-w-[1160px]">
        {/* 标题栏 */}
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-1.5 inline-flex items-center gap-2 bg-[#eceae6] pr-2 font-mono text-xs font-semibold tracking-[.2em] text-[#524f49]">
              <span className="h-px w-6 bg-[#1f1f24]"/> VOL. 01 · WATANABE HARUTO
            </div>
            <h1 className="text-[clamp(2.2rem,5vw,4.1rem)] leading-[1.02] font-semibold tracking-[-.04em] [font-family:var(--font-editorial)]">
              Haruto’s <span className="italic underline decoration-[#7c8c9e] decoration-2 underline-offset-4">Editorial</span> Spread
            </h1>
            <p className="mt-2 inline-block bg-[#eceae6] pr-2 text-sm text-[#4e4b45]">
              渡边温斗 · 酷感杂志拼贴手账 <span className="mx-1.5 text-[#8a857c]">/</span> 恋爱条件：<strong className="font-semibold text-[#1f1f24]">个子高</strong>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMono(m => !m)}
              aria-pressed={mono}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold tracking-wide transition-colors ${
                mono ? 'border-[#1f1f24] bg-[#1f1f24] text-[#f7f5f2]' : 'border-[#c8c3ba] bg-[#faf8f4] text-[#2c2b30] hover:border-[#1f1f24]'
              }`}
            >
              <Ink name="filter" size={15}/>{mono ? '杂志黑白 · ON' : '黑白胶片滤镜'}
            </button>
            <button
              type="button"
              onClick={() => setQuoteIndex(i => (i + 1) % quotes.length)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#c8c3ba] bg-[#faf8f4] px-3 text-xs font-semibold tracking-wide text-[#2c2b30] transition-colors hover:border-[#1f1f24]"
            >
              <Ink name="refresh" size={14}/> 换一句语录 ({quoteIndex + 1}/{quotes.length})
            </button>
          </div>
        </div>

        {/* 左右活页手账本外壳 */}
        <div className="relative isolate grid rounded-[18px] border-[9px] border-[#1b1b1f] bg-[#1b1b1f] shadow-[0_6px_0_#3c3b42,0_10px_0_#d8d4cd,0_22px_36px_-12px_#14131880] md:grid-cols-2">

          {/* ==================== 左页：水泥质感 × 杂志拼贴 × 距离测试 ==================== */}
          <section aria-label="左页：人物画报与语录" className="relative isolate flex min-h-[540px] flex-col justify-between overflow-hidden rounded-t-[8px] bg-[#2a2b30] text-[#f5f3ef] md:min-h-[600px] md:rounded-tr-none md:rounded-bl-[8px]">
            {/* 水泥墙与报纸纹理底 */}
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_64%_32%,#4e5159_0%,#2d2e33_54%,#1e1f23_100%)]"/>
            <div aria-hidden="true" className="absolute inset-0 opacity-35 [background-image:repeating-linear-gradient(0deg,#14151955_0_1px,transparent_1px_88px),radial-gradient(#ffffff24_0.7px,transparent_0.7px)] [background-size:auto,7px_7px]"/>
            {/* 牛皮纸斜角撕片 */}
            <div aria-hidden="true" className="absolute -bottom-6 -left-8 h-48 w-64 -rotate-12 border border-[#a9896750] bg-[#b5926b26]"/>
            {/* 杂志线框 */}
            <div aria-hidden="true" className="absolute top-[9%] right-[7%] bottom-[12%] left-[12%] -rotate-3 border border-[#e3e0d830]"/>

            {/* 左上角胶带标签 */}
            <div className="relative z-10 flex items-start justify-between p-4 sm:p-6">
              <div className="-rotate-3 border border-[#1f1f24] bg-[#f4f1ea] px-3 py-1.5 text-[#1f1f24] shadow-[3px_3px_0_#111114]">
                <div className="font-mono text-[11px] font-bold tracking-[.16em] text-[#5c5852]">FILE // 01</div>
                <div className="font-serif-cn text-lg font-bold tracking-wider">渡边温斗</div>
              </div>
              <div className="flex items-center gap-1.5 rounded border border-[#ffffff2b] bg-[#18191d]/80 px-2.5 py-1 font-mono text-[11px] tracking-[.14em] text-[#d6d4cf] backdrop-blur-xs">
                <span>{photos[heroIndex].tag}</span>
              </div>
            </div>

            {/* 人物主视觉（随距离滑块微缩放靠近） */}
            <button
              type="button"
              onClick={() => view(heroIndex)}
              aria-label={`放大查看 ${photos[heroIndex].label}`}
              className="group absolute top-[4%] right-[3%] bottom-[16%] left-[18%] overflow-hidden rounded-sm focus-visible:z-30"
            >
              <div className="h-full w-full transition-transform duration-300 ease-out" style={{ transform: `scale(${heroScale}) translateY(${(1.5 - distance) * -6}px)` }}>
                <Portrait
                  index={heroIndex}
                  mono={mono}
                  className="h-full w-full object-contain object-top drop-shadow-[8px_14px_18px_#0c0c10cc] transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <span className="absolute top-2 right-2 grid size-9 place-items-center rounded-full border border-[#ffffff44] bg-[#1b1b1f]/80 text-[#f5f3ef] transition-colors group-hover:bg-[#3a4a5e]">
                <Ink name="expand" size={16}/>
              </span>
            </button>

            {/* 装饰星芒与手写标尺 */}
            <Star className="absolute top-[25%] left-[8%] size-7 rotate-12 text-[#d7e2ec]"/>
            <Star className="absolute top-[34%] left-[5%] size-3.5 text-[#a7b8c9]"/>
            <Star className="absolute top-[22%] right-[8%] size-6 -rotate-12 text-[#f0d8be]"/>

            {/* 底部渐变遮罩 */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] bg-[linear-gradient(transparent,#17181c99_42%,#15161a_96%)]"/>

            {/* 底部语录字幕条 + 距离互动控制器 + 5张照片快切条 */}
            <div className="relative z-10 mt-auto space-y-3 p-4 sm:p-6">
              {/* 胶带装饰条 */}
              <div aria-hidden="true" className="h-3 w-20 -rotate-6 bg-[#c6a37e]/85 [clip-path:polygon(0_0,100%_0,96%_30%,100%_65%,95%_100%,0_100%,4%_65%,0_30%)]"/>

              {/* 字幕条 */}
              <blockquote key={quoteIndex} className="space-y-1.5 motion-safe:animate-[pop-spring_.3s_ease-out]">
                <p className="inline-block -rotate-1 bg-[#f5f2eb] px-2.5 py-1 font-serif-cn text-[15px] leading-snug font-bold text-[#1d1d22] shadow-[3px_3px_0_#0e0e12] sm:text-[17px]">
                  “{currentQuote.cn}”
                </p>
                <p className="block w-fit rotate-1 bg-[#17181c]/90 px-2.5 py-1 font-mono text-[11px] leading-snug tracking-wide text-[#c7cdd6] ring-1 ring-[#ffffff24]">
                  {currentQuote.en}
                </p>
              </blockquote>

              {/* 互动1：距离拉近滑块（站过来一点） */}
              <div className="rounded-lg border border-[#ffffff24] bg-[#1a1b20]/90 p-2.5 backdrop-blur-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="flex items-center gap-1.5 font-mono font-semibold text-[#d3dce6]">
                    <Ink name="ruler" size={14}/> DISTANCE: <span className="text-[#f3d4b0]">{distance.toFixed(1)}m</span>
                  </span>
                  <span className="text-[11px] text-[#b8c0cc]">
                    {distance <= 0.3 ? '已站到身边 · 身高差确认完毕' : distance <= 0.8 ? '再靠近一点点' : '拖动滑块，站过来一点'}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center gap-2.5">
                  <input
                    type="range"
                    aria-label="站过来一点距离滑块"
                    min={0.1}
                    max={1.5}
                    step={0.1}
                    value={distance}
                    onChange={e => setDistance(Number(e.target.value))}
                    className="h-1.5 flex-1 cursor-pointer accent-[#c8a57d]"
                  />
                  <button
                    type="button"
                    onClick={() => setDistance(d => d <= 0.2 ? 1.2 : 0.1)}
                    className="rounded border border-[#ffffff33] bg-[#2c2e36] px-2 py-0.5 font-mono text-[11px] text-[#f3efe8] transition-colors hover:bg-[#3f4452]"
                  >
                    {distance <= 0.2 ? '退后' : '一键靠近'}
                  </button>
                </div>
              </div>

              {/* 互动2：胶片缩略图切换左页主图 */}
              <div className="flex items-center justify-between gap-2 pt-0.5">
                <div className="flex items-center gap-1.5" role="group" aria-label="切换左页造型照片">
                  {photos.map((item, idx) => (
                    <button
                      key={item.file}
                      type="button"
                      onClick={() => setHeroIndex(idx)}
                      aria-label={`主图切换为：${item.label}`}
                      aria-pressed={heroIndex === idx}
                      className={`relative h-10 w-8 overflow-hidden rounded-xs border transition-all ${
                        heroIndex === idx ? 'scale-105 border-[#f3d4b0] ring-2 ring-[#f3d4b0]/40' : 'border-[#ffffff30] opacity-65 hover:opacity-100'
                      }`}
                    >
                      <Portrait index={idx} mono={mono} className="h-full w-full object-cover object-top" decorative/>
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[11px] tracking-[.16em] text-[#a6aab3]">01 / ARCHIVE</span>
              </div>
            </div>
          </section>

          {/* ==================== 右页：方格纸 × 牛皮纸 × 复古弹窗 × 消费小票 × 来电通知 ==================== */}
          <section aria-label="右页：系统检测、小票清单与来电档案" className="relative isolate flex min-h-[540px] flex-col justify-between overflow-hidden rounded-b-[8px] bg-[#f8f7f3] px-4 pt-6 pb-5 text-[#1f1f24] md:min-h-[600px] md:rounded-bl-none md:rounded-tr-[8px] sm:px-6 lg:px-7">
            {/* 方格纸底纹 + 书脊阴影 */}
            <div aria-hidden="true" className="absolute inset-0 -z-10 rounded-[inherit] [background-image:linear-gradient(90deg,#1c1b1f26,transparent_5%),linear-gradient(#8a95a324_1px,transparent_1px),linear-gradient(90deg,#8a95a324_1px,transparent_1px)] [background-size:100%_100%,18px_18px,18px_18px]"/>
            {/* 右侧牛皮纸底衬撕片 */}
            <div aria-hidden="true" className="pointer-events-none absolute top-14 -right-6 -z-10 h-[310px] w-[54%] rotate-3 border border-[#9f7d58]/35 bg-[#cfb08c] shadow-[-3px_4px_10px_#3a2b1d1f] [clip-path:polygon(2%_0,100%_1%,99%_100%,0_98%,3%_72%,0_48%,2%_22%)]"/>

            {/* 顶部页码栏 */}
            <div className="mb-3 flex items-center justify-between font-mono text-[11px] tracking-[.16em] text-[#5e5c57]">
              <span>02 / INTERACTIVE COLLAGE</span>
              <span>MATCH: <strong className="text-[#1f1f24]">{matchScore}%</strong></span>
            </div>

            {/* 第一排：Windows 95 复古检测弹窗 + 拍立得照片 */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1.15fr_0.85fr] sm:items-start">
              {/* 互动3：复古系统弹窗 HARUTO_MATCH.EXE */}
              <div className="border-2 border-[#1f1f24] bg-[#dcdad5] p-0.5 shadow-[4px_4px_0_#1f1f24]">
                <div className="flex items-center justify-between bg-[#2b3f5c] px-2 py-1 text-[11px] font-bold text-[#f7f7f5]">
                  <span className="font-mono tracking-wide">HARUTO_MATCH.EXE</span>
                  <span className="rounded-xs bg-[#c64343] px-1.5 font-mono text-[10px]">13</span>
                </div>
                <div className="space-y-2 p-2.5 text-xs">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#35353a]">
                    <span>{scanning ? 'Checking standard...' : 'Standard: 183cm+'}</span>
                    <span className="font-bold text-[#2b3f5c]">{scanStep * 10}%</span>
                  </div>
                  <div className="grid grid-cols-10 gap-0.5 border border-[#7c7a74] bg-white p-0.5">
                    {Array.from({ length: 10 }, (_, idx) => (
                      <span key={idx} className={`h-3 transition-colors duration-150 ${idx < scanStep ? 'bg-[#2b3f5c]' : 'bg-transparent'}`}/>
                    ))}
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <span className="font-mono text-[11px] font-semibold text-[#1f1f24]">
                      {scanning ? 'SCANNING...' : `RESULT: ${matchScore}% FIT`}
                    </span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={rerunScan}
                        className="border border-[#1f1f24] bg-[#efede8] px-2 py-0.5 font-mono text-[11px] font-semibold shadow-[1px_1px_0_#1f1f24] active:translate-y-px"
                      >
                        Retry
                      </button>
                      <button
                        type="button"
                        onClick={() => setApproved(a => !a)}
                        className={`border border-[#1f1f24] px-2 py-0.5 font-mono text-[11px] font-semibold shadow-[1px_1px_0_#1f1f24] active:translate-y-px ${
                          approved ? 'bg-[#1f1f24] text-white' : 'bg-[#efede8] text-[#1f1f24]'
                        }`}
                      >
                        {approved ? 'Done ✓' : 'Done'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* 互动4：拍立得 + 胶带 + 快速换照 */}
              <div className="relative mx-auto w-[170px] sm:w-full">
                <div aria-hidden="true" className="absolute -top-2.5 left-1/2 z-10 h-4 w-20 -translate-x-1/2 rotate-2 bg-[#e8dfd1]/95 [background-image:radial-gradient(#2d2b28_0.85px,transparent_1px)] [background-size:6px_6px] [clip-path:polygon(2%_0,100%_0,97%_30%,100%_70%,98%_100%,0_100%,3%_65%,0_30%)]"/>
                <button
                  type="button"
                  onClick={() => view(polaroidIndex)}
                  aria-label={`放大拍立得：${photos[polaroidIndex].label}`}
                  className="group block w-full rotate-2 border border-[#d6d1c8] bg-white p-1.5 pb-2 shadow-[3px_6px_12px_#1e1c1a36] transition-transform duration-300 hover:rotate-0"
                >
                  <span key={polaroidIndex} className="relative block aspect-[1.05] overflow-hidden bg-[#232429] motion-safe:animate-[photo-in_.3s_ease-out]">
                    <Portrait index={polaroidIndex} mono={mono} className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" decorative/>
                  </span>
                  <span className="mt-1.5 flex items-center justify-between px-0.5 font-mono text-[10px] text-[#5c5953]">
                    <span>{photos[polaroidIndex].label}</span>
                    <span>{pageNumber(polaroidIndex + 1)}/05</span>
                  </span>
                </button>
                <div className="mt-1.5 flex items-center justify-center gap-2">
                  <button type="button" onClick={() => setPolaroidIndex(stepPhoto(polaroidIndex, -1))} aria-label="上一张拍立得" className="grid size-7 place-items-center rounded-full border border-[#c8c3ba] bg-white text-[#1f1f24] hover:border-[#1f1f24]"><Ink name="left" size={14}/></button>
                  <button type="button" onClick={() => setPolaroidIndex(stepPhoto(polaroidIndex, 1))} aria-label="下一张拍立得" className="grid size-7 place-items-center rounded-full border border-[#c8c3ba] bg-white text-[#1f1f24] hover:border-[#1f1f24]"><Ink name="right" size={14}/></button>
                </div>
              </div>
            </div>

            {/* 第二排：Receipt 小票美学清单 + 来电通知卡片 */}
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-[1.05fr_0.95fr] sm:items-stretch">
              {/* 互动5：可勾选的复古消费小票 RECEIPT 01 */}
              <div className="relative -rotate-1 border border-[#c9c3b8] bg-[#fcfaf5] p-3 shadow-[2px_4px_10px_#1e1c1a24]">
                {/* 顶部黑色长尾夹效果 */}
                <div aria-hidden="true" className="absolute -top-2.5 left-1/2 h-3.5 w-8 -translate-x-1/2 rounded-t-sm bg-[#232328] shadow-xs"/>
                <div className="border-b border-dashed border-[#8d887f] pb-1.5 text-center">
                  <div className="font-mono text-xs font-bold tracking-[.16em]">RECEIPT 01</div>
                  <div className="font-mono text-[10px] tracking-widest text-[#68645c]">HARUTO · DAILY CHECK</div>
                </div>
                <ul className="mt-2 space-y-1.5">
                  {checks.map(item => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => toggleCheck(item.id)}
                        aria-pressed={item.done}
                        className="flex w-full items-center justify-between gap-2 rounded px-1 py-0.5 text-left font-mono text-[11px] transition-colors hover:bg-[#efece4]"
                      >
                        <span className="flex items-center gap-1.5">
                          <span className={`grid size-3.5 place-items-center border border-[#1f1f24] ${item.done ? 'bg-[#1f1f24] text-white' : 'bg-white text-transparent'}`}>
                            <Ink name="check" size={10}/>
                          </span>
                          <span className={item.done ? 'text-[#6c6860] line-through' : 'font-semibold text-[#1f1f24]'}>{item.item}</span>
                        </span>
                        <span className="text-[10px] text-[#6a665f]">{item.note}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                {/* 小票底部条形码 */}
                <div className="mt-2.5 flex items-center justify-between border-t border-dashed border-[#8d887f] pt-1.5">
                  <div aria-hidden="true" className="flex h-4 items-stretch gap-[1.5px]">
                    {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 2].map((w, i) => (
                      <span key={i} className="bg-[#1f1f24]" style={{ width: `${w}px` }}/>
                    ))}
                  </div>
                  <span className="font-mono text-[10px] font-bold">{doneCount}/{checks.length} CHECKED</span>
                </div>
              </div>

              {/* 互动6：未接来电通知列表 + 印章 */}
              <div className="flex flex-col justify-between gap-2.5">
                <div className="rounded-md border border-[#1f1f24] bg-[#202127] p-2.5 text-[#f4f2ee] shadow-[3px_4px_0_#9b968c]">
                  <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] tracking-wider text-[#b5b8c2]">
                    <span className="flex items-center gap-1.5">
                      <span className="relative flex size-2">
                        <span className="absolute inline-flex h-full w-full rounded-full bg-[#e36262] motion-safe:animate-[pulse-ring_1.4s_ease-out_infinite]"/>
                        <span className="relative inline-flex size-2 rounded-full bg-[#e36262]"/>
                      </span>
                      MISSED CALLS · ×13
                    </span>
                    <Ink name="phone" size={12}/>
                  </div>
                  <div className="space-y-1">
                    {calls.map((c, idx) => {
                      const isOpen = answeredCall === idx
                      return (
                        <button
                          key={c.time}
                          type="button"
                          onClick={() => setAnsweredCall(isOpen ? null : idx)}
                          className={`w-full rounded border px-2 py-1 text-left transition-colors ${
                            isOpen ? 'border-[#c8a57d] bg-[#2f313a]' : 'border-[#ffffff1c] bg-[#282930] hover:border-[#ffffff44]'
                          }`}
                        >
                          <div className="flex items-center justify-between font-mono text-[10px]">
                            <span className="font-bold text-[#f3efe8]">{c.label}</span>
                            <span className="text-[#9fa4b0]">{c.time}</span>
                          </div>
                          {isOpen && <p className="mt-1 font-serif-cn text-[11px] leading-snug text-[#f2d6b3] motion-safe:animate-[pop-spring_.22s_ease-out]">{c.msg}</p>}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* 互动7：酷感 APPROVED 印章按钮 */}
                <div className="flex items-center justify-between gap-2 rounded-md border border-dashed border-[#8d887f] bg-[#f3efe7]/80 px-3 py-2">
                  <div className="text-xs">
                    <div className="font-mono text-[10px] tracking-widest text-[#68645c]">STANDARD STATUS</div>
                    <div className="font-serif-cn font-bold text-[#1f1f24]">{approved ? '已盖章 · 符合标准' : '点击盖下确认印章'}</div>
                  </div>
                  <button
                    type="button"
                    aria-pressed={approved}
                    onClick={() => setApproved(a => !a)}
                    className={`inline-flex items-center gap-1.5 rounded border-2 px-2.5 py-1 font-mono text-xs font-bold tracking-wider transition-all active:scale-95 ${
                      approved
                        ? '-rotate-6 border-[#9d2b3b] bg-[#9d2b3b] text-white shadow-[2px_2px_0_#1f1f24] motion-safe:animate-[stamp-in_.32s_ease-out]'
                        : 'border-[#1f1f24] bg-white text-[#1f1f24] hover:bg-[#1f1f24] hover:text-white'
                    }`}
                  >
                    <Ink name="stamp" size={14}/> {approved ? 'APPROVED' : 'STAMP'}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[.14em] text-[#66625b]">
              <span>KEEP IT COOL · VOL.01</span>
              <span>SPREAD 01 / HARUTO</span>
            </div>
          </section>

          {/* ==================== 中间金属活页线圈（8枚） ==================== */}
          <div aria-hidden="true" className="pointer-events-none absolute top-[6%] bottom-[6%] left-1/2 z-20 hidden w-[38px] -translate-x-1/2 flex-col justify-between md:flex">
            {Array.from({ length: 8 }, (_, index) => (
              <div key={index} className="relative h-[16px] w-full">
                {/* 两侧打孔阴影 */}
                <span className="absolute top-[2px] left-0 size-3 rounded-full bg-[#151519] shadow-[inset_0_1px_2px_#000]"/>
                <span className="absolute top-[2px] right-0 size-3 rounded-full bg-[#6d6962] shadow-[inset_0_1px_3px_#1c1b1f]"/>
                {/* 金属双环质感 */}
                <span className="absolute inset-x-[2px] top-[1px] h-[14px] rounded-full border-[3px] border-[#d0d3d9] bg-transparent shadow-[1px_3px_4px_#0d0d1199,inset_0_1px_1px_#24252b] [border-top-color:#ffffff] [border-bottom-color:#8d929b]"/>
              </div>
            ))}
          </div>
        </div>

        {/* 底部操作提示 */}
        <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#55524d]">
          <p className="bg-[#eceae6] pr-2">
            可互动：拖动左页距离滑块「站近一点」· 切换黑白胶片 · 勾选小票清单 · 点击来电条与检测弹窗 · 盖下确认印章
          </p>
          <span className="bg-[#eceae6] pl-2 font-mono font-semibold tracking-[.15em]">01 / 04 · WATANABE HARUTO</span>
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
      className="m-auto w-[min(92%,480px)] max-w-none overflow-visible rounded-xl border-2 border-[#1f1f24] bg-[#f7f5f2] p-3 text-[#1f1f24] shadow-[8px_8px_0_#1f1f24] backdrop:bg-[#141418cc]"
    >
      <div className="flex items-center justify-between gap-2 pb-2 pl-1">
        <span className="font-mono text-sm font-bold tracking-wide">HARUTO // {photos[zoom].tag}</span>
        <button type="button" autoFocus aria-label="关闭照片预览" onClick={() => dialog.current?.close()} className="grid size-9 place-items-center rounded-full border border-[#c8c3ba] bg-white hover:border-[#1f1f24]">
          <Ink name="close" size={16}/>
        </button>
      </div>
      <div className="relative grid h-[min(62vh,480px)] place-items-center overflow-hidden rounded border border-[#d6d1c8] bg-[#222328]">
        <Portrait key={zoom} index={zoom} mono={mono} className="h-full max-h-[min(62vh,480px)] w-full object-contain motion-safe:animate-[photo-in_.28s_ease-out]"/>
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-2">
        <button type="button" onClick={() => setZoom(stepPhoto(zoom, -1))} aria-label="预览上一张" className="grid size-9 place-items-center rounded-full border border-[#c8c3ba] bg-white hover:border-[#1f1f24]"><Ink name="left" size={16}/></button>
        <span className="font-mono text-xs font-semibold" aria-live="polite">{pageNumber(zoom + 1)} / 05 · {photos[zoom].label}</span>
        <button type="button" onClick={() => setZoom(stepPhoto(zoom, 1))} aria-label="预览下一张" className="grid size-9 place-items-center rounded-full border border-[#c8c3ba] bg-white hover:border-[#1f1f24]"><Ink name="right" size={16}/></button>
      </div>
    </dialog>
  </div>
}
