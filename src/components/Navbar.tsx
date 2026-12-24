import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { ArchiveMark } from './Decor'
import { lockScroll, scrollToTarget } from '../lib/motion'

const LINKS = [
  { id: 'world', label: '世界观' },
  { id: 'characters', label: '角色档案' },
  { id: 'return', label: '死亡回归' },
  { id: 'royal', label: '王选' },
  { id: 'map', label: '世界地图' },
  { id: 'timeline', label: '时间线' },
  { id: 'gallery', label: '画廊' },
]

export default function Navbar({ ready }: { ready: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id)
        }
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    lockScroll(open)
    return () => lockScroll(false)
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const go = (id: string) => {
    setOpen(false)
    // let the overlay release scroll lock before moving
    window.setTimeout(() => scrollToTarget(id === 'top' ? 0 : `#${id}`), open ? 120 : 0)
  }

  const solid = scrolled || open

  return (
    <>
      <header
        className={`nav-shell fixed inset-x-0 top-0 z-[100] border-b ${
          solid ? 'border-silver/10 bg-ink-950/78 backdrop-blur-xl' : 'border-transparent bg-transparent'
        } ${ready ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'}`}
        style={{ transition: 'transform .9s cubic-bezier(.16,1,.3,1), opacity .9s ease, background-color .5s ease, border-color .5s ease' }}
      >
        <div className="container-x flex items-center justify-between gap-6 py-3.5 lg:py-4">
          <button
            type="button"
            onClick={() => go('top')}
            className="group flex items-center gap-3 text-left"
            aria-label="返回首页"
          >
            <ArchiveMark className="h-9 w-9 text-gold-soft transition-transform duration-700 group-hover:rotate-90" />
            <span className="leading-none">
              <span className="block font-display text-[1.05rem] font-bold tracking-[0.14em] text-silver">
                Re<span className="text-gold-soft">:</span>ZERO
              </span>
              <span className="mt-1.5 block font-serif-zh text-[0.68rem] tracking-[0.3em] text-mist-400">
                露格尼卡档案馆
              </span>
            </span>
          </button>

          <nav className="hidden items-center gap-7 xl:gap-9 lg:flex" aria-label="主导航">
            {LINKS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => go(l.id)}
                className={`nav-link ${active === l.id ? 'is-active' : ''}`}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => go('gallery')}
              className="hidden items-center gap-2 rounded-full border border-gold/45 px-4 py-2 font-serif-zh text-xs font-semibold tracking-[0.2em] text-gold-soft transition-colors duration-300 hover:bg-gold/12 hover:text-white lg:inline-flex"
            >
              视觉档案
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border border-silver/15 text-silver transition-colors hover:border-gold/60 hover:text-gold-soft lg:hidden"
              aria-label={open ? '关闭菜单' : '打开菜单'}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        className={`fixed inset-0 z-[95] flex flex-col bg-ink-950/96 backdrop-blur-2xl transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="flex flex-1 flex-col justify-center px-7 pb-10 pt-24">
          <p className="kicker mb-8">Archive Index</p>
          <nav className="flex flex-col" aria-label="移动端导航">
            {LINKS.map((l, i) => (
              <button
                key={l.id}
                type="button"
                onClick={() => go(l.id)}
                className="group flex items-baseline gap-4 border-b border-silver/8 py-3.5 text-left"
                style={{ transitionDelay: `${i * 40}ms` }}
                tabIndex={open ? 0 : -1}
              >
                <span className="font-display text-[0.7rem] tracking-[0.2em] text-gold/70">0{i + 1}</span>
                <span className="font-serif-zh text-2xl font-bold tracking-[0.08em] text-silver transition-colors group-hover:text-gold-soft">
                  {l.label}
                </span>
              </button>
            ))}
          </nav>
          <p className="mt-10 font-serif-zh text-xs leading-relaxed tracking-[0.18em] text-mist-500">
            露格尼卡王国 · 异世界档案馆
            <br />
            从零开始的异世界生活 · 粉丝向主题站
          </p>
        </div>
      </div>
    </>
  )
}
