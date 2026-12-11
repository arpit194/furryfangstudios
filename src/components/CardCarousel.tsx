import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

/** A horizontal row of cards on native scroll-snap (swipe, trackpad and keys
 *  all work), with arrows that page by one card and appear only when there's
 *  more to see. Holds as many games as the catalog grows to, in one row. */
export function CardCarousel({ label, children }: { label: string; children: ReactNode }) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [edges, setEdges] = useState({ start: true, end: true })

  const measure = useCallback(() => {
    const t = trackRef.current
    if (!t) return
    setEdges({ start: t.scrollLeft <= 4, end: t.scrollLeft + t.clientWidth >= t.scrollWidth - 4 })
  }, [])

  useEffect(() => {
    const t = trackRef.current
    if (!t) return
    measure()
    t.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      t.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [measure])

  const page = (dir: number) => {
    const t = trackRef.current
    const card = t?.firstElementChild as HTMLElement | null
    if (!t || !card) return
    t.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: 'smooth' })
  }

  const arrow =
    'facet-sm absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center bg-void/80 text-bone backdrop-blur-sm transition-colors duration-300 hover:bg-bone hover:text-void sm:flex'

  return (
    <section aria-roledescription="carousel" aria-label={label} className="relative">
      <ul
        ref={trackRef}
        className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-6 overflow-x-auto px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {Children.map(children, (child) => (
          <li className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">{child}</li>
        ))}
      </ul>
      {!edges.start && (
        <button type="button" aria-label="Previous games" onClick={() => page(-1)} className={`${arrow} -left-5`}>
          <span aria-hidden="true">←</span>
        </button>
      )}
      {!edges.end && (
        <button type="button" aria-label="More games" onClick={() => page(1)} className={`${arrow} -right-5`}>
          <span aria-hidden="true">→</span>
        </button>
      )}
    </section>
  )
}
