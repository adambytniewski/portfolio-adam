import type { Metadata } from 'next'
import Image from 'next/image'
import { CTA_MAIL_AUTO } from '../../lib/site'

export const metadata: Metadata = {
  title: 'Automatyzacje n8n + AI dla firm | Redmind',
  description:
    'Automatyzuję powtarzalne procesy w polskich firmach: faktury i KSeF, obsługa maili, oferty, raporty, lead generation. n8n + Claude AI. Bezpłatny audyt 30 minut.',
}

const AUTOMATIONS = [
  {
    icon: '⇄',
    t: 'Faktury i dokumenty',
    d: 'Skan lub PDF wpada na skrzynkę → AI odczytuje dane → wpis do arkusza, systemu księgowego i KSeF. Bez ręcznego przepisywania.',
    tag: 'n8n + OCR + KSeF',
  },
  {
    icon: '✉',
    t: 'Obsługa maili i ofert',
    d: 'Zapytanie od klienta → AI przygotowuje spersonalizowaną odpowiedź lub ofertę w Twoim tonie → Ty tylko akceptujesz.',
    tag: 'Claude + Gmail',
  },
  {
    icon: '◎',
    t: 'Pozyskiwanie klientów',
    d: 'System sam znajduje firmy pasujące do Twojej oferty, weryfikuje kontakty i przygotowuje bazę gotową do działania.',
    tag: 'lead generation',
  },
  {
    icon: '▤',
    t: 'Raporty i zestawienia',
    d: 'Cotygodniowy raport sprzedaży, stanów, statystyk — generuje się sam i ląduje na mailu w poniedziałek o 8:00.',
    tag: 'n8n + arkusze',
  },
  {
    icon: '☏',
    t: 'AI recepcja / chatbot',
    d: 'Odpowiada klientom na stronie i w mediach 24/7: umawia terminy, podaje ceny, zbiera kontakty — gdy Ty pracujesz albo śpisz.',
    tag: 'Claude + www',
  },
  {
    icon: '⚙',
    t: 'Integracje systemów',
    d: 'Sklep ↔ magazyn ↔ księgowość ↔ CRM. Dane przepływają same między narzędziami, które już masz.',
    tag: 'n8n + API',
  },
]

const STEPS = [
  {
    n: '1',
    t: 'Bezpłatny audyt — 30 min',
    d: 'Opowiadasz, jak pracujesz. Wskazuję procesy, które da się zautomatyzować, i mówię wprost, co się opłaca — a co nie.',
  },
  {
    n: '2',
    t: 'Prototyp',
    d: 'Buduję działającą automatyzację na Twoich prawdziwych danych. Widzisz efekt, zanim zapadnie decyzja.',
  },
  {
    n: '3',
    t: 'Wdrożenie i opieka',
    d: 'Podpinam wszystko do Twoich narzędzi, szkolę zespół i czuwam, żeby działało. Rozbudowujemy w miarę potrzeb.',
  },
]

