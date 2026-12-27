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
        <CTABand title="Tell us about your land." cta="Book a consultation" to="/consultation" />
      </Section>
      <WellnessThread current="/agriservices" />
    </>
  )
}
