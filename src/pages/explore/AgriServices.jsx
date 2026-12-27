import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import ScrollReveal from '../../components/ScrollReveal'
import { services } from '../../data/services'

export default function AgriServices() {
  return (
    <>
      <SEO title="AgriServices" path="/explore/agriservices" description="Institutional-grade land restoration, farm advisory and sustainable agriculture services across Kenya." />

      <section className="wrap">
        <ScrollReveal>
          <span className="tag tag-green">Door 1</span>
          <h1 style={{ marginTop: '12px' }}>AgriServices</h1>
          <p className="section-intro">Institutional-grade agriculture, delivered in Kenya. From land strategy and soil restoration to farm management and post-harvest logistics, we bring 40 years of expertise to every engagement.</p>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <h2>What we do</h2>
          <div className="grid g2" style={{ marginTop: '24px' }}>
            {services.map((svc, i) => (
              <div key={svc.key} className="card" style={{ borderLeft: '4px solid var(--green)' }}>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', color: 'var(--green)', opacity: 0.4 }}>0{i + 1}</span>
                <h3 style={{ margin: '8px 0' }}>{svc.title}</h3>
                <p style={{ color: 'var(--grey)', fontSize: '0.9rem' }}>{svc.description}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <div className="dark-band">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '32px', textAlign: 'center' }}>
              {[
                { num: '40+', label: 'years experience' },
                { num: '3', label: 'active sites' },
                { num: '5', label: 'regions' },
                { num: '1', label: 'integrated approach' },
              ].map((s) => (
                <div key={s.label}>
                  <strong style={{ display: 'block', fontFamily: 'var(--font-heading)', fontSize: '2.2rem', color: 'var(--green)' }}>{s.num}</strong>
                  <span style={{ fontSize: '0.85rem', opacity: 0.8 }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap text-center">
        <ScrollReveal>
          <h2>Ready to transform your land?</h2>
          <p className="section-intro center">Talk to our team about your agricultural or land restoration project.</p>
          <Link to="/services/book" className="btn btn-green">Book a consultation</Link>
        </ScrollReveal>
      </section>
    </>
  )
}
