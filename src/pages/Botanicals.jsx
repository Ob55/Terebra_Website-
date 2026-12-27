import { Link } from 'react-router-dom'
import WellnessThread from '../components/WellnessThread.jsx'
import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import Photo from '../components/Photo.jsx'
import HealthDisclaimer from '../components/HealthDisclaimer.jsx'
import { uzimaTeas } from '../data/uzima.js'
import { productPhotos } from '../data/productPhotos.js'
import { sitePhotos } from '../data/sitePhotos.js'

export default function Botanicals() {
  return (
    <>
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <span className="eyebrow">TereBra Botanicals</span>
            <h1 className="mt-3 text-4xl leading-[1.1] sm:text-5xl">Herbal teas from African indigenous plants.</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-body">
              Rooted wisdom. Researched care. The Uzima Collection is seven herbal teas blended to
              Dr Jack Githae’s formulas.
            </p>
            <Button to="/shop#botanicals" size="lg" className="mt-8">Visit the shop</Button>
          </Reveal>
          <Photo photo={productPhotos.jars} className="mx-auto w-full max-w-md lg:max-w-lg" />
        </div>
      </Section>
      <Section className="!pt-0">
        <SectionHeading title="The seven teas" />
        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {uzimaTeas.map((tea) => (
            <li key={tea.slug}>
              <Link to="/shop" className="group block">
                <img
                  src={`${tea.pack.base}-600.webp`}
                  width={600}
                  height={800}
                  loading="lazy"
                  alt={tea.pack.alt}
                  className="aspect-[3/4] w-full rounded-card object-cover transition-transform duration-ui ease-soft group-hover:-translate-y-1 motion-reduce:transform-none"
                />
                <span className="mt-3 block font-display text-xl font-semibold text-ink">{tea.name}</span>
                <span className="block text-sm text-body">{tea.descriptor}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="muted">
        <div className="grid items-center gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <Photo photo={sitePhotos.homeForest} sizes="(min-width: 1024px) 30vw, 100vw" className="max-w-md" />
          <Reveal>
            <h2 className="text-3xl sm:text-4xl">The knowledge behind the teas.</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-body">
              Dr Jack Githae’s journey with African medicinal plants began with his grandmother. His
              life’s work is the source of the formulas, and we grow and propagate the plants he works
              with.
            </p>
            <Button to="/knowledge-keepers" variant="outline" className="mt-6">Read Dr Githae’s story</Button>
            <HealthDisclaimer className="mt-8 bg-surface" />
          </Reveal>
        </div>
      </Section>
      <WellnessThread current="/botanicals" />
    </>
  )
}
