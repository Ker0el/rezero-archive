import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  phase: number
  speed: number
  color: [number, number, number]
  alpha: number
}

const PALETTE: [number, number, number][] = [
  [246, 208, 140], // warm gold bokeh
  [143, 212, 255], // ice blue
  [232, 237, 248], // silver
]

/** Lightweight drifting motes (canvas 2D) for the hero and the return chapter. */
export default function Particles({
  className = '',
  density = 26,
  colors = PALETTE,
  speed = 1,
}: {
  className?: string
  density?: number
  colors?: [number, number, number][]
  speed?: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let w = 0
    let h = 0
    let visible = true
    let particles: Particle[] = []
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

    const spawn = (): Particle => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.8 + Math.random() * Math.random() * 3.4,
      vx: (Math.random() - 0.5) * 0.12 * speed,
      vy: -(0.08 + Math.random() * 0.28) * speed,
      phase: Math.random() * Math.PI * 2,
      speed: 0.0006 + Math.random() * 0.0014,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 0.25 + Math.random() * 0.6,
    })

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.max(8, Math.min(70, Math.round((w * h) / 34000) + density / 2))
      particles = Array.from({ length: count }, spawn)
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        p.x += p.vx + Math.sin(t * 0.0004 + p.phase) * 0.16
        p.y += p.vy
        if (p.y < -12) {
          p.y = h + 10
          p.x = Math.random() * w
        }
        if (p.x < -12) p.x = w + 10
        if (p.x > w + 12) p.x = -10
        const twinkle = 0.55 + 0.45 * Math.sin(t * p.speed * 2 + p.phase)
        const a = p.alpha * twinkle
        const [r, g, b] = p.color
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4.2)
        grad.addColorStop(0, `rgba(${r},${g},${b},${a})`)
        grad.addColorStop(0.4, `rgba(${r},${g},${b},${a * 0.35})`)
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`)
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * 4.2, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = (t: number) => {
      if (visible && !document.hidden) draw(t)
      raf = requestAnimationFrame(loop)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(canvas)
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [colors, density, speed])

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none ${className}`} />
}
