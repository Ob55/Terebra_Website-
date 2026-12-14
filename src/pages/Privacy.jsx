import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import Prose from '../components/Prose.jsx'
import { EMAIL, PHONE, PHONE_HREF, WHATSAPP_URL } from '../data/site.js'
import { PRIVACY_UPDATED, PRIVACY_VERSION, privacyIntro, privacySections } from '../data/privacyPolicy.js'

// A list item is a string or { lead, text, list }: a bold lead-in, the rest of
// the sentence, and an optional nested list.
function PolicyList({ items }) {
  return (
    <ul>
      {items.map((item) =>
        typeof item === 'string' ? (
          <li key={item}>{item}</li>
        ) : (
          <li key={item.lead}>
            <strong className="font-semibold text-ink">{item.lead}</strong>
            {item.text}
            {item.list && <PolicyList items={item.list} />}
          </li>
        ),
      )}
    </ul>
  )
}

// The text lives in src/data/privacyPolicy.js, shared with the Word copy for
// the team. It should still be reviewed by a Kenyan data-protection practitioner.
export default function Privacy() {
  return (
    <Section>
      <SectionHeading eyebrow="Privacy policy" as="h1" title="How we handle your personal data." intro={privacyIntro} />

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,44rem)_minmax(0,1fr)] lg:gap-16">
        <Reveal>
          <Prose>
            <p className="text-sm text-body">
              Version {PRIVACY_VERSION} · Last updated: {PRIVACY_UPDATED}
            </p>
            {privacySections.map((section) => (
              <Fragment key={section.heading}>
                <h2>{section.heading}</h2>
                {section.body.map((block, i) =>
                  typeof block === 'string' ? (
                    <p key={i}>{block}</p>
                  ) : (
                    <PolicyList key={i} items={block.list} />
                  ),
                )}
              </Fragment>
            ))}
          </Prose>
        </Reveal>

        <Reveal variant="right" delay={90} className="lg:sticky lg:top-28 lg:self-start lg:justify-self-end">
          <div className="rounded-card border border-line bg-muted p-6">
            <h2 className="text-base font-semibold text-ink">Exercising your rights</h2>
            <p className="mt-3 text-sm leading-relaxed text-body">
              To ask for a copy of your data, to correct it, or to have it deleted, contact us:
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href={`mailto:${EMAIL}`} className="font-medium text-brand-800 underline underline-offset-2">
                  {EMAIL}
                </a>
              </li>
              <li>
                <a href={PHONE_HREF} className="font-medium text-brand-800 underline underline-offset-2">
                  {PHONE}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-brand-800 underline underline-offset-2"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
            <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm">
              <li>
                <Link to="/terms" className="text-brand-800 underline underline-offset-2">
                  Terms of use
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-brand-800 underline underline-offset-2">
                  Contact the team
                </Link>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
