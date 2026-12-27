import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import ScrollReveal from '../../components/ScrollReveal'
import { consultancyAreas } from '../../data/services'

export default function Consultancy() {
  return (
    <>
      <SEO title="Consultancy" path="/services/consultancy" description="Expert agricultural and wellness consultancy spanning regenerative agriculture, land restoration, herbal product development and more." />

      <section className="wrap">
        <ScrollReveal>
          <p className="section-label">Services</p>
          <h1>Consultancy</h1>
          <p className="section-intro">40 years of field knowledge, available to your project. Our consultancy practice covers the full spectrum of regenerative agriculture, land management and wellness enterprise development.</p>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <h2>Areas of expertise</h2>
          <div className="grid g2" style={{ marginTop: '24px' }}>
            {consultancyAreas.map((area) => (
              <div key={area} className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '24px' }}>
                <span style={{ color: 'var(--green)', fontSize: '1.2rem' }}>&#10003;</span>
                <span style={{ fontWeight: 500 }}>{area}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap text-center">
        <ScrollReveal>
          <h2>Let us talk about your project</h2>
          <p className="section-intro center">Every engagement starts with a conversation. Tell us what you are working on and we will outline how we can help.</p>
          <Link to="/services/book" className="btn btn-green">Book a consultation</Link>
        </ScrollReveal>
      </section>
    </>
  )
}
