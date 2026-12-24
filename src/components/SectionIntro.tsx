interface SectionIntroProps {
  chapter: string
  zh: string
  en: string
  className?: string
}

/** Bilingual archive-style section header: 「卷一 · 世界观」 + huge Chinese title + Latin sub. */
export default function SectionIntro({ chapter, zh, en, className = '' }: SectionIntroProps) {
  return (
    <header className={`relative ${className}`}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5" data-reveal>
        <span className="whitespace-nowrap font-serif-zh text-sm font-semibold tracking-[0.3em] text-gold-soft">{chapter}</span>
        <span className="h-px w-12 bg-gradient-to-r from-gold/70 to-transparent" aria-hidden="true" />
        <span className="kicker whitespace-nowrap">{en}</span>
      </div>
      <h2 className="title-xl mt-6 text-balance text-silver" data-reveal>
        {zh}
      </h2>
    </header>
  )
}
