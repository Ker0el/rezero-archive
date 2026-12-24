import { useEffect, useMemo, useRef, useState } from 'react'
import { ArchiveSigil, StarDiamond } from '../components/Decor'
import Particles from '../components/Particles'
import { img } from '../lib/assets'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { getLenis, usePrefersReducedMotion } from '../lib/motion'

const STAGES = [
  {
    id: 'death',
    no: '01',
    cn: '死亡',
    en: 'Death',
    title: '世界，在眼前碎裂。',
    sub: ['疼痛、恐惧、不甘——然后是黑暗。', '那一刻，你以为一切都结束了。'],
    tally: '00',
    tint: 'rgba(22, 4, 10, 0.84)',
  },
  {
    id: 'return',
    no: '02',
    cn: '回归',
    en: 'Return by Death',
    title: '钟声倒转，时间回到原点。',
    sub: ['只有你，记得刚才发生过的一切。', '世界忘了，她不知道——而你什么也不能说。'],
    tally: '01',
    tint: 'rgba(14, 7, 38, 0.62)',
  },
  {
    id: 'price',
    no: '03',
    cn: '代价',
    en: 'The Price',
    title: '没有人会记得你死过多少次。',
    sub: ['每一次重来，都在心上留下一道裂痕。', '每一道裂痕，都只能由你独自背负。'],
    tally: '02',
    tint: 'rgba(4, 9, 24, 0.7)',
  },
  {
    id: 'defy',
    no: '04',
    cn: '改写',
    en: 'Defy Fate',
    title: '所以，这一次。',
    sub: ['要把命运，亲手改写。', '从零开始，直到没有人再消失。'],
    tally: '∞',
    tint: 'rgba(16, 12, 22, 0.34)',
  },
] as const

/** Fan-shaped shards that tile the whole stage when assembled. */
const CENTER: [number, number] = [50, 42]
const RIM: [number, number][] = [
  [0, 0],
  [36, 0],
  [72, 0],
  [100, 0],
  [100, 40],
  [100, 100],
  [58, 100],
  [0, 100],
  [0, 46],
]
const SCATTER_ROT = [16, -11, 13, -17, 19, -13, 12, -18, 15]

const SHARDS = RIM.map((p, i) => {
  const q = RIM[(i + 1) % RIM.length]
  const clip = `polygon(${CENTER[0]}% ${CENTER[1]}%, ${p[0]}% ${p[1]}%, ${q[0]}% ${q[1]}%)`
  const mx = (p[0] + q[0]) / 2 - CENTER[0]
  const my = (p[1] + q[1]) / 2 - CENTER[1]
  const len = Math.hypot(mx, my) || 1
  const dist = 26 + (i % 3) * 8
  return {
    clip,
    dx: (mx / len) * dist,
    dy: (my / len) * dist * 0.82,
    rot: SCATTER_ROT[i],
    scale: 1.04,
  }
})

function Chars({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {Array.from(text).map((ch, i) =>
        ch === ' ' ? (
          <span key={i} className="dr-char inline-block" aria-hidden="true">
            &nbsp;
          </span>
        ) : (
          <span key={i} className="inline-block overflow-hidden pb-[0.06em] align-bottom" aria-hidden="true">
            <span className="dr-char inline-block">{ch}</span>
          </span>
        ),
      )}
    </span>
  )
}

