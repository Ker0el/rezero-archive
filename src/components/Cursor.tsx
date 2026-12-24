import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

/** Soft trailing cursor — desktop fine-pointer only. */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced || !dotRef.current || !ringRef.current) return

    const dot = dotRef.current
    const ring = ringRef.current
    const label = ring.querySelector<HTMLSpanElement>('.cursor-label')
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power2.out' })
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power2.out' })
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.55, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.55, ease: 'power3.out' })
    let visible = false

    const move = (e: PointerEvent) => {
      if (!visible) {
        visible = true
        gsap.to([dot, ring], { opacity: 1, duration: 0.3 })
      }
      dotX(e.clientX)
      dotY(e.clientY)
      ringX(e.clientX)
      ringY(e.clientY)
    }

    const over = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null
      if (!target || !(target instanceof Element)) return
      const view = target.closest<HTMLElement>('[data-cursor="view"]')
      if (view) {
        ring.dataset.mode = 'view'
        if (label) label.textContent = view.dataset.cursorLabel || '查看'
        return
      }
      if (target.closest('a, button, [role="button"], input, label')) {
        ring.dataset.mode = 'link'
        if (label) label.textContent = ''
        return
      }
      ring.dataset.mode = ''
      if (label) label.textContent = ''
    }

    const down = () => gsap.to(ring, { scale: 0.82, duration: 0.2 })
    const up = () => gsap.to(ring, { scale: 1, duration: 0.3 })
    const leave = () => {
      visible = false
      gsap.to([dot, ring], { opacity: 0, duration: 0.25 })
    }

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', over, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span className="cursor-label" />
      </div>
    </>
  )
}
