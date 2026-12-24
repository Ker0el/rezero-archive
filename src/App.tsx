import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import World from './sections/World'
import Characters from './sections/Characters'
import DeathReturn from './sections/DeathReturn'
import Royal from './sections/Royal'
import WorldMap from './sections/WorldMap'
import Timeline from './sections/Timeline'
import Gallery from './sections/Gallery'
import Footer from './sections/Footer'
import { gsap, ScrollTrigger } from './lib/gsap'
import { lockScroll, prefersReducedMotion, setLenis } from './lib/motion'

export default function App() {
  const [ready, setReady] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null)
  const onReady = useCallback(() => setReady(true), [])

  // Smooth scrolling (Lenis) wired into GSAP's ticker + ScrollTrigger.
  useEffect(() => {
    if (prefersReducedMotion()) return
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.5,
    })
    setLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)
    const onTick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(onTick)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  // Hold the page still behind the preloader, then refresh trigger positions.
  useEffect(() => {
    lockScroll(!ready)
    if (!ready) return
    const t1 = window.setTimeout(() => ScrollTrigger.refresh(), 400)
    const t2 = window.setTimeout(() => ScrollTrigger.refresh(), 1400)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [ready])

  // Generic scroll-reveal for elements marked with [data-reveal].
  useEffect(() => {
    if (!ready) return
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 44, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.2,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        )
      })
    })
    return () => ctx.revert()
  }, [ready])

  // Top progress bar
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p.toFixed(4)})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // Late-loading images can shift pinned layouts.
  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [])

  return (
    <>
      <Preloader onReady={onReady} />
      <Cursor />
      <div
        ref={progressRef}
        className="pointer-events-none fixed inset-x-0 top-0 z-[105] h-[2px] origin-left scale-x-0 bg-gradient-to-r from-gold via-gold-soft to-ice"
        aria-hidden="true"
      />
      <Navbar ready={ready} />
      <main>
        <Hero ready={ready} />
        <World />
        <Characters />
        <DeathReturn />
        <Royal />
        <WorldMap />
        <Timeline />
        <Gallery />
      </main>
      <Footer />
    </>
  )
}
