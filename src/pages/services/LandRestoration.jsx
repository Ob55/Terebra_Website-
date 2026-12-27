import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import ScrollReveal from '../../components/ScrollReveal'

export default function LandRestoration() {
  return (
    <>
      <SEO title="Land Restoration" path="/services/land-restoration" description="Transform degraded landscapes into productive, biodiverse ecosystems with TereBra's restoration services." />

      <section className="wrap">
        <ScrollReveal>
          <p className="section-label">Services</p>
          <h1>Land Restoration</h1>
          <p className="section-intro">Degraded landscapes can be brought back to productive, biodiverse health. Our restoration programmes combine soil science, water harvesting, indigenous re-vegetation and long-term monitoring.</p>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center' }}>
            <div>
              <img src="/photos/degraded-800.webp" alt="Degraded land before restoration" loading="lazy" style={{ borderRadius: 'var(--radius)', width: '100%' }} />
              <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--grey)', marginTop: '8px' }}>Before: degraded landscape</p>
            </div>
            <div>
              <img src="/photos/restored-800.webp" alt="Restored land" loading="lazy" style={{ borderRadius: 'var(--radius)', width: '100%' }} />
              <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--grey)', marginTop: '8px' }}>After: restored ecosystem</p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <h2>Our approach</h2>
          <div className="grid g3" style={{ marginTop: '24px' }}>
            {[
              { title: 'Assessment', text: 'Comprehensive soil, water and biodiversity baseline mapping to understand the landscape.' },
              { title: 'Design', text: 'Restoration plans combining contour management, water harvesting and species selection.' },
              { title: 'Implementation', text: 'Indigenous re-vegetation, erosion control and soil rehabilitation using proven techniques.' },
              { title: 'Monitoring', text: 'Long-term ecosystem health tracking with remote sensing and ground-truthing.' },
              { title: 'Community', text: 'Local employment, skills transfer and benefit-sharing through every restoration programme.' },
              { title: 'Carbon', text: 'Restoration activities can generate verified carbon credits for landowners.' },
            ].map((step) => (
              <div key={step.title} className="card">
                <h4 style={{ color: 'var(--green)', marginBottom: '8px' }}>{step.title}</h4>
                <p style={{ color: 'var(--grey)', fontSize: '0.9rem' }}>{step.text}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap text-center">
        <ScrollReveal>
          <Link to="/services/book" className="btn btn-green">Book a consultation</Link>
        </ScrollReveal>
      </section>
    </>
  )
}
