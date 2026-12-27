import WellnessThread from '../components/WellnessThread.jsx'
import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Button from '../components/Button.jsx'
import CTABand from '../components/CTABand.jsx'
import LinkCards from '../components/LinkCards.jsx'
import { consultancy } from '../data/consultancy.js'

const routes = [
  { icon: 'restore', title: 'Land restoration', body: 'Indigenous trees and shrubs, plant nurseries and our project sites across Kenya.', to: '/land-restoration', action: 'See our restoration work' },
  { icon: 'advisory', title: 'Consultancy', body: 'Advice for farms, organisations, counties and funders, from first site visit to written plan.', to: '/consultancy', action: 'See consultancy services' },
  { icon: 'community', title: 'Book a consultation', body: 'Tell us about your land and what you want it to do. We reply within two working days.', to: '/consultation', action: 'Book a consultation' },
]

// How a project moves, from Dennis's v3 design. TO CONFIRM (docs/sign-off.md).
const phases = [
  { title: 'Assess', body: 'Visit the site, study the soil and water, and check what the land can support.' },
  { title: 'Design', body: 'Plan the restoration, water harvesting and field layout.' },
  { title: 'Build', body: 'Prepare the ground, source seedlings and inputs, and plant.' },
  { title: 'Operate', body: 'Care for the crops and trees, and keep track of progress.' },
  { title: 'Harvest', body: 'Handle, dry, grade and store what the land produces.' },
  { title: 'Scale', body: 'Bring in neighbouring growers and connect them to markets.' },
]

export default function AgriServices() {
  return (
    <>
      <Section>
        <SectionHeading
          eyebrow="TereBra AgriServices"
          as="h1"
          title="Land restoration and farm advisory in Kenya."
          intro="Grow and regenerate. We help landowners, farms and organisations restore degraded land and build agricultural enterprises that last."
          aside={<Button to="/consultation" size="lg">Book a consultation</Button>}
        />
        <LinkCards items={routes} className="mt-12" />
      </Section>
      <Section tone="muted">
        <SectionHeading eyebrow="What we cover" title="From the soil to the market." />
        <LinkCards items={consultancy} className="mt-12" />
      </Section>
      <Section>
        <SectionHeading title="From first visit to harvest." intro="Six steps, each building on the one before. Start wherever your land is today." />
        <ol className="mt-12 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-6">
          {phases.map((p, i) => (
            <li key={p.title} className="border-t-4 border-brand pt-4">
              <span className="text-sm font-semibold tabular-nums text-brand-800">Step {i + 1}</span>
              <h3 className="mt-1 text-xl text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">{p.body}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section className="!pt-0">
        <CTABand title="Tell us about your land." cta="Book a consultation" to="/consultation" />
      </Section>
      <WellnessThread current="/agriservices" />
    </>
  )
}
