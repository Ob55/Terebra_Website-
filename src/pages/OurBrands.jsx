import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import BrandCard from '../components/BrandCard.jsx'
import CTABand from '../components/CTABand.jsx'
import { brands, knowledgePlatform } from '../data/brands.js'

export default function OurBrands() {
  return (
    <>
      <Section>
        <SectionHeading
          eyebrow="Our brands"
          as="h1"
          title="One enterprise. Three brands. One purpose."
          intro="TereBra is one umbrella enterprise. Our three brands are complementary parts of one whole, and food and feed formulations, animal wellbeing, research and holistic wellness run across all of them."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {brands.map((brand, i) => (
            <Reveal key={brand.id} delay={i * 80}>
              <BrandCard {...brand} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="forest">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal variant="left">
            <span className="eyebrow text-brand">{knowledgePlatform.line}</span>
            <h2 className="mt-3 text-3xl text-white sm:text-4xl">{knowledgePlatform.name}</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">{knowledgePlatform.body}</p>
          </Reveal>
          <Reveal variant="right" delay={80} className="rounded-card border border-white/10 bg-forest-800 p-8">
            <p className="font-display text-2xl leading-snug text-white">
              From the farm to the formulation to the dinner table. One chain of trust, with value
              flowing back to rural producers and the land.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section>
        <CTABand title="Partner with any part of TereBra." intro="Tell us which brand or activity you are interested in and we will connect you with the right team." />
      </Section>
    </>
  )
}
