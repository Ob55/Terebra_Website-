import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ContactForm from '../components/ContactForm.jsx'
import Reveal from '../components/Reveal.jsx'
import { IconPin, IconMail, IconPhone, IconChat } from '../components/icons/Icons.jsx'
import { ADDRESS, EMAIL, PHONE, PHONE_HREF, WHATSAPP_URL } from '../data/site.js'

const contactInfo = [
  { Icon: IconChat, title: 'WhatsApp', note: 'The quickest way to reach us', href: WHATSAPP_URL, external: true },
  { Icon: IconMail, title: EMAIL, note: 'All enquiries', href: `mailto:${EMAIL}` },
  { Icon: IconPhone, title: PHONE, note: 'Monday to Friday, 8am to 5pm EAT', href: PHONE_HREF },
  {
    Icon: IconPin,
    title: ADDRESS.street,
    note: `${ADDRESS.locality} · ${ADDRESS.postal}`,
    href: ADDRESS.mapUrl,
    external: true,
    linkLabel: 'Open in Google Maps',
  },
]

export default function Contact() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Contact us"
        as="h1"
        title="Let’s restore the land together."
        intro="Restoration projects, partnerships, consultancy, products, research or media: choose what your enquiry is about and it reaches the right person. We reply within two working days."
      />

      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <Reveal variant="left" className="rounded-card border border-line bg-surface p-6 shadow-card sm:p-8">
          <ContactForm />
        </Reveal>

        <ul className="flex flex-col gap-6 lg:max-w-md lg:justify-self-end">
          {contactInfo.map(({ Icon, title, note, href, external, linkLabel }, i) => (
            <Reveal as="li" key={title} delay={i * 80} variant="right">
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex items-start gap-3.5"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-badge-bg text-brand-700 transition-transform duration-ui ease-soft group-hover:scale-110 motion-reduce:transform-none">
                  <Icon width={20} height={20} />
                </span>
                <span>
                  <span className="block font-semibold text-ink group-hover:underline">{title}</span>
                  <span className="block text-sm text-body">{note}</span>
                  {linkLabel && <span className="mt-1 block text-sm font-medium text-brand-800">{linkLabel} →</span>}
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  )
}
