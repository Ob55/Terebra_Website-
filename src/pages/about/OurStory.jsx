import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import ScrollReveal from '../../components/ScrollReveal'

export default function OurStory() {
  return (
    <>
      <SEO title="Our Story" path="/about" description="TereBra is a wellness enterprise rooted in 40 years of land restoration, indigenous knowledge and regenerative agriculture in Kenya." />

      <section className="wrap">
        <ScrollReveal>
          <p className="section-label">Our Story</p>
          <h1>Wellness starts with the land.</h1>
          <p className="section-intro">TereBra began as an agricultural services company in Kenya. Over four decades, we learned a deeper truth: human health, food quality and ecosystem health are inseparable. That insight transformed us into a wellness enterprise with five doors.</p>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'start' }}>
            <div>
              <h2>Our origin</h2>
              <p style={{ marginTop: '16px' }}>For more than 40 years, TereBra has worked across Kenya's diverse agricultural landscapes, from the highlands of Murang'a and Nandi to the semi-arid reaches of Makueni. We began with land strategy and farm management, helping institutional investors develop and operate agricultural assets.</p>
              <p style={{ marginTop: '16px' }}>Along the way, we witnessed the profound connection between soil health, plant nutrition, human wellness and community resilience. This led us to embrace a 360° approach that now spans seven pillars of care.</p>
            </div>
            <div>
              <img src="/photos/home-forest-800.webp" alt="TereBra forest restoration site" style={{ borderRadius: 'var(--radius)', width: '100%' }} loading="lazy" />
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <div className="dark-band text-center">
            <h2>Mission</h2>
            <p style={{ maxWidth: '640px', margin: '16px auto 40px', fontSize: '1.1rem' }}>To restore land, nourish people and empower communities through integrated wellness that reconnects humanity with nature.</p>
            <h2>Vision</h2>
            <p style={{ maxWidth: '640px', margin: '16px auto 0', fontSize: '1.1rem' }}>A world where human health and ecological health are pursued as one.</p>
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <h2 className="text-center">Our values</h2>
          <div className="grid g3" style={{ marginTop: '32px' }}>
            {[
              { title: 'Regeneration', text: 'We leave every landscape healthier than we found it.' },
              { title: 'Indigenous wisdom', text: 'Centuries of traditional knowledge guide our botanical and agricultural science.' },
              { title: 'Integrity', text: 'Full traceability, honest claims and no shortcuts.' },
              { title: 'Community', text: 'Every programme creates economic opportunity for local people.' },
              { title: 'Integration', text: 'Health is holistic. Our five doors and seven pillars work as one.' },
              { title: 'Stewardship', text: 'We manage assets with the discipline of institutional investors and the care of custodians.' },
            ].map((v) => (
              <div key={v.title} className="card">
                <h4 style={{ color: 'var(--green)', marginBottom: '8px' }}>{v.title}</h4>
                <p style={{ color: 'var(--grey)', fontSize: '0.9rem' }}>{v.text}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap text-center">
        <ScrollReveal>
          <h2>Explore further</h2>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '24px', flexWrap: 'wrap' }}>
            <Link to="/about/360" className="btn btn-green">360° Approach</Link>
            <Link to="/about/knowledge-keepers" className="btn btn-outline">Knowledge Keepers</Link>
            <Link to="/about/brands" className="btn btn-outline">Our Brands</Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  )
}
