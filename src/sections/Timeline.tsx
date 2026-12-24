import { useEffect, useRef, useState } from 'react'
import { Eye, EyeOff, Lock, ShieldCheck, Unlock } from 'lucide-react'
import SectionIntro from '../components/SectionIntro'
import { StarDiamond } from '../components/Decor'
import { TIMELINE, type TimelineEntry } from '../data/timeline'
import { img } from '../lib/assets'
import { gsap } from '../lib/gsap'
import { scrollToTarget } from '../lib/motion'

function SpoilerBlock({
  entry,
  protect,
  revealed,
  onReveal,
  onHide,
}: {
  entry: TimelineEntry
  protect: boolean
  revealed: boolean
  onReveal: () => void
  onHide: () => void
}) {
  const shown = !protect || revealed
  return (
    <div className="spoiler-wrap" data-revealed={shown}>
      <div className="spoiler-content rounded-xl border border-silver/10 bg-ink-900/80 p-5">
        <div className="mb-2.5 flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 font-display text-[0.58rem] tracking-[0.3em] text-crimson/90">
            <Lock className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
            SPOILER · 深度剧透
          </p>
          {protect && revealed && (
            <button
              type="button"
              onClick={onHide}
              className="inline-flex items-center gap-1.5 rounded-full border border-silver/15 px-2.5 py-1 text-[0.66rem] tracking-[0.14em] text-mist-400 transition-colors hover:border-silver/35 hover:text-silver"
            >
              <EyeOff className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
              收起
            </button>
          )}
        </div>
        <p className="font-serif-zh text-[0.95rem] leading-[2] tracking-[0.03em] text-silver/88">{entry.spoiler}</p>
      </div>
      <button
        type="button"
        className="spoiler-cover"
        onClick={onReveal}
        aria-label={`显示${entry.season}的剧透内容`}
        tabIndex={shown ? -1 : 0}
      >
        <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/50 bg-ink-950/70 text-gold-soft">
          <Eye className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <span className="font-serif-zh text-sm font-semibold tracking-[0.16em] text-silver">剧透内容已模糊处理</span>
        <span className="text-xs tracking-[0.18em] text-mist-400">点击显示 · 谨慎阅读</span>
      </button>
    </div>
  )
}

