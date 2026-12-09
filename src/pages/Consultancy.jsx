import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import CTABand from '../components/CTABand.jsx'
import { serviceIcons, IconArrowRight } from '../components/icons/Icons.jsx'
import { consultancy } from '../data/consultancy.js'

const audiences = ['Farms and landowners', 'NGOs and conservancies', 'County governments', 'CSR teams', 'Funders', 'Agribusinesses']

export default function Consultancy() {
  return (
    <>
      <Section>
        <SectionHeading
          eyebrow="TereBra AgriServices · Consultancy"
          as="h1"
          title="Advice rooted in the land."
          intro="Grow and regenerate. TereBra AgriServices advises farms and organisations on restoring land and building agricultural enterprises that are good for people, animals and the environment."
          aside={
            <Button to="/consultation" size="lg">
              Book a consultation
              <IconArrowRight width={18} height={18} className="transition-transform duration-micro ease-soft group-hover:translate-x-1 motion-reduce:transform-none" />
            </Button>
          }
        />

        <ul className="mt-10 flex flex-wrap gap-2" aria-label="Who we advise">
          {audiences.map((a) => (
            <li key={a} className="rounded-full border border-line bg-muted px-3.5 py-1.5 text-sm text-ink">
              {a}
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {consultancy.map((s, i) => {
            const Icon = serviceIcons[s.icon]
            return (
              <Reveal key={s.title} delay={(i % 3) * 80}>
                <article className="group flex h-full flex-col gap-3 rounded-card border border-line bg-surface p-6 transition-all duration-ui ease-soft hover:-translate-y-1 hover:border-brand/50 hover:shadow-lift motion-reduce:transform-none">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-badge-bg text-brand-700">
                    {Icon ? <Icon width={20} height={20} /> : null}
                  </span>
                  <h2 className="text-xl">{s.title}</h2>
                  <p className="flex-1 text-sm leading-relaxed text-body">{s.body}</p>
                  <Button to="/contact?type=consultancy" variant="outline" className="mt-3 self-start">
                    Enquire
                    <span className="sr-only"> about {s.title.toLowerCase()}</span>
                  </Button>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading
          eyebrow="How we work"
          title="Start with the land. Plan for the long term."
          intro="Most engagements begin with a conversation and a site visit. We look at the soil, the water, what already grows and what you want the land to do, then write up what we recommend so you can decide with the detail in front of you."
        />
      </Section>

      <Section>
        <CTABand title="Tell us about your land or enterprise." cta="Book a consultation" to="/consultation" />
      </Section>
    </>
  )
}
