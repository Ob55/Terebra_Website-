import ConsultationForm from '../components/ConsultationForm.jsx'
import Reveal from '../components/Reveal.jsx'
import { consultationFaqs } from '../data/faqs.js'

const steps = [
  { title: 'Talk', body: 'A conversation about your land or enterprise and what you hope it will do.' },
  { title: 'Visit', body: 'We walk the site and look at soil, water, rainfall and what already grows there.' },
  { title: 'Recommend', body: 'A written plan with species, steps and what it takes to deliver.' },
]

export default function Consultation() {
  return (
    <div className="v3">
      <section className="wrap page-top">
        <p className="section-label">Services</p>
        <h1>Book a consultation</h1>
        <p className="section-intro" style={{ margin: '20px 0 0' }}>Tell us about your project and our team will get back to you within two working days.</p>
      </section>

      <section className="wrap" id="book" style={{ scrollMarginTop: 80 }}>
        <div className="form-split">
          <div className="card"><ConsultationForm /></div>
          <div className="agri-cta-card">
            <h2 className="card-title">What to expect</h2>
            <ul>
              <li>No obligation to proceed</li>
              <li>Indigenous species matched to your site</li>
              <li>A written recommendation after we meet</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap">
        <Reveal className="dark-band">
          <h2>Three steps from a question to a plan</h2>
          <div className="grid g3" style={{ marginTop: 32 }}>
            {steps.map((s, i) => (
              <div key={s.title}><p className="section-label">0{i + 1}</p><h3>{s.title}</h3><p style={{ marginTop: 8 }}>{s.body}</p></div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="wrap">
        <Reveal><h2>Good questions, answered</h2></Reveal>
        <div className="grid g2" style={{ marginTop: 24 }}>
          {consultationFaqs.map((f) => (
            <div key={f.q} className="card"><h3 className="card-title">{f.q}</h3><p className="card-text">{f.a}</p></div>
          ))}
        </div>
      </section>
    </div>
  )
}
