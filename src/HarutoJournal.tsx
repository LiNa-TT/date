import { useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'

const photos = [
  { file: 5, label: '牛仔外套', color: '#b9aeb3', position: '50% 17%' },
  { file: 2, label: '波点卫衣 · 比耶', color: '#aabdb2', position: '50% 12%' },
  { file: 1, label: '午后小食', color: '#edc6ac', position: '50% 18%' },
  { file: 3, label: '比个心', color: '#c9b6cb', position: '50% 12%' },
  { file: 4, label: '波点卫衣 · 自拍', color: '#b6c3ba', position: '50% 8%' },
]

const icons: Record<string, ReactNode> = {
  heart: <path d="M20.8 8.7c0 4.1-8.8 9.3-8.8 9.3S3.2 12.8 3.2 8.7A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.8 1.7Z"/>,
  book: <><path d="M12 6v14m0-14C9 3 5 3 2 4v14c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2Z"/><path d="M5 8h3m8 0h3"/></>,
  left: <path d="m14 6-6 6 6 6"/>,
  right: <path d="m10 6 6 6-6 6"/>,
  arrow: <path d="M5 12h13m-5-5 5 5-5 5"/>,
  expand: <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>,
  close: <path d="m6 6 12 12M6 18 18 6"/>,
}

function Ink({ name, size = 20, className }: { name: string; size?: number; className?: string }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className}>{icons[name]}</svg>
}

function Star({ className }: { className: string }) {
  return <svg aria-hidden="true" viewBox="0 0 38 38" className={`pointer-events-none ${className}`} fill="none"><path d="M19 2c-.5 10-5.2 15.5-17 17 11.8 1.5 16.5 7 17 17 .5-10 5.2-15.5 17-17C24.2 17.5 19.5 12 19 2Z" fill="currentColor"/></svg>
}

function Portrait({ index, className = '', decorative = false }: { index: number; className?: string; decorative?: boolean }) {
  const photo = photos[index]
  const [failed, setFailed] = useState(false)
  return failed
    ? <span aria-hidden={decorative} className={`grid place-items-center bg-[#ead7dd] p-2 text-center text-sm text-[#593d49] ${className}`}>照片暂不可用</span>
    : <img className={className} style={{ objectPosition: photo.position }} src={`${import.meta.env.BASE_URL}haruto/${photo.file}.png`} alt={decorative ? '' : `渡边温斗 · ${photo.label}`} onError={() => setFailed(true)} draggable={false}/>
}

const pageNumber = (number: number) => String(number).padStart(2, '0')
const tile = 'rounded-sm transition-transform duration-300 hover:-translate-y-1'
const round = 'grid size-11 shrink-0 place-items-center rounded-full border border-[#d9bfc8] bg-[#fff6f7] text-[#50303e] transition-colors hover:bg-[#f0cad9]'

