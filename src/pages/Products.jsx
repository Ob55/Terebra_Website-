import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Eyebrow from '../components/Eyebrow.jsx'
import Button from '../components/Button.jsx'
import Reveal from '../components/Reveal.jsx'
import { IconArrowRight } from '../components/icons/Icons.jsx'

// Abstract, blurred artwork standing in for product photography until the
// product lines launch. Shapes and palettes come from the client's renders.
const CashewArt = () => (
  <svg viewBox="0 0 400 300" aria-hidden="true">
    <rect width="400" height="300" fill="#6b4a2b" />
    <circle cx="90" cy="220" r="120" fill="#a8743f" />
    <circle cx="320" cy="80" r="110" fill="#c99a5b" />
    <g fill="#ecd3a2">
      <path d="M120 120c30-30 80-20 85 15 5 30-30 45-50 30-15-10-5-30 10-25" />
      <path d="M230 170c30-30 80-20 85 15 5 30-30 45-50 30-15-10-5-30 10-25" />
      <path d="M160 200c30-30 80-20 85 15 5 30-30 45-50 30-15-10-5-30 10-25" />
      <path d="M260 70c30-30 80-20 85 15 5 30-30 45-50 30-15-10-5-30 10-25" />
    </g>
    <circle cx="60" cy="60" r="40" fill="#94d769" opacity=".55" />
  </svg>
)

const FlourArt = () => (
  <svg viewBox="0 0 400 300" aria-hidden="true">
    <rect width="400" height="300" fill="#b89a6a" />
    <ellipse cx="200" cy="230" rx="190" ry="90" fill="#efe4cc" />
    <ellipse cx="130" cy="200" rx="90" ry="55" fill="#d9b98a" />
    <ellipse cx="290" cy="210" rx="80" ry="50" fill="#8a5a3c" />
    <g fill="#e8c26b">
      <circle cx="70" cy="80" r="16" />
      <circle cx="100" cy="60" r="14" />
      <circle cx="90" cy="100" r="15" />
      <circle cx="320" cy="60" r="16" />
      <circle cx="345" cy="90" r="14" />
    </g>
    <circle cx="200" cy="40" r="60" fill="#94d769" opacity=".45" />
  </svg>
)

const HerbalArt = () => (
  <svg viewBox="0 0 400 300" aria-hidden="true">
    <rect width="400" height="300" fill="#1f4a2c" />
    <circle cx="200" cy="190" r="100" fill="#c86b2e" />
    <circle cx="200" cy="190" r="70" fill="#e39b4a" />
    <g fill="#94d769">
      <ellipse cx="80" cy="80" rx="60" ry="22" transform="rotate(-30 80 80)" />
      <ellipse cx="330" cy="90" rx="60" ry="22" transform="rotate(25 330 90)" />
      <ellipse cx="320" cy="250" rx="55" ry="20" transform="rotate(-15 320 250)" />
      <ellipse cx="70" cy="240" rx="55" ry="20" transform="rotate(20 70 240)" />
    </g>
    <circle cx="150" cy="60" r="30" fill="#a8213b" opacity=".7" />
  </svg>
)

const products = [
  {
    title: 'Kenyan Cashew',
    body: 'Cashew from Kenyan growers, processed close to where it is farmed so more of the value stays local.',
    Art: CashewArt,
  },
  {
    title: 'Dryland Grain Flours',
    body: 'Custom flour blends from sorghum, millet and other dryland crops grown by the farmers we work with, including gluten-free options.',
    Art: FlourArt,
  },
  {
    title: 'Herbal Infusions',
    body: 'Blends of Kenyan herbs and botanicals, sourced from local growers and prepared to consistent quality standards.',
    Art: HerbalArt,
  },
]

function ProductCard({ title, body, Art }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface transition-all duration-ui ease-soft hover:-translate-y-1 hover:border-brand/50 hover:shadow-lift motion-reduce:transform-none">
      <div className="relative aspect-[4/3] overflow-hidden bg-forest-800">
        <div className="absolute -inset-[8%] scale-[1.04] blur-[14px] saturate-[1.1] [&>svg]:h-full [&>svg]:w-full">
          <Art />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-forest/0 from-40% to-forest/55" />
        <span className="absolute left-4 top-4 z-10 rounded-full bg-forest/80 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-brand backdrop-blur-sm">
          Coming soon
        </span>
      </div>
      <div className="flex flex-col gap-2 p-6">
        <h3 className="text-lg text-ink">{title}</h3>
        <p className="text-sm leading-relaxed text-body">{body}</p>
      </div>
    </article>
  )
}

export default function Products() {
  return (
    <>
      <Section>
        <SectionHeading
          eyebrow="Products"
          as="h1"
          title="From Kenyan land to Kenyan tables."
          intro="Terebra’s land and farm services are building towards products that are grown, processed and packed in Kenya. Our first product lines are in development with local processing partners and the farmers we work with."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <Reveal key={product.title} delay={(i % 3) * 80}>
              <ProductCard {...product} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal variant="left" className="max-w-2xl">
            <h2 className="text-3xl leading-[1.12] text-ink sm:text-4xl">
              Our flagship products are coming soon.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-body">
              We are developing each product line with local processing partners and testing it with
              customers before launch. We will improve and expand the range as we learn what works.
            </p>
          </Reveal>

          <Reveal variant="right" delay={80} className="rounded-card bg-forest p-8 text-white sm:p-10">
            <Eyebrow className="text-brand">Building in the open</Eyebrow>
            <h3 className="mt-3 text-2xl text-white">Follow the journey</h3>
            <p className="mt-3 text-base leading-relaxed text-white/70">
              We will share our project journeys publicly, from the farm to the processing line, so
              our community understands what we are producing, how we produce it and who we produce
              it with.
            </p>
            <Button to="/contact" size="lg" className="mt-7">
              Get updates
              <IconArrowRight
                width={18}
                height={18}
                className="transition-transform duration-micro ease-soft group-hover:translate-x-1 motion-reduce:transform-none"
              />
            </Button>
          </Reveal>
        </div>
      </Section>
    </>
  )
}
