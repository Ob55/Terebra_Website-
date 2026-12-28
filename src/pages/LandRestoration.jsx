import { Link } from 'react-router-dom'
import ContactForm from '../components/ContactForm.jsx'
import KenyaMap from '../components/KenyaMap.jsx'
import Photo from '../components/Photo.jsx'
import Reveal from '../components/Reveal.jsx'
import { locations, locationStatusLabels } from '../data/locations.js'
import { sitePhotos } from '../data/sitePhotos.js'

// Layout from Dennis's v3 design. Its "before" picture was an illustration of a farm drone and its carbon
// credit claim is unconfirmed, so our captioned photographs and our nurseries are shown instead.
const approach = [
  { title: 'Assessment', body: 'We study the soil, the water and what already grows, to understand the land first.' },
  { title: 'Design', body: 'A plan that brings together water harvesting, soil care and the right species.' },
  { title: 'Planting', body: 'African indigenous trees and shrubs, chosen for the site’s soil, rainfall and purpose.' },
  { title: 'Monitoring', body: 'We go back to see what has taken root and what needs more care.' },
  { title: 'Community', body: 'We work with landowners, NGOs, conservancies, county governments and CSR teams.' },
  { title: 'Nurseries', body: 'We propagate native and medicinal species, so the right plants are ready when the rains come.' },
]

export default function LandRestoration() {
  return (
    <div className="v3">
      <section className="wrap page-top">
        <p className="section-label">Services</p>
        <h1>Land restoration</h1>
        <p className="section-intro" style={{ margin: '20px 0 28px' }}>Degraded land can be brought back to health. We plant indigenous species, restore soil fertility, protect water and rebuild the natural systems that sustain life.</p>
        <a href="#enquire" className="btn btn-green">Start a restoration project</a>
      </section>

      <section className="wrap">
        <Reveal className="grid g2">
          <Photo photo={sitePhotos.degraded} />
          <Photo photo={sitePhotos.restored} />
        </Reveal>
        <p className="photo-note">These photographs come from two different places and show what restoration addresses. They are not TereBra sites.</p>
      </section>

      <section className="wrap">
        <Reveal><h2>Our approach</h2></Reveal>
        <div className="grid g3" style={{ marginTop: 24 }}>
          {approach.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 60}>
              <div className="card"><h3 className="card-title">{s.title}</h3><p className="card-text">{s.body}</p></div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap">
        <Reveal className="bot-intro">
          <div>
            <p className="section-label">Our nurseries</p>
            <h2>The indigenous species we propagate</h2>
            <p style={{ margin: '16px 0 24px' }}>Each species is chosen for its role in restoration, whether that is rebuilding soil, holding water, shading young plants or supporting bees and wildlife.</p>
            <Link to="/contact?type=restoration" className="btn btn-outline">Ask about seedlings</Link>
          </div>
          <Photo photo={sitePhotos.species} />
        </Reveal>
      </section>

      <section className="wrap">
        <Reveal>
          <p className="section-label">Where we work</p>
          <h2>On the ground across Kenya</h2>
        </Reveal>
        <div className="sites-split" style={{ marginTop: 32 }}>
          <Reveal><KenyaMap className="aspect-square w-full" /></Reveal>
          <ul className="site-list">
            {locations.map((loc) => (
              <li key={loc.name} className="card">
                <span className={`tag ${loc.status === 'in-service' ? 'tag-green' : 'tag-gold'}`}>{locationStatusLabels[loc.status]}</span>
                <h3 className="card-title" style={{ marginTop: 12 }}>{loc.name}</h3>
                <p className="card-text">{loc.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="agri-cta-section" id="enquire" style={{ scrollMarginTop: 80 }}>
        <div className="wrap agri-cta">
          <div className="agri-cta-body">
            <h2>Have land that needs healing?</h2>
            <p>Tell us where it is and what you hope for. We reply within two working days, and most projects begin with a site visit.</p>
          </div>
          <div className="card">
            <ContactForm type="restoration" submitLabel="Send restoration enquiry" messageLabel="About the land" messagePlaceholder="Where it is, roughly how large, and what grows there now" />
          </div>
        </div>
      </section>
    </div>
  )
}
