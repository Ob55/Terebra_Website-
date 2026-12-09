import { Link } from 'react-router-dom'
import Container from './Container.jsx'
import Logo from './Logo.jsx'
import Reveal from './Reveal.jsx'
import { footerCompanyLinks, footerBrandLinks, footerContactLinks, footerLegalLinks } from '../data/nav.js'
import { ADDRESS, EMAIL, LEGAL_NAME, PHONE, PHONE_HREF, TAGLINE, WHATSAPP_URL } from '../data/site.js'

const linkClass =
  'inline-block text-sm text-white/70 transition-all duration-micro ease-soft hover:translate-x-1 hover:text-white motion-reduce:transform-none'

function LinkColumn({ title, items, delay }) {
  return (
    <Reveal delay={delay}>
      <h2 className="font-sans text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item.label}>
            <Link to={item.to} className={linkClass}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

export default function Footer() {
  const year = 2026 // static build
  return (
    <footer className="bg-forest text-white">
      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <Reveal className="max-w-sm sm:col-span-2 lg:col-span-1">
            <Logo tone="light" imgClassName="h-10 w-auto" />
            <p className="mt-5 font-display text-xl text-white">{TAGLINE}</p>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Restoring African land with its own indigenous trees and shrubs, and carrying the
              wisdom of those plants into everyday life.
            </p>
          </Reveal>

          <LinkColumn title="TereBra" items={footerCompanyLinks} delay={60} />
          <LinkColumn title="What we do" items={footerBrandLinks} delay={120} />

          <Reveal delay={180}>
            <h2 className="font-sans text-sm font-semibold text-white">Get in touch</h2>
            <ul className="mt-4 space-y-2.5">
              {footerContactLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className={linkClass}>
                  {EMAIL}
                </a>
              </li>
              <li>
                <a href={PHONE_HREF} className={linkClass}>
                  {PHONE}
                </a>
              </li>
            </ul>
            <address className="mt-5 text-sm not-italic leading-relaxed text-white/55">
              {ADDRESS.street}
              <br />
              {ADDRESS.locality}
              <br />
              {ADDRESS.postal}
            </address>
          </Reveal>
        </div>

        <p className="mt-12 font-display text-lg italic text-gold">
          For the land. For life. For generations.
        </p>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {LEGAL_NAME}. All rights reserved.
          </p>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Legal">
            {footerLegalLinks.map((item) => (
              <Link key={item.label} to={item.to} className="transition-colors duration-micro hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  )
}
