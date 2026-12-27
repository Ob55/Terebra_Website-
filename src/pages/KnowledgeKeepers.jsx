import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import Timeline from '../components/Timeline.jsx'
import Photo from '../components/Photo.jsx'
import HealthDisclaimer from '../components/HealthDisclaimer.jsx'
import { IconArrowRight } from '../components/icons/Icons.jsx'
import { keeperTimeline, centreFunctions, knowledgeCommitments } from '../data/knowledge.js'
import { sitePhotos } from '../data/sitePhotos.js'

// SIGN-OFF REQUIRED: everything about Dr Githae on this page is draft copy
// from the Strategy & Developer Reference v2 and must not go live before his
// written consent and the verification listed in docs/sign-off.md.

export default function KnowledgeKeepers() {
  return (
    <>
      {/* Opening */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <Reveal variant="left">
            <span className="eyebrow">Knowledge Keepers</span>
            <h1 className="mt-3 text-4xl leading-[1.06] sm:text-5xl lg:text-[3.4rem]">
              From a grandmother’s wisdom to a continent’s future.
            </h1>
            <p className="mt-6 font-display text-xl text-brand-800 sm:text-2xl">
              56 years of practice. 15 volumes of knowledge. Generations of possibility.
            </p>
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-body">
              <p>
                Long before African indigenous knowledge found its way into laboratories,
                universities and international policy discussions, it was passed from generation to
                generation through observation, practice and the wisdom of elders. For Dr Jack
                Githae, that journey began with his grandmother.
              </p>
              <p>
                She introduced him to the extraordinary world of African medicinal plants, laying the
                foundations for a lifetime devoted to understanding the relationship between nature,
                agriculture, animal health and human wellbeing.
              </p>
            </div>
          </Reveal>
          <Reveal variant="right" delay={80}>
            {/* Stands in for Dr Githae's approved portrait (docs/sign-off.md) */}
            <Photo photo={sitePhotos.kkForest} sizes="(min-width: 1024px) 40vw, 100vw" className="mx-auto max-w-md lg:max-w-none" />
          </Reveal>
        </div>
      </Section>

      {/* His story */}
      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="left" className="space-y-4 text-base leading-relaxed text-body">
            <h2 className="text-3xl leading-[1.1] sm:text-4xl">A lifetime of plant knowledge.</h2>
            <p className="pt-2">
              He went on to train formally as an agriculturalist, serve in livestock development with
              FAO and UNDP, and dedicate more than five decades to indigenous plant medicine for
              people and animals.
            </p>
            <p>
              Through the School of Alternative Medicine and Technology (SAMTECH) in Nyeri, Kenya, he
              has helped advance the processing, practical application and teaching of African herbal
              knowledge. His work with Kenya Medical Research Institute scientists on medicinal plant
              screening reflects a commitment to bringing traditional knowledge into conversation
              with modern science.
            </p>
            <p>
              His 15-volume body of work on African indigenous knowledge represents a remarkable
              intellectual heritage. But knowledge must do more than survive on the pages of books.
              It must live in our landscapes, inform our research, shape responsible enterprises and
              inspire future generations.
            </p>
          </Reveal>
          <Reveal variant="right" delay={80}>
            <h2 className="mb-8 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-brand-800">The journey so far</h2>
            <Timeline items={keeperTimeline} />
          </Reveal>
        </div>
      </Section>

      {/* Where TereBra enters */}
      <Section tone="forest">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal variant="left">
            <span className="eyebrow text-brand">Our partnership</span>
            <h2 className="mt-3 text-3xl text-white sm:text-4xl">This is where TereBra enters the story.</h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75">
              Together, we seek to carry this living knowledge forward from indigenous forests to
              nurseries, from farms to laboratories, from discovery to responsible nutritional and
              botanical innovation. We seek to preserve the wisdom without losing its roots, advance
              its application without compromising its integrity, and create economic value without
              dispossessing its custodians.
            </p>
          </Reveal>
          <Reveal variant="right" delay={80} className="self-center rounded-card border border-white/10 bg-forest-800 p-8">
            <p className="font-display text-2xl leading-snug text-white">
              Our roots are ancient. Our ambition is forward-looking. Our responsibility is
              intergenerational.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* How we work with knowledge */}
      <Section>
        <SectionHeading
          eyebrow="Consent and benefit-sharing"
          title="How we work with knowledge holders."
          intro="Dr Githae is the source of the knowledge behind our work. He is an elder and originator and does not endorse products. Knowledge is shared with us on his terms, and its value is shared back."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {knowledgeCommitments.map((c, i) => (
            <Reveal key={c.title} delay={i * 70} className="border-t-2 border-brand pt-5">
              <h3 className="text-xl">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">{c.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Indigenous Knowledge Centre */}
      <section id="centre" className="scroll-mt-24 bg-muted py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-12 xl:px-14 2xl:px-20">
          <SectionHeading
            eyebrow="TereBra Indigenous Knowledge Centre · proposed"
            title="A living home for African wisdom."
            intro="Preserving the past. Discovering the future. A place where knowledge keepers, scientists, farmers, students and entrepreneurs come together to preserve, explore and responsibly advance African indigenous wisdom."
          />
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="max-w-2xl space-y-4 text-base leading-relaxed text-body">
            <p>
              Africa holds an extraordinary wealth of knowledge about plants, food, agriculture,
              animals, health and the natural world. Much of this knowledge remains undocumented,
              under-researched or at risk of disappearing.
            </p>
            <p>
              Anchored in Dr Jack Githae’s 56 years of practice and his 15-volume body of knowledge,
              the Centre seeks to connect generations of experience with the possibilities of modern
              science. Our ambition is to ensure this knowledge is not lost, appropriated or
              forgotten, but becomes a source of discovery, dignity, innovation and shared
              prosperity.
            </p>
          </div>
          <Reveal variant="right" delay={80}>
            <Photo photo={sitePhotos.collections} />
          </Reveal>
          </div>
          <dl className="mt-12 grid gap-px overflow-hidden rounded-card bg-line sm:grid-cols-2 lg:grid-cols-3">
            {centreFunctions.map((fn, i) => (
              <Reveal key={fn.name} delay={i * 60} className="bg-surface p-6">
                <dt className="font-display text-xl font-semibold text-ink">{fn.name}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-body">{fn.body}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Research context */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal variant="left">
            <SectionHeading layout="stack" eyebrow="Research context" title="Traditional knowledge, in conversation with science." />
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-body">
              Kenyan researchers, including at the Kenya Medical Research Institute (KEMRI), have long
              studied traditional and herbal medicine, and many rural Kenyans rely on traditional
              medicine. We welcome that research. Mentioning it is context only. It does not mean any
              institution has tested, approved or endorsed TereBra or its products.
            </p>
            <Button to="/contact?type=research" variant="outline" className="mt-7">
              Talk to us about research collaboration
              <IconArrowRight width={18} height={18} className="transition-transform duration-micro ease-soft group-hover:translate-x-1 motion-reduce:transform-none" />
            </Button>
          </Reveal>
          <Reveal variant="right" delay={80} className="self-end">
            <HealthDisclaimer />
          </Reveal>
        </div>
      </Section>
    </>
  )
}
