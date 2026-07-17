import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import BrowserCard from '../components/site/BrowserCard'
import { CTA_MAIL } from '../lib/site'

export const metadata: Metadata = {
  title: 'Redmind — strony internetowe, które sprzedają | darmowy projekt w 48 h',
  description:
    'Strony internetowe dla polskich firm od 1490 zł netto. Własny kod Next.js, zero szablonów. Najpierw zobaczysz darmowy projekt swojej strony — potem decydujesz.',
}

/* ————— Dane sekcji ————— */

const PORTFOLIO = [
  {
    url: 'https://xerophoto.xyz',
    title: 'Xero Photo',
    tag: 'Fotograf · Warszawa',
    desc: 'Kinowa strona fotografa analogowego — scroll jak film, klimat ciemni, sesje od pierwszego ekranu.',
    img: '/portfolio/xero.jpg',
  },
  {
    url: 'https://redmind-szkola-tanca-muse.vercel.app',
    title: 'muse — szkoła tańca',
    tag: 'Szkoła tańca · Łęczna',
    desc: 'Intro 3D z animowanym tancerzem, paleta granat-złoto, grafik zajęć i cennik w jednym miejscu.',
    img: '/portfolio/muse.jpg',
  },
  {
    url: 'https://meridian-01.vercel.app',
    title: 'MERIDIAN-01',
    tag: 'Marka premium · koncept',
    desc: 'Case study klasy luksusowej: zegarek w 3D, scroll-driven storytelling, typografia editorial.',
    img: '/portfolio/meridian.jpg',
  },
]

const WHY = [
  {
    n: '01',
    t: 'Własny kod, nie szablon',
    d: 'Każda linijka pisana pod Twoją firmę w Next.js — technologii, z której korzystają największe marki świata. Bez WordPressa, bez wtyczek, bez „strony jak wszystkie inne".',
  },
  {
    n: '02',
    t: 'Szybkość, którą Google nagradza',
    d: 'Strona ładuje się w ułamku sekundy i dostaje najwyższe noty wydajności. Klient nie czeka — a Ty jesteś wyżej w wyszukiwarce.',
  },
  {
    n: '03',
    t: 'Wygląd, który buduje zaufanie',
    d: 'Klient ocenia wiarygodność firmy w kilka sekund — po stronie internetowej. Dostajesz estetykę marek premium w cenie lokalnej wizytówki.',
  },
  {
    n: '04',
    t: 'Kod jest Twój',
    d: 'Pełne pliki źródłowe należą do Ciebie od pierwszego dnia. Żadnego uzależnienia od wykonawcy, żadnego „wykupu" własnej strony.',
  },
]

const STEPS = [
  {
    n: '1',
    t: 'Rozmowa — 15 minut',
    d: 'Opowiadasz czym się zajmujesz i czego potrzebujesz. Zero technicznego żargonu.',
    time: 'dziś',
  },
  {
    n: '2',
    t: 'Darmowy projekt',
    d: 'W 48 h widzisz projekt graficzny SWOJEJ strony. Nie kupujesz kota w worku — najpierw oglądasz.',
    time: '48 h',
  },
  {
    n: '3',
    t: 'Budowa',
    d: 'Koduję stronę, Ty dostajesz podgląd na żywo i zgłaszasz uwagi na bieżąco.',
    time: '7–14 dni',
  },
  {
    n: '4',
    t: 'Start + opieka',
    d: 'Domena, hosting, SSL, e-mail — wszystko ogarnięte. Strona działa, a ja czuwam.',
    time: 'stale',
  },
]

const PLANS = [
  {
    name: 'START',
    price: '1 490',
    tagline: 'Profesjonalna wizytówka',
    features: [
      'Strona one-page (1–3 sekcje)',
      'Formularz kontaktowy',
      'Pełna responsywność (telefon/tablet)',
      'SSL i podstawowe SEO',
      'Start w ok. 7 dni',
    ],
    featured: false,
  },
  {
    name: 'STANDARD',
    price: '2 490',
    tagline: 'Najczęściej wybierany',
    features: [
      '4–6 sekcji + podstrony (oferta, o nas, kontakt)',
      'Mapa dojazdu i wizytówka Google',
      'Rozszerzone SEO lokalne',
      'Animacje i dopracowana typografia',
      'Wszystko z pakietu START',
    ],
    featured: true,
  },
  {
    name: 'PREMIUM',
    price: '3 990',
    tagline: 'Efekt „wow" jak z portfolio wyżej',
    features: [
      '7+ sekcji, kinowe animacje 3D',
      'Copywriting sprzedażowy',
      'Blog lub druga wersja językowa',
      'Sesja grafik/wideo AI do strony',
      'Wszystko z pakietu STANDARD',
    ],
    featured: false,
  },
]

