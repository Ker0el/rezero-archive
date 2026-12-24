import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import SectionIntro from '../components/SectionIntro'
import { GALLERY } from '../data/gallery'
import { img } from '../lib/assets'
import { lockScroll } from '../lib/motion'

function Lightbox({ index, onClose, onStep }: { index: number; onClose: () => void; onStep: (dir: number) => void }) {
  const item = GALLERY[index]
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    lockScroll(true)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    window.addEventListener('keydown', onKey)
    const t = window.setTimeout(() => closeRef.current?.focus(), 60)
    return () => {
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
      window.clearTimeout(t)
    }
  }, [onClose, onStep])

  // Preload neighbours
  useEffect(() => {
    ;[1, -1].forEach((d) => {
      const next = GALLERY[(index + d + GALLERY.length) % GALLERY.length]
      const im = new Image()
      im.src = img(next.src)
    })
  }, [index])

  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`画廊浏览：${item.title}`}>
      <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-sm tracking-[0.24em] text-gold-soft tabular-nums">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="font-display text-xs tracking-[0.24em] text-mist-600">/ {String(GALLERY.length).padStart(2, '0')}</span>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="grid h-11 w-11 place-items-center rounded-full border border-silver/20 text-silver transition-colors hover:border-gold/70 hover:text-gold-soft"
          aria-label="关闭画廊"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      <div
        className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-20"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
      >
        <button
          type="button"
          onClick={() => onStep(-1)}
          className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-silver/20 bg-ink-950/60 text-silver backdrop-blur-sm transition-all hover:border-gold/70 hover:text-gold-soft sm:left-6 sm:h-13 sm:w-13"
          aria-label="上一张"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
        </button>

        <figure key={item.src} className="char-enter flex max-h-full max-w-full flex-col items-center">
          <img
            src={img(item.src)}
            alt={item.sub}
            className="max-h-[68svh] max-w-full rounded-lg object-contain shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9)] sm:max-h-[72svh]"
            onClick={(e) => e.stopPropagation()}
          />
        </figure>

        <button
          type="button"
          onClick={() => onStep(1)}
          className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-silver/20 bg-ink-950/60 text-silver backdrop-blur-sm transition-all hover:border-gold/70 hover:text-gold-soft sm:right-6 sm:h-13 sm:w-13"
          aria-label="下一张"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      <div className="flex flex-col items-center gap-1 px-6 pb-7 pt-1 text-center">
        <p className="font-display text-[0.6rem] tracking-[0.32em] text-gold/85">{item.tag}</p>
        <p className="mt-1 font-serif-zh text-xl font-bold tracking-[0.12em] text-silver">{item.title}</p>
        <p className="text-sm text-mist-400">{item.sub}</p>
      </div>
    </div>,
    document.body,
  )
}

export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null)

  const step = useCallback((dir: number) => {
    setIndex((prev) => (prev === null ? prev : (prev + dir + GALLERY.length) % GALLERY.length))
  }, [])

  const close = useCallback(() => setIndex(null), [])

  return (
    <section id="gallery" className="relative overflow-hidden bg-ink-900 section-pad">
      <div
        className="pointer-events-none absolute -left-40 top-1/4 h-[40rem] w-[40rem] rounded-full opacity-20 blur-[150px]"
        style={{ background: 'radial-gradient(circle, #a25bff, transparent 65%)' }}
        aria-hidden="true"
      />
      <div className="container-x relative">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionIntro chapter="卷七 · 视觉档案" zh="被定格的异世界" en="Visual Archive" />
          <p className="max-w-sm pb-2 text-sm leading-[1.95] text-mist-400 lg:text-right" data-reveal>
            官方主视觉、美术场景与动画名场面。
            <br className="hidden sm:block" />
            点击任意画面，进入全屏灯箱浏览。
          </p>
        </div>

        <div className="gallery-masonry mt-12 lg:mt-16" data-reveal>
          {GALLERY.map((g, i) => (
            <button
              key={g.src}
              type="button"
              className="gallery-item group"
              style={{ aspectRatio: g.tall ? '3 / 4' : '16 / 9' }}
              onClick={() => setIndex(i)}
              aria-label={`放大查看：${g.title}`}
              data-cursor="view"
              data-cursor-label="放大"
            >
              <img
                src={img(g.src)}
                alt={g.sub}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <span
                className="pointer-events-none absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-silver/25 bg-ink-950/50 text-silver opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100"
                aria-hidden="true"
              >
                <Expand className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <span className="gallery-cap block text-left">
                <span className="block font-display text-[0.56rem] tracking-[0.3em] text-gold-soft">{g.tag}</span>
                <span className="mt-1 block font-serif-zh text-lg font-bold tracking-[0.1em] text-silver">{g.title}</span>
              </span>
            </button>
          ))}
        </div>

        <p className="mt-8 flex items-center justify-center gap-3 text-center font-serif-zh text-xs tracking-[0.2em] text-mist-500">
          <span className="h-px w-10 bg-silver/15" aria-hidden="true" />
          共 {GALLERY.length} 幅官方视觉 · 持续更新
          <span className="h-px w-10 bg-silver/15" aria-hidden="true" />
        </p>
      </div>

      {index !== null && <Lightbox index={index} onClose={close} onStep={step} />}
    </section>
  )
}
