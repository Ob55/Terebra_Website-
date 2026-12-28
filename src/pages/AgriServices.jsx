import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { serviceIcons } from '../components/icons/Icons.jsx'
import { v3Photos } from '../data/v3Photos.js'
import { PHONE, PHONE_HREF, WHATSAPP_URL } from '../data/site.js'

// Layout from Dennis's v3 design. Its performance figures (hectares, yields, crops and years) are left
// out until there is evidence for them (docs/sign-off.md).
const chain = [
  { phase: 'Assess', label: 'Land strategy and tenure', items: ['Site identification', 'Due diligence', 'Soil and water study', 'Tenure advice'] },
  { phase: 'Design', label: 'Restoration and development', items: ['Soil rehabilitation', 'Water harvesting', 'Irrigation design', 'Field layout'] },
  { phase: 'Build', label: 'Production setup', items: ['Crop planning', 'Input sourcing', 'Infrastructure', 'Planting'] },
  { phase: 'Operate', label: 'Farm management', items: ['Crop oversight', 'Workforce planning', 'Monitoring', 'Record keeping'] },
  { phase: 'Harvest', label: 'After the harvest', items: ['Drying and grading', 'Storage', 'Processing', 'Packaging'] },
  { phase: 'Scale', label: 'Outgrowers and markets', items: ['Smallholder networks', 'Extension services', 'Market links', 'Compliance'] },
]

const capabilities = [
  { icon: 'advisory', title: 'Strategy and advice', body: 'Feasibility, market and farm planning for landowners, organisations and funders.' },
  { icon: 'restore', title: 'Land restoration', body: 'Bringing back degraded land with indigenous species and water harvesting.' },
  { icon: 'farming', title: 'Farm management', body: 'Day-to-day farm work, from planting calendars to harvest.' },
  { icon: 'community', title: 'Outgrower programmes', body: 'Working with smallholders on training, inputs and routes to market.' },
]

const clients = [
  { title: 'Investors and funders', body: 'Organisations that want to put money into farming or restoration and need a team on the ground.' },
  { title: 'Development agencies', body: 'Organisations planning agricultural programmes that need local experience.' },
  { title: 'Landowners and companies', body: 'People and companies who want to develop, restore or improve land in Kenya.' },
]

export default function AgriServices() {
  return (
    <div className="v3">
      <section className="agri-hero">
        <div className="agri-hero-bg">
          <img {...v3Photos.harvest} />
          <div className="agri-hero-overlay" />
        </div>
        <div className="agri-hero-content wrap">
          <div className="hero-text">
            <h1>AgriServices</h1>
            <p>Land restoration and farm advice in Kenya, from the first site visit to the harvest and beyond.</p>
            <div className="hero-row">
              <Link to="/consultation" className="btn btn-green">Request a consultation</Link>
              <Link to="/contact" className="btn agri-btn-outline">Talk to our team</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap">
        <Reveal className="text-center">
          <p className="section-label">Our approach</p>
          <h2>The agricultural value chain</h2>
          <p className="section-intro center">Six phases, each building on the one before. Start wherever your land is today.</p>
        </Reveal>
        <ol className="value-chain">
          {chain.map((step) => (
            <li key={step.phase} className="vc-step">
              <div className="vc-phase-badge">{step.phase}</div>
              <div className="vc-arrow" />
              <h3 className="vc-title">{step.label}</h3>
              <ul className="vc-items">{step.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap">
        <Reveal>
          <p className="section-label">What we do</p>
          <h2>Core capabilities</h2>
        </Reveal>
        <div className="agri-capabilities">
          {capabilities.map((c, i) => {
            const Icon = serviceIcons[c.icon]
            return (
              <Reveal key={c.title} delay={i * 80}>
                <div className="cap-card">
                  <div className="cap-icon"><Icon width={30} height={30} aria-hidden="true" /></div>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="wrap">
        <Reveal className="agri-split">
          <div className="agri-split-img">
            <img {...v3Photos.crates} loading="lazy" />
          </div>
          <div className="agri-split-body">
            <p className="section-label">Land restoration</p>
            <h2>From degraded land to productive enterprise</h2>
            <p>We plant and propagate African indigenous trees and shrubs, rebuild soil and protect water, so that land can support people and nature again.</p>
            <Link to="/land-restoration" className="btn btn-forest" style={{ marginTop: 24 }}>Learn about land restoration</Link>
          </div>
        </Reveal>
      </section>

      <section className="wrap">
        <Reveal className="text-center">
          <p className="section-label">Who it is for</p>
          <h2>Built around your land</h2>
        </Reveal>
        <div className="grid g3" style={{ marginTop: 40 }}>
          {clients.map((c, i) => (
            <Reveal key={c.title} delay={i * 100}>
              <div className="card client-card">
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="agri-cta-section">
        <div className="wrap">
          <Reveal className="agri-cta">
            <div className="agri-cta-body">
              <h2>Start a conversation about your land</h2>
              <p>Tell us about your land and what you want it to do. We reply within two working days.</p>
              <div className="hero-row">
                <Link to="/consultation" className="btn btn-green">Book a consultation</Link>
                <Link to="/consultancy" className="btn btn-outline">See consultancy services</Link>
              </div>
            </div>
            <div className="agri-cta-side">
              <div className="agri-cta-card" style={{ marginBottom: 16 }}>
                <h3>What to expect</h3>
                <ul>
                  <li>A first conversation about your land</li>
                  <li>A site visit</li>
                  <li>A written recommendation</li>
                  <li>No obligation</li>
                </ul>
              </div>
              <div className="agri-cta-card">
                <h3>Prefer to talk now?</h3>
                <p>Call us on <a href={PHONE_HREF} className="text-link">{PHONE}</a> or message us on <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-link">WhatsApp</a>.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
