import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import KenyaMap from '../components/KenyaMap.jsx'
import Photo from '../components/Photo.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { IconTree, IconSeed, IconDrop, IconOutgrower, IconArrowRight } from '../components/icons/Icons.jsx'
import { locations, locationStatusLabels } from '../data/locations.js'
import { sitePhotos } from '../data/sitePhotos.js'

const services = [
  {
    Icon: IconTree,
    title: 'Restoration planting',
    body: 'We plant and establish African indigenous trees and shrubs on degraded land, chosen for the site’s soil, rainfall and purpose.',
  },
  {
    Icon: IconSeed,
    title: 'Indigenous seedlings',
    body: 'Our nurseries propagate native and medicinal species, so restoration projects have the right plants ready when the rains come.',
  },
  {
    Icon: IconDrop,
    title: 'Soil and water',
    body: 'We restore soil fertility and protect water resources, rebuilding the natural systems that keep restored land alive.',
  },
  {
    Icon: IconOutgrower,
    title: 'Partnership projects',
    body: 'We work with landowners, NGOs, conservancies, county governments and CSR teams, from a single farm to a landscape.',
  },
]

function SiteRow({ loc, delay }) {
  const active = loc.status === 'in-service'
  return (
    <Reveal as="li" delay={delay} variant="right" className="rounded-card border border-line bg-surface p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-sans text-base font-semibold text-ink">{loc.name}</h3>
        <Badge tone={active ? 'green' : 'neutral'}>{locationStatusLabels[loc.status]}</Badge>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-body">{loc.note}</p>
    </Reveal>
  )
}

export default function LandRestoration() {
  return (
    <>
      <Section>
        <SectionHeading
          eyebrow="TereBra AgriServices · Land restoration"
          as="h1"
          title="We heal the land."
          intro="We regenerate degraded landscapes, nurture indigenous plants, restore soil fertility, protect water resources and rebuild the natural systems that sustain life. Everything TereBra does starts here."
          aside={
            <Button href="#enquire" variant="primary" size="lg">
              Start a restoration project
            </Button>
          }
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 70} className="flex h-full flex-col gap-3 rounded-card border border-line bg-surface p-6">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-badge-bg text-brand-700">
                <Icon width={20} height={20} />
              </span>
              <h3 className="text-xl">{title}</h3>
              <p className="text-sm leading-relaxed text-body">{body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Species and nursery */}
      <Section tone="muted">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="left">
            <SectionHeading layout="stack" eyebrow="Our nurseries" title="The indigenous species we propagate." />
            <p className="mt-5 max-w-xl text-base leading-relaxed text-body">
              Our nurseries keep medicinal and native species available and growing. Each species
              is chosen for its role in restoration, whether that is rebuilding soil, holding water,
              shading young plants or supporting bees and wildlife.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-body">
              A full species list, with local and botanical names and each plant’s restoration role,
              will be published here shortly.
            </p>
            <Button to="/contact?type=restoration" variant="outline" className="mt-7">
              Ask about seedlings
              <IconArrowRight width={18} height={18} className="transition-transform duration-micro ease-soft group-hover:translate-x-1 motion-reduce:transform-none" />
            </Button>
          </Reveal>
          <Reveal variant="right" delay={80}>
            <Photo photo={sitePhotos.species} />
          </Reveal>
        </div>
      </Section>

      {/* Sites */}
      <Section>
        <SectionHeading
          eyebrow="Where we work"
          title="On the ground across Kenya."
          intro="TereBra is active today in Makueni, Nyeri and Nakuru counties, with further areas under assessment across the country."
        />
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal variant="left" className="lg:sticky lg:top-28">
            <KenyaMap className="aspect-square w-full" />
          </Reveal>
          <ul className="space-y-4">
            {locations.map((loc, i) => (
              <SiteRow key={loc.name} loc={loc} delay={i * 80} />
            ))}
          </ul>
        </div>
      </Section>

      {/* Before and after */}
      <Section tone="muted">
        <SectionHeading
          eyebrow="Why restoration matters"
          title="From degraded to restored."
          intro="Without roots to hold it, soil washes away and land stops giving. Protected and replanted, the same kind of land can grow back into living woodland."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          <Reveal variant="left">
            <Photo photo={sitePhotos.degraded} sizes="(min-width: 640px) 50vw, 100vw" />
          </Reveal>
          <Reveal variant="right" delay={80}>
            <Photo photo={sitePhotos.restored} sizes="(min-width: 640px) 50vw, 100vw" />
          </Reveal>
        </div>
        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-body">
          These photographs come from two different places and show what restoration addresses.
          They are not TereBra sites. Dated before-and-after photographs of the same spots on
          TereBra’s own land will appear here as our projects mature.
        </p>
      </Section>

      {/* Enquiry */}
      <Section>
        <div id="enquire" className="grid scroll-mt-28 items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal variant="left">
            <SectionHeading
              layout="stack"
              eyebrow="Restoration enquiry"
              title="Have land that needs healing?"
              intro="Tell us where it is and what you hope for. We reply within two working days, and most projects begin with a site visit."
            />
          </Reveal>
          <Reveal variant="right" delay={80} className="rounded-card border border-line bg-surface p-6 shadow-card sm:p-8">
            <ContactForm
              type="restoration"
              submitLabel="Send restoration enquiry"
              messageLabel="About the land"
              messagePlaceholder="Where it is, roughly how large, and what grows there now"
            />
          </Reveal>
        </div>
      </Section>
    </>
  )
}
