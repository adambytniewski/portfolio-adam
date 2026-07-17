'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const LINKS = [
  { href: '/', label: 'Strony internetowe' },
  { href: '/wideo-i-foto', label: 'Wideo & foto AI' },
  { href: '/automatyzacje', label: 'Automatyzacje' },
]

const CTA_MAIL =
  'mailto:redmind.mailbox@gmail.com?subject=Darmowy%20projekt%20strony%20%E2%80%94%20zapytanie&body=Cze%C5%9B%C4%87%2C%20poprosz%C4%99%20o%20darmowy%20projekt%20mojej%20strony.%0A%0AFirma%3A%20%0ABran%C5%BCa%3A%20%0ATelefon%3A%20'

export default function Nav() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Zamknij mobilne menu przy zmianie strony
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? 'bg-[#0a0908]/85 backdrop-blur-md border-b border-white/5'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8 h-16 md:h-[72px] flex items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="Redmind — start">
          <Image
            src="/images/redmind-r-logo.png"
            alt=""
            width={30}
            height={30}
            className="rounded-[8px]"
            priority
          />
          <span className="font-display text-[19px] tracking-tight text-fg">
            redmind<span className="text-accent">.</span>pl
          </span>
        </Link>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Główna nawigacja">
          {LINKS.map((l) => {
            const active = pathname === l.href
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`px-4 py-2 rounded-full text-[14px] transition-colors ${
                  active
                    ? 'text-[#171106] bg-accent font-medium'
                    : 'text-[#a89f93] hover:text-fg'
                }`}
              >
                {l.label}
              </Link>
            )
          })}
        </nav>

        {/* CTA + burger */}
        <div className="flex items-center gap-3">
          <a
            href={CTA_MAIL}
            className="hidden sm:inline-flex items-center gap-2 text-[13.5px] font-medium text-fg border border-white/15 hover:border-accent/60 hover:bg-accent/10 transition-colors px-5 py-2 rounded-full"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
            Darmowy projekt
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden w-10 h-10 grid place-items-center text-fg"
            aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
            aria-expanded={open}
          >
            <div className="w-5 flex flex-col gap-[5px]">
              <span
                className={`h-[1.5px] bg-current transition-transform duration-300 ${open ? 'translate-y-[6.5px] rotate-45' : ''}`}
              />
              <span className={`h-[1.5px] bg-current transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span
                className={`h-[1.5px] bg-current transition-transform duration-300 ${open ? '-translate-y-[6.5px] -rotate-45' : ''}`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-500 ease-out ${
          open ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="px-5 pb-6 pt-2 flex flex-col gap-1" aria-label="Menu mobilne">
          {LINKS.map((l) => {
            const active = pathname === l.href
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`py-3 px-4 rounded-xl text-[16px] ${
                  active ? 'bg-accent text-[#171106] font-medium' : 'text-fg hover:bg-white/5'
                }`}
              >
                {l.label}
              </Link>
            )
          })}
          <a href={CTA_MAIL} className="btn-gold mt-3 justify-center">
            Darmowy projekt strony →
          </a>
        </nav>
      </div>
    </header>
  )
}
