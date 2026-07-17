import type { Metadata } from 'next'
import Image from 'next/image'
import Split from '../../components/site/Split'
import { CTA_MAIL_AUTO } from '../../lib/site'

export const metadata: Metadata = {
  title: 'Automatyzacje n8n + AI dla firm | redmind',
  description:
    'Automatyzuję powtarzalne procesy: faktury i KSeF, obsługa maili i ofert, raporty, pozyskiwanie klientów, AI recepcja. n8n + Claude AI. Bezpłatny audyt 30 minut — wychodzisz z konkretną listą.',
}

const AUTOMATIONS = [
  { icon: '⇄', t: 'Faktury i dokumenty', d: 'Skan wpada na skrzynkę → AI odczytuje dane → wpis do arkusza, księgowości i KSeF. Bez przepisywania.', tag: 'N8N + OCR + KSEF' },
  { icon: '✉', t: 'Maile i oferty', d: 'Zapytanie klienta → gotowa, spersonalizowana odpowiedź w Twoim tonie → Ty tylko akceptujesz.', tag: 'CLAUDE + GMAIL' },
  { icon: '◎', t: 'Pozyskiwanie klientów', d: 'System sam znajduje firmy pasujące do oferty, weryfikuje kontakty i buduje bazę gotową do działania.', tag: 'LEAD GENERATION' },
  { icon: '▤', t: 'Raporty', d: 'Sprzedaż, stany, statystyki — raport składa się sam i ląduje na mailu w poniedziałek o 8:00.', tag: 'N8N + ARKUSZE' },
  { icon: '☏', t: 'AI recepcja', d: 'Odpowiada na stronie i w socialach 24/7: umawia terminy, podaje ceny, zbiera kontakty.', tag: 'CLAUDE + WWW' },
  { icon: '⚙', t: 'Integracje', d: 'Sklep ↔ magazyn ↔ księgowość ↔ CRM. Dane płyną same między narzędziami, które już masz.', tag: 'N8N + API' },
]

const STEPS = [
  { n: '01', t: 'Bezpłatny audyt — 30 min', d: 'Opowiadasz, jak pracujesz. Wskazuję, co się opłaca zautomatyzować — a co nie. Wprost.' },
  { n: '02', t: 'Prototyp na Twoich danych', d: 'Działająca automatyzacja na prawdziwym procesie. Widzisz efekt, zanim zapadnie decyzja.' },
  { n: '03', t: 'Wdrożenie i opieka', d: 'Podpinam do Twoich narzędzi, szkolę, czuwam. Rozbudowa w miarę potrzeb.' },
]

