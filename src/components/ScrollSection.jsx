import { Children, cloneElement, useRef, useCallback } from "react"
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline"

function SkeletonCard() {
  return (
    <div className="shelf-slot" aria-hidden="true">
      <div className="catalog-poster catalog-skeleton" />
      <div className="catalog-skeleton mt-3 h-3 w-4/5" />
      <div className="catalog-skeleton mt-2 h-2.5 w-1/2" />
    </div>
  )
}

export default function ScrollSection({ title, children, loading = false, error = false, skeletonCount = 7 }) {
  const ref = useRef(null)

  const scroll = useCallback((dir) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ref.current?.scrollBy({ left: dir === "left" ? -480 : 480, behavior: reduced ? "auto" : "smooth" })
  }, [])

  const items = Children.map(children, (child, index) => (
    child ? cloneElement(child, {
      className: `${child.props.className ?? ""} shelf-item`,
      style: { ...(child.props.style ?? {}), "--i": Math.min(index, 9) },
    }) : child
  ))

  return (
    <section className="catalog-section mb-11">
      <div className="flex items-baseline justify-between gap-4 mb-4">
        <h2 className="text-[20px] sm:text-[23px] font-semibold tracking-[-.03em] text-[var(--text)]">{title}</h2>
        {!loading && !error && (
          <div className="flex items-center gap-2">
            <button onClick={() => scroll("left")} className="shelf-arrow-left glass-chip hidden sm:inline-flex w-10 h-10 items-center justify-center rounded-full text-[var(--text)] hover:bg-white/15 transition-colors" aria-label={`Scroll ${title} left`}>
              <ChevronLeftIcon className="w-4 h-4" />
            </button>
            <button onClick={() => scroll("right")} className="shelf-arrow-right glass-chip inline-flex w-10 h-10 items-center justify-center rounded-full text-[var(--text)] hover:bg-white/15 transition-colors" aria-label={`Scroll ${title} right`}>
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
      <div ref={ref} className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide" style={{ WebkitOverflowScrolling: "touch" }} aria-busy={loading}>
        {loading || error ? Array.from({ length: skeletonCount }, (_, index) => <SkeletonCard key={index} />) : items}
      </div>
      {error && <p className="catalog-muted mt-2 text-sm">This shelf couldn&apos;t load. Try refreshing the page.</p>}
    </section>
  )
}
