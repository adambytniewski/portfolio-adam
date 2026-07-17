import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Split from '../components/site/Split'
import BrowserCard from '../components/site/BrowserCard'
import { CTA_MAIL } from '../lib/site'

export const metadata: Metadata = {
  title: 'redmind — Tworzymy światy, nie strony | strona 900 zł na własność',
  description:
    'Strony internetowe dla polskich firm: 900 zł jednorazowo i strona jest Twoja na własność + 150 zł/mies opieki. Darmowy mockup w 48–72 h. Kinowe wideo AI i automatyzacje w pakiecie możliwości.',
}

const PORTFOLIO = [
  {
    url: 'https://xerophoto.xyz',
    title: 'Xero Photo',
    tag: 'FOTOGRAF · WWA',
    desc: 'Kinowa strona fotografa analogowego — scroll jak film, klimat ciemni.',
    img: '/portfolio/xero.jpg',
  },
  {
    url: 'https://redmind-szkola-tanca-muse.vercel.app',
    title: 'muse — szkoła tańca',
    tag: 'TANIEC · ŁĘCZNA',
    desc: 'Intro 3D z animowanym tancerzem, granat i złoto, grafik zajęć.',
    img: '/portfolio/muse.jpg',
  },
  {
    url: 'https://meridian-01.vercel.app',
    title: 'MERIDIAN-01',
    tag: 'PREMIUM · KONCEPT',
    desc: 'Zegarek w 3D, scroll-driven storytelling, typografia editorial.',
    img: '/portfolio/meridian.jpg',
  },
]

const STEPS = [
  { n: '01', t: 'Piszesz dwa zdania', d: 'Czym się zajmujesz i czego potrzebujesz. Bez briefu na 40 pytań, bez żargonu.', time: 'DZIŚ' },
  { n: '02', t: 'Darmowy mockup', d: 'W 48–72 h widzisz projekt SWOJEJ strony — z animacjami, na roboczym adresie. Zero zobowiązań.', time: '48–72 H' },
  { n: '03', t: 'Dopieszczamy razem', d: 'Twoje uwagi nanoszę na żywo. Płacisz dopiero, gdy mówisz „tak, chcę to".', time: 'PO AKCEPTACJI' },
  { n: '04', t: 'Strona jest Twoja', d: 'Kod, projekt i domena — wszystko na Ciebie. Ja czuwam w ramach opieki.', time: '10 DNI ROB.' },
]

const FAQ = [
  {
    q: 'Dlaczego tak tanio? Agencje biorą 5–15 tysięcy.',
    a: 'Bo nie mam biura, handlowców ani project managerów — jest jeden człowiek i technologia, która robi robotę zespołu. Ty płacisz za stronę, nie za strukturę firmy. Jakość zobaczysz w mockupie, zanim wydasz złotówkę.',
  },
  {
    q: 'Co dokładnie dostaję za 900 zł?',
    a: 'Projekt graficzny, kod, wdrożenie i publikację — gotową, działającą stronę. Z chwilą zapłaty prawa autorskie przechodzą na Ciebie: strona jest Twoja na własność, na Twoim hostingu i Twojej domenie. Bez gwiazdek i ukrytych kosztów.',
  },
  {
    q: 'A co z hostingiem i domeną?',
    a: 'Kupujesz je NA SIEBIE u operatora (~200 zł za CAŁY ROK) — bezpłatnie pomagam wybrać i wszystko skonfigurować. Dzięki temu nikt nigdy nie „przetrzyma" Ci domeny ani nie uzależni Cię od siebie. To Twoja firma, Twoja własność.',
  },
  {
    q: 'Co obejmuje opieka za 150 zł/mies?',
    a: 'Pilnuję, że strona działa (monitoring, kopie, aktualizacje) i wprowadzam 2–3 drobne poprawki treści miesięcznie — nowe zdjęcia, ceny, godziny. Umowa wypowiadalna z miesiąca na miesiąc, bez wiązania na lata.',
  },
  {
    q: 'Co jeśli mockup mi się nie spodoba?',
    a: 'Rozstajemy się i tyle — mockup jest darmowy i niezobowiązujący. Całe ryzyko biorę na siebie, bo wiem, jak wygląda różnica między moją stroną a szablonem z kreatora.',
  },
]