export default function AutomationsPage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative min-h-[80svh] flex items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/frames/f_0050.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0908] via-[#0a0908]/75 to-[#0a0908]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908] via-transparent to-[#0a0908]/70" />
        </div>

        <div className="mx-auto max-w-6xl px-5 md:px-8 pt-28 pb-16 w-full">
          <p className="eyebrow" data-rv>
            Redmind · automatyzacje n8n + AI
          </p>
          <h1
            className="display text-[clamp(2.6rem,7.5vw,5rem)] max-w-[14ch] mt-5"
            data-rv
            style={{ '--rv-d': '0.08s' } as React.CSSProperties}
          >
            Twoja firma <span className="em">na autopilocie.</span>
          </h1>
          <p
            className="mt-6 text-[clamp(1rem,2vw,1.15rem)] leading-relaxed text-[#c9c1b4] max-w-[52ch]"
            data-rv
            style={{ '--rv-d': '0.16s' } as React.CSSProperties}
          >
            Faktury, maile, oferty, raporty — to, co dziś zjada godziny, może
            dziać się samo. Łączę n8n z modelami AI klasy Claude i buduję
            automatyzacje, które pracują, gdy Ty nie musisz.
          </p>
          <div
            className="mt-9 flex flex-col sm:flex-row gap-3.5"
            data-rv
            style={{ '--rv-d': '0.24s' } as React.CSSProperties}
          >
            <a href={CTA_MAIL_AUTO} className="btn-gold">
              Umów bezpłatny audyt 30 min →
            </a>
            <a href="#katalog" className="btn-ghost">
              Co automatyzuję ↓
            </a>
          </div>
        </div>
      </section>

      {/* ============ CASE — twarde liczby ============ */}
      <section className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="card !rounded-2xl overflow-hidden" data-rv>
          <div className="grid md:grid-cols-[1fr_auto] gap-6 px-6 md:px-10 py-8 items-center">
            <div>
              <p className="eyebrow">Przykład z wdrożenia</p>
              <h2 className="font-display text-[24px] text-fg mt-3">
                Faktura: ze skrzynki do arkusza i KSeF — bez człowieka
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#a89f93] max-w-[64ch]">
                Skan faktury wpada na webhook → OCR czyta dokument → Claude
                wyciąga dane → wpis ląduje w arkuszu i KSeF. Proces, który
                zajmował ~3 minuty na fakturę, dziś trwa 8 sekund.
              </p>
            </div>
            <div className="flex md:flex-col gap-6 md:gap-3 md:text-right shrink-0">
              <div>
                <p className="font-display text-[38px] leading-none text-[#6f675c] line-through decoration-[#a8632d]/60">
                  3 min
                </p>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#6f675c] mt-1">
                  ręcznie
                </p>
              </div>
              <div>
                <p className="font-display text-[38px] leading-none text-accent">8 s</p>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#a89f93] mt-1">
                  z automatem
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ KATALOG ============ */}
      <section id="katalog" className="mx-auto max-w-6xl px-5 md:px-8 pt-24 md:pt-32 scroll-mt-20">
        <p className="eyebrow" data-rv>
          Katalog automatyzacji
        </p>
        <h2 className="display text-[clamp(1.9rem,4.5vw,3rem)] mt-3 max-w-[22ch]" data-rv>
          Co najczęściej zabiera firmom czas
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AUTOMATIONS.map((a, i) => (
            <div
              key={a.t}
              className="card p-6 flex flex-col"
              data-rv
              style={{ '--rv-d': `${(i % 3) * 0.07}s` } as React.CSSProperties}
            >
              <span className="text-accent text-[22px]">{a.icon}</span>
              <h3 className="font-display text-[19.5px] text-fg mt-3">{a.t}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#a89f93] flex-1">{a.d}</p>
              <p className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent/70">
                {a.tag}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-[14px] text-[#a89f93]" data-rv>
          Nie widzisz swojego procesu? Jeśli robisz coś w komputerze więcej niż
          raz w tygodniu — prawdopodobnie da się to zautomatyzować. Zapytaj.
        </p>
      </section>

      {/* ============ JAK PRACUJĘ ============ */}
      <section className="mx-auto max-w-6xl px-5 md:px-8 pt-24 md:pt-32">
        <p className="eyebrow" data-rv>
          Jak to wygląda
        </p>
        <h2 className="display text-[clamp(1.9rem,4.5vw,3rem)] mt-3" data-rv>
          Najpierw dowód, potem decyzja
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div
              key={s.n}
              className="card p-7"
              data-rv
              style={{ '--rv-d': `${i * 0.08}s` } as React.CSSProperties}
            >
              <span className="w-9 h-9 rounded-full bg-accent text-[#171106] grid place-items-center font-semibold text-[15px]">
                {s.n}
              </span>
              <h3 className="font-display text-[20px] text-fg mt-4">{s.t}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#a89f93]">{s.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 card px-6 md:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center gap-4" data-rv>
          <p className="flex-1 text-[14.5px] text-[#c9c1b4] leading-relaxed">
            <b className="text-fg">Wycena?</b> Zależy od złożoności procesu —
            dlatego zaczynamy od bezpłatnego audytu. Po nim dostajesz konkretną
            kwotę i szacunek, ile godzin miesięcznie odzyskasz. Liczby, nie
            obietnice.
          </p>
          <a href={CTA_MAIL_AUTO} className="btn-ghost shrink-0">
            Policzmy to →
          </a>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="relative mt-24 md:mt-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image src="/frames/f_0850.jpg" alt="" fill sizes="100vw" className="object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0908] via-[#0a0908]/65 to-[#0a0908]" />
        </div>
        <div className="mx-auto max-w-4xl px-5 md:px-8 py-28 md:py-36 text-center">
          <h2 className="display text-[clamp(2.2rem,6vw,4rem)]" data-rv>
            Odzyskaj <span className="em">swoje godziny.</span>
          </h2>
          <p className="mt-5 text-[15.5px] text-[#c9c1b4] max-w-[48ch] mx-auto" data-rv>
            30 minut rozmowy. Zero kosztu. Wychodzisz z listą procesów, które
            w Twojej firmie mogą robić się same — i wiesz, ile to warte.
          </p>
          <div className="mt-9 flex justify-center" data-rv>
            <a href={CTA_MAIL_AUTO} className="btn-gold">
              Umów bezpłatny audyt →
            </a>
          </div>
          <p className="mt-6 font-mono text-[12.5px] text-[#6f675c]" data-rv>
            redmind.mailbox@gmail.com · n8n · Claude AI
          </p>
        </div>
      </section>
    </>
  )
}
