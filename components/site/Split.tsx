import React from 'react'

/**
 * Split — tnie tekst na słowa w maskach (kurtynki liter).
 * Server component: czysty markup, animacją steruje CSS (.sw/.swi + [data-rv].in).
 * `from` przesuwa start staggera (gdy w jednym nagłówku jest kilka <Split/>).
 * Słowa w `gold` renderują się kursywą w złocie (.em).
 */
export default function Split({
  text,
  gold = [],
  from = 0,
}: {
  text: string
  gold?: string[]
  from?: number
}) {
  const words = text.split(' ')
  const strip = (s: string) => s.replace(/[.,!?…]/g, '')
  const goldSet = new Set(gold.map(strip))
  return (
    <>
      {words.map((w, i) => {
        const isGold = goldSet.has(strip(w))
        return (
          <React.Fragment key={i}>
            <span className="sw" style={{ '--i': from + i } as React.CSSProperties}>
              <span className={`swi${isGold ? ' em' : ''}`}>{w}</span>
            </span>
            {i < words.length - 1 ? ' ' : null}
          </React.Fragment>
        )
      })}
    </>
  )
}
