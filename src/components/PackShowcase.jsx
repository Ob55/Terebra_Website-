import { useRef, useState } from 'react'
import Reveal from './Reveal.jsx'
import { IconArrowRight } from './icons/Icons.jsx'
import AddToCart, { AddButton, Price } from '../shop/AddToCart.jsx'
import { useShop } from '../shop/ShopContext.jsx'

/**
 * Pack-front gallery for the Uzima teas that have finished artwork.
 *
 * The packs stand in a row on the section's own ivory, with no panel behind
 * them: a layered shadow and a soft floor shadow make each read as a box. Clicking opens a native <dialog> (Escape, focus trap and
 * focus return come free) where the arrow keys step through the packs.
 *
 * Teas the shop has on sale show their price and "Add to cart"; the rest say
 * "Coming soon".
 */

function PackImage({ pack, sizes, eager = false, className = '', style }) {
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
      className={className}
      style={style}
    />
  )
}

// Layered shadow: a tight contact edge, a soft body shadow, then a long
// coloured bloom in the pack's own hue.
const packShadow = (tint) =>
  `0 1px 1px rgba(17,23,20,.10), 0 10px 18px -8px rgba(17,23,20,.35), 0 34px 48px -22px ${tint}`

// Seven packs in rows of four: every card spans two tracks, so a short last
// row (three on desktop, one on tablet) can start part-way in and sit centred.
const cardPlacement = (i, total) =>
  total % 4 === 0 ? 'sm:col-span-2' : `sm:col-span-2 ${i === 4 ? 'lg:col-start-2' : ''} ${i === 6 ? 'sm:col-start-2 lg:col-start-auto' : ''}`

const pad = (n) => String(n).padStart(2, '0')

function Arrow({ dir = 'right' }) {
  return (
    <IconArrowRight
      width={18}
      height={18}
      className={dir === 'left' ? 'rotate-180' : ''}
      aria-hidden="true"
    />
  )
}

