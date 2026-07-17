import type { Metadata } from 'next'
import Image from 'next/image'
import Split from '../../components/site/Split'
import { CTA_MAIL_MEDIA } from '../../lib/site'

export const metadata: Metadata = {
  title: 'Wideo i foto AI — kino bez kamery | redmind',
  description:
    'Kinowe spoty, sesje zdjęciowe i grafiki generowane AI: reżyseria kadr po kadrze, spójny styl marki, postprodukcja. Materiały na stronę, social media i kampanie. Wycena indywidualna w 24 h.',
}

/* Ściana wideo — pełny showreel z prawdziwych produkcji */
const REEL: { src: string; label: string; cls: string }[] = [
  { src: '/brand/video/v-circles.mp4', label: 'NATURA · ZŁOTE KRĘGI', cls: 'md:col-span-2 aspect-[16/9]' },
  { src: '/brand/video/v-jungle.mp4', label: 'REKLAMA · ENERGY DRINK', cls: 'aspect-[9/14] md:row-span-2' },
  { src: '/brand/video/v-dew.mp4', label: 'MAKRO · KROPLA', cls: 'aspect-[16/10]' },
  { src: '/brand/video/v-forest.mp4', label: 'LAS · ŚWIT Z DRONA', cls: 'aspect-[16/10]' },
  { src: '/brand/video/v-bmw.mp4', label: 'MOTORYZACJA · NEON', cls: 'aspect-[16/10]' },
  { src: '/brand/video/v-bull.mp4', label: 'ARENA · SYMBOL', cls: 'aspect-[16/10]' },
  { src: '/brand/video/v-robot.mp4', label: 'SCI-FI · AKCJA', cls: 'aspect-[9/14] md:row-span-2' },
  { src: '/brand/video/v-chimera.mp4', label: 'KREATURA · OBSYDIAN', cls: 'aspect-[16/10]' },
  { src: '/brand/video/v-burn.mp4', label: 'MAKRO · ŻAR', cls: 'aspect-[16/10]' },
  { src: '/brand/video/v-cosmos.mp4', label: 'KOSMOS · HEX', cls: 'md:col-span-2 aspect-[16/9]' },
]

/* Galeria kadrów — sesje i grafiki */
const STILLS: { src: string; label: string; portrait?: boolean }[] = [
  { src: '/brand/ed-sepia.webp', label: 'EDITORIAL · SEPIA', portrait: true },
  { src: '/brand/gold-fall.webp', label: 'SPOT · ZŁOTY PYŁ' },
  { src: '/brand/pov-sagrada.webp', label: 'POV · KATEDRA' },
  { src: '/brand/ed-xadas.webp', label: 'REKLAMA · PRODUKT', portrait: true },
  { src: '/brand/pov-space.webp', label: 'POV · ORBITA' },
  { src: '/brand/interior.webp', label: 'WNĘTRZA · HOTEL' },
  { src: '/brand/ed-butcher.webp', label: 'FASHION · EDITORIAL', portrait: true },
  { src: '/brand/pov-desert.webp', label: 'POV · PUSTYNIA' },
  { src: '/brand/interior-2.webp', label: 'WNĘTRZA · DOM' },
  { src: '/brand/ed-gwagon.webp', label: 'MOTORYZACJA · NOC', portrait: true },
  { src: '/brand/ring-portrait.webp', label: 'PORTRET · SYGNATURA' },
  { src: '/brand/ed-corridor.webp', label: 'KINO · KADR', portrait: true },
]

const PROCESS = [
  { n: '01', t: 'Brief i kierunek', d: 'Cel, klimat, format. Pokazuję referencje — wybierasz świat, w który celujemy.' },
  { n: '02', t: 'Reżyseria', d: 'Piszę sceny jak reżyser: światło, obiektyw, ruch kamery, emocja. Tu powstaje jakość, której „zwykłe AI" nie daje.' },
  { n: '03', t: 'Generacja i selekcja', d: 'Serie ujęć w najlepszych modelach. Do Ciebie trafiają tylko kadry bez kompromisów.' },
  { n: '04', t: 'Postprodukcja', d: 'Montaż, kolor, rytm. Gotowe formaty pod stronę, social i reklamy.' },
]

