import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import CTABand from '../components/CTABand.jsx'
import { IconArrowRight } from '../components/icons/Icons.jsx'
import { brandLanguage } from '../data/brands.js'

// The one sentence the brief allows about the founders, used verbatim. The
// site keeps its focus on the mission, never on an individual founder.
const FOUNDERS =
  'TereBra’s founders share a deep passion for restoring Africa’s land with its own indigenous trees and shrubs, and for carrying the wisdom of those plants into everyday life.'

const manifesto = [
  'We believe healthy lives begin with healthy land.',
  'That food should nourish, not merely fill.',
  'That wellness should begin long before illness.',
  'That every child deserves a strong beginning.',
  'That animals, plants, people and the land are part of one living system.',
  'That Africa’s indigenous wisdom is a foundation for the future.',
  'That farmers deserve to prosper from the food they grow.',
  'That we should know the origins of everything we consume.',
  'That enterprise must give back to the resources that sustain it.',
  'And that every generation has a responsibility to leave the world richer for the next.',
]

const values = [
  { title: 'Land first', body: 'Everything starts with restoring degraded land using indigenous trees and shrubs.' },
  { title: 'Knowledge is heritage', body: 'African indigenous knowledge of plants is valuable, and we work to preserve it with the people who hold it.' },
  { title: 'Nature in daily life', body: 'Our solutions connect people to the plants and the land they come from.' },
  { title: 'Communities share the value', body: 'Growers, collectors and knowledge keepers benefit from the work.' },
  { title: 'Respect for science', body: 'We welcome research into traditional knowledge and present our work honestly.' },
]

export default function About() {
  return (
    <>
      <Section>
        <SectionHeading
          eyebrow="Our story"
          as="h1"
          title="Rooted in Africa. Committed to life."
          intro="TereBra is an integrated African enterprise built around the wholeness of life. We make the connection between healthy ecosystems, responsible agriculture, human and animal nutrition, botanical wellness, preventive care and the preservation of African indigenous knowledge."
        />
        <Reveal className="mt-12 max-w-3xl border-l-4 border-brand pl-6">
          <p className="font-display text-2xl leading-snug text-ink sm:text-[1.7rem]">{FOUNDERS}</p>
        </Reveal>
      </Section>

      {/* Mission and vision */}
      <Section tone="muted">
        <div className="grid gap-10 md:grid-cols-2 lg:gap-24">
          <Reveal variant="left" className="md:max-w-xl">
            <span className="eyebrow">Our purpose</span>
            <h2 className="mt-3 text-3xl">Mission</h2>
            <p className="mt-3 text-base leading-relaxed text-body">
              To restore the land and create harmony between nature and people by regenerating
              degraded landscapes with African indigenous plants, safeguarding the knowledge that
              comes with them, and carrying that wisdom into everyday life.
            </p>
          </Reveal>
          <Reveal variant="right" delay={90} className="md:max-w-xl md:justify-self-end md:border-l md:border-line md:pl-10 lg:pl-16">
            <span className="eyebrow">Where we are going</span>
            <h2 className="mt-3 text-3xl">Vision</h2>
            <p className="mt-3 text-base leading-relaxed text-body">
              A society that understands the value of what sustains it, in which future generations
              inherit fertile land, abundant indigenous plants, living knowledge, thriving
              communities and a deeper understanding of how to live well.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Values */}
      <Section>
        <SectionHeading eyebrow="What guides us" title="Our values." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 60} className="border-t-2 border-brand pt-5">
              <h3 className="text-xl">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">{v.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Brand language */}
      <Section tone="forest">
        <SectionHeading tone="light" eyebrow="In our own words" title="The language of TereBra." />
        <dl className="mt-12 grid gap-px overflow-hidden rounded-card bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {brandLanguage.map((item, i) => (
            <Reveal key={item.label} delay={i * 60} className="bg-forest p-6 lg:p-8">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">{item.label}</dt>
              <dd className="mt-3 font-display text-2xl text-white">{item.value}</dd>
            </Reveal>
          ))}
        </dl>
      </Section>

      {/* A heritage worth leaving */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal variant="left">
            <SectionHeading layout="stack" eyebrow="Our legacy" title="A heritage worth leaving." />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-body">
              <p>
                Our greatest ambition is not simply to build a successful business. It is to help
                build a society that understands the value of what sustains it.
              </p>
              <p>
                A society that protects its soils and waters. That values its farmers. That honours
                its elders and knowledge keepers. That nourishes its children. That respects the lives
                of animals and the richness of biodiversity.
              </p>
              <p>
                A society that understands that individual wellbeing is inseparable from collective
                wellbeing. That recognises that prosperity, health and nature need not compete.
              </p>
              <p>
                We want future generations to inherit fertile land, abundant indigenous plants, living
                knowledge, thriving communities and a deeper understanding of how to live well. We
                want to leave behind more than enterprises, products and institutions. We want to
                leave behind a culture of wholeness.
              </p>
            </div>
            <Button to="/360-approach" variant="outline" className="mt-8">
              See the 360° approach
              <IconArrowRight width={18} height={18} className="transition-transform duration-micro ease-soft group-hover:translate-x-1 motion-reduce:transform-none" />
            </Button>
          </Reveal>

          <Reveal variant="right" delay={90} className="rounded-card bg-muted p-8 sm:p-10">
            <span className="eyebrow">The TereBra manifesto</span>
            <ul className="mt-6 space-y-3">
              {manifesto.map((line) => (
                <li key={line} className="font-display text-lg leading-snug text-ink">
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-line pt-6 font-display text-xl text-ink">
              We are TereBra.
              <br />
              <span className="text-brand-800">Rooted in Africa. Committed to life.</span>
              <br />
              <span className="italic">From soil to soul.</span>
            </p>
          </Reveal>
        </div>
      </Section>

      <Section className="!pt-0">
        <CTABand title="Quantum wellness from nature to soul." intro="Partner with us, fund the work or simply follow the journey." />
      </Section>
    </>
  )
}
