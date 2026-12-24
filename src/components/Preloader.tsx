import { useEffect, useRef, useState } from 'react'
import { ArchiveSigil } from './Decor'
import { prefersReducedMotion } from '../lib/motion'

export default function Preloader({ onReady }: { onReady: () => void }) {
  const [done, setDone] = useState(false)
  const [gone, setGone] = useState(false)
  const readyRef = useRef(onReady)
  readyRef.current = onReady

  useEffect(() => {
    const started = performance.now()
    const min = prefersReducedMotion() ? 250 : 1500
    let loaded = document.readyState === 'complete'
    const onLoad = () => {
      loaded = true
    }
    window.addEventListener('load', onLoad)
    let raf = 0
    let finished = false
    const tick = () => {
      const elapsed = performance.now() - started
      // Never trap a visitor behind a slow third-party asset.
      if (!finished && (loaded || elapsed > 3600) && elapsed > min) {
        finished = true
        setDone(true)
        window.setTimeout(() => readyRef.current(), 420)
        window.setTimeout(() => setGone(true), 1250)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('load', onLoad)
    }
  }, [])

  if (gone) return null

  return (
    <div className={`preloader ${done ? 'is-done' : ''}`} role="status" aria-live="polite" aria-label="正在翻开档案">
      <div className="flex flex-col items-center px-6 text-center">
        <div className="relative h-36 w-36 sm:h-44 sm:w-44">
          <ArchiveSigil className="preloader-sigil absolute inset-0 h-full w-full text-gold/70" />
          <div className="absolute inset-0 grid place-items-center">
            <span className="font-display text-lg font-semibold tracking-[0.3em] text-silver/90">RZ</span>
          </div>
        </div>
        <p className="mt-8 font-display text-[0.68rem] font-semibold tracking-[0.42em] text-gold/85 uppercase">
          Lugunica Royal Archive
        </p>
        <p className="mt-3 font-serif-zh text-2xl font-bold tracking-[0.14em] text-silver sm:text-3xl">
          Re<span className="text-gold-soft">:</span>从零开始的异世界生活
        </p>
        <p className="mt-2 font-serif-zh text-xs tracking-[0.34em] text-mist-500">露格尼卡王国 · 异世界档案馆</p>
        <div className="mt-10 h-px w-56 overflow-hidden bg-silver/10 sm:w-72">
          <span className="preloader-bar block h-full w-full origin-left bg-gradient-to-r from-gold/40 via-gold-soft to-gold" />
        </div>
        <p className="mt-4 font-display text-[0.62rem] tracking-[0.36em] text-mist-600 uppercase">Opening the archive</p>
      </div>
    </div>
  )
}
