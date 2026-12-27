import { Link } from 'react-router-dom'
import Container from '../components/Container.jsx'
import HeroSlideshow from '../components/HeroSlideshow.jsx'
import Section from '../components/Section.jsx'
import Button from '../components/Button.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import PillarLoop from '../components/PillarLoop.jsx'
import Photo from '../components/Photo.jsx'
import CTABand from '../components/CTABand.jsx'
import useSlideshow from '../hooks/useSlideshow.js'
import { IconArrowRight, IconCheck, serviceIcons } from '../components/icons/Icons.jsx'
import { heroImages } from '../data/heroImages.js'
import { doors } from '../data/doors.js'
import { keeperFigures } from '../data/knowledge.js'
import { productPhotos } from '../data/productPhotos.js'
import { sitePhotos } from '../data/sitePhotos.js'

const arrow = (
  <IconArrowRight
    width={18}
    height={18}
    className="transition-transform duration-micro ease-soft group-hover:translate-x-1 motion-reduce:transform-none"
  />
)

function Hero() {
  const { index, goTo } = useSlideshow(heroImages.length)

  return (
    <section className="relative isolate overflow-hidden bg-forest">
      <HeroSlideshow index={index} />
      <div
        className="absolute inset-0 bg-gradient-to-r from-forest/95 from-5% via-forest/85 via-50% to-forest/25 to-90% lg:via-forest/80 lg:via-45% lg:to-forest/10"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-forest/30" aria-hidden="true" />

      <Container className="relative flex min-h-[600px] flex-col justify-end py-16 sm:py-20 lg:min-h-[720px] lg:py-24">
        <div className="max-w-2xl">
          <span className="beat eyebrow text-brand" style={{ '--reveal-delay': '40ms' }}>
            Quantum wellness from nature to soul.
          </span>

          <h1
            className="beat mt-5 text-[2.3rem] leading-[1.08] text-white sm:text-5xl lg:text-6xl"
            style={{ '--reveal-delay': '120ms' }}
          >
            Wellness starts with the land.
          </h1>

          <p
            className="beat mt-6 max-w-xl text-lg leading-relaxed text-white [text-shadow:0_1px_14px_rgb(23_46_32/0.6)]"
            style={{ '--reveal-delay': '200ms' }}
          >
            TereBra restores land, grows food and blends herbal teas in Kenya, and brings people
            together to move, rest and learn. Choose where you want to start.
          </p>

          <div className="beat mt-8 flex flex-wrap gap-3" style={{ '--reveal-delay': '280ms' }}>
            <Button to="/shop" size="lg">
              Visit the shop
              {arrow}
            </Button>
            <Button to="/consultation" variant="ghostLight" size="lg">
              Talk to us about your land
            </Button>
          </div>

          {heroImages.length > 1 && (
            <div className="mt-8 flex gap-2">
              {heroImages.map((image, i) => (
                <button
                  key={image.slug}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show photograph ${i + 1} of ${heroImages.length}`}
                  aria-current={i === index}
                  className={`h-1.5 rounded-full transition-all duration-ui ease-soft ${
                    i === index ? 'w-8 bg-brand' : 'w-4 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <nav aria-label="Explore TereBra" className="beat mt-12" style={{ '--reveal-delay': '360ms' }}>
          <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3">
            {doors.map(({ name, to, icon, part, line }) => {
              const Icon = serviceIcons[icon]
              return (
                <li key={to} className="last:sm:col-span-2 last:lg:col-span-1">
                  <Link
                    to={to}
                    className="group flex h-full items-center gap-4 rounded-card border border-white/20 bg-forest/80 p-4 text-white backdrop-blur-sm transition-all duration-ui ease-soft hover:border-brand hover:bg-forest lg:flex-col lg:items-start lg:gap-3 lg:p-5 lg:hover:-translate-y-1 motion-reduce:transform-none"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/10 text-brand">
                      <Icon width={20} height={20} aria-hidden="true" />
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm font-semibold text-brand">{part}</span>
                      <span className="mt-0.5 block font-display text-lg font-semibold leading-tight">{name}</span>
                      <span className="mt-1 block text-sm leading-snug text-white/75">{line}</span>
                    </span>
                    <IconArrowRight width={18} height={18} aria-hidden="true" className="shrink-0 text-brand transition-transform duration-micro ease-soft group-hover:translate-x-1 motion-reduce:transform-none" />
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </Container>
    </section>
  )
}

const soilToSoul = [
  {
    title: 'We heal the land.',
    body: 'We regenerate degraded landscapes, nurture indigenous plants, restore soil fertility, protect water resources and rebuild the natural systems that sustain life.',
  },
  {
    title: 'We nurture livestock and bees.',
    body: 'Through thoughtfully formulated feeds, responsible husbandry, sustainable apiculture and integrated farming systems, we work to support animal wellbeing and the ecosystems on which agriculture depends.',
  },
  {
    title: 'We nourish people.',
    body: 'We bring responsibly grown food, carefully developed nutrition and African botanical wisdom into everyday life.',
  },
  {
    title: 'We nurture the next generation.',
    body: 'Every child deserves a strong beginning. We are working towards age-appropriate, nutrient-rich foods that support healthy growth and development, alongside a culture of care that nurtures children physically, mentally, emotionally and spiritually.',
  },
  {
    title: 'We safeguard our shared heritage.',
    body: 'The land, water, biodiversity and indigenous knowledge we inherit belong to generations past, present and future. We have a responsibility to protect them, enrich them and pass them on.',
  },
]

const promises = [
  'We only stock what we have sustainably sourced.',
  'We only retail what we can speak to.',
  'We only put our name on what we can stand behind.',
]

// Every audience reaches its next step within two clicks of the homepage.
const nextSteps = [
  {
    who: 'Restoration partners',
    note: 'NGOs, conservancies, counties and CSR teams',
    action: 'Send a project enquiry',
    to: '/contact?type=restoration',
  },
  {
    who: 'Landowners and farmers',
    note: 'Restore your land with indigenous trees and shrubs',
    action: 'Request a site visit or seedlings',
    to: '/consultation',
  },
  {
    who: 'Funders and impact investors',
    note: 'Back restoration, food and knowledge',
    action: 'Request our profile or a call',
    to: '/contact?type=partnership',
  },
  {
    who: 'Researchers and institutions',
    note: 'Nurseries, documented species and knowledge partners',
    action: 'Talk about collaboration',
    to: '/contact?type=research',
  },
  {
    who: 'Customers',
    note: 'Teas and herbal products from TereBra Botanicals',
    action: 'Discover our products',
    to: '/shop',
  },
  {
    who: 'Media and the public',
    note: 'The story of TereBra and Dr Jack Githae',
    action: 'Get in touch',
    to: '/contact?type=media',
  },
]

export default function Home() {
  return (
    <>
      <Hero />

      {/* The rest of the hero narrative */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal className="max-w-3xl">
            <span className="eyebrow">Uzima means wholeness</span>
            <p className="mt-4 font-display text-2xl leading-snug text-ink sm:text-3xl">
              Rooted in African indigenous wisdom and informed by modern science, we are building an
              integrated enterprise of regenerative agriculture, nutrition, botanical wellness and
              holistic preventive care.
            </p>
          </Reveal>
          <Reveal delay={90} className="lg:max-w-xl lg:justify-self-end lg:border-l lg:border-line lg:pl-10">
            <p className="text-base leading-relaxed text-body">
              Life begins with the land. The health of our soils, the quality of our food, the
              vitality of our animals and the wellbeing of our families are inseparable.
            </p>
            <p className="mt-4 text-base leading-relaxed text-body">
              From seed to soil. From village farms to city shops. From the nourishment of a young
              child to the wellbeing of an elder.
            </p>
            <p className="mt-4 text-base font-semibold leading-relaxed text-ink">
              One connected journey towards wholeness. We call it Uzima.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Health begins long before illness */}
      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="left">
            <SectionHeading layout="stack" eyebrow="Our philosophy" title="Health begins long before illness." />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-body">
              <p>
                Why wait for sickness before investing in health? The pursuit of wellbeing begins in
                the soil in which our food grows, the water that nourishes it, the seeds we preserve,
                the food we feed our animals and the meals we prepare for our families.
              </p>
              <p>
                Food is not merely something we consume. It is one of the most powerful foundations
                of lifelong wellbeing. Yet somewhere along the way, we became disconnected from what
                we eat, where it comes from and how it is produced. TereBra exists to restore that
                connection.
              </p>
              <p>
                Drawing on Africa’s biodiversity, generations of indigenous knowledge and advances in
                nutritional science, we are developing our own nutritional formulations for people
                and animals. We are building a holistic wellness practice centred on nourishment,
                prevention and conscious living, complementing appropriate medical and veterinary
                care.
              </p>
            </div>
          </Reveal>
          <Reveal variant="right" delay={90} className="rounded-card bg-forest p-8 text-white sm:p-10 lg:mt-16">
            <span className="eyebrow text-brand">One Health</span>
            <h3 className="mt-3 text-3xl text-white">One living system. One shared future.</h3>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              Our ambition is to move from reacting to illness towards deliberately cultivating
              wellbeing. We believe the health of people, animals and the environment cannot be
              separated. This is our One Health-inspired approach to wholeness.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* The 360 loop — the visual spine */}
      <Section tone="muted">
        <SectionHeading
          eyebrow="The 360° approach"
          title="Seven pillars. One continuous cycle of life."
          intro="Our five workstreams carry seven pillars, and each pillar feeds the next. Choose one to see how it works."
          aside={
            <Button to="/360-approach" variant="outline">
              The full approach
              {arrow}
            </Button>
          }
        />
        <PillarLoop className="mt-12" />
      </Section>

      {/* From soil to soul */}
      <Section tone="forest">
        <SectionHeading tone="light" eyebrow="From soil to soul" title="One journey, from the ground up." />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-card bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
          {soilToSoul.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 70} className="flex flex-col gap-3 bg-forest p-6 lg:p-7">
              <span className="font-display text-sm italic text-gold">0{i + 1}</span>
              <h3 className="text-xl text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-white/70">{item.body}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Botanicals, with our own product photograph */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <Reveal variant="left">
            <Photo photo={productPhotos.close} />
          </Reveal>
          <Reveal variant="right" delay={80}>
            <h2 className="text-3xl leading-[1.1] sm:text-4xl">Dr Githae’s herbal teas.</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-body">
              Seven blends made to Dr Jack Githae’s formulas, from African indigenous plants.
            </p>
            <Button to="/botanicals" size="lg" className="mt-8">
              See the teas
              {arrow}
            </Button>
          </Reveal>
        </div>
      </Section>

      {/* Dr Githae feature */}
      <Section tone="muted">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal variant="left">
            {/* Stands in for Dr Githae's approved portrait (docs/sign-off.md) */}
            <Photo photo={sitePhotos.homeForest} sizes="(min-width: 1024px) 35vw, 100vw" className="mx-auto max-w-md lg:max-w-none" />
          </Reveal>
          <Reveal variant="right" delay={80}>
            <span className="eyebrow">Knowledge Keepers</span>
            <h2 className="mt-3 text-3xl leading-[1.1] sm:text-4xl">Living knowledge. A legacy for the future.</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-body">
              From the wisdom of his grandmother to scientific collaboration, Dr Jack Githae’s life’s
              work inspires our pursuit of wholeness.
            </p>
            <dl className="mt-8 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6">
              {keeperFigures.map((fig) => (
                <div key={fig.label}>
                  <dt className="sr-only">{fig.label}</dt>
                  <dd>
                    <span className="block font-display text-4xl font-semibold text-ink sm:text-5xl">{fig.value}</span>
                    <span className="mt-1 block text-sm leading-snug text-body">{fig.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <Button to="/knowledge-keepers" className="mt-8" size="lg">
              Meet our Knowledge Keepers
              {arrow}
            </Button>
          </Reveal>
        </div>
      </Section>

      {/* Villages to dinner table */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal variant="left">
            <SectionHeading layout="stack" eyebrow="Our value chain" title="From our villages to your dinner table." />
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-body">
              We are building an end-to-end organic and regenerative agricultural value chain,
              connecting rural farmers with urban families. Our journey moves from growing and
              sourcing through formulation, processing, preservation, packaging and distribution to
              Uzima Farm Shops and your dinner table.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
              As food travels from village to city, value must travel back to farmers, knowledge
              keepers, communities and the land itself.
            </p>
          </Reveal>
          <Reveal variant="right" delay={80} className="self-center">
            <Photo photo={sitePhotos.market} className="mb-6" />
            <ul className="space-y-3">
              {promises.map((p) => (
                <li key={p} className="flex items-start gap-3 rounded-card border border-line bg-surface p-5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-badge-bg text-brand-700">
                    <IconCheck width={16} height={16} />
                  </span>
                  <span className="font-display text-lg text-ink">{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* Next steps, by audience */}
      <Section tone="muted">
        <SectionHeading eyebrow="Work with us" title="Find your next step." />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {nextSteps.map((step, i) => (
            <Reveal as="li" key={step.who} delay={(i % 3) * 70}>
              <Link
                to={step.to}
                className="group flex h-full flex-col rounded-card border border-line bg-surface p-6 transition-all duration-ui ease-soft hover:-translate-y-1 hover:border-brand/50 hover:shadow-lift motion-reduce:transform-none"
              >
                <span className="font-display text-xl font-semibold text-ink">{step.who}</span>
                <span className="mt-1 flex-1 text-sm text-body">{step.note}</span>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-800">
                  {step.action}
                  <IconArrowRight width={16} height={16} className="transition-transform duration-micro ease-soft group-hover:translate-x-1 motion-reduce:transform-none" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section>
        <CTABand
          title="Start where you are."
          intro="Your land, your table, or an afternoon for yourself. Tell us what you have in mind."
        />
      </Section>
    </>
  )
}