export default function PackShowcase({ teas }) {
  const dialogRef = useRef(null)
  const { isOpen, items } = useShop()
  const onSale = (tea) => isOpen && Boolean(items[tea.slug])
  const packs = teas.filter((t) => t.pack)
  const [index, setIndex] = useState(null)
  const active = index === null ? null : packs[index]

  const open = (i) => {
    setIndex(i)
    dialogRef.current?.showModal()
  }
  const close = () => dialogRef.current?.close()
  const step = (d) => setIndex((i) => (i + d + packs.length) % packs.length)

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  return (
    <>
      <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-4 lg:grid-cols-8 lg:gap-x-8">
        {packs.map((tea, i) => (
          <Reveal as="li" key={tea.name} delay={(i % 4) * 70} className={cardPlacement(i, packs.length)}>
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`${tea.name}, ${tea.descriptor}. View the pack larger`}
              className="group block w-full rounded-card text-left focus-visible:outline-none"
              style={{ '--tint': tea.pack.tint }}
            >
              {/* Pack — no panel, just the box with its shadow */}
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -bottom-4 left-[5%] right-[5%] h-5 rounded-[50%] bg-ink/25 blur-lg transition duration-ui ease-soft group-hover:scale-x-90 group-hover:opacity-50"
                />
                <PackImage
                  pack={tea.pack}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="relative block w-full rounded-[6px] transition-transform duration-ui ease-soft group-hover:-translate-y-2 group-hover:scale-[1.015] group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-brand-700 motion-reduce:transform-none"
                  style={{ boxShadow: packShadow(tea.pack.tint) }}
                />
              </div>
            </button>

            {/* Caption, with the button beside it. Outside the pack's own button: buttons cannot nest. */}
            <div className="mt-9 border-t border-line pt-4">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-display text-2xl font-semibold leading-none text-ink">{tea.name}</p>
                  <p className="mt-2 text-sm text-body">
                    <span className="font-medium text-soil">{tea.descriptor}</span>
                    <span className="mx-1.5 text-line">/</span>
                    <span className="font-display italic">{tea.name.toLowerCase()}, “{tea.meaning}”</span>
                  </p>
                  {onSale(tea) && <Price price={items[tea.slug].price} className="mt-2" />}
                </div>
                {onSale(tea) ? (
                  <AddButton tea={tea} />
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-muted px-2.5 py-1 text-[11px] font-semibold text-body ring-1 ring-line">
                    <span className="h-1.5 w-1.5 rounded-full bg-ochre" aria-hidden="true" />
                    Coming soon
                  </span>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setIndex(null)}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === dialogRef.current && close()}
        aria-label={active ? `${active.name} pack` : 'Pack'}
        className="pack-dialog max-h-[94dvh] max-w-[min(94vw,60rem)] overflow-y-auto rounded-card bg-transparent p-0 backdrop:bg-forest/85 backdrop:backdrop-blur-sm"
      >
        {active && (
          <div className="relative grid overflow-hidden rounded-card bg-surface shadow-pop md:grid-cols-[auto_20rem]">
            {/* Artwork */}
            <div
              className="grid place-items-center px-6 pb-8 pt-14 sm:p-10"
              style={{
                backgroundImage: `radial-gradient(90% 70% at 50% 40%, color-mix(in oklab, ${active.pack.tint} 22%, #F7F3EA), #F7F3EA 75%)`,
              }}
            >
              <PackImage
                key={active.name}
                pack={active.pack}
                sizes="(min-width: 768px) 30rem, 80vw"
                eager
                className="pack-swap h-[min(46dvh,calc((94vw-3rem)*4/3))] w-auto rounded-[6px] md:h-[min(78vh,40rem)]"
                style={{ boxShadow: packShadow(active.pack.tint) }}
              />
            </div>

            {/* Details */}
            <div className="flex flex-col gap-6 border-t border-line p-6 sm:p-8 md:border-l md:border-t-0">
              <div className="md:pr-10">
                <p className="eyebrow">Dr Githae’s Uzima Collection</p>
                <h2 className="mt-3 text-4xl leading-none">{active.name}</h2>
                <p className="mt-3 text-base text-body">
                  <span className="font-medium text-soil">{active.descriptor}</span>
                  <span className="mx-1.5 text-line">/</span>
                  <span className="font-display italic">{active.name.toLowerCase()}, “{active.meaning}”</span>
                </p>
              </div>

              <p className="text-sm leading-relaxed text-body">
                A herbal tonic tea blended to a formula by Dr Jack Githae, from 56 years of practice.
              </p>

              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-card bg-line text-sm ring-1 ring-line">
                {[
                  ['Pack', '60 g'],
                  ['Servings', '14 cups'],
                  ['Caffeine', 'None'],
                  ['Base', 'Plant-based'],
                ].map(([k, v]) => (
                  <div key={k} className="bg-surface px-4 py-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-body">{k}</dt>
                    <dd className="mt-1 font-medium text-ink">{v}</dd>
                  </div>
                ))}
              </dl>

              {onSale(active) ? (
                <AddToCart key={active.slug} tea={active} />
              ) : (
                <p className="flex items-start gap-2 text-sm leading-relaxed text-body">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ochre" aria-hidden="true" />
                  Coming soon to TereBra Botanicals, once the KEBS Standardisation Mark is granted.
                </p>
              )}

              <div className="mt-auto flex items-center justify-between gap-4 border-t border-line pt-5">
                <span className="font-display text-sm italic text-body">
                  {pad(index + 1)} <span className="text-line">/</span> {pad(packs.length)}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous pack"
                    className="grid h-11 w-11 place-items-center rounded-full text-ink ring-1 ring-line transition duration-micro ease-soft hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-700"
                  >
                    <Arrow dir="left" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next pack"
                    className="grid h-11 w-11 place-items-center rounded-full bg-forest text-white transition duration-micro ease-soft hover:bg-forest-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
                  >
                    <Arrow />
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={close}
              autoFocus
              className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-surface/90 text-2xl leading-none text-ink shadow-card ring-1 ring-line backdrop-blur transition duration-micro ease-soft hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-700"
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
