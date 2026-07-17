import type { Metadata } from 'next'
import Image from 'next/image'
import { CTA_MAIL_MEDIA } from '../../lib/site'

export const metadata: Metadata = {
  title: 'Wideo i foto AI — sesje bez kamery | Redmind',
  description:
    'Kinowe wideo, sesje zdjęciowe i grafiki generowane AI — reżyseria, spójny styl marki, postprodukcja. Materiały na stronę, do social mediów i kampanii. Wycena indywidualna.',
}

/* Kadry z prawdziwego reelu (public/frames) — starannie wybrany rozrzut ujęć */
const GALLERY = [
  { src: '/frames/f_0500.jpg', alt: 'Portret z złotym pierścieniem światła — kadr AI', span: true },
  { src: '/frames/f_0050.jpg', alt: 'Sylwetka rysowana liniami światła — kadr AI', span: false },
  { src: '/frames/f_0250.jpg', alt: 'Portret boczny w ciepłym świetle — kadr AI', span: false },
  { src: '/frames/f_0650.jpg', alt: 'Lewitujące tafle z grafikami — kadr AI', span: false },
  { src: '/frames/f_0850.jpg', alt: 'Zbliżenie twarzy przy tkaninie — kadr AI', span: false },
  { src: '/frames/f_0120.jpg', alt: 'Portret od tyłu w mroku — kadr AI', span: false },
  { src: '/frames/f_0420.jpg', alt: 'Kinowy kadr z reelu AI', span: false },
  { src: '/frames/f_0780.jpg', alt: 'Kinowy kadr z reelu AI', span: true },
]

const OFFER = [
  {
    t: 'Wideo reklamowe',
    d: 'Spot 15–60 s dla Twojej marki: scenariusz, reżyseria ujęć, generacja, montaż i kolor. Idealne na stronę, reklamy i social media.',
    icon: '◉',
  },
  {
    t: 'Sesje zdjęciowe AI',
    d: 'Portrety, produkty, scenografie niemożliwe do zbudowania w studiu. Spójna seria w stylu Twojej marki — bez wynajmu planu.',
    icon: '▣',
  },
  {
    t: 'Oprawa graficzna marki',
    d: 'Key visuale, banery, tła na stronę, okładki — jeden spójny świat wizualny zamiast przypadkowych stocków.',
    icon: '✦',
  },
  {
    t: 'Materiały na stronę www',
    d: 'Kinowe intro, sekwencje przewijane scrollem, tła wideo — dokładnie takie, jakie widzisz na tej stronie i w moich realizacjach.',
    icon: '⌘',
  },
]

const PROCESS = [
  {
    n: '1',
    t: 'Brief i kierunek',
    d: 'Ustalamy cel, klimat i format. Pokazuję referencje stylu, wybierasz kierunek.',
  },
  {
    n: '2',
    t: 'Reżyseria promptów',
    d: 'Piszę sceny jak reżyser: światło, obiektyw, ruch kamery, emocja. To tu powstaje jakość, której „zwykłe AI" nie daje.',
  },
  {
    n: '3',
    t: 'Generacja i selekcja',
    d: 'Generuję serie ujęć w najlepszych modelach (Higgsfield, Kling, nano banana) i wybieram tylko kadry bez kompromisów.',
  },
  {
    n: '4',
    t: 'Postprodukcja',
    d: 'Montaż, kolor, rytm, dźwięk. Oddaję gotowy materiał w formatach pod stronę, social i reklamy.',
  },
]