export default function Timeline() {
  const [protect, setProtect] = useState(true)
  const [revealed, setRevealed] = useState<Set<string>>(new Set())
  const [active, setActive] = useState(TIMELINE[0].id)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const entries = gsap.utils.toArray<HTMLElement>('[data-tl-entry]')
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.tlEntry || '')
        }
      },
      { rootMargin: '-38% 0px -48% 0px' },
    )
    entries.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-tl-media]').forEach((box) => {
        const image = box.querySelector('img')
        if (image) {
          gsap.fromTo(image, { yPercent: -7, scale: 1.16 }, {
            yPercent: 7,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true },
          })
        }
        gsap.fromTo(
          box,
          { clipPath: 'inset(12% 8% 12% 8% round 14px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 14px)',
            ease: 'power2.out',
            duration: 1.4,
            scrollTrigger: { trigger: box, start: 'top 84%', once: true },
          },
        )
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const toggleReveal = (id: string) =>
    setRevealed((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const toggleProtect = () => {
    setProtect((p) => {
      const next = !p
      if (next) setRevealed(new Set())
      return next
    })
  }

  const activeEntry = TIMELINE.find((t) => t.id === active) ?? TIMELINE[0]

  return (
    <section id="timeline" ref={sectionRef} className="relative overflow-hidden bg-ink-950 section-pad">
      <div
        className="pointer-events-none absolute right-[-10%] top-[10%] h-[42rem] w-[42rem] rounded-full opacity-[0.18] blur-[140px]"
        style={{ background: 'radial-gradient(circle, #4f8dff, transparent 65%)' }}
        aria-hidden="true"
      />
      <div className="container-x relative">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionIntro chapter="卷六 · 故事时间线" zh="四度启程，六段篇章" en="Chronicle" />
          <div className="flex flex-col items-start gap-3 pb-2 sm:items-end" data-reveal>
            <button
              type="button"
              role="switch"
              aria-checked={protect}
              onClick={toggleProtect}
              className="group inline-flex items-center gap-3 rounded-full border border-silver/15 bg-ink-900/70 py-2 pl-4 pr-2 text-left transition-colors duration-300 hover:border-gold/45"
            >
              <span className="flex items-center gap-2">
                {protect ? (
                  <ShieldCheck className="h-4 w-4 text-emerald-300/90" strokeWidth={1.6} aria-hidden="true" />
                ) : (
                  <Unlock className="h-4 w-4 text-crimson/90" strokeWidth={1.6} aria-hidden="true" />
                )}
                <span className="font-serif-zh text-[0.8rem] tracking-[0.16em] text-silver/90">
                  剧透保护
                  <span className={`ml-2 text-xs ${protect ? 'text-emerald-300/85' : 'text-crimson/90'}`}>
                    {protect ? '已开启' : '已关闭'}
                  </span>
                </span>
              </span>
              <span className={`relative h-6 w-11 rounded-full transition-colors duration-400 ${protect ? 'bg-gold/80' : 'bg-silver/15'}`}>
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-ink-950 transition-all duration-400 ease-[cubic-bezier(.16,1,.3,1)] ${
                    protect ? 'left-[22px]' : 'left-0.5'
                  }`}
                />
              </span>
            </button>
            <p className="max-w-xs text-xs leading-relaxed tracking-[0.06em] text-mist-500 sm:text-right">
              默认隐藏关键剧情。关闭保护或逐条点击，即可展开深度剧透。
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          {/* Sticky chronicle index */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="relative hidden lg:block" data-reveal>
                <p className="kicker">Chronicle Index</p>
                <div className="mt-5 border-l border-silver/12 pl-6">
                  {TIMELINE.map((t) => {
                    const isActive = t.id === activeEntry.id
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => scrollToTarget(`#tl-${t.id}`)}
                        className="group block w-full border-b border-silver/8 py-4 text-left last:border-b-0"
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className="font-display text-2xl font-semibold tracking-[0.08em] transition-colors duration-400"
                            style={{ color: isActive ? t.accent : 'rgba(139,151,181,0.6)' }}
                          >
                            {t.year.slice(0, 4)}
                          </span>
                          <span className={`font-serif-zh text-sm tracking-[0.16em] transition-colors duration-300 ${isActive ? 'text-silver' : 'text-mist-500 group-hover:text-mist-400'}`}>
                            {t.season}
                          </span>
                          {isActive && <StarDiamond className="ml-auto h-3 w-3" style={{ color: t.accent }} />}
                        </span>
                        <span className={`mt-1 block font-serif-zh text-xs tracking-[0.08em] transition-colors duration-300 ${isActive ? 'text-mist-400' : 'text-mist-600'}`}>
                          {t.arcs[0]}
                        </span>
                      </button>
                    )
                  })}
                </div>
                <div className="mt-8 rounded-xl border border-silver/10 bg-ink-900/60 p-5">
                  <p className="font-display text-[0.6rem] tracking-[0.3em] text-gold/80">NOW READING</p>
                  <p className="mt-3 font-serif-zh text-[2rem] font-black leading-none tracking-[0.06em] text-silver/92">
                    {activeEntry.year.slice(0, 4)}
                  </p>
                  <p className="mt-2 font-serif-zh text-sm tracking-[0.14em] text-gold-soft">{activeEntry.season} · {activeEntry.episodes}</p>
                  <p className="mt-3 font-serif-zh text-[0.86rem] leading-relaxed text-mist-400">{activeEntry.title}</p>
                </div>
              </div>
              {/* Mobile season chips */}
              <div className="flex gap-2 overflow-x-auto pb-2 lg:hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {TIMELINE.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => scrollToTarget(`#tl-${t.id}`)}
                    className={`flex-none rounded-full border px-4 py-2 font-serif-zh text-xs tracking-[0.14em] transition-colors ${
                      t.id === activeEntry.id ? 'border-gold/60 text-gold-soft' : 'border-silver/12 text-mist-400'
                    }`}
                  >
                    {t.year.slice(0, 4)} · {t.season}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Entries */}
          <div className="relative lg:col-span-8">
            <div className="absolute bottom-8 left-[7px] top-3 w-px bg-gradient-to-b from-transparent via-silver/15 to-transparent sm:left-[11px]" aria-hidden="true" />
            <div className="space-y-20 sm:space-y-28">
              {TIMELINE.map((t, i) => {
                const isActive = t.id === activeEntry.id
                const shown = !protect || revealed.has(t.id)
                return (
                  <article key={t.id} id={`tl-${t.id}`} data-tl-entry={t.id} className="relative scroll-mt-28 pl-8 sm:pl-12">
                    {/* node */}
                    <span
                      className="absolute left-0 top-2 grid h-[15px] w-[15px] place-items-center rounded-full border transition-all duration-500 sm:h-[23px] sm:w-[23px]"
                      style={{
                        borderColor: isActive ? t.accent : 'rgba(232,237,248,0.2)',
                        background: isActive ? `color-mix(in srgb, ${t.accent} 24%, #04070f)` : '#04070f',
                        boxShadow: isActive ? `0 0 22px ${t.accent}88` : 'none',
                      }}
                      aria-hidden="true"
                    >
                      <span className="hidden h-1.5 w-1.5 rounded-full sm:block" style={{ background: isActive ? t.accent : 'rgba(232,237,248,0.3)' }} />
                    </span>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <span className="font-display text-[0.66rem] tracking-[0.3em] text-gold/80">CHAPTER {String(i + 1).padStart(2, '0')}</span>
                      <span className="h-px w-8 bg-gold/40" aria-hidden="true" />
                      <span className="font-serif-zh text-sm font-semibold tracking-[0.18em]" style={{ color: t.accent }}>
                        {t.season}
                      </span>
                      <span className="font-display text-xs tracking-[0.18em] text-mist-500">{t.year}</span>
                      <span className="rounded-full border border-silver/12 px-2.5 py-0.5 text-[0.68rem] tracking-[0.12em] text-mist-400">
                        {t.episodes}
                      </span>
                    </div>

                    {/* Visual */}
                    <div data-tl-media className="corner-brackets relative mt-5 overflow-hidden rounded-[14px] border border-silver/10 bg-ink-900">
                      <img
                        src={img(t.image)}
                        alt={t.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-video w-full scale-[1.04] object-cover will-change-transform"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" aria-hidden="true" />
                      <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2.5">
                        <span className="grid h-9 w-9 place-items-center rounded-full border border-silver/25 bg-ink-950/55 font-display text-[0.68rem] text-gold-soft backdrop-blur-sm">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-[0.58rem] tracking-[0.3em] text-silver/75">SEASON {String(i + 1).padStart(2, '0')}</span>
                      </div>
                    </div>

                    {/* Copy */}
                    <h3 className="mt-6 font-serif-zh text-[clamp(1.55rem,2.6vw,2.25rem)] font-black leading-snug tracking-[0.05em] text-silver">
                      {t.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {t.arcs.map((a) => (
                        <span
                          key={a}
                          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-serif-zh text-[0.72rem] tracking-[0.12em]"
                          style={{ background: `color-mix(in srgb, ${t.accent} 14%, transparent)`, color: t.accent }}
                        >
                          <StarDiamond className="h-2 w-2" />
                          {a}
                        </span>
                      ))}
                    </div>
                    <p className="mt-4 max-w-2xl font-serif-zh text-[0.95rem] leading-[2.05] tracking-[0.03em] text-silver/85">
                      {t.synopsis}
                    </p>

                    <div className="mt-5 max-w-2xl">
                      <SpoilerBlock
                        entry={t}
                        protect={protect}
                        revealed={revealed.has(t.id)}
                        onReveal={() => toggleReveal(t.id)}
                        onHide={() => toggleReveal(t.id)}
                      />
                      {!protect && (
                        <p className="mt-2 text-[0.68rem] tracking-[0.12em] text-crimson/80">剧透保护已关闭 · 当前显示全部剧透内容</p>
                      )}
                      {protect && shown && <span className="sr-only">已显示剧透</span>}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2">
                      <span className="mr-1 font-display text-[0.58rem] tracking-[0.3em] text-gold/70">CAST</span>
                      {t.characters.map((c) => (
                        <span key={c} className="rounded-full bg-silver/[0.06] px-3 py-1 font-serif-zh text-[0.74rem] tracking-[0.08em] text-silver/80">
                          {c}
                        </span>
                      ))}
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
