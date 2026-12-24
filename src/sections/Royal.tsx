import { useEffect, useRef, useState } from 'react'
import { ArrowRight, MoveHorizontal } from 'lucide-react'
import { ArchiveSigil, CampEmblem, StarDiamond } from '../components/Decor'
import { CAMPS, ROYAL_INTRO, type Camp } from '../data/royal'
import { img } from '../lib/assets'
import { gsap } from '../lib/gsap'
import { usePrefersReducedMotion } from '../lib/motion'

function CampCard({ camp, stacked = false }: { camp: Camp; stacked?: boolean }) {
  return (
    <article
      className={`relative flex-none ${stacked ? 'w-full' : 'royal-panel'}`}
      style={{ ['--camp-accent' as string]: camp.accent }}
      aria-label={`${camp.name} · 候选者 ${camp.candidate}`}
    >
      <div className="corner-brackets relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-silver/10 bg-ink-900/75 md:flex-row">
        {/* accent atmosphere */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(60% 90% at 22% 50%, color-mix(in srgb, ${camp.accent} 28%, transparent), transparent 70%), linear-gradient(115deg, color-mix(in srgb, ${camp.accent} 10%, transparent), transparent 55%)`,
          }}
          aria-hidden="true"
        />
        <ArchiveSigil
          className="spin-slow pointer-events-none absolute -left-24 -top-24 h-[30rem] w-[30rem] opacity-[0.13]"
          style={{ color: camp.accent }}
        />

        {/* Portrait column */}
        <div className="relative min-h-[300px] flex-1 md:min-h-0 md:w-[42%] md:flex-none">
          <span
            className="pointer-events-none absolute left-4 top-4 select-none font-serif-zh text-[6.5rem] font-black leading-none text-white/[0.05] sm:text-[8rem]"
            aria-hidden="true"
          >
            {camp.candidate.slice(0, 1)}
          </span>
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 top-1/3"
            style={{ background: `radial-gradient(50% 55% at 50% 60%, color-mix(in srgb, ${camp.accent} 40%, transparent), transparent 72%)`, filter: 'blur(28px)' }}
            aria-hidden="true"
          />
          <img
            src={img(camp.art)}
            alt={`${camp.candidate} 官方立绘`}
            loading="lazy"
            decoding="async"
            className="absolute bottom-0 left-1/2 h-[88%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_26px_50px_rgba(0,0,0,0.6)] transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] hover:scale-[1.03]"
          />
          {/* secondary member cutouts */}
          {camp.members
            .filter((m) => m.art)
            .slice(0, 2)
            .map((m, i) => (
              <img
                key={m.name}
                src={img(m.art as string)}
                alt={`${m.name} 官方立绘`}
                loading="lazy"
                decoding="async"
                className="absolute bottom-0 h-[46%] w-auto max-w-none object-contain object-bottom opacity-95 drop-shadow-[0_16px_30px_rgba(0,0,0,0.6)]"
                style={i === 0 ? { left: '-2%' } : { right: '-2%', height: '38%' }}
              />
            ))}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink-900 to-transparent md:hidden" aria-hidden="true" />
          <p className="absolute bottom-4 left-5 hidden font-display text-[0.58rem] tracking-[0.32em] text-silver/55 md:block">
            OFFICIAL VISUAL · {camp.candidateEn.toUpperCase()}
          </p>
        </div>

        {/* Dossier column */}
        <div className="relative z-10 flex flex-1 flex-col justify-center px-6 pb-8 pt-6 sm:px-10 md:py-10 md:pl-4 md:pr-10 lg:pr-12">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="font-display text-[2.6rem] font-semibold leading-none text-gold-soft/90">{camp.numeral}</span>
              <div>
                <p className="font-display text-[0.6rem] tracking-[0.32em] text-gold/80 uppercase">{camp.en}</p>
                <h3 className="mt-1 font-serif-zh text-xl font-bold tracking-[0.14em] text-silver sm:text-2xl">{camp.name}</h3>
              </div>
            </div>
            <CampEmblem type={camp.emblem} className="royal-crest hidden h-16 w-16 flex-none sm:block" style={{ color: camp.accent }} />
          </div>

          <div className="mt-5 border-t border-silver/10 pt-5">
            <p className="font-display text-[0.6rem] tracking-[0.3em] text-mist-500">CANDIDATE · 王选候补者</p>
            <p className="mt-2 font-serif-zh text-[clamp(1.7rem,2.9vw,2.5rem)] font-black leading-tight tracking-[0.06em] text-silver">
              {camp.candidate}
            </p>
            <p className="latin-italic mt-1 text-lg text-mist-400">{camp.candidateEn}</p>
            <p className="mt-2.5 font-serif-zh text-[0.82rem] tracking-[0.1em]" style={{ color: camp.accent }}>
              {camp.title}
            </p>
          </div>

          <figure className="mt-4 border-l-2 py-0.5 pl-4" style={{ borderColor: camp.accent }}>
            <p className="font-serif-zh text-[0.98rem] font-semibold leading-relaxed tracking-[0.04em] text-silver/92">
              「{camp.proposal}」
            </p>
          </figure>

          <p className="mt-3 max-w-xl text-[0.84rem] leading-[1.85] text-mist-400">{camp.summary}</p>

          <div className="mt-5">
            <p className="font-display text-[0.58rem] tracking-[0.3em] text-gold/75">CAMP MEMBERS · 阵营成员</p>
            <div className="mt-2.5 flex flex-wrap gap-x-2 gap-y-2">
              {camp.members.map((m) => (
                <span
                  key={m.name}
                  className="inline-flex items-baseline gap-1.5 rounded-full border border-silver/12 bg-ink-950/45 px-3 py-1.5 text-[0.76rem] tracking-[0.04em] text-silver/88"
                >
                  <StarDiamond className="h-2 w-2 self-center" style={{ color: camp.accent }} />
                  {m.name}
                  <span className="text-[0.66rem] text-mist-500">· {m.role}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

function IntroPanel({ stacked = false }: { stacked?: boolean }) {
  return (
    <div
      className={`relative flex-none ${stacked ? 'w-full pb-10' : 'flex h-full w-[min(78vw,880px)] items-center pr-16'}`}
    >
      <div className="relative">
        <span
          className="pointer-events-none absolute -left-10 -top-24 select-none font-serif-zh text-[16rem] font-black leading-none text-silver/[0.03]"
          aria-hidden="true"
        >
          王
        </span>
        <div className="flex items-center gap-4">
          <span className="font-serif-zh text-sm font-semibold tracking-[0.3em] text-gold-soft">卷四 · 王选</span>
          <span className="h-px w-12 bg-gradient-to-r from-gold/70 to-transparent" aria-hidden="true" />
          <span className="kicker">{ROYAL_INTRO.kicker}</span>
        </div>
        <h2 className="mt-6 font-serif-zh text-[clamp(2.4rem,5.4vw,4.6rem)] font-black leading-[1.18] tracking-[0.05em] text-silver">
          {ROYAL_INTRO.title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <p className="mt-7 max-w-lg font-serif-zh text-[0.98rem] leading-[2] tracking-[0.04em] text-mist-400">
          {ROYAL_INTRO.body}
        </p>
        <div className="mt-8 flex items-center gap-3 font-serif-zh text-xs tracking-[0.26em] text-gold-soft/90">
          <MoveHorizontal className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          {stacked ? '下滑 · 查阅五份王选档案' : ROYAL_INTRO.note}
          {!stacked && <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />}
        </div>
      </div>
    </div>
  )
}

export default function Royal() {
  const reduced = usePrefersReducedMotion()
  const [pinned, setPinned] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const countRef = useRef<HTMLSpanElement>(null)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const update = () => setPinned(mq.matches && !reduced)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [reduced])

  useEffect(() => {
    if (!pinned) return
    const section = sectionRef.current
    const pin = pinRef.current
    const track = trackRef.current
    if (!section || !pin || !track) return

    const ctx = gsap.context(() => {
      const amount = () => Math.max(0, track.scrollWidth - window.innerWidth)
      const tween = gsap.to(track, {
        x: () => -amount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${amount()}`,
          pin,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress
            if (barRef.current) barRef.current.style.transform = `scaleX(${Math.max(0.02, p).toFixed(4)})`
            const idx = Math.min(CAMPS.length - 1, Math.floor(p * CAMPS.length + 0.02))
            setIndex((prev) => (prev === idx ? prev : idx))
            if (countRef.current) countRef.current.textContent = String(idx + 1).padStart(2, '0')
          },
        },
      })
      return () => tween.kill()
    }, section)

    return () => ctx.revert()
  }, [pinned])

  return (
    <section id="royal" ref={sectionRef} className="relative bg-ink-950">
      {pinned ? (
        <div ref={pinRef} className="relative h-[100svh] overflow-hidden">
          <div
            className="pointer-events-none absolute -left-40 top-1/4 h-[40rem] w-[40rem] rounded-full opacity-25 blur-[140px]"
            style={{ background: 'radial-gradient(circle, #d4af6a, transparent 65%)' }}
            aria-hidden="true"
          />
          <div ref={trackRef} className="absolute inset-y-0 left-0 flex h-full items-stretch pl-[clamp(1.5rem,5vw,5rem)] will-change-transform">
            <IntroPanel />
            {CAMPS.map((c) => (
              <div key={c.id} className="flex h-full flex-none items-stretch py-24 pr-8">
                <CampCard camp={c} />
              </div>
            ))}
            <div className="h-full w-[6vw] flex-none" aria-hidden="true" />
          </div>

          {/* HUD */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
            <div className="container-x flex items-end justify-between gap-6 pb-6">
              <div className="flex items-center gap-4">
                <span className="font-display text-[0.58rem] tracking-[0.32em] text-gold/80">ROYAL SELECTION · 王选档案</span>
                <span className="hidden h-px w-24 bg-silver/15 sm:block" aria-hidden="true" />
              </div>
              <div className="flex items-center gap-5">
                <div className="flex items-center gap-2">
                  {CAMPS.map((c, i) => (
                    <span
                      key={c.id}
                      className="h-1 rounded-full transition-all duration-500"
                      style={{ width: index === i ? 26 : 8, background: index === i ? c.accent : 'rgba(232,237,248,0.18)' }}
                    />
                  ))}
                </div>
                <span className="font-display text-sm tracking-[0.2em] text-silver/85 tabular-nums">
                  <span ref={countRef}>01</span>
                  <span className="text-mist-600"> / 0{CAMPS.length}</span>
                </span>
              </div>
            </div>
            <div className="h-[2px] w-full bg-silver/8">
              <div ref={barRef} className="h-full w-full origin-left scale-x-[0.02] bg-gradient-to-r from-gold via-gold-soft to-lilac" aria-hidden="true" />
            </div>
          </div>
        </div>
      ) : (
        <div className="container-x section-pad">
          <IntroPanel stacked />
          <div className="mt-6 flex flex-col gap-8">
            {CAMPS.map((c) => (
              <CampCard key={c.id} camp={c} stacked />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
