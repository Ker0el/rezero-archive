import { useEffect, useRef } from 'react'
import { ArrowDown, BookOpen } from 'lucide-react'
import Magnetic from '../components/Magnetic'
import Particles from '../components/Particles'
import { ArchiveMark, StarDiamond } from '../components/Decor'
import { gsap } from '../lib/gsap'
import { img } from '../lib/assets'
import { scrollToTarget } from '../lib/motion'

export default function Hero({ ready }: { ready: boolean }) {
  const sectionRef = useRef<HTMLElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const wordRef = useRef<HTMLHeadingElement>(null)

  // Hide the copy until the preloader lifts, so nothing flashes underneath it.
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.set('[data-hero]', { autoAlpha: 0, y: 42 })
      gsap.set(mediaRef.current, { scale: 1.12 })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!ready) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set('[data-hero]', { autoAlpha: 1, y: 0 })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.08 })
      tl.to(mediaRef.current, { scale: 1, duration: 2.8, ease: 'power3.out' }, 0)
        .to('[data-hero]', { autoAlpha: 1, y: 0, duration: 1.25, stagger: 0.11 }, 0.18)

      // Scroll-away choreography
      gsap.to(mediaRef.current, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to(contentRef.current, {
        yPercent: -18,
        autoAlpha: 0.15,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: '85% top', scrub: true },
      })

      // Pointer parallax (mouse only)
      const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
      if (fine && mediaRef.current && wordRef.current) {
        const moveMediaX = gsap.quickTo(mediaRef.current, 'x', { duration: 1.1, ease: 'power3.out' })
        const moveMediaY = gsap.quickTo(mediaRef.current, 'y', { duration: 1.1, ease: 'power3.out' })
        const moveWordX = gsap.quickTo(wordRef.current, 'x', { duration: 1.2, ease: 'power3.out' })
        const moveWordY = gsap.quickTo(wordRef.current, 'y', { duration: 1.2, ease: 'power3.out' })
        const onMove = (e: PointerEvent) => {
          if (e.pointerType !== 'mouse') return
          const nx = e.clientX / window.innerWidth - 0.5
          const ny = e.clientY / window.innerHeight - 0.5
          moveMediaX(nx * -26)
          moveMediaY(ny * -16)
          moveWordX(nx * 14)
          moveWordY(ny * 10)
        }
        window.addEventListener('pointermove', onMove, { passive: true })
        return () => window.removeEventListener('pointermove', onMove)
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [ready])

  return (
    <section id="top" ref={sectionRef} className="relative h-[100svh] min-h-[620px] overflow-hidden bg-ink-950">
      <div ref={mediaRef} className="hero-media will-change-transform">
        <picture>
          <source media="(max-width: 768px)" srcSet={img('scenes/hero-emilia-sm.webp')} />
          <img
            src={img('scenes/hero-emilia.webp')}
            alt="艾米莉亚——晨光中的银发半精灵"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>

      {/* colour wash + light leaks */}
      <div className="hero-scrim" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-40 top-1/3 h-[42rem] w-[42rem] rounded-full opacity-45 blur-[110px]"
        style={{ background: 'radial-gradient(circle, rgba(79,141,255,.38), transparent 65%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[36rem] w-[36rem] rounded-full opacity-35 blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(212,175,106,.5), transparent 65%)' }}
        aria-hidden="true"
      />
      <Particles className="absolute inset-0 h-full w-full" />

      <div ref={contentRef} className="container-x relative z-10 flex h-full flex-col justify-center pb-28 pt-24 sm:pb-32">
        <div className="max-w-3xl">
          <div data-hero className="flex items-center gap-3.5">
            <ArchiveMark className="h-6 w-6 text-gold-soft" />
            <p className="font-serif-zh text-[0.78rem] font-medium tracking-[0.32em] text-silver/85 sm:text-sm">
              露格尼卡王国 <span className="mx-1 text-gold/70">·</span> 异世界档案馆
            </p>
          </div>

          <div data-hero className="relative mt-6 sm:mt-8">
            <span className="hero-wordmark-echo select-none" aria-hidden="true">
              Re:ZERO
            </span>
            <h1 ref={wordRef} className="hero-wordmark silver-gradient relative inline-block">
              Re<span className="colon">:</span>ZERO
            </h1>
          </div>

          <p
            data-hero
            className="mt-4 font-serif-zh text-[clamp(1.35rem,3vw,2.35rem)] font-bold tracking-[0.24em] text-silver sm:mt-6"
          >
            从零开始的异世界生活
          </p>

          <div data-hero className="mt-6 flex items-start gap-4 sm:mt-8">
            <span className="mt-2 hidden h-8 w-px bg-gradient-to-b from-gold-soft to-transparent sm:block" aria-hidden="true" />
            <p className="latin-italic max-w-2xl text-[1.05rem] leading-relaxed text-parchment/88 sm:text-[1.2rem]">
              If the world erases you a thousand times — begin again from zero, and bring her home.
            </p>
          </div>
          <p data-hero className="mt-2.5 max-w-2xl font-serif-zh text-[0.95rem] leading-[1.9] tracking-[0.06em] text-mist-400 sm:text-base">
            即使被世界抹去千百次，也要从零开始，把重要的人带回这个没有遗憾的明天。
          </p>

          <div data-hero className="mt-9 flex flex-wrap items-center gap-4 sm:mt-11">
            <Magnetic>
              <button type="button" className="btn btn-primary" onClick={() => scrollToTarget('#world')}>
                <BookOpen className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                进入异世界
              </button>
            </Magnetic>
            <Magnetic>
              <button type="button" className="btn btn-ghost" onClick={() => scrollToTarget('#characters')}>
                翻阅角色档案
                <ArrowDown className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
        <div className="container-x flex items-end justify-between gap-6 pb-6 sm:pb-8">
          <div data-hero className="flex items-center gap-4">
            <span className="scroll-cue-line" aria-hidden="true" />
            <span className="font-serif-zh text-[0.7rem] tracking-[0.32em] text-mist-400">向下滚动</span>
          </div>
          <div data-hero className="hidden items-center gap-6 text-right md:flex">
            <div>
              <p className="font-display text-[0.62rem] tracking-[0.3em] text-gold/80">ARCHIVE NO.</p>
              <p className="mt-1 font-display text-sm tracking-[0.22em] text-silver/90">LUGNICA · 001</p>
            </div>
            <span className="h-8 w-px bg-silver/15" aria-hidden="true" />
            <div>
              <p className="font-display text-[0.62rem] tracking-[0.3em] text-gold/80">CHRONICLE</p>
              <p className="mt-1 font-display text-sm tracking-[0.22em] text-silver/90">2016 — 2026</p>
            </div>
            <StarDiamond className="ml-1 h-3 w-3 text-gold/70" />
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink-950 to-transparent" aria-hidden="true" />
    </section>
  )
}
