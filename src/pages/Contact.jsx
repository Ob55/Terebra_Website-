import ContactForm from '../components/ContactForm.jsx'
import Reveal from '../components/Reveal.jsx'
import { ADDRESS, EMAIL, PHONE, PHONE_HREF, WHATSAPP_URL } from '../data/site.js'

const details = [
  { title: 'WhatsApp', text: 'Chat with us', href: WHATSAPP_URL, external: true },
  { title: 'Email', text: EMAIL, href: `mailto:${EMAIL}` },
  { title: 'Phone', text: PHONE, href: PHONE_HREF, note: 'Monday to Friday, 8am to 5pm EAT' },
  { title: 'Location', text: `${ADDRESS.street}, ${ADDRESS.locality}`, href: ADDRESS.mapUrl, external: true, note: ADDRESS.postal },
]

export default function Contact() {
  return (
    <div className="v3">
      <section className="wrap page-top">
        <h1>Contact us</h1>
        <p className="section-intro" style={{ margin: '20px 0 0' }}>Have a question, a project idea or want to partner with us? We would love to hear from you. We reply within two working days.</p>
      </section>

      <section className="wrap">
        <div className="form-split">
          <Reveal className="card"><ContactForm /></Reveal>
          <Reveal className="card" delay={80}>
            <h2 className="card-title">Get in touch</h2>
            <dl className="contact-list">
              {details.map((d) => (
                <div key={d.title}>
                  <dt>{d.title}</dt>
                  <dd>
                    <a href={d.href} className="text-link" {...(d.external && { target: '_blank', rel: 'noopener noreferrer' })}>{d.text}</a>
                    {d.note && <span>{d.note}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
