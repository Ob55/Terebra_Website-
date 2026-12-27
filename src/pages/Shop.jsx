import { Link } from 'react-router-dom'
import Section from '../components/Section.jsx'
import Container from '../components/Container.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Button from '../components/Button.jsx'
import HealthDisclaimer from '../components/HealthDisclaimer.jsx'
import LinkCards from '../components/LinkCards.jsx'
import PackShowcase from '../components/PackShowcase.jsx'
import { productPhotos } from '../data/productPhotos.js'
import Photo from '../components/Photo.jsx'
import { shopSections } from '../data/shopSections.js'
import { shopItems, uzimaTeas } from '../data/uzima.js'

// Five sections, one per part of TereBra: data/shopSections.js. Only the teas use the cart (docs/shop.md).

function Teas() {
  const onSale = uzimaTeas.some((t) => t.onSale)
  return (
    <>
      <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <Photo photo={productPhotos.close} />
        <p className="text-xl leading-relaxed text-ink">
        {onSale ? (
          'Pay by M-Pesa, then pick up in Muthaiga or have them delivered.'
        ) : (
          <>
            <strong className="font-semibold">On sale soon.</strong>{' '}
            <Link to="/contact?type=products" className="font-semibold text-brand-800 underline underline-offset-2">
              Join the waitlist
            </Link>{' '}
            and we will tell you when.
          </>
        )}
        </p>
      </div>
      <div className="mt-12">
        <PackShowcase teas={shopItems} />
      </div>
      <HealthDisclaimer className="mt-14 max-w-3xl" />
    </>
  )
}

export default function Shop() {
  return (
    <>
      <Section className="!pb-10">
        <SectionHeading
          eyebrow="Shop"
          as="h1"
          title="Everything here is for living well."
          intro="Trees and advice for your land, food from Kenyan growers, herbal teas, activities to book, and courses."
          aside={<Button to="/cart" variant="outline">View your cart</Button>}
        />
      </Section>

      <nav aria-label="Shop sections" className="border-y border-line bg-surface">
        <Container>
          <ul className="flex flex-wrap gap-2 py-3">
            {shopSections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="inline-block rounded-full bg-muted px-4 py-2 text-sm font-semibold text-ink transition-colors duration-micro hover:bg-forest hover:text-white">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {shopSections.map((s, i) => (
        <div key={s.id} id={s.id} className="scroll-mt-16">
          <Section tone={i % 2 ? 'muted' : 'default'}>
            <SectionHeading eyebrow={s.name} title={s.title} intro={s.intro} />
            {s.items ? <LinkCards items={s.items} className="mt-10" /> : <Teas />}
          </Section>
        </div>
      ))}
    </>
  )
}
