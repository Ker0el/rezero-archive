import { useEffect, useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import SectionIntro from '../components/SectionIntro'
import { StarDiamond } from '../components/Decor'
import { WORLD_DOCKETS, WORLD_INTRO } from '../data/world'
import { img } from '../lib/assets'
import { gsap } from '../lib/gsap'

export default function World() {
  const [active, setActive] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const introImgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const ctx = gsap.context(() => {
      if (introImgRef.current) {
        gsap.fromTo(
          introImgRef.current,
          { yPercent: -9, scale: 1.14 },
          {
            yPercent: 9,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: { trigger: introImgRef.current.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const docket = WORLD_DOCKETS[active]

  return (
    <section id="world" ref={sectionRef} className="relative overflow-hidden bg-ink-950 section-pad">
      {/* ambient background */}
      <div
        className="pointer-events-none absolute -right-56 top-24 h-[46rem] w-[46rem] rounded-full opacity-[0.22] blur-[130px]"
        style={{ background: 'radial-gradient(circle, #2f5bd0, transparent 65%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-[42%] -translate-x-1/2 select-none font-serif-zh text-[38vw] font-black leading-none text-silver/[0.022]"
        aria-hidden="true"
      >
        龙
      </div>

      <div className="container-x relative">
        <SectionIntro chapter="卷一 · 世界观" zh="龙之庇护下的王国" en="The World of Lugunica" />

        {/* Editorial intro */}
        <div className="mt-14 grid items-center gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="flex items-start gap-5" data-reveal>
              <StarDiamond className="mt-2.5 h-4 w-4 flex-none text-gold" />
              <h3 className="font-serif-zh text-[clamp(1.6rem,3.1vw,2.7rem)] font-extrabold leading-[1.42] tracking-[0.04em] text-silver text-balance">
                {WORLD_INTRO.title}
              </h3>
            </div>
            <p
              className="mt-8 max-w-2xl font-serif-zh text-[0.98rem] leading-[2.05] tracking-[0.04em] text-mist-400 sm:text-[1.05rem]"
              data-reveal
            >
              {WORLD_INTRO.body}
            </p>
            <div className="mt-10 grid grid-cols-3 gap-5 border-t border-silver/10 pt-7 sm:gap-8" data-reveal>
              {[
                { k: '四大国', v: '露格尼卡 · 卡拉拉基 · 古斯提科 · 佛拉基亚' },
                { k: '纪年', v: '龙历 · 与神龙的契约同在' },
                { k: '五位候补', v: '龙历石选出的王位继承者' },
              ].map((item) => (
                <div key={item.k}>
                  <p className="font-serif-zh text-sm font-semibold tracking-[0.18em] text-gold-soft">{item.k}</p>
                  <p className="mt-2 font-serif-zh text-[0.78rem] leading-relaxed tracking-[0.04em] text-mist-500">
                    {item.v}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-5" data-reveal>
            <div className="corner-brackets relative mx-auto max-w-md lg:ml-auto">
              <div className="relative overflow-hidden rounded-t-[200px] rounded-b-[14px] border border-silver/12">
                <img
                  ref={introImgRef}
                  src={img(WORLD_INTRO.image)}
                  alt={WORLD_INTRO.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/4] w-full object-cover will-change-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-transparent to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <p className="font-display text-[0.6rem] tracking-[0.3em] text-gold-soft">{WORLD_INTRO.credit}</p>
                    <p className="mt-1.5 font-serif-zh text-base font-semibold tracking-[0.14em] text-silver">
                      {WORLD_INTRO.caption}
                    </p>
                  </div>
                  <StarDiamond className="h-4 w-4 text-gold/80" />
                </div>
              </div>
              <div className="mt-3 flex justify-between px-1 font-display text-[0.58rem] tracking-[0.28em] text-mist-600">
                <span>FIG. 01</span>
                <span>LUGUNICA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Docket archive */}
        <div className="mt-24 grid gap-12 lg:mt-32 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7" data-reveal>
            <p className="kicker mb-6">Archive Dockets</p>
            <div role="tablist" aria-label="世界观档案条目">
              {WORLD_DOCKETS.map((d, i) => {
                const isActive = i === active
                return (
                  <div
                    key={d.id}
                    role="tab"
                    aria-selected={isActive}
                    aria-expanded={isActive}
                    tabIndex={0}
                    className="docket py-6 sm:py-7"
                    data-active={isActive}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setActive(i)
                      }
                    }}
                    onMouseEnter={() => setActive(i)}
                  >
                    <div className="flex items-start justify-between gap-5">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                          <span className="docket-num">NO. {d.no}</span>
                          <span className="font-display text-[0.64rem] tracking-[0.26em] text-mist-600 uppercase">
                            {d.en}
                          </span>
                        </div>
                        <h4 className={`docket-title mt-2.5 ${isActive ? 'text-white' : 'text-silver/75'}`}>
                          {d.title}
                        </h4>
                      </div>
                      <span
                        className={`mt-2 grid h-8 w-8 flex-none place-items-center rounded-full border transition-all duration-500 ${
                          isActive ? 'rotate-45 border-gold bg-gold/15 text-gold-soft' : 'border-silver/20 text-mist-500'
                        }`}
                        aria-hidden="true"
                      >
                        <Plus className="h-4 w-4" strokeWidth={1.6} />
                      </span>
                    </div>

                    <div className="docket-body">
                      <div>
                        <div className="pt-5">
                          <span className="inline-block rounded-full border border-gold/35 px-3 py-1 font-serif-zh text-[0.68rem] tracking-[0.22em] text-gold-soft">
                            {d.tag}
                          </span>
                          <p className="mt-4 max-w-2xl font-serif-zh text-[0.95rem] leading-[2] tracking-[0.03em] text-silver/85">
                            {d.text}
                          </p>
                          {d.detail.map((p) => (
                            <p key={p} className="mt-3 max-w-2xl text-[0.9rem] leading-[1.95] text-mist-400">
                              {p}
                            </p>
                          ))}
                          {/* mobile / tablet inline image */}
                          <div className="mt-5 overflow-hidden rounded-lg border border-silver/10 lg:hidden">
                            <img
                              src={img(d.image)}
                              alt={d.imageAlt}
                              loading="lazy"
                              decoding="async"
                              className="aspect-[16/10] w-full object-cover"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Sticky visual, desktop */}
          <div className="hidden lg:col-span-5 lg:block" data-reveal>
            <div className="sticky top-28">
              <div className="corner-brackets relative overflow-hidden rounded-lg border border-silver/12 bg-ink-900 p-2.5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[4px]">
                  {WORLD_DOCKETS.map((d, i) => (
                    <img
                      key={d.id}
                      src={img(d.image)}
                      alt={d.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1100ms] ease-[cubic-bezier(.16,1,.3,1)] ${
                        i === active ? 'scale-100 opacity-100' : 'scale-[1.06] opacity-0'
                      }`}
                    />
                  ))}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/92 via-ink-950/10 to-transparent" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="font-display text-[0.62rem] tracking-[0.32em] text-gold-soft">
                      FILE {docket.no} / 0{WORLD_DOCKETS.length}
                    </p>
                    <p className="mt-2 font-serif-zh text-2xl font-bold tracking-[0.1em] text-silver">{docket.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-mist-400">{docket.imageAlt}</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between px-1">
                <span className="font-display text-[0.58rem] tracking-[0.28em] text-mist-600">THE WORLD OF LUGUNICA</span>
                <div className="flex items-center gap-2">
                  {WORLD_DOCKETS.map((d, i) => (
                    <button
                      key={d.id}
                      type="button"
                      aria-label={`查看 ${d.title}`}
                      onClick={() => setActive(i)}
                      className={`h-1 rounded-full transition-all duration-500 ${i === active ? 'w-7 bg-gold' : 'w-2.5 bg-silver/20 hover:bg-silver/40'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
