import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-8">
      <div className="mx-auto max-w-6xl px-5 md:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/redmind-r-logo.png"
                alt=""
                width={28}
                height={28}
                className="rounded-[7px]"
              />
              <span className="font-display text-[18px] text-fg">
                redmind<span className="text-accent">.</span>pl
              </span>
            </div>
            <p className="mt-4 text-[14px] leading-relaxed text-[#a89f93] max-w-[36ch]">
              Strony internetowe, wideo i grafika AI oraz automatyzacje dla
              polskich firm. Własny kod, filmowa estetyka, konkretny efekt.
            </p>
          </div>

          {/* Nawigacja */}
          <div>
            <p className="eyebrow mb-4">Oferta</p>
            <ul className="space-y-2.5 text-[14.5px]">
              <li>
                <Link href="/" className="text-[#a89f93] hover:text-accent transition-colors">
                  Strony internetowe
                </Link>
              </li>
              <li>
                <Link
                  href="/wideo-i-foto"
                  className="text-[#a89f93] hover:text-accent transition-colors"
                >
                  Wideo &amp; foto AI
                </Link>
              </li>
              <li>
                <Link
                  href="/automatyzacje"
                  className="text-[#a89f93] hover:text-accent transition-colors"
                >
                  Automatyzacje n8n + AI
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <p className="eyebrow mb-4">Kontakt</p>
            <ul className="space-y-2.5 text-[14.5px]">
              <li>
                <a
                  href="mailto:redmind.mailbox@gmail.com"
                  className="text-fg hover:text-accent transition-colors"
                >
                  redmind.mailbox@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/bytniewski_ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a89f93] hover:text-accent transition-colors"
                >
                  Instagram ↗
                </a>
              </li>
              <li>
                <a
                  href="https://www.tiktok.com/@nie_jestem_adas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a89f93] hover:text-accent transition-colors"
                >
                  TikTok ↗
                </a>
              </li>
            </ul>
            <p className="mt-5 text-[12.5px] text-[#6f675c]">
              Odpowiadam zwykle w ciągu kilku godzin (dni robocze).
            </p>
          </div>
        </div>

        <div className="gold-line mt-12 mb-6" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12.5px] text-[#6f675c]">
          <p>© {new Date().getFullYear()} Redmind · Adam Bytniewski · Polska</p>
          <p className="font-mono">Tworzymy światy, nie strony.</p>
        </div>
      </div>
    </footer>
  )
}
