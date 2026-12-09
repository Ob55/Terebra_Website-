import { Link } from 'react-router-dom'
import Section from '../components/Section.jsx'
import Container from '../components/Container.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import PillarLoop from '../components/PillarLoop.jsx'
import CTABand from '../components/CTABand.jsx'
import Photo from '../components/Photo.jsx'
import { pillars } from '../data/pillars.js'
import { pillarPhotos } from '../data/pillarPhotos.js'

// Where each pillar leads next on this site.
const pillarLinks = {
  restore: { label: 'Land restoration', to: '/land-restoration' },
  grow: { label: 'Nurseries and consultancy', to: '/consultancy' },
  preserve: { label: 'Knowledge Keepers', to: '/knowledge-keepers' },
  discover: { label: 'The Indigenous Knowledge Centre', to: '/knowledge-keepers#centre' },
  nourish: { label: 'Our products', to: '/products' },
  empower: { label: 'Impact and partnerships', to: '/impact' },
  renew: { label: 'Our story', to: '/about' },
}


export default function ThreeSixty() {
  return (
    <>
      <Section>
        <SectionHeading
          eyebrow="The 360° approach"
          as="h1"
          title="Seven pillars. One continuous cycle of life."
          intro="Our seven pillars form one closed loop, and each stage feeds the next. Seven is deliberate: it stands for completeness. The loop began with restoring land and now reaches food, feed, knowledge and wellness."
        />
        <PillarLoop className="mt-14" />
      </Section>

      {/* Jump bar */}
      <nav aria-label="Pillars on this page" className="sticky top-16 z-30 border-y border-line bg-surface">
        <Container>
          <ul className="-mx-2 flex gap-1 overflow-x-auto py-2 text-sm [scrollbar-width:none]">
            {pillars.map((p) => (
              <li key={p.id} className="shrink-0">
                <a href={`#${p.id}`} className="block rounded-full px-3 py-1.5 font-medium text-ink/80 transition-colors duration-micro hover:bg-muted hover:text-ink">
                  {p.n}. {p.name}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {pillars.map((p, i) => (
        <section key={p.id} id={p.id} className={`scroll-mt-32 py-16 sm:py-20 ${i % 2 ? 'bg-muted' : 'bg-surface'}`}>
          <Container>
            <div className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-20 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
              <Reveal variant={i % 2 ? 'right' : 'left'}>
                <span className="font-display text-sm italic text-brand-800">Pillar {p.n} of 7</span>
                <h2 className="mt-2 text-4xl sm:text-5xl">{p.name}</h2>
                <p className="mt-4 font-display text-xl leading-snug text-ink">{p.line}</p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-body">{p.detail}</p>
                <Link
                  to={pillarLinks[p.id].to}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-800 underline-offset-4 hover:underline"
                >
                  {pillarLinks[p.id].label} →
                </Link>
                <p className="mt-8 text-xs text-body">
                  {i < pillars.length - 1 ? (
                    <>
                      Feeds into{' '}
                      <a href={`#${pillars[i + 1].id}`} className="font-semibold text-ink hover:underline">
                        {pillars[i + 1].name}
                      </a>
                    </>
                  ) : (
                    <>
                      Closes the loop, back to{' '}
                      <a href={`#${pillars[0].id}`} className="font-semibold text-ink hover:underline">
                        {pillars[0].name}
                      </a>
                    </>
                  )}
                </p>
              </Reveal>
              <Reveal variant={i % 2 ? 'left' : 'right'} delay={80}>
                <Photo photo={pillarPhotos[p.id]} />
              </Reveal>
            </div>
          </Container>
        </section>
      ))}

      <Section>
        <CTABand
          title="Every stage is a way to work with us."
          intro="Restore land, supply plants, fund research or partner on the whole loop."
        />
      </Section>
    </>
  )
}
