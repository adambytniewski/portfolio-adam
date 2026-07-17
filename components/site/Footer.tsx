import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] mt-6">
      {/* wielki napis-kontur w tle */}
      <div className="pointer-events-none select-none absolute inset-x-0 -top-2 overflow-hidden" aria-hidden>
        <p className="outline-txt font-display text-[clamp(80px,16vw,240px)] leading-none whitespace-nowrap opacity-40 -translate-x-6">
          redmind
        </p>
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10 pt-[clamp(120px,18vw,260px)] pb-12">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image src="/images/redmind-r-logo.png" alt="" width={28} height={28} className="rounded-[6px]" />
              <span className="font-display text-[18px] text-fg">
                redmind<span className="text-accent">.</span>pl
              </span>
            </div>
            <p className="mt-5 text-[14px] leading-relaxed text-[#9b978e] max-w-[38ch]">
              Strony internetowe, kinowe wideo i grafika AI oraz automatyzacje
              dla polskich firm. Jeden wykonawca, zero szablonów, pełna
              własność.
            </p>
          </div>

          <div>
            <p className="mono-xs mb-5 !text-[#d4a574]">Nawigacja</p>
            <ul className="space-y-3 text-[14px]">
              <li><Link href="/" className="text-[#9b978e] hover:text-fg transition-colors">Strony internetowe</Link></li>
              <li><Link href="/wideo-i-foto" className="text-[#9b978e] hover:text-fg transition-colors">Wideo &amp; foto AI</Link></li>
              <li><Link href="/automatyzacje" className="text-[#9b978e] hover:text-fg transition-colors">Automatyzacje</Link></li>
            </ul>
          </div>

          <div>
            <p className="mono-xs mb-5 !text-[#d4a574]">Kontakt</p>
            <ul className="space-y-3 text-[14px]">
              <li>
                <a href="mailto:redmind.mailbox@gmail.com" className="text-fg hover:text-[#e8cf9a] transition-colors">
                  redmind.mailbox@gmail.com
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/bytniewski_ai/" target="_blank" rel="noopener noreferrer" className="text-[#9b978e] hover:text-fg transition-colors">
                  Instagram ↗
                </a>
              </li>
              <li>
                <a href="https://www.tiktok.com/@nie_jestem_adas" target="_blank" rel="noopener noreferrer" className="text-[#9b978e] hover:text-fg transition-colors">
                  TikTok ↗
                </a>
              </li>
            </ul>
            <p className="mt-6 mono-xs">odpowiadam w kilka godzin</p>
          </div>
        </div>

        <div className="hair mt-14 mb-6" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="mono-xs">© {new Date().getFullYear()} redmind · Adam Bytniewski · Polska</p>
          <p className="font-display italic text-[14px] text-[#9b978e]">Tworzymy światy, nie strony.</p>
        </div>
      </div>
    </footer>
  )
}
