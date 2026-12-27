import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import { heroImages } from '../data/heroImages.js'
import { pillarPhotos } from '../data/pillarPhotos.js'
import { sitePhotos } from '../data/sitePhotos.js'

function CreditCard({ src, ratio, alt, credit, delay }) {
  return (
    <Reveal delay={delay} className="flex h-full flex-col gap-3 rounded-card border border-line p-5">
      <img src={src} alt={alt} width={800} height={600} loading="lazy" className={`${ratio} w-full rounded-lg object-cover`} />
      <p className="text-sm font-semibold text-ink">{credit.title}</p>
      <p className="text-sm text-body">Photo by {credit.artist}</p>
      {/* The licence name is in the accessible label only; visually it's just "Licence". */}
      <p className="mt-auto flex gap-4 text-xs">
        {credit.licenseUrl && (
          <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer" aria-label={`Licence ${credit.license}`} className="text-body underline underline-offset-2 transition-colors duration-micro hover:text-ink">
            Licence
          </a>
        )}
        <a href={credit.source} target="_blank" rel="noopener noreferrer" aria-label={`Source of ${credit.title} on Wikimedia Commons`} className="text-body underline underline-offset-2 transition-colors duration-micro hover:text-ink">
          Source
        </a>
      </p>
    </Reveal>
  )
}

/**
 * Attribution for the photographs currently used on the site. The hero images
 * and pillar photos are openly-licensed placeholders; their licences require credit,
 * which is what this page provides. Replacing them with Terebra's own
 * photography makes this page unnecessary.
 */
export default function Credits() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Credits"
        as="h1"
        title="Photography credits."
        intro="Most photographs on this site are openly licensed images from Wikimedia Commons, used while TereBra’s own photography is being produced. The jar and tea pack pictures are our own. The farm shop, hiking, yoga and dried herb pictures were supplied to us separately and are illustrations. None of these are photographs of TereBra’s work. The Wikimedia images are credited here as their licences require."
      />

      <h2 className="mt-14 text-2xl">Hero photographs</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {heroImages.map((image, i) => (
          <CreditCard key={image.slug} delay={i * 70} src={`/hero/${image.slug}-800.webp`} ratio="aspect-video" alt={image.alt} credit={image.credit} />
        ))}
      </div>

      <h2 className="mt-14 text-2xl">The seven pillars</h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-body">
        Shown on the 360° approach page. Each is cropped and resized from the original,
        and our cropped versions are shared under the same licence as the original.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(pillarPhotos).map(([id, photo], i) => (
          <CreditCard key={id} delay={(i % 4) * 70} src={`${photo.base}-${photo.widths[1]}.webp`} ratio="aspect-[4/3]" alt={photo.alt} credit={photo.credit} />
        ))}
      </div>

      <h2 className="mt-14 text-2xl">Land restoration, Knowledge Keepers and Home</h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-body">
        None of these shows Dr Jack Githae or TereBra’s own sites. Each is cropped and resized
        from the original, and our cropped versions are shared under the same licence as the original.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(sitePhotos).map(([id, photo], i) => (
          <CreditCard key={id} delay={(i % 4) * 70} src={`${photo.base}-${photo.widths[1]}.webp`} ratio="aspect-[4/3]" alt={photo.alt} credit={photo.credit} />
        ))}
      </div>

      <Reveal className="mt-10 max-w-2xl text-sm leading-relaxed text-body">
        <p>
          The Kenya map on{' '}
          <a href="/land-restoration" className="font-medium text-brand-800 underline underline-offset-2">
            Land restoration
          </a>{' '}
          is drawn from geoBoundaries (gbOpen, KEN ADM1) open data.
          Location coordinates come from OpenStreetMap via Nominatim, © OpenStreetMap
          contributors, ODbL.
        </p>
      </Reveal>
    </Section>
  )
}
