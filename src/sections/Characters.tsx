import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import SectionIntro from '../components/SectionIntro'
import CharacterModal from '../components/CharacterModal'
import { StarDiamond } from '../components/Decor'
import { CHARACTERS, type Character } from '../data/characters'
import { img } from '../lib/assets'
import { gsap } from '../lib/gsap'

export default function Characters() {
  const [activeId, setActiveId] = useState(CHARACTERS[1].id)
  const [modalChar, setModalChar] = useState<Character | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const tiltRef = useRef<HTMLDivElement>(null)

  const active = useMemo(() => CHARACTERS.find((c) => c.id === activeId) ?? CHARACTERS[0], [activeId])

  // Warm the cache so switching characters never flashes an empty frame.
  useEffect(() => {
    const idle = window.setTimeout(() => {
      CHARACTERS.forEach((c) => {
        if (c.art) {
          const i = new Image()
          i.src = img(c.art)
        }
        if (c.face) {
          const f = new Image()
          f.src = img(c.face)
        }
      })
    }, 1200)
    return () => window.clearTimeout(idle)
  }, [])

  // 3D tilt on the stage figure (mouse only)
  useEffect(() => {
    const stage = stageRef.current
    const tilt = tiltRef.current
    if (!stage || !tilt) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.set(tilt, { transformPerspective: 1100, transformOrigin: '50% 60%' })
    const rx = gsap.quickTo(tilt, 'rotationX', { duration: 0.7, ease: 'power3.out' })
    const ry = gsap.quickTo(tilt, 'rotationY', { duration: 0.7, ease: 'power3.out' })
    const tx = gsap.quickTo(tilt, 'x', { duration: 0.7, ease: 'power3.out' })
    const ty = gsap.quickTo(tilt, 'y', { duration: 0.7, ease: 'power3.out' })

    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect()
      const nx = (e.clientX - r.left) / r.width - 0.5
      const ny = (e.clientY - r.top) / r.height - 0.5
      ry(nx * 12)
      rx(-ny * 8)
      tx(nx * 26)
      ty(ny * 14)
    }
    const onLeave = () => {
      rx(0)
      ry(0)
      tx(0)
      ty(0)
    }
    stage.addEventListener('pointermove', onMove)
    stage.addEventListener('pointerleave', onLeave)
    return () => {
      stage.removeEventListener('pointermove', onMove)
      stage.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <section
      id="characters"
      className="relative overflow-hidden bg-ink-900 section-pad"
      style={{ ['--char-accent' as string]: active.accent }}
    >
      {/* accent wash that follows the chosen character */}
      <div
        className="pointer-events-none absolute right-[-12%] top-[18%] h-[60rem] w-[60rem] rounded-full opacity-30 blur-[150px] transition-[background] duration-[1400ms]"
        style={{ background: `radial-gradient(circle, ${active.accent}, transparent 62%)` }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink-950 to-transparent"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionIntro chapter="卷二 · 角色档案" zh="九份命运，一部异世界" en="Character Archive" />
          <p className="max-w-sm pb-2 text-sm leading-[1.95] text-mist-400 lg:text-right" data-reveal>
            从王都的贫民窟到砂海尽头的监视塔——九位与「命运」正面相遇的人。
            <br className="hidden sm:block" />
            选择左侧名录，或点击立绘，翻开属于他们的档案。
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-[minmax(230px,280px)_minmax(0,1fr)] lg:gap-12">
          {/* Desktop index list */}
          <aside className="hidden lg:block" data-reveal>
            <p className="kicker mb-3">Index</p>
            <div role="listbox" aria-label="角色名录" className="border-t border-silver/10">
              {CHARACTERS.map((c) => {
                const isActive = c.id === activeId
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    className="char-list-item group"
                    data-active={isActive}
                    style={{ ['--char-accent' as string]: c.accent }}
                    onClick={() => setActiveId(c.id)}
                    onMouseEnter={() => setActiveId(c.id)}
                  >
                    <span className="font-display text-[0.66rem] tracking-[0.2em] text-gold/70">{c.no}</span>
                    <span className="min-w-0 flex-1">
                      <span className="char-list-name block truncate font-serif-zh text-[1.02rem] font-semibold tracking-[0.1em] text-silver/70 transition-colors duration-300">
                        {c.name}
                      </span>
                      <span className="mt-0.5 block truncate font-display text-[0.58rem] tracking-[0.22em] text-mist-600 uppercase">
                        {c.en}
                      </span>
                    </span>
                    {c.sealed && (
                      <span className="rounded border border-witch/40 px-1.5 py-0.5 text-[0.58rem] tracking-[0.16em] text-witch/90">
                        封存
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
            <p className="mt-5 font-display text-[0.56rem] leading-relaxed tracking-[0.26em] text-mist-600">
              OFFICIAL CHARACTER VISUALS · RE:ZERO ANIME
            </p>
          </aside>

          {/* Mobile/tablet selector */}
          <div className="min-w-0 lg:hidden" data-reveal>
            <p className="kicker mb-3">Index</p>
            <div className="flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {CHARACTERS.map((c) => {
                const isActive = c.id === activeId
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveId(c.id)}
                    aria-pressed={isActive}
                    className={`flex-none rounded-full border px-4 py-2 font-serif-zh text-sm tracking-[0.12em] transition-all duration-300 ${
                      isActive ? 'border-transparent text-ink-950' : 'border-silver/15 text-silver/75'
                    }`}
                    style={isActive ? { background: c.accent } : undefined}
                  >
                    {c.name}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Stage */}
          <div
            ref={stageRef}
            className="relative flex min-h-[560px] min-w-0 flex-col justify-end lg:min-h-[760px] lg:block"
            data-reveal
          >
            {/* Ghost words */}
            <span
              className="pointer-events-none absolute left-0 top-2 select-none font-serif-zh text-[clamp(6rem,16vw,15rem)] font-black leading-none text-white/[0.028] lg:top-4"
              aria-hidden="true"
            >
              {active.kanji}
            </span>
            <span
              className="pointer-events-none absolute bottom-0 right-0 hidden select-none font-display text-[clamp(4rem,9vw,8rem)] font-black leading-none tracking-[0.04em] text-transparent lg:block"
              style={{ WebkitTextStroke: `1px color-mix(in srgb, ${active.accent} 30%, transparent)` }}
              aria-hidden="true"
            >
              {active.en.split(' ')[0].toUpperCase()}
            </span>

            <div className="char-stage-glow" aria-hidden="true" />

            {/* Character figure */}
            <div className="pointer-events-none relative z-10 mx-auto flex h-[58vh] max-h-[560px] w-full items-end justify-center lg:absolute lg:inset-y-0 lg:right-[2%] lg:mx-0 lg:h-auto lg:max-h-none lg:w-[58%]">
              {active.sealed || !active.art ? (
                <div key={active.id} className="char-enter relative flex h-full w-full items-center justify-center">
                  <div className="relative h-full max-h-[540px] w-[78%] max-w-[360px]">
                    <StarDiamond className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 text-witch/15 spin-slow" />
                    <svg viewBox="0 0 240 400" className="absolute inset-0 mx-auto h-full" aria-hidden="true">
                      <defs>
                        <linearGradient id="stage-seal" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#2a0f4d" />
                          <stop offset="0.5" stopColor="#130927" />
                          <stop offset="1" stopColor="#05030c" />
                        </linearGradient>
                        <radialGradient id="stage-halo" cx="50%" cy="30%" r="62%">
                          <stop offset="0" stopColor="#b477ff" stopOpacity="0.62" />
                          <stop offset="1" stopColor="#b477ff" stopOpacity="0" />
                        </radialGradient>
                      </defs>
                      <ellipse cx="120" cy="150" rx="118" ry="170" fill="url(#stage-halo)" />
                      <path
                        d="M120 34c-30 0-52 26-52 62 0 24 8 42 20 54-34 18-58 52-64 104-4 34 6 62 18 82h156c12-20 22-48 18-82-6-52-30-86-64-104 12-12 20-30 20-54 0-36-22-62-52-62Z"
                        fill="url(#stage-seal)"
                        stroke="#b07cff"
                        strokeOpacity="0.55"
                      />
                      <path d="M120 96c-16 0-28 14-28 32 0 14 6 26 14 32-4 4-6 10-6 16 0 8 9 14 20 14s20-6 20-14c0-6-2-12-6-16 8-6 14-18 14-32 0-18-12-32-28-32Z" fill="#07040f" />
                      <ellipse cx="108" cy="126" rx="5" ry="2.6" fill="#d9b8ff" opacity="0.9" />
                      <ellipse cx="132" cy="126" rx="5" ry="2.6" fill="#d9b8ff" opacity="0.9" />
                    </svg>
                    <p className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap font-display text-[0.6rem] tracking-[0.34em] text-witch/85">
                      SEALED · 真容封存
                    </p>
                  </div>
                </div>
              ) : (
                <div ref={tiltRef} className="h-full will-change-transform">
                  <div key={active.id} className="char-enter h-full">
                    <img
                      src={img(active.art)}
                      alt={`${active.name} 官方立绘`}
                      loading="eager"
                      decoding="async"
                      className="h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Info block */}
            <div
              key={`${active.id}-info`}
              className="char-enter-delay relative z-20 mt-2 w-full lg:absolute lg:bottom-10 lg:left-0 lg:mt-0 lg:max-w-[52%]"
            >
              {/* expression strips */}
              {active.face && (
                <div className="mb-6 flex items-end gap-2.5">
                  {['0%', '50%', '100%'].map((pos, i) => (
                    <span
                      key={pos}
                      className="face-chip"
                      style={{
                        // absolute URL: relative url() inside a custom property would resolve against the CSS file, not the page
                        ['--face-src' as string]: `url("${new URL(img(active.face as string), document.baseURI).href}")`,
                        backgroundPosition: `${pos} 50%`,
                        animationDelay: `${0.25 + i * 0.09}s`,
                      }}
                    />
                  ))}
                  <div className="ml-2 pb-1">
                    <p className="font-display text-[0.58rem] tracking-[0.3em] text-gold/80">EXPRESSIONS</p>
                    <p className="mt-1 font-serif-zh text-[0.7rem] tracking-[0.24em] text-mist-500">表情档案</p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3.5">
                <span className="font-display text-sm tracking-[0.28em]" style={{ color: active.accent }}>
                  {active.no}
                </span>
                <span className="h-px w-10" style={{ background: active.accent }} aria-hidden="true" />
                <span className="font-display text-[0.64rem] tracking-[0.28em] text-mist-500 uppercase">
                  {active.en}
                </span>
              </div>

              <h3 className="mt-3 font-serif-zh text-[clamp(2.3rem,4.6vw,4rem)] font-black leading-[1.15] tracking-[0.08em] text-silver drop-shadow-[0_4px_30px_rgba(0,0,0,0.6)]">
                {active.name}
              </h3>

              <p className="mt-1.5 font-serif-zh text-[0.78rem] tracking-[0.24em] text-mist-500">CV · {active.cv}</p>

              <blockquote className="relative mt-5 max-w-lg border-l-2 pl-4" style={{ borderColor: active.accent }}>
                <p className="font-serif-zh text-[1.02rem] font-medium leading-relaxed tracking-[0.05em] text-silver/92">
                  「{active.quote}」
                </p>
              </blockquote>

              <p className="mt-4 max-w-md text-sm leading-[1.95] text-mist-400">{active.summary}</p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                {active.facts.slice(0, 3).map((f) => (
                  <span key={f.label} className="font-serif-zh text-[0.76rem] tracking-[0.1em] text-mist-400">
                    <span className="mr-1.5 text-gold-soft/90">{f.label}</span>
                    {f.value}
                  </span>
                ))}
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  className="btn btn-ghost !px-6 !py-3 !text-[0.82rem]"
                  style={{ borderColor: `color-mix(in srgb, ${active.accent} 55%, transparent)` }}
                  onClick={() => setModalChar(active)}
                  data-cursor="view"
                  data-cursor-label="展开档案"
                >
                  展开完整档案
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CharacterModal character={modalChar} onClose={() => setModalChar(null)} />
    </section>
  )
}