export default function MediaPage() {
  return (
    <>
      {/* ═══════════ HERO ═══════════ */}
      <section className="relative min-h-[92svh] flex flex-col overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/brand/gold-fall.webp" alt="" fill priority sizes="100vw" className="hero-zoom object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0b]/75 via-[#0a0a0b]/30 to-[#0a0a0b]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0b]/65 via-transparent to-transparent" />
        </div>

        <div className="relative flex-1 flex items-end">
          <div className="mx-auto max-w-[1400px] w-full px-5 md:px-10 pb-16 pt-40">
            <p className="eyebrow" data-rv><b>redmind</b> · wideo & foto AI</p>
            <h1 className="display text-[clamp(3rem,9.5vw,7.5rem)] max-w-[12ch] mt-6" data-rv style={{ '--rv-d': '0.1s' } as React.CSSProperties}>
              <Split text="Kino bez kamery." gold={['Kino']} />
            </h1>
            <div className="mt-8 md:flex md:items-end md:justify-between gap-10">
              <p className="text-[clamp(1rem,1.6vw,1.15rem)] leading-relaxed text-[#c8c4bb] max-w-[48ch]" data-rv style={{ '--rv-d': '0.3s' } as React.CSSProperties}>
                Sesje, spoty i grafiki wyreżyserowane kadr po kadrze — bez studia,
                ekipy i tygodni czekania. Wszystko, co widzisz niżej, powstało
                dokładnie tak.
              </p>
              <div className="mt-8 md:mt-0 flex gap-3.5 shrink-0" data-rv style={{ '--rv-d': '0.4s' } as React.CSSProperties}>
                <a href={CTA_MAIL_MEDIA} className="btn-gold">Wyceń materiał →</a>
                <a href="#reel" className="btn-ghost">Showreel ↓</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ SHOWREEL — ściana wideo ═══════════ */}
      <section id="reel" className="relative mx-auto max-w-[1400px] px-5 md:px-10 pt-24 md:pt-32 scroll-mt-24">
        <div className="flex items-end justify-between gap-8 mb-12">
          <div>
            <p className="eyebrow" data-rv>Showreel · wszystko wygenerowane</p>
            <h2 className="display text-[clamp(2.2rem,4.8vw,4rem)] mt-5" data-rv style={{ '--rv-d': '0.08s' } as React.CSSProperties}>
              <Split text="Ściana ruchu" gold={['ruchu']} />
            </h2>
          </div>
          <p className="mono-xs hidden md:block pb-3 text-right" data-rv>10 PRODUKCJI · AUTOPLAY<br />DŹWIĘK CELOWO WYŁĄCZONY</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {REEL.map((v, i) => (
            <figure key={v.src} className={`group relative veil rounded-[3px] border border-white/[0.07] ${v.cls}`} data-rv style={{ '--rv-d': `${(i % 3) * 0.08}s` } as React.CSSProperties}>
              <video className="veil-img w-full h-full object-cover" src={v.src} autoPlay muted loop playsInline preload="metadata" />
              <figcaption className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500">
                <span className="mono-xs !text-[#e8cf9a]">{v.label}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ═══════════ GALERIA KADRÓW ═══════════ */}
      <section className="relative mx-auto max-w-[1400px] px-5 md:px-10 pt-32 md:pt-44">
        <div className="flex items-end justify-between gap-8 mb-12">
          <div>
            <p className="eyebrow" data-rv>Sesje foto · grafika · kampanie</p>
            <h2 className="display text-[clamp(2.2rem,4.8vw,4rem)] mt-5" data-rv style={{ '--rv-d': '0.08s' } as React.CSSProperties}>
              <Split text="100% wygenerowane. 0% przypadku." gold={['0%']} />
            </h2>
          </div>
        </div>

        {/* masonry na kolumnach CSS */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [&>*]:mb-4">
          {STILLS.map((s, i) => (
            <figure key={s.src} className="group relative veil break-inside-avoid rounded-[3px] border border-white/[0.07]" data-rv style={{ '--rv-d': `${(i % 4) * 0.07}s` } as React.CSSProperties}>
              <Image
                src={s.src}
                alt={s.label}
                width={s.portrait ? 900 : 1600}
                height={s.portrait ? 1600 : 900}
                sizes="(max-width: 768px) 50vw, 25vw"
                className="veil-img w-full h-auto object-cover"
              />
              <figcaption className="absolute bottom-0 inset-x-0 p-3.5 bg-gradient-to-t from-black/80 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500">
                <span className="mono-xs !text-[#e8cf9a]">{s.label}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-8 mono-xs" data-rv>KAŻDY KADR: REŻYSERIA WŁASNA · HIGGSFIELD / KLING / NANO BANANA · POSTPRODUKCJA WŁASNA</p>
      </section>

      {/* ═══════════ PROCES ═══════════ */}
      <section className="relative mx-auto max-w-[1400px] px-5 md:px-10 pt-32 md:pt-44">
        <div className="grid md:grid-cols-[1fr_2fr] gap-12">
          <div>
            <p className="eyebrow" data-rv>Jak powstaje materiał</p>
            <h2 className="display text-[clamp(2rem,3.6vw,3rem)] mt-5 md:sticky md:top-32" data-rv style={{ '--rv-d': '0.08s' } as React.CSSProperties}>
              <Split text="Reżyseria, nie loteria" gold={['Reżyseria,']} />
            </h2>
          </div>
          <div>
            {PROCESS.map((s, i) => (
              <div key={s.n} className="group grid grid-cols-[auto_1fr] gap-6 md:gap-8 items-baseline py-7 border-b border-white/[0.06] hover:border-[#d4a574]/30 transition-colors" data-rv style={{ '--rv-d': `${i * 0.08}s` } as React.CSSProperties}>
                <span className="font-display italic text-[26px] text-[#d4a574]">{s.n}</span>
                <div>
                  <h3 className="font-display text-[22px] text-fg group-hover:text-[#e8cf9a] transition-colors">{s.t}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#9b978e] max-w-[56ch]">{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CENA + FINALE ═══════════ */}
      <section className="relative mt-32 md:mt-44 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/brand/pov-sagrada.webp" alt="" fill sizes="100vw" className="object-cover object-center opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0b] via-[#0a0a0b]/55 to-[#0a0a0b]" />
        </div>
        <div className="relative mx-auto max-w-[1400px] px-5 md:px-10 py-36 md:py-48 text-center">
          <p className="mono-xs" data-rv>WYCENA INDYWIDUALNA — ZALEŻNA OD DŁUGOŚCI, UJĘĆ I POSTPRODUKCJI</p>
          <h2 className="display text-[clamp(2.4rem,6vw,5rem)] mt-6" data-rv style={{ '--rv-d': '0.1s' } as React.CSSProperties}>
            <Split text="Twój świat. Wykadrowany." gold={['Wykadrowany.']} />
          </h2>
          <p className="mt-7 text-[15.5px] text-[#c8c4bb] max-w-[50ch] mx-auto leading-[1.8]" data-rv style={{ '--rv-d': '0.22s' } as React.CSSProperties}>
            Napisz, co chcesz pokazać światu — w 24 h dostaniesz konkretną
            wycenę i propozycję stylu. Niezobowiązująco.
          </p>
          <div className="mt-10 flex justify-center" data-rv style={{ '--rv-d': '0.32s' } as React.CSSProperties}>
            <a href={CTA_MAIL_MEDIA} className="btn-gold">Poproszę wycenę w 24 h →</a>
          </div>
        </div>
      </section>
    </>
  )
}
