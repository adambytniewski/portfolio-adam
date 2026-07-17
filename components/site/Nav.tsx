'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const LINKS = [
  { href: '/', label: 'Strony', no: '01' },
  { href: '/wideo-i-foto', label: 'Wideo & Foto AI', no: '02' },
  { href: '/automatyzacje', label: 'Automatyzacje', no: '03' },
]

const CTA_MAIL =
  'mailto:redmind.mailbox@gmail.com?subject=Darmowy%20mockup%20strony%20%E2%80%94%20zapytanie&body=Cze%C5%9B%C4%87%2C%20poprosz%C4%99%20o%20darmowy%20mockup%20mojej%20strony.%0A%0AFirma%3A%20%0ABran%C5%BCa%3A%20%0ATelefon%3A%20'

export default function Nav() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => { document.documentElement.style.overflow = '' }
  }, [open])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${
          scrolled ? 'bg-[#0a0a0b]/80 backdrop-blur-lg border-b border-white/[0.06]' : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-5 md:px-10 h-16 md:h-20 flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3 shrink-0 relative z-[70]" aria-label="Redmind — start">
            <Image src="/images/redmind-r-logo.png" alt="" width={30} height={30} className="rounded-[6px]" priority />
            <span className="font-display text-[19px] tracking-tight text-fg">
              redmind<span className="text-accent">.</span>pl
            </span>
          </Link>

          {/* Desktop */}
          <nav className="hidden md:flex items-center gap-9" aria-label="Główna nawigacja">
            {LINKS.map((l) => {
              const active = pathname === l.href
              return (
                <Link key={l.href} href={l.href} className="group relative flex items-baseline gap-1.5 py-2">
                  <sup className={`mono-xs !text-[8.5px] transition-colors ${active ? '!text-[#d4a574]' : ''}`}>{l.no}</sup>
                  <span className={`text-[13.5px] tracking-wide transition-colors ${active ? 'text-fg' : 'text-[#9b978e] group-hover:text-fg'}`}>
                    {l.label}
                  </span>
                  <span
                    className={`absolute left-0 -bottom-0.5 h-px bg-[#d4a574] transition-all duration-500 ${active ? 'w-full' : 'w-0 group-hover:w-full'}`}
                  />
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={CTA_MAIL}
              className="hidden sm:inline-flex items-center gap-2.5 text-[12.5px] font-medium tracking-wide text-fg border border-white/15 hover:border-[#d4a574]/60 hover:bg-[#d4a574]/10 transition-colors px-5 py-2.5 rounded-[2px]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
              Darmowy mockup
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="md:hidden w-11 h-11 grid place-items-center text-fg relative z-[70]"
              aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
              aria-expanded={open}
            >
              <div className="w-6 flex flex-col gap-[6px]">
                <span className={`h-px bg-current transition-transform duration-300 ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
                <span className={`h-px bg-current transition-opacity ${open ? 'opacity-0' : ''}`} />
                <span className={`h-px bg-current transition-transform duration-300 ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile fullscreen menu — kurtyna */}
      <div
        className={`md:hidden fixed inset-0 z-[65] bg-[#0a0a0b]/97 backdrop-blur-xl transition-all duration-500 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav className="h-full flex flex-col justify-center px-8 gap-2" aria-label="Menu mobilne">
          {LINKS.map((l, i) => {
            const active = pathname === l.href
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`flex items-baseline gap-4 py-4 border-b border-white/5 transition-all duration-500 ${
                  open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                }`}
                style={{ transitionDelay: open ? `${120 + i * 70}ms` : '0ms' }}
              >
                <span className="mono-xs !text-[#d4a574]">{l.no}</span>
                <span className={`font-display text-[32px] ${active ? 'text-[#e8cf9a] italic' : 'text-fg'}`}>{l.label}</span>
              </Link>
            )
          })}
          <a
            href={CTA_MAIL}
            className={`btn-gold mt-8 transition-all duration-500 ${open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
            style={{ transitionDelay: open ? '360ms' : '0ms' }}
          >
            Darmowy mockup w 48 h →
          </a>
          <p
            className={`mono-xs mt-6 text-center transition-opacity duration-500 ${open ? 'opacity-100' : 'opacity-0'}`}
            style={{ transitionDelay: open ? '440ms' : '0ms' }}
          >
            redmind.mailbox@gmail.com
          </p>
        </nav>
      </div>
    </>
  )
}