export default function HomePage() {
  return (
    <>
      {/* ═══════════ HERO — rozbite szkło, w odłamkach światy ═══════════ */}
      <section className="relative min-h-[100svh] flex flex-col overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/brand/hero-shards.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-zoom object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0b]/80 via-[#0a0a0b]/35 to-[#0a0a0b]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0b]/70 via-transparent to-[#0a0a0b]/40" />
        </div>

        {/* pasek koordynat — wypełnienie ekranu detalem */}
        <div className="relative mx-auto max-w-[1400px] w-full px-5 md:px-10 pt-24 md:pt-28 flex justify-between items-center">
          <p className="mono-xs" data-rv>PL · CET — PRACUJĘ DLA CAŁEJ POLSKI</p>
          <p className="mono-xs hidden md:block" data-rv style={{ '--rv-d': '0.1s' } as React.CSSProperties}>
            EST. 2026 · JEDEN WYKONAWCA
          </p>
        </div>

        <div className="relative flex-1 flex items-center">
          <div className="mx-auto max-w-[1400px] w-full px-5 md:px-10 py-16">
            <p className="eyebrow" data-rv>
              <b>redmind</b> · strony internetowe · wideo ai · automatyzacje
            </p>

            <h1 className="display text-[clamp(3rem,10.5vw,8.5rem)] max-w-[11ch] mt-6 text-fg" data-rv style={{ '--rv-d': '0.1s' } as React.CSSProperties}>
              <Split text="Tworzymy światy," gold={['światy']} />
              <br />
              <Split text="nie strony." from={3} />
            </h1>

            <div className="mt-8 md:mt-10 md:flex md:items-end md:justify-between gap-10">
              <p
                className="text-[clamp(1rem,1.6vw,1.15rem)] leading-relaxed text-[#c8c4bb] max-w-[46ch]"
                data-rv
                style={{ '--rv-d': '0.35s' } as React.CSSProperties}
              >
                Twoja konkurencja ma stronę z szablonu. Ty dostaniesz świat,
                w który klient wchodzi — i zostaje. Zakodowany na miarę,
                <b className="text-fg"> za ułamek ceny agencji.</b>
              </p>

              <div className="mt-8 md:mt-0 flex flex-col sm:flex-row gap-3.5 shrink-0" data-rv style={{ '--rv-d': '0.45s' } as React.CSSProperties}>
                <a href={CTA_MAIL} className="btn-gold">Darmowy mockup w 48 h →</a>
                <a href="#swiaty" className="btn-ghost">Zobacz światy ↓</a>
              </div>
            </div>
          </div>
        </div>

        {/* dolny pasek zaufania + scroll cue */}
        <div className="relative mx-auto max-w-[1400px] w-full px-5 md:px-10 pb-8">
          <div className="hair mb-5" data-rv="fade" />
          <div className="flex items-center justify-between gap-6" data-rv style={{ '--rv-d': '0.55s' } as React.CSSProperties}>
            <div className="flex flex-wrap gap-x-10 gap-y-2">
              <p className="mono-xs">STRONA <span className="text-[#e8cf9a]">900 ZŁ</span> — NA WŁASNOŚĆ</p>
              <p className="mono-xs hidden sm:block">OPIEKA <span className="text-[#e8cf9a]">150 ZŁ/MC</span></p>
              <p className="mono-xs hidden lg:block">U AGENCJI: <span className="line-through decoration-[#d4a574]/70">5–15 TYS.</span></p>
            </div>
            <div className="scroll-cue hidden md:block" aria-hidden />
          </div>
        </div>
      </section>

      {/* ═══════════ MARQUEE ═══════════ */}
      <section className="relative py-10 md:py-14 border-y border-white/[0.06] overflow-hidden" aria-hidden>
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <div key={k} className="flex items-center shrink-0">
              {['STRONY WWW', 'WIDEO AI', 'SESJE FOTO', 'AUTOMATYZACJE', 'GRAFIKA', 'ANIMACJE 3D'].map((t) => (
                <span key={t} className="flex items-center">
                  <span className="outline-txt font-display text-[clamp(40px,6vw,84px)] whitespace-nowrap px-6">{t}</span>
                  <span className="text-[#d4a574] text-[clamp(20px,3vw,36px)]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════ MANIFEST — kolaż jak z inspo ═══════════ */}
      <section className="relative mx-auto max-w-[1400px] px-5 md:px-10 pt-28 md:pt-40">
        <div className="grid md:grid-cols-2 gap-14 md:gap-20 items-center">
          <div>
            <p className="eyebrow" data-rv>Manifest</p>
            <h2 className="display text-[clamp(2.2rem,4.8vw,4rem)] mt-5" data-rv style={{ '--rv-d': '0.08s' } as React.CSSProperties}>
              <Split text="Klient ocenia Cię w 3 sekundy." gold={['3']} />
            </h2>
            <p className="mt-7 text-[15.5px] leading-[1.8] text-[#9b978e] max-w-[52ch]" data-rv style={{ '--rv-d': '0.2s' } as React.CSSProperties}>
              Zanim przeczyta pierwsze zdanie, już zdecydował, czy jesteś
              profesjonalistą. Dlatego nie robię stron, które „są w internecie" —
              robię strony, po których klient <i className="text-[#e8cf9a]">czuje</i>, że
              trafił do kogoś z wyższej półki.
            </p>
            <div className="mt-9 grid grid-cols-3 gap-6 max-w-md" data-rv style={{ '--rv-d': '0.3s' } as React.CSSProperties}>
              {[
                ['0', 'szablonów'],
                ['100%', 'własny kod'],
                ['1:1', 'kontakt ze mną'],
              ].map(([v, l]) => (
                <div key={l}>
                  <p className="font-display text-[30px] text-fg leading-none">{v}</p>
                  <p className="mono-xs mt-2">{l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* kolaż: duże zdjęcie + wklejka + podpisy mono */}
          <div className="relative">
            <div className="veil" data-rv>
              <Image
                src="/brand/ring-portrait.webp"
                alt="Adam Bytniewski — redmind"
                width={1920}
                height={1080}
                className="veil-img w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-4 md:-left-10 w-[46%] veil border border-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,.8)]" data-rv style={{ '--rv-d': '0.25s' } as React.CSSProperties}>
              <Image
                src="/brand/gold-fall.webp"
                alt="Kadr z produkcji redmind"
                width={960}
                height={540}
                className="veil-img w-full h-auto object-cover"
              />
            </div>
            <p className="absolute -right-1 md:-right-4 top-4 mono-xs [writing-mode:vertical-rl]" data-rv style={{ '--rv-d': '0.35s' } as React.CSSProperties}>
              KADRY: PRODUKCJE WŁASNE AI © redmind
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════ REALIZACJE ═══════════ */}
      <section id="swiaty" className="relative mx-auto max-w-[1400px] px-5 md:px-10 pt-32 md:pt-44 scroll-mt-24">
        <div className="flex items-end justify-between gap-8 mb-12">
          <div>
            <p className="eyebrow" data-rv>Realizacje · kliknij, wejdź, sprawdź</p>
            <h2 className="display text-[clamp(2.2rem,4.8vw,4rem)] mt-5" data-rv style={{ '--rv-d': '0.08s' } as React.CSSProperties}>
              <Split text="Światy, które już działają" gold={['Światy,']} />
            </h2>
          </div>
          <p className="mono-xs hidden md:block pb-3 text-right" data-rv>KAŻDE OKNO =<br />PRAWDZIWA STRONA LIVE</p>
        </div>

        <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO.map((p, i) => (
            <BrowserCard key={p.title} {...p} priority={i === 0} delay={i * 0.1} />
          ))}
        </div>
      </section>

      {/* ═══════════ WIDEO TEASER — ściana ruchu ═══════════ */}
      <section className="relative mt-32 md:mt-44 py-20 md:py-28 border-y border-white/[0.06] overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="grid md:grid-cols-[1fr_1.35fr] gap-12 items-center">
            <div>
              <p className="eyebrow" data-rv>Wideo &amp; foto AI</p>
              <h2 className="display text-[clamp(2rem,4vw,3.4rem)] mt-5" data-rv style={{ '--rv-d': '0.08s' } as React.CSSProperties}>
                <Split text="Kino bez kamery." gold={['Kino']} />
              </h2>
              <p className="mt-6 text-[15px] leading-[1.8] text-[#9b978e] max-w-[44ch]" data-rv style={{ '--rv-d': '0.18s' } as React.CSSProperties}>
                Spoty, sesje i grafiki, na które normalnie trzeba ekipy filmowej —
                wyreżyserowane kadr po kadrze i wygenerowane AI. Materiał obok
                leci prosto z moich produkcji.
              </p>
              <Link href="/wideo-i-foto" className="btn-ghost mt-8 inline-flex" data-rv style={{ '--rv-d': '0.28s' } as React.CSSProperties}>
                Zobacz pełny showreel →
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3 md:gap-4">
              {[
                { src: '/brand/video/v-circles.mp4', cls: 'aspect-[16/10] col-span-2' },
                { src: '/brand/video/v-dew.mp4', cls: 'aspect-[9/13]' },
                { src: '/brand/video/v-burn.mp4', cls: 'aspect-[9/13]' },
                { src: '/brand/video/v-forest.mp4', cls: 'aspect-[16/10] col-span-2' },
              ].map((v, i) => (
                <div key={v.src} className={`veil ${v.cls} rounded-[3px] border border-white/[0.07]`} data-rv style={{ '--rv-d': `${i * 0.09}s` } as React.CSSProperties}>
                  <video
                    className="veil-img w-full h-full object-cover"
                    src={v.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ CENA — bez gwiazdek ═══════════ */}
      <section id="cena" className="relative mx-auto max-w-[1400px] px-5 md:px-10 pt-32 md:pt-44 scroll-mt-24">
        <p className="eyebrow text-center" data-rv>Cena · jedna · bez gwiazdek</p>
        <h2 className="display text-center text-[clamp(2.2rem,4.8vw,4rem)] mt-5" data-rv style={{ '--rv-d': '0.08s' } as React.CSSProperties}>
          <Split text="Agencje liczą 5–15 tysięcy." />
          <br />
          <Split text="Ja liczę inaczej." gold={['inaczej.']} from={4} />
        </h2>

        <div className="mt-16 grid lg:grid-cols-[1.25fr_1fr] gap-6">
          {/* 900 — karta główna */}
          <div className="card relative overflow-hidden p-8 md:p-12" data-rv>
            <div className="absolute inset-0 opacity-[0.16] pointer-events-none">
              <Image src="/brand/gold-fall.webp" alt="" fill sizes="60vw" className="object-cover" />
            </div>
            <div className="relative">
              <p className="mono-xs !text-[#d4a574]">STRONA INTERNETOWA · JEDNORAZOWO</p>
              <div className="mt-5 flex items-end gap-4 flex-wrap">
                <p className="price-glow font-display text-[clamp(72px,11vw,150px)] leading-[0.85] text-[#e8cf9a]">900<span className="text-[0.35em] align-top ml-2">ZŁ</span></p>
                <p className="mono-xs pb-3">I STRONA JEST<br />TWOJA NA WŁASNOŚĆ</p>
              </div>
              <ul className="mt-9 grid sm:grid-cols-2 gap-x-8 gap-y-3.5 text-[14px] text-[#c8c4bb]">
                {[
                  'Projekt, kod i publikacja — całość',
                  'Prawa autorskie przechodzą na Ciebie',
                  'Animacje i efekty jak na tej stronie',
                  'Responsywność: telefon / tablet / desktop',
                  'Darmowy mockup ZANIM zapłacisz',
                  'Gotowe w 10 dni roboczych',
                ].map((f) => (
                  <li key={f} className="flex gap-3">
                    <span className="text-[#d4a574] mt-px">—</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a href={CTA_MAIL} className="btn-gold mt-10 w-full sm:w-auto">Zacznij od darmowego mockupu →</a>
            </div>
          </div>

          {/* 150 + hosting */}
          <div className="flex flex-col gap-6">
            <div className="card p-8 md:p-10 flex-1" data-rv style={{ '--rv-d': '0.12s' } as React.CSSProperties}>
              <p className="mono-xs !text-[#d4a574]">OPIEKA · MIESIĘCZNIE</p>
              <div className="mt-4 flex items-end gap-3">
                <p className="font-display text-[clamp(48px,6vw,76px)] leading-[0.85] text-fg">150<span className="text-[0.4em] align-top ml-1">ZŁ</span></p>
                <p className="mono-xs pb-2">/ MIESIĄC</p>
              </div>
              <ul className="mt-6 space-y-3 text-[14px] text-[#c8c4bb]">
                <li className="flex gap-3"><span className="text-[#d4a574] mt-px">—</span>Monitoring: strona zawsze działa</li>
                <li className="flex gap-3"><span className="text-[#d4a574] mt-px">—</span>2–3 poprawki treści w miesiącu</li>
                <li className="flex gap-3"><span className="text-[#d4a574] mt-px">—</span>Wypowiadalna co miesiąc, zero wiązania</li>
              </ul>
            </div>
            <div className="card p-8" data-rv style={{ '--rv-d': '0.22s' } as React.CSSProperties}>
              <p className="mono-xs !text-[#d4a574]">HOSTING + DOMENA</p>
              <p className="mt-3 text-[14px] leading-relaxed text-[#c8c4bb]">
                ~<b className="text-fg">200 zł/ROK</b>, kupowane <b className="text-fg">na Ciebie</b> u operatora —
                pomagam bezpłatnie. Nikt nigdy nie „przetrzyma" Ci domeny.
                <span className="text-[#9b978e]"> Zero uzależnienia od wykonawcy.</span>
              </p>
            </div>
          </div>
        </div>

        {/* risk reversal bar */}
        <div className="card mt-6 px-7 md:px-10 py-6 flex flex-col md:flex-row items-start md:items-center gap-5" data-rv>
          <span className="w-11 h-11 shrink-0 rounded-full bg-[#d4a574]/15 border border-[#d4a574]/35 grid place-items-center text-[#e8cf9a] text-lg">✓</span>
          <p className="flex-1 text-[14.5px] leading-relaxed text-[#c8c4bb]">
            <b className="text-fg">Najpierw widzisz, potem płacisz.</b> Mockup w 48–72 h jest darmowy
            i niezobowiązujący — płacisz dopiero po akceptacji gotowej strony. Całe ryzyko po mojej stronie.
          </p>
          <a href={CTA_MAIL} className="btn-ghost shrink-0">Sprawdź mnie →</a>
        </div>
      </section>

      {/* ═══════════ PROCES ═══════════ */}
      <section className="relative mx-auto max-w-[1400px] px-5 md:px-10 pt-32 md:pt-44">
        <div className="grid md:grid-cols-[1fr_2fr] gap-12">
          <div>
            <p className="eyebrow" data-rv>Proces</p>
            <h2 className="display text-[clamp(2rem,3.6vw,3rem)] mt-5 md:sticky md:top-32" data-rv style={{ '--rv-d': '0.08s' } as React.CSSProperties}>
              <Split text="Od maila do świata w 4 krokach" gold={['świata']} />
            </h2>
          </div>
          <div>
            {STEPS.map((s, i) => (
              <div
                key={s.n}
                className="group grid grid-cols-[auto_1fr_auto] gap-5 md:gap-8 items-baseline py-7 border-b border-white/[0.06] hover:border-[#d4a574]/30 transition-colors"
                data-rv
                style={{ '--rv-d': `${i * 0.08}s` } as React.CSSProperties}
              >
                <span className="font-display italic text-[26px] text-[#d4a574]">{s.n}</span>
                <div>
                  <h3 className="font-display text-[22px] text-fg group-hover:text-[#e8cf9a] transition-colors">{s.t}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#9b978e] max-w-[52ch]">{s.d}</p>
                </div>
                <span className="mono-xs hidden sm:block">{s.time}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FAQ ═══════════ */}
      <section className="relative mx-auto max-w-[900px] px-5 md:px-10 pt-32 md:pt-44">
        <p className="eyebrow text-center" data-rv>Wątpliwości? Słusznie. Oto odpowiedzi</p>
        <h2 className="display text-center text-[clamp(2rem,4vw,3.2rem)] mt-5" data-rv style={{ '--rv-d': '0.08s' } as React.CSSProperties}>
          <Split text="Pytania, które słyszę najczęściej" />
        </h2>

        <div className="mt-14 border-t border-white/[0.06]">
          {FAQ.map((f, i) => (
            <details key={f.q} className="group border-b border-white/[0.06]" data-rv style={{ '--rv-d': `${i * 0.06}s` } as React.CSSProperties}>
              <summary className="flex items-center justify-between gap-6 cursor-pointer list-none py-6 text-[16px] font-medium text-fg hover:text-[#e8cf9a] transition-colors">
                <span className="flex items-baseline gap-4">
                  <span className="mono-xs !text-[#d4a574]">{String(i + 1).padStart(2, '0')}</span>
                  {f.q}
                </span>
                <span className="text-[#d4a574] text-[22px] leading-none shrink-0 transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="pb-7 pl-9 text-[14.5px] leading-[1.8] text-[#9b978e] max-w-[68ch]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ═══════════ FINALE ═══════════ */}
      <section className="relative mt-32 md:mt-44 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/brand/pov-space.webp" alt="" fill sizes="100vw" className="object-cover object-center opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0b] via-[#0a0a0b]/45 to-[#0a0a0b]" />
        </div>
        <div className="relative mx-auto max-w-[1400px] px-5 md:px-10 py-36 md:py-52 text-center">
          <p className="mono-xs" data-rv>TWÓJ ŚWIAT CZEKA NA ZBUDOWANIE</p>
          <h2 className="display text-[clamp(2.6rem,7vw,6rem)] mt-6" data-rv style={{ '--rv-d': '0.1s' } as React.CSSProperties}>
            <Split text="Zbudujmy Twój świat." gold={['świat.']} />
          </h2>
          <p className="mt-7 text-[15.5px] text-[#c8c4bb] max-w-[46ch] mx-auto leading-[1.8]" data-rv style={{ '--rv-d': '0.25s' } as React.CSSProperties}>
            Dwa zdania o Twojej firmie — to wszystko, czego potrzebuję na start.
            W 48–72 h zobaczysz świat, który mógłby być Twój. Za darmo.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4" data-rv style={{ '--rv-d': '0.35s' } as React.CSSProperties}>
            <a href={CTA_MAIL} className="btn-gold">Poproszę darmowy mockup →</a>
          </div>
          <p className="mt-8 mono-xs" data-rv style={{ '--rv-d': '0.45s' } as React.CSSProperties}>
            redmind.mailbox@gmail.com · 900 zł na własność · opieka 150 zł/mc
          </p>
        </div>
      </section>
    </>
  )
}
