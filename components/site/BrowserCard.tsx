import Image from 'next/image'

type Props = {
  url: string
  title: string
  tag: string
  desc: string
  img: string
  live?: boolean
  priority?: boolean
}

/**
 * "Okienko przeglądarki" z realizacją — chrome bar (kropki + adres),
 * zrzut strony, hover zoom + link na całej karcie.
 */
export default function BrowserCard({ url, title, tag, desc, img, live = true, priority }: Props) {
  const clean = url.replace(/^https?:\/\//, '').replace(/\/$/, '')
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="card group block overflow-hidden transition-transform duration-500 hover:-translate-y-1.5"
      aria-label={`${title} — zobacz na żywo`}
    >
      {/* Chrome bar */}
      <div className="browser-chrome flex items-center gap-3 px-4 py-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="w-2.5 h-2.5 rounded-full bg-[#3d352a]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#3d352a]" />
          <span className="w-2.5 h-2.5 rounded-full bg-accent/70" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="bg-black/40 border border-white/5 rounded-md px-3 py-1 text-[11.5px] font-mono text-[#a89f93] truncate">
            {clean}
          </div>
        </div>
        {live && (
          <span className="hidden sm:flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-wider text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
            live
          </span>
        )}
      </div>

      {/* Screenshot */}
      <div className="relative aspect-[16/10] overflow-hidden bg-black">
        <Image
          src={img}
          alt={`Zrzut strony ${title}`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500" />
        <span className="absolute bottom-3 right-3 text-[12.5px] font-medium text-fg bg-black/60 backdrop-blur px-3.5 py-1.5 rounded-full border border-white/10 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500">
          Zobacz na żywo ↗
        </span>
      </div>

      {/* Meta */}
      <div className="p-5">
        <span className="eyebrow !text-[9.5px]">{tag}</span>
        <h3 className="font-display text-[19px] text-fg mt-1.5">{title}</h3>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#a89f93]">{desc}</p>
      </div>
    </a>
  )
}
