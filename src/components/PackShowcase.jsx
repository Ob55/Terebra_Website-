import { useRef, useState } from 'react'
import Reveal from './Reveal.jsx'
import Badge from './Badge.jsx'

/**
 * Pack-front gallery for the Uzima teas that have finished artwork.
 * Clicking a pack opens it large in a native <dialog>, which gives us
 * Escape-to-close, a focus trap and focus return for free.
 */
function PackImage({ pack, sizes, eager = false, className = '' }) {
  const [large, small] = pack.widths
  return (
    <img
      src={`${pack.base}-${large}.webp`}
      srcSet={`${pack.base}-${small}.webp ${small}w, ${pack.base}-${large}.webp ${large}w`}
      sizes={sizes}
      width={large}
      height={Math.round((large * 4) / 3)}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      alt={pack.alt}
      className={`aspect-[3/4] w-full object-cover ${className}`}
    />
  )
}

export default function PackShowcase({ teas }) {
  const dialogRef = useRef(null)
  const [active, setActive] = useState(null)
  const packs = teas.filter((t) => t.pack)

  const open = (tea) => {
    setActive(tea)
    dialogRef.current?.showModal()
  }
  const close = () => dialogRef.current?.close()

  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {packs.map((tea, i) => (
          <Reveal as="li" key={tea.name} delay={i * 60}>
            <button
              type="button"
              onClick={() => open(tea)}
              aria-label={`View the ${tea.name} pack larger`}
              className="group block w-full text-left"
            >
              <div className="overflow-hidden rounded-card bg-muted shadow-card ring-1 ring-line transition duration-micro ease-soft group-hover:-translate-y-1 group-hover:shadow-lg group-focus-visible:ring-2 group-focus-visible:ring-brand-700 motion-reduce:transform-none">
                <PackImage pack={tea.pack} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-3">
                <span>
                  <span className="font-display text-2xl font-semibold text-ink">{tea.name}</span>
                  <span className="ml-2 text-sm text-soil">{tea.descriptor}</span>
                </span>
                <Badge tone="neutral">Coming soon</Badge>
              </div>
            </button>
          </Reveal>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === dialogRef.current && close()}
        aria-label={active ? `${active.name} pack` : 'Pack'}
        className="w-[min(88vw,34rem,66vh)] overflow-visible rounded-card bg-transparent p-0 backdrop:bg-forest/80 backdrop:backdrop-blur-sm"
      >
        {active && (
          <div className="relative">
            <PackImage pack={active.pack} sizes="34rem" eager className="rounded-card shadow-2xl" />
            <button
              type="button"
              onClick={close}
              autoFocus
              className="absolute -top-3 -right-3 grid h-10 w-10 place-items-center rounded-full bg-surface text-xl leading-none text-ink shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-700"
            >
              <span aria-hidden="true">×</span>
              <span className="sr-only">Close</span>
            </button>
          </div>
        )}
      </dialog>
    </>
  )
}
