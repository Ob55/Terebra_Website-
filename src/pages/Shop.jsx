import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import HealthDisclaimer from '../components/HealthDisclaimer.jsx'
import PackShowcase from '../components/PackShowcase.jsx'
import { IconArrowRight, IconCheck } from '../components/icons/Icons.jsx'
import { useCatalogue } from '../shop/ShopContext.jsx'
import { uzimaTeas } from '../data/uzima.js'
import { BOTANICALS_URL } from '../data/site.js'

// Two faces: until the shop opens (or if the ERP cannot be reached) this is the
// overview and waitlist page. Once the ERP says it is open, the packs come first,
// with prices and "Add to cart". See docs/shop.md.

const arrow = (
  <IconArrowRight width={18} height={18} className="transition-transform duration-micro ease-soft group-hover:translate-x-1 motion-reduce:transform-none" />
)

function ShopButton({ isOpen, className = '' }) {
  if (isOpen) {
    return (
      <Button to="/cart" size="lg" className={className}>
        View your cart
        {arrow}
      </Button>
    )
  }
  return BOTANICALS_URL ? (
    <Button href={BOTANICALS_URL} size="lg" className={className}>
      Shop at TereBra Botanicals
      {arrow}
    </Button>
  ) : (
    <Button to="/contact?type=products" size="lg" className={className}>
      Join the TereBra Botanicals waitlist
      {arrow}
    </Button>
  )
}

const standards = [
  'Plants grown in our own nurseries and on restored land, or sourced from growers we know',
  'Teas on sale only once the KEBS Standardisation Mark is granted',
  'Herbal medicines listed only after Pharmacy and Poisons Board registration',
  'Ingredients and regulatory status shown on every product page',
]

export default function Shop() {
  // teasOnSale is false while only the KES 1 test item is on offer: the teas still read "coming soon".
  const { isOpen, teas, teasOnSale } = useCatalogue()

  const names = (
    <Section key="names" tone="forest">
      <SectionHeading
        tone="light"
        eyebrow="The Uzima Collection"
        title="Seven teas. Seven moments of the day."
        intro={`A collection of herbal teas from African indigenous plants, each with its own Swahili name, colour and brewing ritual.${teasOnSale ? '' : ' Full details for each tea will be on TereBra Botanicals.'}`}
      />
      <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-card bg-white/10 sm:grid-cols-4 lg:grid-cols-7">
        {uzimaTeas.map((tea, i) => (
          <Reveal as="li" key={tea.name} delay={i * 50} className="flex flex-col gap-1 bg-forest p-6">
            <span className="font-display text-2xl font-semibold text-white">{tea.name}</span>
            <span className="text-sm text-gold">{tea.descriptor}</span>
          </Reveal>
        ))}
      </ul>
    </Section>
  )

  const packs = (
    <Section key="packs" tone="muted">
      <SectionHeading
        eyebrow="The packs · Dr Githae’s Uzima Collection"
        title={<>Seven teas, <span className="italic text-soil">ready for the shelf.</span></>}
        intro={`All seven Uzima teas in their finished packs, each blended to Dr Jack Githae’s formulas. ${teasOnSale ? 'Pay by M-Pesa, then pick up in Muthaiga or have them delivered.' : 'They go on sale once the KEBS Standardisation Mark is granted.'}`}
      />
      <div className="mt-12">
        <PackShowcase teas={teas} />
      </div>
    </Section>
  )

  return (
    <>
      <Section>
        <SectionHeading
          eyebrow="Shop · TereBra Botanicals"
          as="h1"
          title="Rooted wisdom. Researched care."
          intro="Our teas and herbal products are made and sold by TereBra Botanicals, our consumer brand. They carry the plants we grow and the knowledge we protect into everyday rituals."
          aside={<ShopButton isOpen={isOpen} />}
        />
        {!BOTANICALS_URL && !teasOnSale && (
          <Reveal className="mt-8 max-w-2xl rounded-card border border-gold/40 bg-gold/10 px-5 py-4 text-sm leading-relaxed text-ink">
            <strong className="font-semibold">TereBra Botanicals is on its way.</strong> The shop
            opens as each product receives its approvals. Join the waitlist and we will tell you
            the moment it does.
          </Reveal>
        )}
      </Section>

      {isOpen ? packs : names}
      {isOpen ? names : packs}

      {/* From our land to your cup */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="left">
            <SectionHeading layout="stack" eyebrow="From our land to your cup" title="Every cup closes the loop." />
            <p className="mt-5 max-w-xl text-base leading-relaxed text-body">
              The plants in TereBra Botanicals products come from the same loop as our restoration
              work: grown and propagated on restored land, informed by indigenous knowledge shared
              with consent, and studied with researchers. When you choose them, part of the value
              flows back into planting more.
            </p>
          </Reveal>
          <Reveal variant="right" delay={80}>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-brand-800">Our standards</h2>
            <ul className="mt-5 space-y-4">
              {standards.map((s) => (
                <li key={s} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-badge-bg text-brand-700">
                    <IconCheck width={14} height={14} />
                  </span>
                  <span className="text-base text-ink">{s}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-16">
          <HealthDisclaimer className="bg-surface" />
          <ShopButton isOpen={isOpen} />
        </div>
      </Section>
    </>
  )
}