const CARE = [
  { name: 'Care', price: '99', desc: 'hosting · domena · SSL · e-mail · backupy · 30 min zmian/mc', featured: false },
  { name: 'Care+', price: '149', desc: 'wszystko z Care · 1 h zmian/mc · raport · priorytet', featured: true },
  { name: 'Biznes', price: '249', desc: 'wszystko z Care+ · 2 h zmian/mc · nowa sekcja co miesiąc', featured: false },
]

const FAQ = [
  {
    q: 'Mam już stronę — po co mi nowa?',
    a: 'Jeśli strona ma kilka lat, wolno się ładuje albo źle wygląda na telefonie — realnie odsyła klientów do konkurencji. Wyślij mi adres, a bezpłatnie powiem Ci, co traci i czy warto ją wymieniać. Bez nachalnej sprzedaży.',
  },
  {
    q: 'Czym to się różni od strony z kreatora albo WordPressa?',
    a: 'Kreatory i szablony dają stronę „jak u wszystkich": wolną, z ograniczeniami i opłatami za wtyczki. Ja piszę kod od zera — strona jest szybsza, bezpieczniejsza, wygląda autorsko i należy w 100% do Ciebie.',
  },
  {
    q: 'Co jeśli projekt mi się nie spodoba?',
    a: 'Nic nie tracisz — projekt w 48 h jest darmowy i niezobowiązujący. Płacisz dopiero wtedy, gdy widzisz swoją stronę i mówisz „tak, chcę to". Całe ryzyko biorę na siebie.',
  },
  {
    q: 'Ile to trwa?',
    a: 'Darmowy projekt: 48 godzin. Gotowa strona: zwykle 7–14 dni od akceptacji. Nie znikam na miesiące — widzisz postęp na żywo pod roboczym adresem.',
  },
  {
    q: 'Co dokładnie daje miesięczna opieka?',
    a: 'To nie jest „hosting". To spokój: strona zawsze działa, ma ważny certyfikat, kopie zapasowe i aktualizacje, a drobne zmiany (nowe zdjęcia, ceny, treści) robię za Ciebie w ramach pakietu.',
  },
]

/* ————— Strona ————— */