export default function MediaPage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative min-h-[80svh] flex items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/frames/f_0250.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0908] via-[#0a0908]/75 to-[#0a0908]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908] via-transparent to-[#0a0908]/70" />
        </div>

        <div className="mx-auto max-w-6xl px-5 md:px-8 pt-28 pb-16 w-full">
          <p className="eyebrow" data-rv>
            Redmind · wideo &amp; foto AI
          </p>
          <h1
            className="display text-[clamp(2.6rem,7.5vw,5rem)] max-w-[13ch] mt-5"
            data-rv
            style={{ '--rv-d': '0.08s' } as React.CSSProperties}
          >
            Kino <span className="em">bez kamery.</span>
          </h1>
          <p
            className="mt-6 text-[clamp(1rem,2vw,1.15rem)] leading-relaxed text-[#c9c1b4] max-w-[52ch]"
            data-rv
            style={{ '--rv-d': '0.16s' } as React.CSSProperties}
          >
            Sesje zdjęciowe, spoty i grafiki generowane AI — wyreżyserowane
            kadr po kadrze. Bez wynajmu studia, ekipy i tygodni czekania.
            Wszystko, co widzisz niżej, powstało dokładnie tak.
          </p>
          <div
            className="mt-9 flex flex-col sm:flex-row gap-3.5"
            data-rv
            style={{ '--rv-d': '0.24s' } as React.CSSProperties}
          >
            <a href={CTA_MAIL_MEDIA} className="btn-gold">
              Wyceń swój materiał →
            </a>
            <a href="#galeria" className="btn-ghost">
              Zobacz kadry ↓
            </a>
          </div>
        </div>
      </section>

      {/* ============ GALERIA ============ */}
      <section id="galeria" className="mx-auto max-w-6xl px-5 md:px-8 pt-10 scroll-mt-20">
        <div className="flex items-end justify-between gap-6 mb-10">
          <div>
            <p className="eyebrow" data-rv>
              Kadry z moich produkcji
            </p>
            <h2 className="display text-[clamp(1.9rem,4.5vw,3rem)] mt-3" data-rv>
              100% wygenerowane. <span className="em">0% przypadku.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {GALLERY.map((g, i) => (
            <div
              key={g.src}
              className={`relative overflow-hidden rounded-xl border border-white/5 group ${
                g.span ? 'col-span-2' : ''
              } ${g.span ? 'aspect-[16/8]' : 'aspect-[4/3]'}`}
              data-rv
              style={{ '--rv-d': `${(i % 3) * 0.07}s` } as React.CSSProperties}
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        <p className="mt-6 text-[13px] font-mono text-[#6f675c]" data-rv>
          Kadry z reelu redmind — Higgsfield · Kling · postprodukcja własna
        </p>
      </section>

      {/* ============ CO ROBIĘ ============ */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 pt-24 md:pt-32">
        <p className="eyebrow" data-rv>
          Co mogę dla Ciebie wygenerować
        </p>
        <h2 className="display text-[clamp(1.9rem,4.5vw,3rem)] mt-3 max-w-[22ch]" data-rv>
          Materiały, na które normalnie trzeba ekipy filmowej
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {OFFER.map((o, i) => (
            <div
              key={o.t}
              className="card p-7"
              data-rv
              style={{ '--rv-d': `${(i % 2) * 0.08}s` } as React.CSSProperties}
            >
              <span className="text-accent text-[22px]">{o.icon}</span>
              <h3 className="font-display text-[21px] text-fg mt-3">{o.t}</h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#a89f93]">{o.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ PROCES ============ */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 pt-24 md:pt-32">
        <p className="eyebrow" data-rv>
          Jak powstaje materiał
        </p>
        <h2 className="display text-[clamp(1.9rem,4.5vw,3rem)] mt-3" data-rv>
          Reżyseria, nie loteria
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((s, i) => (
            <div
              key={s.n}
              className="card p-6"
              data-rv
              style={{ '--rv-d': `${i * 0.08}s` } as React.CSSProperties}
            >
              <span className="w-9 h-9 rounded-full bg-accent text-[#171106] grid place-items-center font-semibold text-[15px]">
                {s.n}
              </span>
              <h3 className="font-display text-[19px] text-fg mt-4">{s.t}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#a89f93]">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ CENA + CTA ============ */}
      <section className="relative mt-24 md:mt-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image src="/frames/f_0650.jpg" alt="" fill sizes="100vw" className="object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0908] via-[#0a0908]/65 to-[#0a0908]" />
        </div>
        <div className="mx-auto max-w-4xl px-5 md:px-8 py-28 md:py-36 text-center">
          <h2 className="display text-[clamp(2.2rem,6vw,4rem)]" data-rv>
            Twój świat. <span className="em">Wykadrowany.</span>
          </h2>
          <p className="mt-5 text-[15.5px] text-[#c9c1b4] max-w-[50ch] mx-auto" data-rv>
            Każdy projekt wyceniam indywidualnie — zależnie od długości, liczby
            ujęć i postprodukcji. Napisz, co chcesz pokazać światu, a w 24 h
            dostaniesz konkretną wycenę i propozycję stylu.
          </p>
          <div className="mt-9 flex justify-center" data-rv>
            <a href={CTA_MAIL_MEDIA} className="btn-gold">
              Poproszę wycenę w 24 h →
            </a>
          </div>
          <p className="mt-6 font-mono text-[12.5px] text-[#6f675c]" data-rv>
            wycena niezobowiązująca · redmind.mailbox@gmail.com
          </p>
        </div>
      </section>
    </>
  )
}