export default function HarutoJournal({ onChapter, chapters }: { onChapter: (index: number) => void; chapters: string[] }) {
  const [photo, setPhoto] = useState(1)
  const [zoom, setZoom] = useState(0)
  const [open, setOpen] = useState(false)
  const [hearted, setHearted] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const step = (index: number, delta: number) => (index + delta + photos.length) % photos.length

  function view(index: number) {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setZoom(index)
    dialog.current?.showModal()
  }

  return <div className="min-h-screen bg-[#f8e7eb] text-[#302329]">
    <header className="border-b border-[#e3c9d1] bg-[#fdf1f3]">
      <div className="mx-auto flex max-w-[1376px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2.5 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="grid size-10 rotate-[-6deg] place-items-center rounded-[10px] border border-[#361f2b] bg-[#36232b] text-[#f9d6e3]"><Ink name="book" size={21}/></span>
          <div><div className="text-xl leading-none font-bold tracking-[-.035em] [font-family:var(--font-editorial)]">Heart Archive</div><div className="mt-1 font-mono text-xs tracking-[.17em] text-[#714d5b]">心动手账</div></div>
        </div>
        <nav aria-label="切换人物手账" className="flex flex-wrap items-center gap-1 sm:gap-2">
          {chapters.map((name, index) => <button key={name} id={index === 0 ? 'haruto-chapter' : undefined} type="button" aria-current={index === 0 ? 'page' : undefined} onClick={() => onChapter(index)} className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border px-2.5 text-sm transition-colors sm:px-3.5 ${index === 0 ? 'border-[#d6a3b7] bg-[#f0cfdb] font-semibold text-[#632b42]' : 'border-transparent text-[#684955] hover:border-[#e4c4cf] hover:bg-[#f8e1e9]'}`}><span className="font-mono text-xs">{pageNumber(index + 1)}</span>{name}</button>)}
        </nav>
      </div>
    </header>

    <main className="min-h-[calc(100vh-65px)] bg-[radial-gradient(#cca3b07a_0.85px,transparent_0.85px)] [background-size:17px_17px] px-4 pb-6 sm:px-8">
      <div className="mx-auto max-w-[1120px] pt-7 sm:pt-9">
        <div className="relative mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-7">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 bg-[#f8e7eb] pr-2 font-mono text-xs font-semibold tracking-[.22em] text-[#794359]"><span className="h-px w-6 bg-[#9d576f]"/> VOL. 01 / THE CRUSH FILE</div>
            <h1 className="text-[clamp(2.65rem,6.2vw,5.45rem)] leading-[.99] font-semibold tracking-[-.065em] [font-family:var(--font-editorial)]"><em className="pr-[.08em] font-semibold text-[#a23b65]">Haruto’s</em> Scrapbook<span className="text-[#a23b65]">.</span></h1>
            <p className="mt-3 inline-block bg-[#f8e7eb] pr-2 text-sm font-medium tracking-[.1em] text-[#6a4655] sm:text-base">渡边温斗 <span className="mx-1.5 text-[#a23b65]">/</span> 站近一点，刚刚好。</p>
          </div>
          <div aria-hidden="true" className="relative mr-2 mb-2 hidden rotate-6 border border-dashed border-[#9d576f] bg-[#ffeff3] px-4 py-2.5 text-center shadow-[3px_4px_0_#e7bfcd] sm:block">
            <div className="font-mono text-xs font-semibold tracking-[.13em] text-[#794359]">CRUSH ARCHIVE</div>
            <div className="mt-0.5 font-serif-cn text-sm font-bold tracking-widest text-[#5a3242]">心动存档 · 01</div>
            <Star className="absolute -top-3 -right-3 size-6 text-[#a83e67]"/>
          </div>
        </div>

        <div className="relative isolate grid rounded-[16px] border-[8px] border-[#35272e] bg-[#35272e] shadow-[0_4px_0_#69545d,0_7px_0_#f1d7e0,0_17px_29px_-9px_#62374972] md:grid-cols-2">
          <section aria-label="左页：人物与主题语录" className="relative isolate min-h-[458px] overflow-hidden rounded-t-[7px] bg-[#3b3438] text-[#fff5f5] md:min-h-[515px] md:rounded-tr-none md:rounded-bl-[7px]">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_66%_35%,#70626a_0%,#423a40_52%,#2b252c_100%)]"/>
            <div aria-hidden="true" className="absolute inset-0 opacity-40 [background-image:repeating-linear-gradient(0deg,#1f171f55_0_1px,transparent_1px_92px),radial-gradient(#e6cbd864_0.65px,transparent_0.8px)] [background-size:auto,6px_6px]"/>
            <div aria-hidden="true" className="absolute top-[12%] right-[7%] bottom-[11%] left-[13%] -rotate-7 border border-[#eabfcd43]"/>
            <button type="button" onClick={() => view(0)} aria-label="放大渡边温斗的牛仔外套照片" className="group absolute top-[3%] right-[3%] bottom-[3%] left-[24%] overflow-hidden rounded-sm text-[#fff5f5] focus-visible:z-20">
              <Portrait index={0} className="absolute top-0 right-0 h-full w-full object-contain object-top drop-shadow-[5px_9px_12px_#170f19b0] transition-transform duration-500 group-hover:scale-[1.04]"/>
              <span className="absolute top-1 right-1 grid size-11 place-items-center rounded-full border border-[#f6d5e280] bg-[#30242c] transition-colors group-hover:bg-[#7d3551]"><Ink name="expand" size={18}/></span>
            </button>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(transparent,#251e256b_48%,#251e25e8)]"/>
            <div className="pointer-events-none absolute top-[6%] left-[6%] -rotate-5 border-[3px] border-[#272128] bg-[#fff2f3] px-3 py-1.5 text-[#352831] shadow-[2px_3px_0_#1e181b99]">
              <div className="font-mono text-xs font-bold tracking-[.15em]">PROFILE / 01</div>
              <div className="mt-0.5 font-serif-cn text-lg font-bold tracking-wider">渡边温斗</div>
            </div>
            <Star className="absolute top-[28%] left-[14%] size-9 rotate-12 text-[#f9d5e2]"/>
            <Star className="absolute top-[36%] left-[9%] size-4 text-[#fff1f4]"/>
            <Star className="absolute top-[25%] right-[10%] size-8 rotate-12 text-[#e9a4c1]"/>
            <svg aria-hidden="true" viewBox="0 0 82 104" className="pointer-events-none absolute top-[43%] left-[9%] h-[21%] w-[16%] -rotate-8 text-[#f4b7ce]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 99c2-33 1-63 3-92M10 14l6-8 6 7M15 29l10-1m-10 11 6-1m-6 11 10-1m-11 11 6-1m-6 11 10-1m-10 11 6-1m-6 11 10-1M35 76c18-2 37-13 37-33m-7 6 7-7 5 9"/>
              <path d="M43 42c-13-7-7-17 0-10 6-9 15-1 0 10Z" fill="currentColor"/>
            </svg>
            <div className="pointer-events-none absolute right-4 bottom-[7%] left-[5.5%]">
              <div aria-hidden="true" className="mb-2 h-3.5 w-[83px] -rotate-8 bg-[#e68bad] [clip-path:polygon(0_0,100%_0,96%_26%,100%_58%,96%_100%,0_100%,4%_72%,0_41%)]"/>
              <blockquote className="flex flex-col items-start gap-1.5 font-serif-cn text-[clamp(1rem,2.1vw,1.72rem)] leading-tight font-bold text-[#312329]">
                <span className="-rotate-3 bg-[#fcf2ec] px-2.5 py-1 shadow-[2px_2px_0_#2b1b2766]">“不是说喜欢高个子吗？</span>
                <span className="ml-2 rotate-1 bg-[#f6c6d7] px-2.5 py-1 shadow-[2px_2px_0_#2b1b2766]">站过来一点，</span>
                <span className="ml-0.5 -rotate-2 bg-[#fcf2ec] px-2.5 py-1 shadow-[2px_2px_0_#2b1b2766]">看看我是不是刚好符合你的标准。”</span>
              </blockquote>
              <div className="mt-3 font-mono text-xs tracking-[.21em] text-[#f8d3df]">01 / COME A LITTLE CLOSER</div>
            </div>
          </section>

          <section aria-label="右页：拍立得、条件卡和秘密便签" className="relative isolate min-h-[510px] rounded-b-[7px] bg-[#f9e6ed] px-4 pt-10 pb-11 md:min-h-[515px] md:rounded-bl-none md:rounded-tr-[7px] sm:px-6 lg:px-8">
            <div aria-hidden="true" className="absolute inset-0 -z-10 rounded-[inherit] [background-image:linear-gradient(90deg,#6542513b,transparent_6%),linear-gradient(#b87c9626_1px,transparent_1px),linear-gradient(90deg,#b87c9626_1px,transparent_1px)] [background-size:100%_100%,19px_19px,19px_19px]"/>
            <div className="absolute top-3 right-4 font-mono text-xs tracking-[.17em] text-[#734957] sm:right-6">02 / LITTLE KEEPSAKES</div>
            <div className="grid grid-cols-[1.02fr_1fr] items-start gap-x-3 sm:gap-x-5">
              <div className="relative min-w-0">
                <button type="button" onClick={() => view(photo)} className={`group relative block w-full -rotate-7 bg-[#fff9f2] p-1.5 pb-2 text-[#593948] shadow-[2px_5px_9px_#5f394a4d] hover:rotate-[-4deg] sm:p-2 ${tile}`} aria-label={`放大拍立得：${photos[photo].label}`}>
                  <span key={photo} className="relative block aspect-[.99] overflow-hidden motion-safe:animate-[photo-in_.32s_ease-out]" style={{ backgroundColor: photos[photo].color }}>
                    <Portrait index={photo} className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" decorative/>
                  </span>
                  <span className="mt-1 block text-center text-[clamp(1.04rem,2.1vw,1.42rem)] leading-none italic [font-family:var(--font-editorial)]">Little moments</span>
                  <span aria-hidden="true" className="absolute -top-2.5 left-[25%] z-10 h-5 w-[55%] rotate-4 bg-[#f4d1dc] [background-image:radial-gradient(#6f4d59_1px,transparent_1.25px)] [background-size:6px_6px] [clip-path:polygon(2%_0,100%_0,98%_25%,100%_52%,98%_75%,100%_100%,0_100%,3%_70%,0_39%)]"/>
                </button>
                <Star className="absolute top-[11%] -right-2 z-10 size-7 rotate-12 text-[#a13b64]"/>
                <div className="relative mt-2 flex flex-wrap items-center justify-center gap-x-1 gap-y-0 sm:gap-x-2" aria-label="照片切换">
                  <button type="button" className={round} onClick={() => setPhoto(step(photo, -1))} aria-label="上一张拍立得"><Ink name="left" size={18}/></button>
                  <span className="font-mono text-xs font-semibold whitespace-nowrap text-[#704054] max-[375px]:-order-1 max-[375px]:w-full max-[375px]:text-center" aria-live="polite">{pageNumber(photo + 1)} / 05</span>
                  <button type="button" className={round} onClick={() => setPhoto(step(photo, 1))} aria-label="下一张拍立得"><Ink name="right" size={18}/></button>
                </div>
              </div>

              <div className="relative mt-5 rotate-4 bg-[#d8a47f] px-2 py-2.5 shadow-[2px_5px_8px_#62422d38] sm:mt-6 sm:px-3">
                <div aria-hidden="true" className="pointer-events-none absolute -top-2 right-2 h-4 w-[45%] -rotate-11 bg-[#d984a7b3]"/>
                <div className="border border-[#af938a] bg-[#fff3e6] p-2 text-[#4f3839] sm:p-3">
                  <div className="border-b-2 border-double border-[#ac827b] pb-2">
                    <div className="font-mono text-xs leading-tight font-semibold tracking-[.085em] text-[#794959]">MATCH CARD</div>
                    <h2 className="mt-1 font-serif-cn text-[clamp(1rem,2.2vw,1.46rem)] font-bold tracking-wide">恋爱条件卡</h2>
                  </div>
                  <dl className="text-sm">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2 border-b border-[#b89a92] py-2"><dt>称呼</dt><dd className="font-serif-cn font-bold text-[#79304c]">渡边温斗</dd></div>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2 border-b border-[#b89a92] py-2"><dt>条件</dt><dd className="font-serif-cn font-bold text-[#79304c]">个子高</dd></div>
                  </dl>
                  <div className="mt-2 flex min-h-7 justify-end">
                    <span className="-rotate-8 border border-[#a64c6d] px-1.5 py-0.5 text-center font-mono text-xs font-bold tracking-wide text-[#913457]">✓ MATCHED</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative mt-4 grid grid-cols-[.74fr_1.26fr] items-center gap-2 sm:gap-5">
              <div className="relative flex flex-col items-center justify-center">
                <Star className="absolute top-[-18px] left-0 size-5 text-[#944465]"/>
                <button type="button" aria-pressed={hearted} aria-label={hearted ? '收回爱心' : '盖一枚心动印章'} onClick={() => setHearted(!hearted)} className={`group relative grid size-[54px] -rotate-10 place-items-center rounded-full border-2 border-dashed border-[#a9496e] text-[#92365c] transition-all hover:scale-110 active:scale-95 ${hearted ? 'bg-[#eab0c7]' : 'bg-[#fceef3]'}`}>
                  <Ink name="heart" size={31} className={hearted ? 'fill-current motion-safe:animate-[stamp-in_.35s_ease-out]' : 'transition-colors group-hover:fill-[#e9a7c3]'}/>
                  {hearted && Array.from({ length: 5 }, (_, i) => <span key={i} aria-hidden="true" className="pointer-events-none absolute top-[38%] left-[38%] text-sm motion-safe:animate-[heart-burst_.65s_ease-out_both] motion-reduce:hidden" style={{ '--orbit': `${i * 72}deg` } as CSSProperties}>♥</span>)}
                </button>
                <span aria-live="polite" className="mt-1 text-center text-sm font-semibold text-[#813851]">{hearted ? '已盖心动印章' : '盖个心动印章'}</span>
              </div>
              <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={`group relative min-h-[110px] rotate-3 border p-3 text-left shadow-[2px_5px_0_#93596d3b] transition-[rotate,background-color,translate] duration-300 hover:-translate-y-1 hover:rotate-1 ${open ? 'border-[#d5a9bb] bg-[#fff7f0] text-[#65374a]' : 'border-[#33262e] bg-[#372a33] text-[#fff3f3] [background-image:radial-gradient(#f5dce5_1.45px,transparent_1.8px)] [background-size:11px_11px]'}`}>
                {!open && <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[52%] bg-[#2c2029] [clip-path:polygon(0_0,100%_0,50%_100%)]"/>}
                <span key={String(open)} className="relative mx-auto block w-fit text-center motion-safe:animate-[note-open_.32s_ease-out]">
                  {open ? <><span className="block font-serif-cn text-sm leading-relaxed font-bold sm:text-base">标准是你定的。<br/>不过，我可以站得再近一点。</span><span className="mt-1 block font-mono text-xs tracking-widest">— 收起便签</span></>
                    : <><span className="block border border-[#51323f] bg-[#f4ccdb] px-3 py-1.5 font-serif-cn text-sm font-bold text-[#59293d]">给你的秘密便签</span><span className="mx-auto mt-1 flex w-fit items-center gap-1 bg-[#34262f] px-2 py-0.5 text-sm">点开看看 <Ink name="arrow" size={15}/></span></>}
                </span>
              </button>
            </div>
            <span className="absolute right-4 bottom-2.5 font-mono text-xs tracking-[.11em] text-[#734957] sm:right-6">MADE WITH A LITTLE CRUSH ♡</span>
          </section>

          <div aria-hidden="true" className="pointer-events-none absolute top-[6%] bottom-[6%] left-1/2 z-20 hidden w-[34px] -translate-x-1/2 flex-col justify-between md:flex">
            {Array.from({ length: 8 }, (_, index) => <div key={index} className="relative h-[14px] w-full">
              <span className="absolute top-px left-0 size-3 rounded-full bg-[#261c24]"/><span className="absolute top-px right-0 size-3 rounded-full bg-[#845d6f] shadow-[inset_0_1px_3px_#3a2131]"/>
              <span className="absolute inset-x-[1px] top-0 h-[13px] rounded-full border-[3px] border-[#d9cbd0] bg-transparent shadow-[1px_3px_3px_#3b263584,inset_0_1px_1px_#241d23] [border-top-color:#fff6f7] [border-bottom-color:#b6a3ad]"/>
            </div>)}
          </div>
        </div>
        <footer className="mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-1 text-[#714759]">
          <p className="flex items-center gap-2 bg-[#f8e7eb] pr-2 text-sm"><Ink name="heart" size={17}/> 点击照片、信封和印章，探索这一页。</p>
          <span className="bg-[#f8e7eb] pl-2 font-mono text-xs font-semibold tracking-[.17em]">SPREAD 01 / PAGE 01–02</span>
        </footer>
      </div>
    </main>

    <dialog ref={dialog} aria-label="渡边温斗照片预览" onClose={() => opener.current?.focus()} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }} onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); setZoom(step(zoom, event.key === 'ArrowLeft' ? -1 : 1)) }
    }} className="m-auto w-[min(92%,470px)] max-w-none overflow-visible rounded-xl border border-[#e2bbc9] bg-[#fff4f7] p-3 text-[#523343] shadow-2xl backdrop:bg-[#2c1d28c4]">
      <div className="flex items-center justify-between gap-2 pb-2 pl-2">
        <span className="font-serif-cn text-base font-bold">渡边温斗 · 照片档案</span>
        <button type="button" autoFocus className={round} aria-label="关闭照片预览" onClick={() => dialog.current?.close()}><Ink name="close" size={18}/></button>
      </div>
      <div className="relative grid h-[min(62vh,480px)] place-items-center overflow-hidden rounded" style={{ background: photos[zoom].color }}><Portrait key={zoom} index={zoom} className="h-full max-h-[min(62vh,480px)] w-full object-contain motion-safe:animate-[photo-in_.3s_ease-out]"/></div>
      <div className="mt-2 flex items-center justify-between gap-2">
        <button type="button" className={round} onClick={() => setZoom(step(zoom, -1))} aria-label="预览上一张"><Ink name="left"/></button>
        <span className="text-center text-sm" aria-live="polite">{pageNumber(zoom + 1)} / 05 · {photos[zoom].label}</span>
        <button type="button" className={round} onClick={() => setZoom(step(zoom, 1))} aria-label="预览下一张"><Ink name="right"/></button>
      </div>
    </dialog>
  </div>
}
