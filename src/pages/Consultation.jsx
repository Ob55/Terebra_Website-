import { Link } from 'react-router-dom'
import Container from '../components/Container.jsx'
import Button from '../components/Button.jsx'
import Navbar from '../components/Navbar.jsx'
import ConsultationForm from '../components/ConsultationForm.jsx'
import HeroSlideshow from '../components/HeroSlideshow.jsx'
import WhatsAppButton from '../components/WhatsAppButton.jsx'
import Reveal from '../components/Reveal.jsx'
import useSlideshow from '../hooks/useSlideshow.js'
import { heroImages } from '../data/heroImages.js'
import { IconCheck } from '../components/icons/Icons.jsx'
import { consultationFaqs } from '../data/faqs.js'
import { LEGAL_NAME } from '../data/site.js'

// Conversion page — shared nav, a short footer, one goal: book a consultation.

const promises = ['No obligation to proceed', 'Indigenous species matched to your site', 'A written recommendation after we meet']

const steps = [
  { n: '01', title: 'Talk', body: 'A conversation about your land or enterprise and what you hope it will do.' },
  { n: '02', title: 'Visit', body: 'We walk the site and look at soil, water, rainfall and what already grows there.' },
  { n: '03', title: 'Recommend', body: 'A written plan with species, steps and what it takes to deliver.' },
]

function Hero() {
  const { index, goTo } = useSlideshow(heroImages.length)
  return (
    <section className="relative isolate overflow-hidden bg-forest">
      <HeroSlideshow index={index} />
      <div className="absolute inset-0 bg-gradient-to-r from-forest/95 from-5% via-forest/85 via-50% to-forest/25" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-forest/30" aria-hidden="true" />
      <Container className="relative flex min-h-[520px] flex-col justify-end py-16 sm:py-20 lg:min-h-[600px] lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,40rem)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <span className="beat eyebrow text-brand" style={{ '--reveal-delay': '40ms' }}>
              TereBra AgriServices
            </span>
            <h1 className="beat mt-4 text-4xl leading-[1.06] text-white sm:text-5xl" style={{ '--reveal-delay': '100ms' }}>
              Book a consultation.
            </h1>
            <p
              className="beat mt-6 max-w-xl text-base leading-relaxed text-white [text-shadow:0_1px_14px_rgb(23_46_32/0.6)] sm:text-lg"
              style={{ '--reveal-delay': '200ms' }}
            >
              Restore degraded land, move towards regenerative farming, set up a nursery or
              strengthen an agribusiness. Tell us about it and we will help you plan the next step.
            </p>
            <div className="beat mt-9" style={{ '--reveal-delay': '300ms' }}>
              <Button href="#book" size="lg">
                Book a consultation
              </Button>
            </div>
          </div>
          <div className="beat lg:justify-self-end" style={{ '--reveal-delay': '400ms' }}>
            <ul className="flex flex-col gap-3 rounded-card border border-white/15 bg-forest/80 p-5 text-sm text-white/85 shadow-pop backdrop-blur-md">
              {promises.map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <IconCheck width={16} height={16} className="mt-0.5 shrink-0 text-brand" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex gap-2 lg:justify-end">
              {heroImages.map((image, i) => (
                <button
                  key={image.slug}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show photograph ${i + 1} of ${heroImages.length}`}
                  aria-current={i === index}
                  className={`h-1.5 rounded-full transition-all duration-ui ease-soft ${i === index ? 'w-8 bg-brand' : 'w-4 bg-white/40 hover:bg-white/70'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default function Consultation() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-surface">
      <Navbar />

      <main>
        <Hero />

        <section className="bg-forest py-16 text-white sm:py-20">
          <Container>
            <Reveal as="h2" className="max-w-2xl text-3xl leading-[1.12] text-white sm:text-4xl">
              Three steps from a question to a plan.
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {steps.map((step, i) => (
                <Reveal key={step.n} delay={i * 110} className="rounded-card border border-white/10 bg-forest-800 p-6">
                  <span className="font-display text-sm italic text-gold-light">{step.n}</span>
                  <h3 className="mt-3 text-xl text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{step.body}</p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        <section className="py-16 sm:py-20">
          <Container>
            <Reveal>
              <span className="eyebrow">Before you book</span>
              <h2 className="mt-3 text-3xl leading-[1.12] sm:text-4xl">Good questions, answered.</h2>
            </Reveal>
            <div className="mt-10 grid gap-x-16 gap-y-8 md:grid-cols-2">
              {consultationFaqs.map((f, i) => (
                <Reveal key={f.q} delay={(i % 2) * 90}>
                  <h3 className="flex items-start gap-2 font-sans text-base font-semibold text-ink">
                    <IconCheck width={18} height={18} className="mt-0.5 shrink-0 text-brand-700" />
                    {f.q}
                  </h3>
                  <p className="mt-2 pl-6 text-sm leading-relaxed text-body">{f.a}</p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        <section id="book" className="scroll-mt-24 bg-muted py-16 sm:py-20">
          <Container>
            <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-24">
              <Reveal variant="left">
                <h2 className="text-3xl leading-[1.12] sm:text-4xl">Tell us about your land. We will help you plan what comes next.</h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-body">
                  A short form to start. We reply within two working days to arrange a time.
                </p>
              </Reveal>
              <Reveal variant="right" delay={90} className="rounded-card border border-line bg-surface p-6 shadow-card sm:p-8 lg:max-w-xl lg:justify-self-end">
                <ConsultationForm />
              </Reveal>
            </div>
          </Container>
        </section>
      </main>

      <footer className="bg-forest py-8 text-white/60">
        <Container className="flex flex-col items-start gap-3 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {LEGAL_NAME}.</p>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Legal">
            <Link to="/privacy" className="transition-colors duration-micro hover:text-white">Privacy policy</Link>
            <Link to="/terms" className="transition-colors duration-micro hover:text-white">Terms of use</Link>
            <Link to="/credits" className="transition-colors duration-micro hover:text-white">Credits</Link>
            <Link to="/" className="transition-colors duration-micro hover:text-white">Back to main site</Link>
          </nav>
        </Container>
      </footer>
      <WhatsAppButton />
    </div>
  )
}
