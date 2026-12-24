import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X, Quote, Sparkles } from 'lucide-react'
import type { Character } from '../data/characters'
import { img } from '../lib/assets'
import { lockScroll } from '../lib/motion'
import { ArchiveSigil, StarDiamond } from './Decor'

interface Props {
  character: Character | null
  onClose: () => void
}

function SealedSilhouette() {
  return (
    <div className="relative mx-auto flex h-full w-full items-center justify-center">
      <ArchiveSigil className="spin-slow absolute h-[92%] w-[92%] text-witch/40" />
      <ArchiveSigil className="spin-slow-rev absolute h-[68%] w-[68%] text-witch/55" />
      <svg viewBox="0 0 240 420" className="relative h-[86%] drop-shadow-[0_0_38px_rgba(155,77,255,0.6)]" aria-hidden="true">
        <defs>
          <linearGradient id="seal-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a0f4d" />
            <stop offset="0.55" stopColor="#120826" />
            <stop offset="1" stopColor="#05030c" />
          </linearGradient>
          <radialGradient id="seal-halo" cx="50%" cy="30%" r="60%">
            <stop offset="0" stopColor="#c79bff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#c79bff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="120" cy="160" rx="110" ry="170" fill="url(#seal-halo)" />
        {/* veiled figure */}
        <path
          d="M120 34c-30 0-52 26-52 62 0 24 8 42 20 54-34 18-58 52-64 104-4 34 6 62 18 82h156c12-20 22-48 18-82-6-52-30-86-64-104 12-12 20-30 20-54 0-36-22-62-52-62Z"
          fill="url(#seal-grad)"
          stroke="#b07cff"
          strokeOpacity="0.5"
          strokeWidth="1"
        />
        <path d="M120 96c-16 0-28 14-28 32 0 14 6 26 14 32-4 4-6 10-6 16 0 8 9 14 20 14s20-6 20-14c0-6-2-12-6-16 8-6 14-18 14-32 0-18-12-32-28-32Z" fill="#07040f" />
        <ellipse cx="108" cy="126" rx="5" ry="2.6" fill="#d9b8ff" opacity="0.9" />
        <ellipse cx="132" cy="126" rx="5" ry="2.6" fill="#d9b8ff" opacity="0.9" />
      </svg>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
        <p className="font-display text-[0.62rem] tracking-[0.36em] text-witch/90">SEALED RECORD</p>
        <p className="mt-1.5 font-serif-zh text-xs tracking-[0.26em] text-mist-400">真容封存 · 档案不予公开</p>
      </div>
    </div>
  )
}

export default function CharacterModal({ character, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const c = character

  useEffect(() => {
    if (!c) return
    lockScroll(true)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const t = window.setTimeout(() => closeRef.current?.focus(), 60)
    return () => {
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
      window.clearTimeout(t)
    }
  }, [c, onClose])

  if (!c) return null

  return createPortal(
    <div className="fixed inset-0 z-[140] flex items-center justify-center p-3 sm:p-6" role="presentation">
      <button
        type="button"
        className="modal-backdrop absolute inset-0 cursor-pointer bg-ink-950/82 backdrop-blur-md"
        onClick={onClose}
        aria-label="关闭档案"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="char-modal-title"
        className="modal-enter relative flex max-h-[92svh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-silver/12 bg-ink-900/95 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.85)]"
        style={{ ['--char-accent' as string]: c.accent }}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-silver/20 bg-ink-950/70 text-silver transition-colors hover:border-gold/70 hover:text-gold-soft"
          aria-label="关闭"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>

        <div className="modal-scroll grid flex-1 overflow-y-auto lg:grid-cols-[0.82fr_1.18fr]">
          {/* Portrait side */}
          <div className="relative min-h-[320px] overflow-hidden border-b border-silver/10 lg:min-h-[640px] lg:border-b-0 lg:border-r">
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(72% 62% at 50% 42%, color-mix(in srgb, ${c.accent} 40%, transparent) 0%, transparent 70%), linear-gradient(180deg, #0c1530 0%, #050913 100%)`,
              }}
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-serif-zh text-[11rem] font-black leading-none text-white/[0.035]"
              aria-hidden="true"
            >
              {c.kanji}
            </span>

            {c.sealed || !c.art ? (
              <div className="relative h-full min-h-[320px] px-6 pb-16 pt-10 lg:min-h-[640px]">
                <SealedSilhouette />
              </div>
            ) : (
              <>
                <img
                  src={img(c.art)}
                  alt={`${c.name} 官方立绘`}
                  className="pointer-events-none absolute bottom-0 left-1/2 h-[94%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
                />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink-900 to-transparent" aria-hidden="true" />
                <p className="absolute bottom-5 left-6 font-display text-[0.6rem] tracking-[0.32em] text-silver/55">
                  OFFICIAL VISUAL · {c.en.toUpperCase()}
                </p>
              </>
            )}
          </div>

          {/* Dossier side */}
          <div className="relative px-6 pb-10 pt-12 sm:px-10 lg:px-12 lg:pb-12 lg:pt-14">
            <p className="font-display text-[0.66rem] tracking-[0.34em] text-gold/85">Archive File · No. {c.no}</p>
            <h3 id="char-modal-title" className="mt-3 font-serif-zh text-4xl font-black tracking-[0.08em] text-silver sm:text-5xl">
              {c.name}
            </h3>
            <p className="latin-italic mt-2 text-xl text-mist-400">{c.en}</p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-mist-400">
              <span className="rounded-full border border-silver/15 px-3 py-1 text-xs tracking-[0.16em] text-silver/85">
                CV：{c.cv}
              </span>
              {c.facts.slice(0, 2).map((f) => (
                <span key={f.label} className="text-xs tracking-[0.12em]">
                  {f.label} · {f.value}
                </span>
              ))}
            </div>

            <figure
              className="mt-7 rounded-r-lg border-l-2 py-1 pl-5"
              style={{ borderColor: c.accent, background: `linear-gradient(90deg, color-mix(in srgb, ${c.accent} 12%, transparent), transparent 85%)` }}
            >
              <Quote className="mb-2 h-4 w-4" style={{ color: c.accent }} aria-hidden="true" />
              <blockquote className="font-serif-zh text-lg font-semibold leading-relaxed tracking-[0.05em] text-silver">
                {c.quote}
              </blockquote>
            </figure>

            <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-4">
              {c.facts.map((f) => (
                <div key={f.label} className="border-t border-silver/10 pt-3">
                  <p className="font-serif-zh text-[0.7rem] tracking-[0.26em] text-gold-soft">{f.label}</p>
                  <p className="mt-1.5 font-serif-zh text-[0.92rem] tracking-[0.04em] text-silver/90">{f.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-9 space-y-4 font-serif-zh text-[0.95rem] leading-[2.05] tracking-[0.03em] text-mist-400">
              {c.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-9">
              <p className="kicker mb-4">Abilities &amp; Notes</p>
              <div className="space-y-3">
                {c.abilities.map((a) => (
                  <div
                    key={a.name}
                    className="rounded-xl border border-silver/10 bg-ink-850/70 p-4 transition-colors duration-300 hover:border-silver/20"
                  >
                    <p className="flex items-center gap-2 font-serif-zh text-[0.95rem] font-bold tracking-[0.08em] text-silver">
                      <StarDiamond className="h-3 w-3" style={{ color: c.accent }} />
                      {a.name}
                    </p>
                    <p className="mt-2 text-sm leading-[1.9] text-mist-400">{a.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-start gap-3 rounded-xl border border-gold/20 bg-gold/[0.05] p-4">
              <Sparkles className="mt-1 h-4 w-4 flex-none text-gold-soft" aria-hidden="true" />
              <p className="text-sm leading-[1.9] text-mist-400">
                <span className="font-serif-zh font-semibold text-gold-soft">档案评注 · </span>
                {c.knownFor}
              </p>
            </div>

            <p className="mt-8 font-display text-[0.58rem] leading-relaxed tracking-[0.24em] text-mist-600">
              CHARACTER DATA · © TAPPEEI NAGATSUKI / KADOKAWA · RE:ZERO ANIME OFFICIAL SITE
            </p>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
