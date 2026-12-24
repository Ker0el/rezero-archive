import type { SVGProps } from 'react'

type SvgProps = SVGProps<SVGSVGElement>

/** Large arcane magic circle used in the preloader, the return chapter and the footer. */
export function ArchiveSigil({ className, ...rest }: SvgProps) {
  const pts = (n: number, r: number, offset = -90) =>
    Array.from({ length: n }, (_, i) => {
      const a = ((offset + (360 / n) * i) * Math.PI) / 180
      return `${(200 + Math.cos(a) * r).toFixed(1)},${(200 + Math.sin(a) * r).toFixed(1)}`
    }).join(' ')

  return (
    <svg viewBox="0 0 400 400" fill="none" className={className} aria-hidden="true" {...rest}>
      <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="0.8" opacity="0.55" />
      <circle cx="200" cy="200" r="176" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1.5 7" opacity="0.7" />
      <circle cx="200" cy="200" r="138" stroke="currentColor" strokeWidth="0.7" opacity="0.5" />
      <circle cx="200" cy="200" r="128" stroke="currentColor" strokeWidth="0.4" strokeDasharray="14 5 2 5" opacity="0.55" />
      <circle cx="200" cy="200" r="74" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
      <polygon points={pts(8, 176, -90)} stroke="currentColor" strokeWidth="0.8" opacity="0.62" />
      <polygon points={pts(8, 176, -90 + 22.5)} stroke="currentColor" strokeWidth="0.5" opacity="0.38" />
      <polygon points={pts(3, 138, -90)} stroke="currentColor" strokeWidth="0.7" opacity="0.55" />
      <polygon points={pts(3, 138, 90)} stroke="currentColor" strokeWidth="0.7" opacity="0.55" />
      <polygon points={pts(4, 74, -45)} stroke="currentColor" strokeWidth="0.7" opacity="0.7" />
      {Array.from({ length: 24 }, (_, i) => {
        const a = ((i * 15 - 90) * Math.PI) / 180
        const x1 = 200 + Math.cos(a) * 176
        const y1 = 200 + Math.sin(a) * 176
        const x2 = 200 + Math.cos(a) * 188
        const y2 = 200 + Math.sin(a) * 188
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
      })}
      {[
        [200, 24],
        [376, 200],
        [200, 376],
        [24, 200],
      ].map(([x, y], i) => (
        <rect key={i} x={x - 4} y={y - 4} width="8" height="8" transform={`rotate(45 ${x} ${y})`} fill="currentColor" opacity="0.85" />
      ))}
      <circle cx="200" cy="200" r="3.5" fill="currentColor" />
    </svg>
  )
}

/** Small four-point star / diamond divider */
export function StarDiamond({ className, ...rest }: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
      <path d="M12 1.5 14.4 9.6 22.5 12 14.4 14.4 12 22.5 9.6 14.4 1.5 12 9.6 9.6Z" fill="currentColor" />
    </svg>
  )
}

/** Compass-like archive mark used next to the wordmark in the navbar. */
export function ArchiveMark({ className, ...rest }: SvgProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true" {...rest}>
      <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="24" cy="24" r="16.5" stroke="currentColor" strokeWidth="0.6" strokeDasharray="1.5 4" opacity="0.75" />
      <path d="M24 6 26.8 21.2 42 24 26.8 26.8 24 42 21.2 26.8 6 24 21.2 21.2Z" fill="currentColor" opacity="0.92" />
      <path d="M24 16.5 25.5 22.5 31.5 24 25.5 25.5 24 31.5 22.5 25.5 16.5 24 22.5 22.5Z" fill="#04070f" />
      <circle cx="24" cy="24" r="1.6" fill="currentColor" />
    </svg>
  )
}

export type EmblemType = 'snow' | 'wing' | 'lion' | 'scales' | 'sun'

/** Camp crests for the Royal Selection panels. Draws with currentColor. */
export function CampEmblem({ type, className, ...rest }: SvgProps & { type: EmblemType }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true" {...rest}>
      <circle cx="60" cy="60" r="55" stroke="currentColor" strokeWidth="1.2" opacity="0.85" />
      <circle cx="60" cy="60" r="49" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 5" opacity="0.7" />
      {[
        [60, 5],
        [115, 60],
        [60, 115],
        [5, 60],
      ].map(([x, y], i) => (
        <rect key={i} x={x - 3} y={y - 3} width="6" height="6" transform={`rotate(45 ${x} ${y})`} fill="currentColor" />
      ))}
      {type === 'snow' && (
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {[0, 60, 120].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 60 60)`}>
              <line x1="60" y1="24" x2="60" y2="96" />
              <path d="M60 36 52 28M60 36 68 28M60 84 52 92M60 84 68 92" />
              <path d="M60 46 55 40M60 46 65 40M60 74 55 80M60 74 65 80" strokeWidth="1.4" />
            </g>
          ))}
          <circle cx="60" cy="60" r="5" fill="currentColor" stroke="none" />
        </g>
      )}
      {type === 'wing' && (
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M30 74c14-3 28-12 40-30 4 10 3 20-3 28 6-2 11-6 15-12 1 12-5 22-16 28-14 7-30 4-40-2" fill="currentColor" fillOpacity="0.14" />
          <path d="M44 70c8-2 16-8 22-17M48 78c9-2 17-7 24-15M55 86c8-2 14-6 19-11" strokeWidth="1.3" />
        </g>
      )}
      {type === 'lion' && (
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M60 22 84 32v24c0 17-11 30-24 37-13-7-24-20-24-37V32Z" fill="currentColor" fillOpacity="0.12" />
          <path d="M60 34v46M48 52h24M52 44l16 26M68 44 52 70" strokeWidth="1.4" />
          <path d="M60 22 54 16h12Z" fill="currentColor" />
        </g>
      )}
      {type === 'scales' && (
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M60 28v58M46 86h28M34 42h52M36 42l-10 20a11 11 0 0 0 20 0ZM84 42l-10 20a11 11 0 0 0 20 0Z" fill="currentColor" fillOpacity="0.12" />
          <circle cx="60" cy="28" r="3.5" fill="currentColor" />
        </g>
      )}
      {type === 'sun' && (
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="60" cy="60" r="15" fill="currentColor" fillOpacity="0.18" />
          <circle cx="60" cy="60" r="7" fill="currentColor" />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * 30 * Math.PI) / 180
            const long = i % 2 === 0
            const r1 = long ? 23 : 23
            const r2 = long ? 38 : 32
            return (
              <line
                key={i}
                x1={60 + Math.cos(a) * r1}
                y1={60 + Math.sin(a) * r1}
                x2={60 + Math.cos(a) * r2}
                y2={60 + Math.sin(a) * r2}
                strokeWidth={long ? 2.2 : 1.4}
              />
            )
          })}
        </g>
      )}
    </svg>
  )
}

/** Thin decorative arch frame used behind section numbers / portraits. */
export function ArchFrame({ className, ...rest }: SvgProps) {
  return (
    <svg viewBox="0 0 300 460" fill="none" preserveAspectRatio="none" className={className} aria-hidden="true" {...rest}>
      <path
        d="M150 8C70 8 14 62 14 138v314h272V138C286 62 230 8 150 8Z"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.5"
      />
      <path
        d="M150 22c-68 0-118 46-118 114v302h236V136C268 68 218 22 150 22Z"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeDasharray="3 7"
        opacity="0.5"
      />
    </svg>
  )
}
