import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { ArchiveMark, ArchiveSigil, StarDiamond } from '../components/Decor'
import Magnetic from '../components/Magnetic'
import { img } from '../lib/assets'
import { scrollToTarget } from '../lib/motion'

const NAV = [
  { id: 'world', label: '世界观' },
  { id: 'characters', label: '角色档案' },
  { id: 'return', label: '死亡回归' },
  { id: 'royal', label: '王选与阵营' },
  { id: 'map', label: '世界地图' },
  { id: 'timeline', label: '故事时间线' },
  { id: 'gallery', label: '视觉画廊' },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-silver/8 bg-ink-950">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[34rem] w-[70rem] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-25 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #2f5bd0, transparent 65%)' }}
        aria-hidden="true"
      />
      <ArchiveSigil className="spin-slow pointer-events-none absolute -bottom-56 left-1/2 h-[52rem] w-[52rem] -translate-x-1/2 text-gold/[0.07]" />

      <div className="container-x relative pt-20 sm:pt-28">
        {/* closing statement */}
        <div className="flex flex-col items-center text-center">
          <p className="kicker">The Story Continues</p>
          <h2 className="mt-5 max-w-2xl font-serif-zh text-[clamp(1.9rem,4vw,3.2rem)] font-black leading-snug tracking-[0.06em] text-silver text-balance">
            故事，还远没有结束。
          </h2>
          <p className="mt-4 max-w-xl font-serif-zh text-[0.95rem] leading-[2] text-mist-400">
            从零开始，并不代表一无所有。愿你也能在某个被世界抹去的瞬间，想起还有人值得你再试一次。
          </p>
          <Magnetic className="mt-9">
            <button
              type="button"
              onClick={() => scrollToTarget(0)}
              className="group inline-flex items-center gap-3 rounded-full border border-gold/45 bg-ink-900/60 py-2 pl-2 pr-6 backdrop-blur-sm transition-colors duration-400 hover:border-gold hover:bg-gold/10"
              aria-label="返回页面顶部"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-gold-soft to-gold text-ink-950 transition-transform duration-500 group-hover:-translate-y-0.5">
                <ArrowUp className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span className="font-serif-zh text-sm font-semibold tracking-[0.2em] text-silver">回到起点 · 顶部</span>
            </button>
          </Magnetic>
        </div>

        {/* links */}
        <div className="mt-20 grid gap-12 border-t border-silver/8 pt-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <ArchiveMark className="h-10 w-10 text-gold-soft" />
              <div>
                <p className="font-display text-lg font-bold tracking-[0.14em] text-silver">
                  Re<span className="text-gold-soft">:</span>ZERO
                </p>
                <p className="mt-1 font-serif-zh text-[0.7rem] tracking-[0.28em] text-mist-400">露格尼卡王国 · 异世界档案馆</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm font-serif-zh text-sm leading-[2] text-mist-400">
              一个以《Re:从零开始的异世界生活》为主题的非官方粉丝向档案网站。以角色、世界与篇章为线索，重新走入那片被龙与魔女注视着的土地。
            </p>
            <div className="mt-6 flex items-center gap-3">
              <img
                src={img('scenes/official-logo.webp')}
                alt="Re:从零开始的异世界生活 官方标志"
                className="h-10 w-auto rounded opacity-80"
                loading="lazy"
                decoding="async"
              />
              <span className="font-display text-[0.56rem] leading-relaxed tracking-[0.24em] text-mist-600">
                OFFICIAL SERIES LOGO
                <br />
                © TAPPEEI NAGATSUKI / KADOKAWA
              </span>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-display text-[0.6rem] tracking-[0.3em] text-gold/80">INDEX · 卷宗目录</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-1">
              {NAV.map((n) => (
                <li key={n.id}>
                  <button
                    type="button"
                    onClick={() => scrollToTarget(`#${n.id}`)}
                    className="group inline-flex items-center gap-2 font-serif-zh text-sm tracking-[0.12em] text-mist-400 transition-colors duration-300 hover:text-silver"
                  >
                    <StarDiamond className="h-2 w-2 text-gold/50 transition-colors group-hover:text-gold" />
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-display text-[0.6rem] tracking-[0.3em] text-gold/80">OFFICIAL · 官方资料</p>
            <ul className="mt-5 space-y-3.5">
              {[
                { label: 'TV 动画官方网站', href: 'https://re-zero-anime.jp/tv/' },
                { label: 'KADOKAWA 动画作品页', href: 'https://kadokawa-animation.jp/lineup/re-zero-anime' },
                { label: '官方 X（Twitter）', href: 'https://twitter.com/Rezero_official' },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 font-serif-zh text-sm tracking-[0.08em] text-mist-400 transition-colors duration-300 hover:text-gold-soft"
                  >
                    {l.label}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-[1.9] text-mist-600">
              站内角色立绘、主视觉与动画剧照均取自官方动画网站，仅用于粉丝展示与介绍；相关著作权归原作者与制作委员会所有。
            </p>
          </div>
        </div>

        {/* wordmark */}
        <div className="relative mt-16 select-none overflow-hidden">
          <p className="footer-wordmark" aria-hidden="true">
            Re:ZERO
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-silver/8 py-7 text-center sm:flex-row sm:text-left">
          <p className="font-display text-[0.58rem] leading-relaxed tracking-[0.24em] text-mist-600">
            © 2026 LUGUNICA ROYAL ARCHIVE · UNOFFICIAL FAN PROJECT
          </p>
          <p className="font-serif-zh text-[0.7rem] leading-relaxed tracking-[0.1em] text-mist-600">
            ©長月達平・株式会社KADOKAWA刊／Re:ゼロから始める異世界生活製作委員会
          </p>
        </div>
      </div>
    </footer>
  )
}
