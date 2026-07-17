'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Progressive-enhancement reveal:
 * - dodaje .rv-on na <html> (dopiero wtedy CSS chowa [data-rv])
 * - IntersectionObserver dodaje .in gdy element wchodzi w viewport
 * - re-skan przy każdej zmianie route (usePathname)
 * Bez JS strona jest w 100% widoczna. Gdy IO niedostępny — zdejmujemy
 * .rv-on i też wszystko widać. Zero ryzyka pustych sekcji.
 */
export default function RevealManager() {
  const pathname = usePathname()

  useEffect(() => {
    const html = document.documentElement

    let io: IntersectionObserver
    try {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add('in')
              io.unobserve(e.target)
            }
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
      )
    } catch {
      html.classList.remove('rv-on')
      return
    }

    html.classList.add('rv-on')

    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-rv]'))
    els.forEach((el) => {
      if (!el.classList.contains('in')) io.observe(el)
    })

    // Wideo: wymuś play() gdy wchodzi w viewport (iOS/energy-saver potrafi
    // nie wystartować autoplay poza ekranem)
    const vio = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target as HTMLVideoElement
          if (e.isIntersecting) v.play().catch(() => {})
          else v.pause()
        }
      },
      { rootMargin: '80px 0px' }
    )
    document.querySelectorAll<HTMLVideoElement>('video[autoplay]').forEach((v) => vio.observe(v))

    // Safety net: elementy widoczne w PIERWSZYM viewport, którym IO nie
    // zdążył dodać .in (race z hydracją/fontami) → pokaż po 1.8 s.
    // Elementów pod foldem nie ruszamy — reveal przy scrollu zostaje.
    const t = window.setTimeout(() => {
      const vh = window.innerHeight
      els.forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.top < vh && r.bottom > 0) el.classList.add('in')
      })
    }, 1800)

    return () => {
      io.disconnect()
      vio.disconnect()
      window.clearTimeout(t)
    }
  }, [pathname])

  return null
}