function StagePanel({ stage, index, pinned }: { stage: (typeof STAGES)[number]; index: number; pinned: boolean }) {
  return (
    <div className="dr-panel" data-dr-panel={index} style={pinned ? undefined : { position: 'relative', visibility: 'visible', opacity: 1, inset: 'auto' }}>
      <div className="max-w-4xl">
        <div className="dr-fade flex flex-wrap items-center gap-x-4 gap-y-1.5">
          <span className="font-display text-sm tracking-[0.3em] text-gold-soft">{stage.no}</span>
          <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
          <span className="font-display text-[0.68rem] font-semibold tracking-[0.36em] text-gold-soft uppercase">{stage.en}</span>
          <span className="font-serif-zh text-base tracking-[0.3em] text-silver/75">{stage.cn}</span>
        </div>
        <h3 className="dr-panel-title mt-6 text-silver drop-shadow-[0_6px_40px_rgba(0,0,0,0.8)]">
          <Chars text={stage.title} />
        </h3>
        <div className="dr-fade mt-7 space-y-1.5">
          {stage.sub.map((line) => (
            <p key={line} className="font-serif-zh text-[0.98rem] leading-[1.95] tracking-[0.06em] text-silver/82 sm:text-lg">
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function DeathReturn() {
  const reduced = usePrefersReducedMotion()
  const [pinned, setPinned] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const shardsRef = useRef<HTMLDivElement>(null)
  const tintRef = useRef<HTMLDivElement>(null)
  const warmRef = useRef<HTMLDivElement>(null)
  const tallyRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  const stageCount = STAGES.length

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const update = () => setPinned(mq.matches && !reduced)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [reduced])

  const shardEls = useMemo(() => SHARDS, [])

  useEffect(() => {
    if (!pinned) return
    const section = sectionRef.current
    const stage = stageRef.current
    if (!section || !stage) return

    const ctx = gsap.context(() => {
      const shards = gsap.utils.toArray<HTMLElement>('.dr-shard')
      const panels = gsap.utils.toArray<HTMLElement>('.dr-panel')
      const tint = tintRef.current
      const warm = warmRef.current

      gsap.set(panels, { autoAlpha: 0 })
      gsap.set(panels[0], { autoAlpha: 1 })

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.9,
          pin: stage,
          pinSpacing: false,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress
            const idx = p < 0.27 ? 0 : p < 0.54 ? 1 : p < 0.78 ? 2 : 3
            setActive((prev) => (prev === idx ? prev : idx))
            if (tallyRef.current) tallyRef.current.textContent = STAGES[idx].tally
            if (barRef.current) barRef.current.style.transform = `scaleX(${p.toFixed(4)})`
          },
        },
      })
      // Timeline is 100 "units" long; scrub maps scroll progress onto it.
      tl.to({}, { duration: 100 }, 0)

      // --- Shards: hold scattered, then rewind & reassemble at "Return" ---
      shards.forEach((el, i) => {
        const s = shardEls[i]
        gsap.set(el, { xPercent: s.dx, yPercent: s.dy, rotation: s.rot, scale: s.scale })
        tl.to(
          el,
          {
            xPercent: 0,
            yPercent: 0,
            rotation: 0,
            scale: 1,
            duration: 20,
            ease: 'power2.inOut',
          },
          8 + i * 0.5,
        )
      })
      // gentle continuous drift of the assembled picture
      tl.fromTo('.dr-shards', { scale: 1 }, { scale: 1.09, duration: 62, ease: 'none' }, 38)

      // --- Tints ---
      if (tint) {
        gsap.set(tint, { backgroundColor: STAGES[0].tint })
        tl.to(tint, { backgroundColor: STAGES[1].tint, duration: 14, ease: 'power1.inOut' }, 12)
        tl.to(tint, { backgroundColor: STAGES[2].tint, duration: 10, ease: 'power1.inOut' }, 50)
        tl.to(tint, { backgroundColor: STAGES[3].tint, duration: 10, ease: 'power1.inOut' }, 76)
      }
      if (warm) {
        gsap.set(warm, { opacity: 0 })
        tl.to(warm, { opacity: 1, duration: 16, ease: 'power1.inOut' }, 76)
      }

      // --- Panels ---
      const swap = (from: number, to: number, outAt: number) => {
        const outPanel = panels[from]
        const inPanel = panels[to]
        tl.to(outPanel, { autoAlpha: 0, y: -36, duration: 5, ease: 'power2.in' }, outAt)
        tl.set(outPanel, { y: 0 }, outAt + 5.1)
        tl.set(inPanel, { autoAlpha: 1 }, outAt + 5.1)
        tl.fromTo(
          inPanel.querySelectorAll('.dr-char'),
          { yPercent: 112, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 7, stagger: 0.45, ease: 'power3.out' },
          outAt + 5.2,
        )
        tl.fromTo(
          inPanel.querySelectorAll('.dr-fade'),
          { y: 26, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 6, stagger: 1.1, ease: 'power2.out' },
          outAt + 7,
        )
      }

      // First panel is readable from the very first pixel of scroll
      gsap.set(panels[0].querySelectorAll('.dr-char'), { yPercent: 0, autoAlpha: 1 })
      gsap.set(panels[0].querySelectorAll('.dr-fade'), { y: 0, autoAlpha: 1 })
      // hide the first panel's copy as the picture reassembles
      tl.to(panels[0], { autoAlpha: 0, y: -36, duration: 5, ease: 'power2.in' }, 22)
      tl.set(panels[0], { y: 0 }, 27.1)

      // panel 1 enters at 27
      tl.set(panels[1], { autoAlpha: 1 }, 27.1)
      tl.fromTo(
        panels[1].querySelectorAll('.dr-char'),
        { yPercent: 112, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1, duration: 9, stagger: 0.55, ease: 'power3.out' },
        27.6,
      )
      tl.fromTo(
        panels[1].querySelectorAll('.dr-fade'),
        { y: 26, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 6, stagger: 1.3, ease: 'power2.out' },
        29.5,
      )
      swap(1, 2, 49)
      swap(2, 3, 73)
    }, section)

    // keep trigger positions accurate after fonts/layout settle
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => {
      window.clearTimeout(t)
      ctx.revert()
    }
  }, [pinned, shardEls, stageCount])

  const jumpTo = (i: number) => {
    const section = sectionRef.current
    if (!section) return
    const top = section.getBoundingClientRect().top + window.scrollY
    const extra = section.offsetHeight - window.innerHeight
    const targets = [0.1, 0.4, 0.64, 0.9]
    const y = top + extra * targets[i]
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(y, { duration: 1.5 })
    else window.scrollTo({ top: y, behavior: 'smooth' })
  }

  return (
    <section id="return" ref={sectionRef} className={`relative bg-[#04060d] ${pinned ? 'h-[440vh]' : ''}`}>
      {pinned ? (
        <div ref={stageRef} className="dr-stage">
          <div ref={tintRef} className="dr-tint" aria-hidden="true" />
          <div className="dr-shards" ref={shardsRef} aria-hidden="true">
            {shardEls.map((s, i) => (
              <div key={i} className="dr-shard" style={{ clipPath: s.clip }}>
                <img src={img('scenes/shards.webp')} alt="" draggable={false} />
              </div>
            ))}
          </div>
          <div ref={warmRef} className="dr-tint" style={{ background: 'radial-gradient(75% 75% at 58% 42%, rgba(244,214,160,0.42), transparent 72%)', opacity: 0 }} aria-hidden="true" />
          <div className="vignette pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink-950/85 via-ink-950/25 to-transparent" aria-hidden="true" />
          <ArchiveSigil className="spin-slow pointer-events-none absolute -right-40 top-1/2 h-[44rem] w-[44rem] -translate-y-1/2 text-lilac/14" />
          <Particles className="absolute inset-0 h-full w-full" density={16} speed={0.7} />

          <div className="dr-ghost-word" aria-hidden="true">
            死亡回归
          </div>

          {STAGES.map((s, i) => (
            <StagePanel key={s.id} stage={s} index={i} pinned />
          ))}

          {/* HUD */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
            <div className="container-x flex items-end justify-between gap-6 pb-7">
              <div className="flex items-end gap-5">
                <div>
                  <p className="font-display text-[0.58rem] tracking-[0.32em] text-gold/80">RETURN COUNT</p>
                  <p className="mt-1 font-display text-2xl font-semibold tracking-[0.14em] text-silver/90 tabular-nums">
                    <span ref={tallyRef}>00</span>
                    <span className="ml-2 font-serif-zh text-xs font-normal tracking-[0.24em] text-mist-500">轮回记录</span>
                  </p>
                </div>
              </div>
              <div className="pointer-events-auto hidden items-center gap-5 sm:flex">
                {STAGES.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => jumpTo(i)}
                    className={`group flex items-center gap-2 font-serif-zh text-xs tracking-[0.2em] transition-colors duration-300 ${
                      active === i ? 'text-silver' : 'text-mist-600 hover:text-mist-400'
                    }`}
                    aria-label={`跳转至第 ${s.no} 段：${s.cn}`}
                  >
                    <span
                      className="grid h-6 w-6 place-items-center rounded-full border font-display text-[0.56rem] transition-all duration-500"
                      style={{
                        borderColor: active === i ? '#e9cf9a' : 'rgba(232,237,248,0.18)',
                        background: active === i ? 'rgba(233,207,154,0.16)' : 'transparent',
                        color: active === i ? '#e9cf9a' : undefined,
                      }}
                    >
                      {s.no}
                    </span>
                    {s.cn}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-[2px] w-full bg-silver/8">
              <div ref={barRef} className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-witch via-lilac to-gold-soft" aria-hidden="true" />
            </div>
          </div>
        </div>
      ) : (
        /* Stacked fallback: mobile & reduced motion */
        <div className="relative">
          <div className="container-x pt-20 sm:pt-28">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="font-serif-zh text-sm font-semibold tracking-[0.3em] text-gold-soft">卷三 · 命运叙事</span>
              <span className="h-px w-12 bg-gradient-to-r from-gold/70 to-transparent" aria-hidden="true" />
              <span className="kicker">Return by Death</span>
            </div>
            <h2 className="title-xl mt-6 max-w-3xl text-balance text-silver">死亡回归：把命运，亲手改写</h2>
            <p className="mt-6 max-w-xl font-serif-zh text-[0.98rem] leading-[2] text-mist-400">
              死亡不是终点，而是回到原点的钟声。四段旅程，讲述菜月昴唯一不能对任何人说起的能力。
            </p>
          </div>
          {STAGES.map((s) => (
            <div key={s.id} className="relative flex min-h-[78svh] items-center overflow-hidden py-20">
              <div className="absolute inset-0">
                <img src={img('scenes/shards.webp')} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-[50%_36%]" />
              </div>
              <div className="absolute inset-0" style={{ backgroundColor: s.tint }} aria-hidden="true" />
              <div className="vignette absolute inset-0" aria-hidden="true" />
              <div className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 select-none font-serif-zh text-6xl font-black leading-none text-white/[0.06] [writing-mode:vertical-rl]">
                死亡回归
              </div>
              <StarDiamond className="pointer-events-none absolute right-10 top-10 h-16 w-16 text-lilac/20" />
              <div className="container-x relative z-10">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    <span className="font-display text-sm tracking-[0.3em] text-gold-soft">{s.no}</span>
                    <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
                    <span className="font-display text-[0.68rem] font-semibold tracking-[0.36em] text-gold-soft uppercase">{s.en}</span>
                    <span className="font-serif-zh text-base tracking-[0.3em] text-silver/75">{s.cn}</span>
                  </div>
                  <h3 className="mt-5 font-serif-zh text-[clamp(2rem,7.5vw,3.6rem)] font-black leading-[1.18] tracking-[0.05em] text-silver drop-shadow-[0_6px_40px_rgba(0,0,0,0.8)]">
                    {s.title}
                  </h3>
                  <div className="mt-6 space-y-1.5">
                    {s.sub.map((line) => (
                      <p key={line} className="font-serif-zh text-[0.95rem] leading-[1.95] tracking-[0.05em] text-silver/82 sm:text-lg">
                        {line}
                      </p>
                    ))}
                  </div>
                  <p className="mt-8 font-display text-2xl tracking-[0.14em] text-silver/70 tabular-nums">
                    {s.tally}
                    <span className="ml-2 font-serif-zh text-xs font-normal tracking-[0.24em] text-mist-500">轮回记录</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
