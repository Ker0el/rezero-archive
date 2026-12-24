import { useRef, type ReactNode, type PointerEvent } from 'react'
import { gsap } from '../lib/gsap'

interface MagneticProps {
  children: ReactNode
  className?: string
  strength?: number
}

/** Wraps a button so it leans gently toward the pointer. */
export default function Magnetic({ children, className = '', strength = 0.28 }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null)

  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = ref.current.getBoundingClientRect()
    const dx = e.clientX - (rect.left + rect.width / 2)
    const dy = e.clientY - (rect.top + rect.height / 2)
    gsap.to(ref.current, { x: dx * strength, y: dy * strength, duration: 0.5, ease: 'power3.out' })
  }

  const onLeave = () => {
    if (!ref.current) return
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.38)' })
  }

  return (
    <span ref={ref} className={`inline-block ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </span>
  )
}
