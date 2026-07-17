import Image from 'next/image'

type Props = {
  url: string
  title: string
  tag: string
  desc: string
  img: string
  priority?: boolean
  delay?: number
}

/**
 * Okienko przeglądarki z realizacją — chrome bar + zrzut za kurtyną.
 */
export default function BrowserCard({ url, title, tag, desc, img, priority, delay = 0 }: Props) {
  const clean = url.replace(/^https?:\/\//, '').replace(/\/$/, '')
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
      aria-label={`${title} — zobacz na żywo`}
    >
      <div
        className="veil card !rounded-[3px] overflow-hidden transition-transform duration-500 group-hover:-translate-y-1.5"
        data-rv
        style={{ '--rv-d': `${delay}s` } as React.CSSProperties}
      >
        {/* Chrome bar */}
        <div className="browser-chrome relative z-[3] flex items-center gap-3 px-4 py-3">
          <div className="flex gap-1.5" aria-hidden>
            <span className="w-2 h-2 rounded-full bg-[#2c2c31]" />
            <span className="w-2 h-2 rounded-full bg-[#2c2c31]" />
            <span className="w-2 h-2 rounded-full bg-[#d4a574]/70" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="bg-black/50 border border-white/5 rounded-[2px] px-3 py-1 text-[11px] font-mono text-[#9b978e] truncate">
              {clean}
            </div>
          </div>
          <span className="hidden sm:flex items-center gap-1.5 mono-xs !text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
            live
          </span>
        </div>

        {/* Screenshot */}
        <div className="relative aspect-[16/10] overflow-hidden bg-black">
          <Image
            src={img}
            alt={`Zrzut strony ${title}`}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="veil-img object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500" />
          <span className="absolute bottom-3.5 right-3.5 text-[12px] font-medium text-fg bg-black/60 backdrop-blur px-3.5 py-1.5 rounded-[2px] border border-white/10 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500">
            Zobacz na żywo ↗
          </span>
        </div>
      </div>

      {/* Meta pod okienkiem */}
      <div className="pt-4 flex items-start justify-between gap-4" data-rv style={{ '--rv-d': `${delay + 0.1}s` } as React.CSSProperties}>
        <div>
          <h3 className="font-display text-[20px] text-fg group-hover:text-[#e8cf9a] transition-colors">{title}</h3>
          <p className="mt-1.5 text-[13px] leading-relaxed text-[#9b978e] max-w-[42ch]">{desc}</p>
        </div>
        <span className="mono-xs shrink-0 pt-1.5">{tag}</span>
      </div>
    </a>
  )
}
