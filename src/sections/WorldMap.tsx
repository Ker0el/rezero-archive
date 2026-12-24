import { useEffect, useRef, useState } from 'react'
import { MapPin, Compass } from 'lucide-react'
import SectionIntro from '../components/SectionIntro'
import { StarDiamond } from '../components/Decor'
import { MAP_LOCATIONS, type MapLocation } from '../data/map'
import { gsap } from '../lib/gsap'

/** Catmull-Rom → cubic Bezier, closed path */
function smoothClosed(pts: [number, number][]) {
  const n = pts.length
  let d = `M ${pts[0][0]} ${pts[0][1]}`
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n]
    const p1 = pts[i]
    const p2 = pts[(i + 1) % n]
    const p3 = pts[(i + 2) % n]
    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0]} ${p2[1]}`
  }
  return d + ' Z'
}

const LAND: [number, number][] = [
  [70, 320],
  [95, 225],
  [150, 150],
  [235, 105],
  [330, 82],
  [430, 74],
  [530, 92],
  [600, 138],
  [665, 150],
  [740, 175],
  [790, 235],
  [770, 300],
  [806, 365],
  [788, 435],
  [735, 500],
  [650, 542],
  [545, 558],
  [440, 552],
  [345, 538],
  [250, 515],
  [160, 470],
  [100, 405],
]

const LAND_PATH = smoothClosed(LAND)

const MOUNTAINS: [number, number, number][] = [
  [330, 128, 1],
  [362, 114, 1.25],
  [396, 128, 0.95],
  [298, 146, 0.85],
  [190, 190, 1],
  [218, 176, 0.78],
  [646, 452, 1],
  [678, 438, 1.15],
  [706, 452, 0.9],
  [566, 330, 0.8],
  [596, 344, 0.95],
]

const TREES: [number, number][] = [
  [222, 304],
  [246, 320],
  [272, 302],
  [294, 326],
  [208, 336],
  [306, 356],
  [144, 444],
  [168, 460],
  [196, 446],
  [222, 468],
  [150, 486],
  [238, 492],
  [120, 400],
]

const ROUTES = [
  'M 423 292 Q 345 250 252 246',
  'M 252 246 Q 188 322 190 412',
  'M 423 292 Q 520 208 606 206',
  'M 606 206 Q 702 322 738 470',
  'M 190 412 Q 300 372 423 292',
]

function Tree({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} opacity="0.6">
      <path d="M0 7 L4.5 -5 L9 7 Z" fill="#1c3b52" stroke="#6fb7c9" strokeWidth="0.6" strokeOpacity="0.5" />
      <line x1="4.5" y1="7" x2="4.5" y2="11" stroke="#6fb7c9" strokeWidth="0.7" strokeOpacity="0.5" />
      <path d="M7 9 L10 -1 L13 9 Z" fill="#183348" stroke="#6fb7c9" strokeWidth="0.5" strokeOpacity="0.4" />
    </g>
  )
}

function MapMarker({
  loc,
  active,
  onSelect,
}: {
  loc: MapLocation
  active: boolean
  onSelect: () => void
}) {
  return (
    <g
      className="map-marker"
      data-active={active}
      transform={`translate(${loc.x} ${loc.y})`}
      role="button"
      tabIndex={0}
      aria-label={`${loc.name}，${loc.region}`}
      aria-pressed={active}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect()
        }
      }}
    >
      <circle r="40" fill="transparent" />
      {active && <circle className="marker-ring" r="14" fill="none" stroke="#e9cf9a" strokeWidth="1.2" />}
      <circle r="13" fill="#050b1a" fillOpacity="0.75" stroke={active ? '#e9cf9a' : '#d4af6a'} strokeOpacity={active ? 1 : 0.55} strokeWidth="1" />
      <circle className="marker-core" r={active ? 5.6 : 4.2} fill={active ? '#e9cf9a' : '#d4af6a'} />
      <circle r="1.8" fill="#050b1a" />
      <g transform="translate(0 30)">
        <text
          textAnchor="middle"
          fontSize="13"
          fontWeight={active ? 700 : 500}
          fill={active ? '#ffffff' : '#c9d3ea'}
          style={{ fontFamily: '"Noto Serif SC", serif', letterSpacing: '0.12em', paintOrder: 'stroke' }}
          stroke="#050b1a"
          strokeWidth="4"
          strokeLinejoin="round"
        >
          {loc.name}
        </text>
      </g>
    </g>
  )
}

export default function WorldMap() {
  const [selectedId, setSelectedId] = useState(MAP_LOCATIONS[0].id)
  const mapRef = useRef<HTMLDivElement>(null)
  const routeRef = useRef<SVGGElement>(null)
  const selected = MAP_LOCATIONS.find((l) => l.id === selectedId) ?? MAP_LOCATIONS[0]

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const ctx = gsap.context(() => {
      if (!routeRef.current) return
      const paths = routeRef.current.querySelectorAll('path')
      paths.forEach((p, i) => {
        const len = (p as SVGPathElement).getTotalLength()
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len })
        gsap.to(p, {
          strokeDashoffset: 0,
          duration: 2.2,
          ease: 'power2.inOut',
          delay: i * 0.16,
          scrollTrigger: { trigger: mapRef.current, start: 'top 72%', once: true },
        })
      })
    }, mapRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="map" className="relative overflow-hidden bg-ink-900 section-pad">
      <div
        className="pointer-events-none absolute -left-40 bottom-0 h-[40rem] w-[40rem] rounded-full opacity-20 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #4f8dff, transparent 65%)' }}
        aria-hidden="true"
      />
      <div className="container-x relative">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionIntro chapter="卷五 · 世界地图" zh="在砂海与森林之间" en="Map of Lugunica" />
          <p className="max-w-sm pb-2 text-sm leading-[1.95] text-mist-400 lg:text-right" data-reveal>
            点击地图上的光点，翻开各个地点的档案。
            <br className="hidden sm:block" />
            从王都的石板路，到世界尽头的大瀑布。
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* Map */}
          <div className="lg:col-span-8" ref={mapRef} data-reveal>
            <div className="corner-brackets relative overflow-hidden rounded-2xl border border-silver/10 bg-[#050b18] p-1.5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
              <svg viewBox="0 0 900 640" className="block h-auto w-full" role="group" aria-label="露格尼卡王国示意地图">
                <defs>
                  <radialGradient id="sea" cx="50%" cy="45%" r="75%">
                    <stop offset="0" stopColor="#0b1a36" />
                    <stop offset="0.6" stopColor="#071022" />
                    <stop offset="1" stopColor="#03060e" />
                  </radialGradient>
                  <linearGradient id="landGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#142546" />
                    <stop offset="0.55" stopColor="#0e1c38" />
                    <stop offset="1" stopColor="#0a1428" />
                  </linearGradient>
                  <radialGradient id="landGlow" cx="42%" cy="42%" r="60%">
                    <stop offset="0" stopColor="#3b6fd8" stopOpacity="0.22" />
                    <stop offset="1" stopColor="#3b6fd8" stopOpacity="0" />
                  </radialGradient>
                  <pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <line x1="0" y1="0" x2="0" y2="9" stroke="#8fd4ff" strokeOpacity="0.08" strokeWidth="1" />
                  </pattern>
                  <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#000" floodOpacity="0.55" />
                  </filter>
                </defs>

                {/* Sea */}
                <rect width="900" height="640" fill="url(#sea)" />
                <g stroke="#8fd4ff" strokeOpacity="0.06" fill="none">
                  {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                    <ellipse key={i} cx="450" cy="330" rx={120 + i * 70} ry={80 + i * 48} />
                  ))}
                </g>
                <g stroke="#e8edf8" strokeOpacity="0.035" strokeWidth="1">
                  {[90, 180, 270, 360, 450, 540, 630, 720, 810].map((x) => (
                    <line key={x} x1={x} y1="0" x2={x} y2="640" />
                  ))}
                  {[80, 160, 240, 320, 400, 480, 560].map((y) => (
                    <line key={y} x1="0" y1={y} x2="900" y2={y} />
                  ))}
                </g>

                {/* Title cartouche */}
                <g transform="translate(36 40)">
                  <text fill="#e9cf9a" fontSize="20" fontWeight="700" letterSpacing="0.22em" style={{ fontFamily: 'Cinzel, serif' }}>
                    LUGUNICA REGNUM
                  </text>
                  <line x1="0" y1="10" x2="210" y2="10" stroke="#d4af6a" strokeOpacity="0.5" />
                  <text y="28" fill="#a8b3cc" fontSize="11" letterSpacing="0.3em" style={{ fontFamily: '"Noto Serif SC", serif' }}>
                    露格尼卡王国 · 全境图
                  </text>
                </g>

                {/* Compass */}
                <g transform="translate(822 78)" stroke="#d4af6a" fill="none" opacity="0.85">
                  <circle r="26" strokeOpacity="0.5" />
                  <circle r="20" strokeOpacity="0.35" strokeDasharray="1.5 4" />
                  <path d="M0 -26 L5 -5 L26 0 L5 5 L0 26 L-5 5 L-26 0 L-5 -5 Z" fill="#d4af6a" fillOpacity="0.18" strokeOpacity="0.7" />
                  <path d="M0 -26 L0 0 L-5 -5 Z" fill="#e9cf9a" stroke="none" />
                  <text x="0" y="-33" textAnchor="middle" fill="#e9cf9a" fontSize="10" stroke="none" style={{ fontFamily: 'Cinzel, serif', letterSpacing: '0.1em' }}>
                    N
                  </text>
                </g>

                {/* Landmass */}
                <g filter="url(#soft)">
                  <path d={LAND_PATH} fill="url(#landGrad)" stroke="#d4af6a" strokeOpacity="0.55" strokeWidth="1.4" />
                </g>
                <path d={LAND_PATH} fill="url(#landGlow)" />
                <path d={LAND_PATH} fill="url(#hatch)" opacity="0.5" />
                <path
                  d={LAND_PATH}
                  fill="none"
                  stroke="#8fd4ff"
                  strokeOpacity="0.18"
                  strokeWidth="1"
                  strokeDasharray="3 7"
                  transform="translate(450 320) scale(0.93) translate(-450 -320)"
                />
                <path
                  d={LAND_PATH}
                  fill="none"
                  stroke="#8fd4ff"
                  strokeOpacity="0.1"
                  strokeWidth="1"
                  strokeDasharray="2 9"
                  transform="translate(450 320) scale(0.85) translate(-450 -320)"
                />

                {/* Sea labels */}
                <text x="690" y="96" fill="#8fd4ff" fillOpacity="0.35" fontSize="11" letterSpacing="0.4em" style={{ fontFamily: '"Noto Serif SC", serif' }}>
                  东 海
                </text>
                <text x="72" y="560" fill="#8fd4ff" fillOpacity="0.3" fontSize="11" letterSpacing="0.4em" style={{ fontFamily: '"Noto Serif SC", serif' }}>
                  西 洋
                </text>

                {/* Rivers */}
                <g fill="none" stroke="#8fd4ff" strokeOpacity="0.55" strokeLinecap="round">
                  <path d="M 472 116 C 512 150, 548 138, 606 206" strokeWidth="1.8" />
                  <path d="M 470 292 C 470 250, 486 210, 472 116" strokeWidth="1.2" strokeOpacity="0.35" />
                  <path d="M 252 246 C 300 290, 330 280, 423 292" strokeWidth="1.1" strokeOpacity="0.35" />
                </g>
                <ellipse cx="606" cy="206" rx="30" ry="15" fill="#0a1c3a" stroke="#8fd4ff" strokeOpacity="0.65" strokeWidth="1.1" />
                <ellipse cx="606" cy="206" rx="16" ry="7" fill="#8fd4ff" fillOpacity="0.14" />

                {/* Great waterfall at the world's edge */}
                <g transform="translate(848 330)">
                  <ellipse rx="20" ry="66" fill="#03060e" stroke="#8fd4ff" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="3 4" />
                  <path d="M-9 -52 C -12 -20, -14 12, -8 48" fill="none" stroke="#8fd4ff" strokeOpacity="0.6" strokeWidth="1.4" />
                  <path d="M0 -58 C 4 -22, -2 14, 2 56" fill="none" stroke="#e8edf8" strokeOpacity="0.5" strokeWidth="1.2" />
                  <path d="M9 -48 C 12 -18, 8 16, 10 44" fill="none" stroke="#8fd4ff" strokeOpacity="0.45" strokeWidth="1.2" />
                </g>

                {/* Mountains */}
                <g fill="#14284a" stroke="#9fb8e8" strokeOpacity="0.55" strokeWidth="1" strokeLinejoin="round">
                  {MOUNTAINS.map(([x, y, s], i) => (
                    <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
                      <path d="M-20 10 L-6 -10 L2 0 L10 -14 L24 10 Z" />
                      <path d="M-6 -10 L-2 -3 L-9 -1 Z" fill="#e8edf8" fillOpacity="0.55" stroke="none" />
                      <path d="M10 -14 L13 -6 L6 -5 Z" fill="#e8edf8" fillOpacity="0.5" stroke="none" />
                    </g>
                  ))}
                </g>

                {/* Forest */}
                {TREES.map(([x, y], i) => (
                  <Tree key={i} x={x} y={y} />
                ))}

                {/* Desert dunes */}
                <g fill="none" stroke="#e9cf9a" strokeOpacity="0.45" strokeWidth="1.3" strokeLinecap="round">
                  <path d="M 672 492 q 12 -8 24 0 t 24 0" />
                  <path d="M 706 514 q 12 -8 24 0 t 24 0" />
                  <path d="M 748 486 q 10 -7 20 0 t 20 0" />
                  <path d="M 690 456 q 10 -6 20 0 t 20 0" />
                  <path d="M 728 534 q 10 -6 20 0 t 20 0" />
                </g>

                {/* Forest / region labels */}
                <text x="262" y="366" fill="#a8b3cc" fillOpacity="0.55" fontSize="11" letterSpacing="0.3em" style={{ fontFamily: '"Noto Serif SC", serif' }}>
                  艾利奥尔大森林
                </text>
                <text x="700" y="546" fill="#e9cf9a" fillOpacity="0.6" fontSize="11" letterSpacing="0.3em" style={{ fontFamily: '"Noto Serif SC", serif' }}>
                  奥古利亚沙丘
                </text>

                {/* Routes */}
                <g ref={routeRef} fill="none" stroke="#e9cf9a" strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="1 7">
                  {ROUTES.map((d, i) => (
                    <path key={i} d={d} />
                  ))}
                </g>

                {/* Scale bar */}
                <g transform="translate(40 600)" stroke="#a8b3cc" strokeOpacity="0.6">
                  <line x1="0" y1="0" x2="120" y2="0" strokeWidth="1" />
                  {[0, 30, 60, 90, 120].map((x) => (
                    <line key={x} x1={x} y1="-4" x2={x} y2="4" strokeWidth="1" />
                  ))}
                  <text x="0" y="18" fill="#a8b3cc" fillOpacity="0.7" fontSize="9" stroke="none" style={{ fontFamily: 'Cinzel, serif', letterSpacing: '0.2em' }}>
                    0
                  </text>
                  <text x="120" y="18" textAnchor="end" fill="#a8b3cc" fillOpacity="0.7" fontSize="9" stroke="none" style={{ fontFamily: 'Cinzel, serif', letterSpacing: '0.2em' }}>
                    200 KM
                  </text>
                </g>

                {/* Markers */}
                {MAP_LOCATIONS.map((loc) => (
                  <MapMarker key={loc.id} loc={loc} active={loc.id === selectedId} onSelect={() => setSelectedId(loc.id)} />
                ))}
              </svg>
            </div>
          </div>

          {/* Dossier */}
          <div className="lg:col-span-4" data-reveal>
            <div className="glass relative overflow-hidden rounded-2xl p-6 sm:p-8 lg:sticky lg:top-28">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-40 blur-[70px]"
                style={{ background: 'radial-gradient(circle, #d4af6a, transparent 65%)' }}
                aria-hidden="true"
              />
              <div key={selected.id} className="char-enter relative">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[0.64rem] tracking-[0.32em] text-gold/85">Location · {selected.no}</span>
                  <Compass className="h-5 w-5 text-gold/70" strokeWidth={1.4} aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif-zh text-3xl font-black tracking-[0.08em] text-silver">{selected.name}</h3>
                <p className="latin-italic mt-1.5 text-lg text-mist-400">{selected.en}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 px-3 py-1 text-[0.7rem] tracking-[0.14em] text-gold-soft">
                    <MapPin className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
                    {selected.region}
                  </span>
                  <span className="rounded-full border border-silver/15 px-3 py-1 text-[0.7rem] tracking-[0.14em] text-mist-400">
                    {selected.arc}
                  </span>
                </div>

                <p className="mt-6 font-serif-zh text-[0.95rem] leading-[2] tracking-[0.03em] text-silver/88">{selected.desc}</p>
                <p className="mt-3 text-sm leading-[1.95] text-mist-400">{selected.detail}</p>

                <div className="mt-6 border-t border-silver/10 pt-5">
                  <p className="font-display text-[0.58rem] tracking-[0.3em] text-gold/75">RELATED · 相关人物</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selected.related.map((r) => (
                      <span
                        key={r}
                        className="inline-flex items-center gap-1.5 rounded-full bg-silver/[0.06] px-3 py-1.5 font-serif-zh text-[0.76rem] tracking-[0.08em] text-silver/85"
                      >
                        <StarDiamond className="h-2 w-2 text-gold/80" />
                        {r}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      const i = MAP_LOCATIONS.findIndex((l) => l.id === selected.id)
                      setSelectedId(MAP_LOCATIONS[(i + 1) % MAP_LOCATIONS.length].id)
                    }}
                    className="link-arrow"
                  >
                    下一处地点
                    <span aria-hidden="true">→</span>
                  </button>
                  <span className="font-display text-xs tracking-[0.2em] text-mist-600 tabular-nums">
                    {selected.no} / 0{MAP_LOCATIONS.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