export default function AutomationsPage() {
  return (
    <>
      {/* ═══════════ HERO — wideo w tle ═══════════ */}
      <section className="relative min-h-[92svh] flex flex-col overflow-hidden">
        <div className="absolute inset-0">
          <video
            className="w-full h-full object-cover opacity-50"
            src="/brand/video/v-cosmos.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/brand/rocket-test.webp"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0b]/80 via-[#0a0a0b]/40 to-[#0a0a0b]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0b]/70 via-transparent to-transparent" />
        </div>

        <div className="relative flex-1 flex items-end">
          <div className="mx-auto max-w-[1400px] w-full px-5 md:px-10 pb-16 pt-40">
            <p className="eyebrow" data-rv><b>redmind</b> · automatyzacje n8n + AI</p>
            <h1 className="display text-[clamp(2.8rem,8.5vw,7rem)] max-w-[13ch] mt-6" data-rv style={{ '--rv-d': '0.1s' } as React.CSSProperties}>
              <Split text="Firma na autopilocie." gold={['autopilocie.']} />
            </h1>
            <div className="mt-8 md:flex md:items-end md:justify-between gap-10">
              <p className="text-[clamp(1rem,1.6vw,1.15rem)] leading-relaxed text-[#c8c4bb] max-w-[48ch]" data-rv style={{ '--rv-d': '0.3s' } as React.CSSProperties}>
                Faktury, maile, oferty, raporty — to, co dziś zjada Ci godziny,
                może dziać się samo. Łączę n8n z modelami klasy Claude i buduję
                automaty, które pracują, gdy Ty nie musisz.
              </p>
              <div className="mt-8 md:mt-0 flex gap-3.5 shrink-0" data-rv style={{ '--rv-d': '0.4s' } as React.CSSProperties}>
                <a href={CTA_MAIL_AUTO} className="btn-gold">Bezpłatny audyt 30 min →</a>
                <a href="#katalog" className="btn-ghost">Katalog ↓</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ CASE — twarde liczby ═══════════ */}
      <section className="relative mx-auto max-w-[1400px] px-5 md:px-10 pt-20">
        <div className="card relative overflow-hidden" data-rv>
          <div className="absolute inset-0 opacity-[0.13] pointer-events-none">
            <Image src="/brand/rocket-test.webp" alt="" fill sizes="100vw" className="object-cover" />
          </div>
          <div className="relative grid md:grid-cols-[1fr_auto] gap-8 px-7 md:px-12 py-10 md:py-12 items-center">
            <div>
              <p className="mono-xs !text-[#d4a574]">PRZYKŁAD Z WDROŻENIA · BIURO RACHUNKOWE</p>
              <h2 className="font-display text-[clamp(22px,3vw,30px)] text-fg mt-4 max-w-[24ch]">
                Faktura: ze skrzynki do arkusza i KSeF — bez człowieka
              </h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-[#9b978e] max-w-[62ch]">
                Skan wpada na webhook → OCR czyta dokument → Claude wyciąga dane →
                wpis ląduje w arkuszu i KSeF. Proces, który zajmował ~3 minuty
                na fakturę, dziś trwa 8 sekund.
              </p>
            </div>
            <div className="flex md:flex-col gap-10 md:gap-5 md:text-right shrink-0">
              <div>
                <p className="font-display text-[46px] leading-none text-[#5f5c55] line-through decoration-[#d4a574]/60">3 min</p>
                <p className="mono-xs mt-2">RĘCZNIE</p>
              </div>
              <div>
                <p className="price-glow font-display text-[46px] leading-none text-[#e8cf9a]">8 s</p>
                <p className="mono-xs mt-2">Z AUTOMATEM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ KATALOG ═══════════ */}
      <section id="katalog" className="relative mx-auto max-w-[1400px] px-5 md:px-10 pt-32 md:pt-44 scroll-mt-24">
        <p className="eyebrow" data-rv>Katalog · co najczęściej kradnie czas</p>
        <h2 className="display text-[clamp(2.2rem,4.8vw,4rem)] mt-5 max-w-[18ch]" data-rv style={{ '--rv-d': '0.08s' } as React.CSSProperties}>
          <Split text="To wszystko może dziać się samo" gold={['samo']} />
        </h2>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {AUTOMATIONS.map((a, i) => (
            <div
              key={a.t}
              className="group card p-7 flex flex-col hover:border-[#d4a574]/35 transition-colors"
              data-rv
              style={{ '--rv-d': `${(i % 3) * 0.08}s` } as React.CSSProperties}
            >
              <div className="flex items-center justify-between">
                <span className="text-[#d4a574] text-[24px]">{a.icon}</span>
                <span className="mono-xs !text-[9px]">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="font-display text-[21px] text-fg mt-4 group-hover:text-[#e8cf9a] transition-colors">{a.t}</h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#9b978e] flex-1">{a.d}</p>
              <p className="mt-5 mono-xs !text-[#d4a574]/75">{a.tag}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-[14px] text-[#9b978e]" data-rv>
          Nie widzisz swojego procesu? Jeśli robisz coś w komputerze częściej niż raz w tygodniu —
          prawdopodobnie da się to zautomatyzować. <a href={CTA_MAIL_AUTO} className="text-[#e8cf9a] underline underline-offset-4 decoration-[#d4a574]/40 hover:decoration-[#e8cf9a]">Zapytaj.</a>
        </p>
      </section>

      {/* ═══════════ PROCES ═══════════ */}
      <section className="relative mx-auto max-w-[1400px] px-5 md:px-10 pt-32 md:pt-44">
        <div className="grid md:grid-cols-[1fr_2fr] gap-12">
          <div>
            <p className="eyebrow" data-rv>Jak pracuję</p>
            <h2 className="display text-[clamp(2rem,3.6vw,3rem)] mt-5 md:sticky md:top-32" data-rv style={{ '--rv-d': '0.08s' } as React.CSSProperties}>
              <Split text="Najpierw dowód, potem decyzja" gold={['dowód,']} />
            </h2>
          </div>
          <div>
            {STEPS.map((s, i) => (
              <div key={s.n} className="group grid grid-cols-[auto_1fr] gap-6 md:gap-8 items-baseline py-7 border-b border-white/[0.06] hover:border-[#d4a574]/30 transition-colors" data-rv style={{ '--rv-d': `${i * 0.08}s` } as React.CSSProperties}>
                <span className="font-display italic text-[26px] text-[#d4a574]">{s.n}</span>
                <div>
                  <h3 className="font-display text-[22px] text-fg group-hover:text-[#e8cf9a] transition-colors">{s.t}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#9b978e] max-w-[56ch]">{s.d}</p>
                </div>
              </div>
            ))}

            <div className="card mt-10 px-7 py-6 flex flex-col sm:flex-row items-start sm:items-center gap-5" data-rv>
              <p className="flex-1 text-[14.5px] leading-relaxed text-[#c8c4bb]">
                <b className="text-fg">Wycena?</b> Zależy od złożoności procesu — dlatego zaczynamy
                od bezpłatnego audytu. Po nim dostajesz konkretną kwotę i szacunek,
                ile godzin miesięcznie odzyskasz. <span className="text-[#9b978e]">Liczby, nie obietnice.</span>
              </p>
              <a href={CTA_MAIL_AUTO} className="btn-ghost shrink-0">Policzmy to →</a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ FINALE ═══════════ */}
      <section className="relative mt-32 md:mt-44 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/brand/pov-desert.webp" alt="" fill sizes="100vw" className="object-cover object-center opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0b] via-[#0a0a0b]/50 to-[#0a0a0b]" />
        </div>
        <div className="relative mx-auto max-w-[1400px] px-5 md:px-10 py-36 md:py-48 text-center">
          <p className="mono-xs" data-rv>30 MINUT · ZERO KOSZTU · KONKRETNA LISTA NA WYJŚCIE</p>
          <h2 className="display text-[clamp(2.4rem,6vw,5rem)] mt-6" data-rv style={{ '--rv-d': '0.1s' } as React.CSSProperties}>
            <Split text="Odzyskaj swoje godziny." gold={['godziny.']} />
          </h2>
          <p className="mt-7 text-[15.5px] text-[#c8c4bb] max-w-[48ch] mx-auto leading-[1.8]" data-rv style={{ '--rv-d': '0.22s' } as React.CSSProperties}>
            Pół godziny rozmowy. Wychodzisz z listą procesów, które w Twojej
            firmie mogą robić się same — i wiesz, ile to jest warte.
          </p>
          <div className="mt-10 flex justify-center" data-rv style={{ '--rv-d': '0.32s' } as React.CSSProperties}>
            <a href={CTA_MAIL_AUTO} className="btn-gold">Umów bezpłatny audyt →</a>
          </div>
        </div>
      </section>
    </>
  )
}
