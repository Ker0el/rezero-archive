import { useEffect, useState } from 'react'
import type Lenis from 'lenis'
import { ScrollTrigger } from './gsap'

/** Module-level handle so any component can drive the smooth scroller. */
let lenis: Lenis | null = null

export function setLenis(instance: Lenis | null) {
  lenis = instance
}

export function getLenis() {
  return lenis
}

export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.classList.toggle('scroll-locked', locked)
  document.body.style.overflow = locked && !lenis ? 'hidden' : ''
}

export function scrollToTarget(target: string | number) {
  if (target === 0 || target === 'top') {
    if (lenis) lenis.scrollTo(0, { duration: 1.3 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : null
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -64, duration: 1.4 })
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const QUERY = '(prefers-reduced-motion: reduce)'

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia(QUERY).matches
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion)
  useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

/** Refresh ScrollTrigger once fonts / layout settle. */
export function refreshScroll(immediate = true) {
  if (immediate) ScrollTrigger.refresh()
  else requestAnimationFrame(() => ScrollTrigger.refresh())
}