export default function HomePage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative min-h-[92svh] flex items-center overflow-hidden">
        {/* Tło: kinowy kadr + winieta */}
        <div className="absolute inset-0 -z-10">
          <Image
            src="/frames/f_0500.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[70%_center] opacity-[0.55]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0908] via-[#0a0908]/80 to-[#0a0908]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908] via-transparent to-[#0a0908]/70" />
        </div>

        <div className="mx-auto max-w-6xl px-5 md:px-8 pt-28 pb-16 w-full">
          <p className="eyebrow" data-rv>
            Redmind · strony internetowe dla firm
          </p>
          <h1
            className="display text-[clamp(2.6rem,8vw,5.4rem)] max-w-[13ch] mt-5"
            data-rv
            style={{ '--rv-d': '0.08s' } as React.CSSProperties}
          >
            Strona, która wygląda drogo. <span className="em">I sprzedaje.</span>
          </h1>
          <p
            className="mt-6 text-[clamp(1rem,2vw,1.15rem)] leading-relaxed text-[#c9c1b4] max-w-[52ch]"
            data-rv
            style={{ '--rv-d': '0.16s' } as React.CSSProperties}
          >
            Projektuję i koduję strony dla polskich firm — bez szablonów i
            WordPressa. Twoja konkurencja ma „stronę z kreatora". Ty będziesz
            mieć stronę, po której klient czuje, że trafił do profesjonalisty.
          </p>

          <div
            className="mt-9 flex flex-col sm:flex-row gap-3.5"
            data-rv
            style={{ '--rv-d': '0.24s' } as React.CSSProperties}
          >
            <a href={CTA_MAIL} className="btn-gold">
              Zobacz darmowy projekt swojej strony →
            </a>
            <a href="#realizacje" className="btn-ghost">
              Realizacje ↓
            </a>
          </div>

          {/* Trust bar */}
          <div
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-[13px] font-mono text-[#a89f93]"
            data-rv
            style={{ '--rv-d': '0.32s' } as React.CSSProperties}
          >
            <span>
              od <b className="text-fg">1 490 zł</b> netto
            </span>
            <span className="hidden sm:inline text-[#3d352a]">|</span>
            <span>
              projekt w <b className="text-fg">48 h</b> — za darmo
            </span>
            <span className="hidden sm:inline text-[#3d352a]">|</span>
            <span>
              gotowa strona w <b className="text-fg">7–14 dni</b>
            </span>
          </div>
        </div>
      </section>

      {/* ============ RISK REVERSAL ============ */}
      <section className="mx-auto max-w-6xl px-5 md:px-8">
        <div
          className="card !rounded-2xl px-6 md:px-10 py-7 flex flex-col md:flex-row md:items-center gap-5 md:gap-10"
          data-rv
        >
          <div className="shrink-0 w-12 h-12 rounded-full bg-accent/15 border border-accent/30 grid place-items-center text-accent text-xl">
            ✓
          </div>
          <div className="flex-1">
            <h2 className="font-display text-[22px] text-fg">
              Najpierw pokazuję. Potem wyceniam. Na końcu Ty decydujesz.
            </h2>
            <p className="mt-1.5 text-[14.5px] text-[#a89f93] leading-relaxed">
              W 48 godzin dostajesz darmowy projekt graficzny swojej strony —
              konkret, nie obietnice. Jeśli nie robi wrażenia, po prostu się
              rozstajemy. Zero ryzyka, zero zobowiązań.
            </p>
          </div>
          <a href={CTA_MAIL} className="btn-ghost shrink-0 self-start md:self-center">
            Chcę zobaczyć →
          </a>
        </div>
      </section>

      {/* ============ REALIZACJE ============ */}
      <section id="realizacje" className="mx-auto max-w-6xl px-5 md:px-8 pt-24 md:pt-32 scroll-mt-20">
        <div className="flex items-end justify-between gap-6 mb-10">
          <div>
            <p className="eyebrow" data-rv>
              Realizacje
            </p>
            <h2 className="display text-[clamp(1.9rem,4.5vw,3rem)] mt-3" data-rv>
              Zobacz, jak to wygląda <span className="em">na żywo</span>
            </h2>
          </div>
          <p className="hidden md:block text-[13.5px] text-[#6f675c] font-mono pb-2" data-rv>
            klik = otwiera prawdziwą stronę
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO.map((p, i) => (
            <div key={p.title} data-rv style={{ '--rv-d': `${i * 0.08}s` } as React.CSSProperties}>
              <BrowserCard {...p} priority={i === 0} />
            </div>
          ))}
        </div>

        <p className="mt-8 text-[14px] text-[#a89f93]" data-rv>
          Do tego dochodzą materiały, które zobaczysz w zakładkach{' '}
          <Link
            href="/wideo-i-foto"
            className="text-accent hover:text-[#e7c98b] underline underline-offset-4"
          >
            Wideo &amp; foto AI
          </Link>{' '}
          i{' '}
          <Link
            href="/automatyzacje"
            className="text-accent hover:text-[#e7c98b] underline underline-offset-4"
          >
            Automatyzacje
          </Link>
          .
        </p>
      </section>

      {/* ============ DLACZEGO ============ */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 pt-24 md:pt-32">
        <p className="eyebrow" data-rv>
          Dlaczego Redmind
        </p>
        <h2 className="display text-[clamp(1.9rem,4.5vw,3rem)] mt-3 max-w-[20ch]" data-rv>
          To nie jest „kolejna strona www"
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {WHY.map((w, i) => (
            <div
              key={w.n}
              className="card p-7"
              data-rv
              style={{ '--rv-d': `${(i % 2) * 0.08}s` } as React.CSSProperties}
            >
              <span className="font-mono text-[12px] text-accent">{w.n}</span>
              <h3 className="font-display text-[21px] text-fg mt-3">{w.t}</h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#a89f93]">{w.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ PROCES ============ */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 pt-24 md:pt-32">
        <p className="eyebrow" data-rv>
          Jak wygląda współpraca
        </p>
        <h2 className="display text-[clamp(1.9rem,4.5vw,3rem)] mt-3" data-rv>
          Od rozmowy do gotowej strony
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <div
              key={s.n}
              className="relative card p-6"
              data-rv
              style={{ '--rv-d': `${i * 0.08}s` } as React.CSSProperties}
            >
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-full bg-accent text-[#171106] grid place-items-center font-semibold text-[15px]">
                  {s.n}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-accent/80">
                  {s.time}
                </span>
              </div>
              <h3 className="font-display text-[19px] text-fg mt-4">{s.t}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#a89f93]">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ CENNIK ============ */}
      <section id="cennik" className="mx-auto max-w-6xl px-5 md:px-8 pt-24 md:pt-32 scroll-mt-20">
        <p className="eyebrow" data-rv>
          Cennik — bez gwiazdek i niespodzianek
        </p>
        <h2 className="display text-[clamp(1.9rem,4.5vw,3rem)] mt-3" data-rv>
          Wiesz, ile płacisz. <span className="em">Zanim zapłacisz.</span>
        </h2>
        <p className="mt-4 text-[15px] text-[#a89f93] max-w-[58ch]" data-rv>
          Jednorazowo za budowę + niewielka miesięczna opieka, żeby strona
          zawsze działała. Ceny netto. Projekt wstępny zawsze darmowy.
        </p>

        {/* Pakiety budowy */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PLANS.map((p, i) => (
            <div
              key={p.name}
              className={`relative card p-7 flex flex-col ${
                p.featured
                  ? 'border-accent/50 md:-translate-y-2 shadow-[0_20px_60px_-20px_rgba(212,165,116,0.25)]'
                  : ''
              }`}
              data-rv
              style={{ '--rv-d': `${i * 0.08}s` } as React.CSSProperties}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-accent text-[#171106] text-[11px] font-semibold uppercase tracking-wider px-3.5 py-1 rounded-full">
                  ⭐ {p.tagline}
                </span>
              )}
              <p className="font-mono text-[12px] tracking-[0.25em] uppercase text-accent">
                {p.name}
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-[42px] leading-none text-fg">{p.price}</span>
                <span className="text-[14px] text-[#a89f93]">zł</span>
              </div>
              {!p.featured && <p className="mt-1 text-[13px] text-[#6f675c]">{p.tagline}</p>}
              <ul className="mt-6 space-y-2.5 text-[14px] text-[#c9c1b4] flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <span className="text-accent mt-[1px]">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={CTA_MAIL}
                className={`mt-7 ${p.featured ? 'btn-gold' : 'btn-ghost'} w-full text-center`}
              >
                Zacznij od darmowego projektu
              </a>
            </div>
          ))}
        </div>

        {/* Opieka */}
        <div className="mt-14" data-rv>
          <div className="flex items-center gap-4 mb-6">
            <h3 className="font-display text-[24px] text-fg shrink-0">Opieka nad stroną</h3>
            <div className="gold-line flex-1" />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {CARE.map((c) => (
              <div
                key={c.name}
                className={`card px-6 py-5 flex items-center justify-between gap-4 ${
                  c.featured ? 'border-accent/40' : ''
                }`}
              >
                <div>
                  <p className="font-medium text-fg text-[15.5px]">
                    {c.name} {c.featured && <span className="text-accent text-[12px]">⭐</span>}
                  </p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[#a89f93]">{c.desc}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-display text-[26px] text-fg">{c.price}</span>
                  <span className="text-[12px] text-[#6f675c]"> zł/mc</span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-[13px] text-[#6f675c]">
            Domena (~73 zł/rok) wliczona w opiekę · płatność roczna ={' '}
            <b className="text-[#a89f93]">12 miesięcy w cenie 10</b>
          </p>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="mx-auto max-w-3xl px-5 md:px-8 pt-24 md:pt-32">
        <p className="eyebrow text-center" data-rv>
          Pytania, które słyszę najczęściej
        </p>
        <h2 className="display text-[clamp(1.9rem,4.5vw,3rem)] mt-3 text-center" data-rv>
          Wątpliwości? <span className="em">Słusznie.</span>
        </h2>

        <div className="mt-12 space-y-3">
          {FAQ.map((f, i) => (
            <details
              key={f.q}
              className="card group px-6 py-5 open:border-accent/30 transition-colors"
              data-rv
              style={{ '--rv-d': `${i * 0.05}s` } as React.CSSProperties}
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-[15.5px] font-medium text-fg">
                {f.q}
                <span className="text-accent transition-transform duration-300 group-open:rotate-45 text-[20px] leading-none shrink-0">
                  +
                </span>
              </summary>
              <p className="mt-3.5 text-[14.5px] leading-relaxed text-[#a89f93]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="relative mt-24 md:mt-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image src="/frames/f_0050.jpg" alt="" fill sizes="100vw" className="object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0908] via-[#0a0908]/60 to-[#0a0908]" />
        </div>
        <div className="mx-auto max-w-4xl px-5 md:px-8 py-28 md:py-36 text-center">
          <h2 className="display text-[clamp(2.2rem,6vw,4rem)]" data-rv>
            Zbudujmy <span className="em">Twój świat.</span>
          </h2>
          <p className="mt-5 text-[15.5px] text-[#c9c1b4] max-w-[46ch] mx-auto" data-rv>
            Napisz dwa zdania o swojej firmie. W 48 godzin zobaczysz, jak może
            wyglądać jej strona — za darmo i bez zobowiązań.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row justify-center gap-3.5" data-rv>
            <a href={CTA_MAIL} className="btn-gold">
              Poproszę darmowy projekt →
            </a>
          </div>
          <p className="mt-6 font-mono text-[12.5px] text-[#6f675c]" data-rv>
            redmind.mailbox@gmail.com · odpowiadam w kilka godzin
          </p>
        </div>
      </section>
    </>
  )
}
