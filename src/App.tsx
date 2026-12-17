import { useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import HarutoJournal from './HarutoJournal'
import DoyoungJournal from './DoyoungJournal'

const paths: Record<string, ReactNode> = {
  book: <><path d="M4 19V5a2 2 0 0 1 2-2h13v18H6a2 2 0 1 1 0-4h13M8 3v14"/><path d="M12 7h4m-4 3h3"/></>,
  edit: <><path d="m14 6 4 4M4 20l4-.8L20 7l-4-4L4 15l-1 5Z"/><path d="M12 20h8"/></>,
  left: <path d="m15 18-6-6 6-6"/>,
  right: <path d="m9 18 6-6-6-6"/>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>,
  cloud: <path d="M6 18a4 4 0 1 1 .7-7.9 5.5 5.5 0 0 1 10.7 1A3.5 3.5 0 1 1 18 18Z"/>,
  moon: <path d="M20.5 15A8.7 8.7 0 0 1 9 3.5 9 9 0 1 0 20.5 15Z"/>,
  spark: <><path d="M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  heart: <path d="M20.8 8.7c0 4.1-8.8 9.3-8.8 9.3S3.2 12.8 3.2 8.7A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.8 1.7Z"/>,
  note: <><path d="M5 3h14a1 1 0 0 1 1 1v11l-6 6H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 21v-6h6M8 8h8m-8 4h5"/></>,
}

function Icon({ name, size = 20, className }: { name: string; size?: number; className?: string }) {
  return <svg aria-hidden="true" width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

const people = [
  { name: '渡边温斗', theme: '画报手账', english: 'HARUTO', color: '#8c6d46', soft: '#f7efe3', avatar: '#f7efe3', hair: '#48374e', shirt: '#986fbc', title: '站近一点，刚刚好', journal: '', tasks: [], note: '', caption: '', mood: 0, sky: '#e2d8ef', hill: '#9685b4', field: '#b5c2a0' },
  { name: '金道荣', theme: '细心观察', english: 'DOYOUNG', color: '#4c6a7d', soft: '#e9f1f5', avatar: '#e9f1f5', hair: '#5a3528', shirt: '#c77959', title: '多留意你一点', journal: '', tasks: [], note: '', caption: '', mood: 1, sky: '#f6dfcc', hill: '#c69582', field: '#c9bc94' },
  { name: '林间', theme: '薄荷备忘', english: 'LINJIAN', color: '#3d6954', soft: '#e8f2e9', avatar: '#d5e9d7', hair: '#344c3d', shirt: '#5d9075', title: '到有风的地方走走', journal: '路过树影摇晃的小巷，决定绕一段路回家。今天不赶时间，想听清楚风吹过叶子的声音。', tasks: ['为书桌换一枝绿叶', '画一张散步地图', '听完新一期播客', '记录今天遇到的鸟'], note: '留一段空白给自己，\n像树叶留一条缝给风。', caption: '风吹过树梢', mood: 2, sky: '#dbe9df', hill: '#788f85', field: '#aabf93' },
  { name: '桃子', theme: '蜜桃心情', english: 'TAOZI', color: '#934861', soft: '#fae9ef', avatar: '#f5d8e3', hair: '#653c4a', shirt: '#d0839d', title: '今天也有一点点闪光', journal: '把路上看到的粉色晚霞画进本子里。颜色好像不太一样，但画下来的这一刻还是觉得很开心。', tasks: ['挑选新的贴纸', '给旧照片写日期', '画一张晚霞小插画', '和朋友分享歌单'], note: '把喜欢的事多做一遍，\n把快乐也多留一会儿。', caption: '粉色的晚霞', mood: 3, sky: '#f3dbe7', hill: '#ad8199', field: '#c1c19f' },
]

function Avatar({ index }: { index: number }) {
  const { avatar, hair, shirt } = people[index]
  if (index === 0) return <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f7efe3] text-[#8c6d46]"><Icon name="spark" size={22}/></span>
  if (index === 1) return <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-[#e9f1f5] text-[#4c6a7d]"><Icon name="heart" size={22}/></span>
  return <svg aria-hidden="true" viewBox="0 0 48 48" className="size-11 shrink-0 rounded-full" style={{ background: avatar }}>
    {index === 1 && <circle cx="32" cy="12" r="7" fill={hair}/>}
    <path d={index === 0 ? 'M11 34V22c0-10 5-15 13-15s13 5 13 15v12c-6 5-20 5-26 0Z' : index === 3 ? 'M9 25c0-11 8-17 15-17 8 0 15 6 15 17l-6 9H15Z' : 'M11 24c0-10 5-16 13-16s13 5 13 15l-5 8H16Z'} fill={hair}/>
    <path d="M6 48c2-8 8-13 18-13s16 5 18 13" fill={shirt}/>
    <path d="M21 32h6v6q-3 4-6 0Z" fill="#e8a787"/>
    <path d="M14.5 22c3-1 7-4 9-7 2 4 6 6 10 7v3c0 6-4 10-9.5 10s-9.5-4-9.5-10Z" fill="#f6c5a8"/>
    <path d="M20 25h.1m7.9 0h.1m-5.6 4q1.5 1.7 3 0" stroke="#664544" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
    <path d="M16.5 28h2m11 0h2" stroke="#dd8c86" strokeWidth="1.2" strokeLinecap="round"/>
    {index === 0 && <path d="m30 14 4 4m-4 0 4-4" stroke="#efcc83" strokeWidth="1.4" strokeLinecap="round"/>}
    {index === 2 && <path d="M17 25h5m4 0h5m-9 0h4m-9 0q0 4 5 3v-3m4 0v3q5 1 5-3" stroke="#3c493d" strokeWidth=".75" fill="none"/>}
    {index === 3 && <path d="m34 17 2 2-2 2-2-2Z" fill="#fff0a7"/>}
  </svg>
}

function Landscape({ index }: { index: number }) {
  const { sky, hill, field } = people[index]
  return <svg aria-hidden="true" viewBox="0 0 300 155" className="block w-full" preserveAspectRatio="xMidYMid slice">
    <defs><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".59" numOctaves="3" stitchTiles="stitch"/></filter></defs>
    <path fill={sky} d="M0 0h300v155H0z"/>
    <circle cx="211" cy="47" r="23" fill="#fff1ce"/>
    <path d="M21 43q16-5 29-3 5-11 20-8 8 0 12 8 11-2 25 3Zm91 22q12-4 21-4 8-9 16 0 9-1 19 4Z" fill="#fcf6ef" opacity=".82"/>
    <path d="M0 108Q36 77 68 86t53 9q28-6 51-22 25-17 61 1t67 16v65H0Z" fill={hill}/>
    <path d="M0 108q46 14 79 2t64-10q35 0 62 12 42 19 95-15v58H0Z" fill={field}/>
    <path d="M0 130q65-18 106 0t91 3q47-16 103-7v29H0Z" fill="#829879"/>
    <path d="M156 110q-30 7-20 16t-37 29h40q42-20 14-29-12-4 8-16Z" fill="#e6d8ae" opacity=".85"/>
    <g stroke="#566d55" strokeWidth="1" fill="none">
      <path d="M21 155q2-21-8-32m9 25q4-12 10-13m9 20q0-15 8-22m208 22q-1-17-9-29m9 22q3-13 11-15m14 22q-3-22 6-33"/>
      <path d="M7 154v-14m59 15 2-12m164 12-5-12m63 12 6-10"/>
    </g>
    <g fill="#faf0cc"><circle cx="13" cy="123" r="2.7"/><circle cx="32" cy="135" r="2.5"/><circle cx="49" cy="133" r="2"/><circle cx="248" cy="126" r="2.6"/><circle cx="268" cy="133" r="2.5"/><circle cx="288" cy="122" r="2.7"/><circle cx="68" cy="143" r="2"/><circle cx="227" cy="143" r="2"/></g>
    <path d="M107 53q5-5 10 0 5-5 10 0m105 10q4-4 8 0 4-4 8 0" fill="none" stroke={hill} strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M0 0h300v155H0z" filter="url(#grain)" opacity=".16" style={{ mixBlendMode: 'multiply' }}/>
  </svg>
}

function Sprig() {
  return <svg aria-hidden="true" viewBox="0 0 105 115" className="pointer-events-none absolute -right-2 -bottom-7 h-[108px] w-[100px] rotate-9 text-[var(--accent)]">
    <g fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round">
      <path d="M24 105Q50 82 67 24M37 92q9-23 2-43m12 24q20-7 27-23m-15-8q13-4 19-16"/>
      <path d="M42 68q-11-3-12-14 11 1 12 14Zm12 2q2-12 14-12-3 10-14 12ZM52 75q-10-4-9-13 8 3 9 13Zm10-26q-7-2-9-12 9 3 9 12Zm6-12q-2-10 4-16 4 9-4 16Zm6 20q-2-8 5-11 2 7-5 11Z" fill="var(--wash)"/>
      <path d="M34 49q-5-4-4-10 7 0 9 7 1-8 8-8 1 8-5 12m22-26q-6-3-6-9 7-1 10 5 1-7 8-9 3 8-4 13m8 3q1-8 8-10 4 7-2 11" fill="var(--wash)"/>
    </g>
  </svg>
}

type Entry = { journal: string; note: string; mood: number; tasks: { text: string; done: boolean }[] }
const moods = [{ name: '晴朗', icon: 'sun' }, { name: '平静', icon: 'cloud' }, { name: '想休息', icon: 'moon' }, { name: '闪闪发光', icon: 'spark' }]
const number = (value: number) => String(value).padStart(2, '0')

export default function App() {
  const [active, setActive] = useState(0)
  const [entries, setEntries] = useState<Entry[]>(() => people.map(person => ({
    journal: person.journal, note: person.note, mood: person.mood,
    tasks: person.tasks.map((text, index) => ({ text, done: index === 0 || index === 2 })),
  })))
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState({ journal: '', note: '' })
  const [adding, setAdding] = useState(false)
  const [taskText, setTaskText] = useState('')
  const editButton = useRef<HTMLButtonElement>(null)
  const addButton = useRef<HTMLButtonElement>(null)
  const person = people[active]
  const entry = entries[active]
  const done = entry.tasks.filter(task => task.done).length
  const date = new Date()
  const dateText = `${date.getFullYear()}.${number(date.getMonth() + 1)}.${number(date.getDate())}`
  const week = new Intl.DateTimeFormat('zh-CN', { weekday: 'long' }).format(date)

  function update(change: Partial<Entry>) {
    setEntries(old => old.map((item, index) => index === active ? { ...item, ...change } : item))
  }

  function go(index: number, moveFocus = false) {
    if (index === active) return
    setActive(index)
    setEditing(false)
    setAdding(false)
    setTaskText('')
    if (moveFocus && index > 1 && active > 1) document.getElementById(`person-${index}`)?.focus()
    if (index <= 1 || active <= 1) requestAnimationFrame(() => {
      window.scrollTo(0, 0)
      document.getElementById(index === 0 ? 'haruto-chapter' : index === 1 ? 'doyoung-chapter' : `person-${index}`)?.focus()
    })
  }

  function edit() {
    if (editing) {
      update(draft)
      setEditing(false)
      editButton.current?.focus()
    } else {
      setDraft({ journal: entry.journal, note: entry.note })
      setEditing(true)
    }
  }

  function addTask(event: FormEvent) {
    event.preventDefault()
    if (!taskText.trim()) return
    update({ tasks: [...entry.tasks, { text: taskText.trim(), done: false }] })
    setAdding(false)
    setTaskText('')
    requestAnimationFrame(() => addButton.current?.focus())
  }

  return <>
  <div hidden={active !== 0}><HarutoJournal onChapter={go} chapters={people.map(item => item.name)}/></div>
  <div hidden={active !== 1}><DoyoungJournal onChapter={go} chapters={people.map(item => item.name)}/></div>
  <div hidden={active <= 1} className="min-h-screen text-[#342840]" style={{ '--accent': person.color, '--wash': person.soft } as React.CSSProperties}>
    <header className="relative z-10 flex min-h-[76px] items-center justify-between gap-4 border-b border-[#e8dfef] bg-[#fdfafe] px-5 sm:px-8 lg:px-10">
      <div className="flex items-center gap-3">
        <div className="grid size-11 place-items-center rounded-[14px] bg-[#73549b] text-white shadow-[0_3px_8px_#62408733]"><Icon name="book" size={23}/></div>
        <div><div className="font-serif-cn text-[21px] leading-tight font-bold tracking-[.1em]">四季手账</div><div className="font-mono text-xs tracking-[.15em] text-[#665674]">THE JOURNAL CLUB</div></div>
      </div>
      <div className="flex items-center gap-2 rounded-full border border-[#e7dcef] bg-[#f5eef9] px-3 py-1.5 text-sm font-medium text-[#62447c] sm:px-4">
        <Icon name="spark" size={15}/><span>四人手账</span>
      </div>
    </header>

    <div className="mx-auto grid max-w-[1600px] lg:min-h-[calc(100vh-76px)] lg:grid-cols-[248px_minmax(0,1fr)]">
      <aside className="flex flex-col border-b border-[#e7deee] bg-[#faf6fc] px-5 py-5 lg:border-r lg:border-b-0 lg:px-5 lg:pt-10">
        <div className="mb-3 px-1 lg:mb-5 lg:px-3">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[.19em] text-[#725c85]"><span className="h-px w-4 bg-[#9a80b1]"/> JOURNAL KEEPERS</div>
          <h2 className="mt-1.5 font-serif-cn text-xl font-bold tracking-wide">手账主人</h2>
        </div>
        <div role="tablist" aria-label="选择手账主人" className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-1 lg:gap-2.5">
          {people.map((item, index) => <button type="button" role="tab" aria-selected={active === index} aria-controls="journal-panel" tabIndex={active === index ? 0 : -1} id={`person-${index}`} key={item.name}
            onClick={() => go(index)} onKeyDown={event => {
              if (['ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown', 'Home', 'End'].includes(event.key)) {
                event.preventDefault()
                go(event.key === 'Home' ? 0 : event.key === 'End' ? 3 : (active + (event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? 3 : 1)) % 4, true)
              }
            }}
            className={`flex min-h-[67px] items-center gap-2 rounded-2xl border px-2 text-left transition-colors sm:gap-3 lg:px-2.5 ${active === index ? 'border-[#dfcfea] shadow-[0_2px_4px_#5d39720a]' : 'border-transparent hover:bg-[#f1e9f6]'}`}
            style={active === index ? { backgroundColor: item.soft } : undefined}>
            <Avatar index={index}/>
            <span className="min-w-0 flex-1"><span className="block text-sm font-bold tracking-wide" style={{ color: active === index ? item.color : undefined }}>{item.name}</span><span className="mt-0.5 block text-sm text-[#685b71]">{item.theme}</span></span>
            {active === index && <span className="hidden size-2 shrink-0 rounded-full lg:block" style={{ backgroundColor: item.color }}/>}
          </button>)}
        </div>
        <div className="relative mt-auto hidden overflow-hidden rounded-[19px] border border-[#e9dff1] bg-[#f3eaf8] p-4 pb-5 lg:mb-7 lg:block">
          <Icon name="heart" size={19} className="mb-2 text-[#795894]"/>
          <p className="relative z-10 font-serif-cn text-sm leading-7 text-[#604c70]">日子平凡，<br/>但每一页都值得珍藏。</p>
          <Icon name="spark" size={53} className="absolute right-[-10px] bottom-[-8px] rotate-12 text-[#d9c5e8]"/>
        </div>
      </aside>

      <main className="min-w-0 bg-[radial-gradient(#d9cce5_0.8px,transparent_0.8px)] [background-size:17px_17px] px-4 pt-7 pb-6 sm:px-8 lg:px-10 lg:pt-9 xl:px-12">
        <div id="journal-panel" role="tabpanel" aria-labelledby={`person-${active}`} className="mx-auto max-w-[1120px]">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-x-5 gap-y-4">
            <div>
              <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold tracking-[.22em] text-[var(--accent)]"><Icon name="spark" size={15}/> THE DAILY SPREAD</div>
              <h1 className="font-serif-cn text-[34px] leading-tight font-bold tracking-[.055em] sm:text-[42px]">{person.name}的手账</h1>
              <p className="mt-2 text-sm leading-6 text-[#62536f]">记录一点日常，收藏一点喜欢。</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {editing && <button type="button" onClick={() => { setEditing(false); editButton.current?.focus() }} className="min-h-11 rounded-xl px-3 text-sm font-medium text-[var(--accent)] hover:bg-[var(--wash)]">取消</button>}
              <button ref={editButton} type="button" onClick={edit} className="flex min-h-11 items-center gap-2 rounded-xl border border-[#dccce8] bg-[#fffcff] px-4 text-sm font-semibold text-[var(--accent)] shadow-[0_2px_5px_#62427e13] hover:bg-[var(--wash)]"><Icon name={editing ? 'check' : 'edit'} size={17}/>{editing ? '保存手账' : '编辑手账'}</button>
            </div>
          </div>

          <div className="relative isolate grid rounded-[24px] border border-[#e4d6e8] bg-[#fcf9f4] shadow-[0_6px_0_-1px_#e5d8eb,0_11px_0_-2px_#eee4f2,0_18px_30px_-13px_#54356c50] md:grid-cols-2">
            <section aria-label="左页：日常记录" className="relative min-w-0 rounded-t-[24px] bg-[linear-gradient(90deg,#fffdf7_0%,#fffdf7_91%,#f3ebe8_100%)] px-6 pt-7 pb-5 md:rounded-t-none md:rounded-l-[24px] md:px-7 xl:px-9">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 rounded-full bg-[var(--wash)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)]"><Icon name="sun" size={15}/><span className="font-mono tracking-wide">{dateText}</span><span className="border-l border-current pl-2">{week}</span></div>
                <span className="font-mono text-xs tracking-[.12em] text-[#715d77]">01 / DIARY</span>
              </div>
              <h2 className="mt-5 font-serif-cn text-[24px] leading-snug font-bold tracking-wide xl:text-[29px]">{person.title}</h2>
              <div className="mt-2 h-[5px] w-[79px] -rotate-2 rounded-[50%] bg-[var(--wash)]"/>
              <div className="mt-3 min-h-[64px] bg-[repeating-linear-gradient(transparent_0px,transparent_31px,#ebe2e6_31px,#ebe2e6_32px)] text-sm leading-8 text-[#53445c]">
                {editing ? <textarea autoFocus aria-label="日常记录" className="block min-h-16 w-full resize-y bg-transparent leading-8" value={draft.journal} onChange={e => setDraft({ ...draft, journal: e.target.value })}/> : <p className="whitespace-pre-wrap">{entry.journal || '今天还没有写下日常。'}</p>}
              </div>
              <div className="relative mx-auto mt-5 mb-4 w-[87%] max-w-[320px]">
                <figure className="-rotate-3 border border-[#ebe0da] bg-[#fffefa] p-2 pb-1 shadow-[0_4px_9px_#614a6530]">
                  <div className="overflow-hidden rounded-[2px]"><Landscape index={active}/></div>
                  <figcaption className="py-1.5 text-center font-serif-cn text-sm tracking-[.18em] text-[#67526f]">{person.caption}</figcaption>
                </figure>
                <div aria-hidden="true" className="absolute -top-2 left-[34%] h-6 w-[34%] rotate-3 bg-[#d9c6edb5] [clip-path:polygon(1%_0,100%_0,97%_23%,100%_43%,97%_63%,100%_82%,98%_100%,0_100%,3%_79%,0_56%,3%_33%)] bg-[repeating-linear-gradient(45deg,transparent_0_4px,#fff5_4px_6px)]"/>
                <Sprig/>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 border-t border-dashed border-[#ded0df] pt-2.5">
                <span className="text-sm font-semibold text-[#62516c]">今日心情</span>
                <div className="flex gap-1">
                  {moods.map((mood, index) => <button type="button" key={mood.name} aria-label={mood.name} title={mood.name} aria-pressed={entry.mood === index} onClick={() => update({ mood: index })} className={`grid size-11 place-items-center rounded-xl border text-[var(--accent)] transition-colors ${entry.mood === index ? 'border-[#dccce7] bg-[var(--wash)]' : 'border-transparent hover:bg-[var(--wash)]'}`}><Icon name={mood.icon} size={20}/></button>)}
                </div>
              </div>
            </section>

            <section aria-label="右页：清单和便签" className="flex min-w-0 flex-col rounded-b-[24px] border-t border-dashed border-[#e5d7e5] bg-[linear-gradient(90deg,#f2ebea_0%,#fffdf8_8%)] px-6 pt-7 pb-5 md:rounded-b-none md:rounded-r-[24px] md:border-t-0 md:px-7 xl:px-9">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold tracking-[.2em] text-[var(--accent)]">LITTLE PLANS</span>
                <span className="font-mono text-xs tracking-[.12em] text-[#715d77]">02 / PLANNER</span>
              </div>
              <div className="mt-5 flex items-center justify-between gap-2">
                <h2 className="font-serif-cn text-[24px] leading-snug font-bold tracking-wide xl:text-[29px]">今日小清单</h2>
                <span aria-live="polite" className="shrink-0 rounded-full bg-[var(--wash)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)]">{done} / {entry.tasks.length} 完成</span>
              </div>
              <ul className="mt-2">
                {entry.tasks.map((task, index) => <li key={index} className="border-b border-dashed border-[#e6dce5]">
                  <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg text-sm leading-6 hover:bg-[var(--wash)]">
                    <input type="checkbox" checked={task.done} onChange={e => update({ tasks: entry.tasks.map((item, i) => i === index ? { ...item, done: e.target.checked } : item) })} className="peer sr-only"/>
                    <span className={`grid size-5 shrink-0 place-items-center rounded-[5px] border border-[var(--accent)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--accent)] ${task.done ? 'bg-[var(--accent)] text-white' : 'bg-white text-transparent'}`}><Icon name="check" size={14}/></span>
                    <span className={task.done ? 'text-[#675a70] line-through decoration-[#8b7796]' : ''}>{task.text}</span>
                  </label>
                </li>)}
              </ul>
              {adding ? <form className="mt-2 flex flex-wrap gap-2" onSubmit={addTask}>
                <input autoFocus aria-label="新待办" maxLength={70} value={taskText} onChange={e => setTaskText(e.target.value)} onKeyDown={e => { if (e.key === 'Escape') { setAdding(false); setTaskText(''); requestAnimationFrame(() => addButton.current?.focus()) } }} placeholder="写一件小事…" className="min-h-11 min-w-0 flex-1 rounded-lg border border-[#d9c7e3] bg-white px-2 text-sm"/>
                <button type="submit" className="min-h-11 rounded-lg bg-[var(--accent)] px-3 text-sm font-semibold text-white">添加</button>
              </form> : <button type="button" ref={addButton} onClick={() => setAdding(true)} className="mt-1 flex min-h-11 items-center gap-1 self-start rounded-lg px-1 text-sm font-semibold text-[var(--accent)] hover:bg-[var(--wash)]"><Icon name="plus" size={17}/>添加小事项</button>}
              <div className="relative mt-5 rotate-1 rounded-[4px] bg-[#f8edce] px-5 py-3.5 text-[#614c37] shadow-[2px_4px_7px_#67523622] lg:px-6">
                <div aria-hidden="true" className="absolute -top-2 right-8 h-[17px] w-[69px] rotate-9 bg-[#edcf89b3] [clip-path:polygon(2%_0,100%_0,96%_25%,100%_47%,96%_75%,98%_100%,0_100%,4%_75%,0_50%,4%_23%)]"/>
                <div className="flex items-center gap-2 text-sm font-bold"><Icon name="note" size={17}/>给自己的便签</div>
                {editing ? <textarea aria-label="给自己的便签" className="mt-1 block min-h-14 w-full resize-y bg-transparent font-serif-cn text-sm leading-7" value={draft.note} onChange={e => setDraft({ ...draft, note: e.target.value })}/> : <p className="mt-1 pr-5 font-serif-cn text-sm leading-7 whitespace-pre-wrap">{entry.note || '留一句话给自己。'}</p>}
                <Icon name="heart" size={22} className="absolute right-4 bottom-3 rotate-[-13deg] text-[#95683f]"/>
              </div>
              <div className="mt-auto flex items-center justify-end gap-2 pt-5 font-mono text-xs tracking-[.18em] text-[var(--accent)]"><Icon name="spark" size={13}/> LITTLE THINGS MATTER</div>
            </section>

            <div aria-hidden="true" className="pointer-events-none absolute top-[13%] bottom-[13%] left-1/2 z-10 hidden w-[33px] -translate-x-1/2 flex-col items-center justify-between md:flex">
              {Array.from({ length: 8 }, (_, index) => <div key={index} className="relative h-3 w-full">
                <span className="absolute top-0 left-0 size-2.5 rounded-full bg-[#b4a0b8] shadow-[inset_1px_2px_3px_#614c6b82]"/><span className="absolute top-0 right-0 size-2.5 rounded-full bg-[#b4a0b8] shadow-[inset_1px_2px_3px_#614c6b82]"/>
                <span className="absolute top-[2px] right-[3px] left-[3px] h-[5px] rounded-full bg-[linear-gradient(180deg,#9c7fa9,#e5d3e9_37%,#a486b3_72%,#8d7199)] shadow-[0_2px_2px_#4c35504f]"/>
              </div>)}
            </div>
          </div>

          <footer className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:gap-x-6">
            <button type="button" onClick={() => go(active - 1)} disabled={active === 0} className="flex min-h-11 items-center gap-1 rounded-xl px-2 text-sm font-medium text-[#61467b] hover:bg-[#f0e7f8] disabled:cursor-not-allowed disabled:text-[#716378] disabled:hover:bg-transparent"><Icon name="left" size={17}/>上一位</button>
            <span aria-live="polite" className="flex items-center gap-2 rounded-full border border-[#e3d7eb] bg-[#faf5fe] px-3 py-1.5 font-mono text-xs font-semibold tracking-[.16em] text-[var(--accent)]"><span className="size-1.5 rounded-full bg-[var(--accent)]"/>{number(active + 1)} / 04</span>
            <button type="button" onClick={() => go(active + 1)} disabled={active === people.length - 1} className="flex min-h-11 items-center gap-1 rounded-xl px-2 text-sm font-medium text-[#61467b] hover:bg-[#f0e7f8] disabled:cursor-not-allowed disabled:text-[#716378] disabled:hover:bg-transparent">下一位<Icon name="right" size={17}/></button>
          </footer>
        </div>
      </main>
    </div>
  </div></>
}
