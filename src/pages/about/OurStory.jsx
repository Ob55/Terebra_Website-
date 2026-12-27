import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import ScrollReveal from '../../components/ScrollReveal'
import { pillars } from '../../data/pillars'
import './OurStory.css'

export default function OurStory() {
  return (
    <>
      <SEO title="About Us" path="/about" description="TereBra is a wellness enterprise rooted in 40 years of land restoration, indigenous knowledge and regenerative agriculture in Kenya." />

      {/* Hero */}
      <section className="wrap">
        <ScrollReveal>
          <p className="section-label">About TereBra</p>
          <h1>Quantum wellness from nature to soul.</h1>
          <p className="section-intro">TereBra began as an agricultural services company in Kenya. Over four decades, we learned a deeper truth: human health, food quality and ecosystem health are inseparable. That insight transformed us into a wellness enterprise with five doors.</p>
        </ScrollReveal>
      </section>

      {/* Origin */}
      <section className="wrap">
        <ScrollReveal>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'start' }}>
            <div>
              <h2>Our origin</h2>
              <p style={{ marginTop: '16px' }}>For more than 40 years, TereBra has worked across Kenya's diverse agricultural landscapes, from the highlands of Murang'a and Nandi to the semi-arid reaches of Makueni. We began with land strategy and farm management, helping institutional investors develop and operate agricultural assets.</p>
              <p style={{ marginTop: '16px' }}>Along the way, we witnessed the profound connection between soil health, plant nutrition, human wellness and community resilience. This led us to embrace a 360° approach that now spans seven pillars of care.</p>
            </div>
            <div>
              <img src="/photos/species-800.webp" alt="Agrivoltaics: crops growing beneath solar panels on a TereBra site" style={{ borderRadius: 'var(--radius)', width: '100%' }} loading="lazy" />
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Mission & Vision */}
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

      {/* Values */}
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

      {/* 360° Approach */}
      <section className="wrap">
        <ScrollReveal>
          <p className="section-label text-center">360° Approach</p>
          <h2 className="text-center">Seven pillars, one circle of care</h2>
          <p className="section-intro center">Every pillar strengthens the others. Restored land grows nutritious food. Nutritious food fuels wellness. Wellness inspires learning. Learning empowers communities to restore more land.</p>
        </ScrollReveal>
      </section>

      {/* McKinsey-style Circle of Care framework */}
      <section className="wrap">
        <ScrollReveal>
          <div className="pillars-framework">
            <div className="pillars-circle">
              <div className="pillars-hub">
                <span className="pillars-hub-label">360°</span>
                <span className="pillars-hub-sub">Wellness</span>
              </div>
              <svg className="pillars-ring" viewBox="0 0 400 400" fill="none">
                <circle cx="200" cy="200" r="155" stroke="var(--green)" strokeWidth="1.5" strokeDasharray="6 8" opacity="0.3" />
              </svg>
              {pillars.map((pillar, i) => {
                const angle = (i * 360 / 7) - 90
                const rad = angle * Math.PI / 180
                const x = 50 + 38 * Math.cos(rad)
                const y = 50 + 38 * Math.sin(rad)
                return (
                  <div key={pillar.key} className="pillar-node" style={{ left: `${x}%`, top: `${y}%`, '--pillar-color': pillar.color }}>
                    <div className="pillar-node-dot" />
                    <div className="pillar-node-label">
                      <strong>{pillar.name}</strong>
                      <span>{pillar.tagline}</span>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="pillars-detail-grid">
              {pillars.map((pillar) => (
                <div key={pillar.key} className="pillar-detail-card" style={{ '--pillar-color': pillar.color }}>
                  <div className="pillar-detail-accent" />
                  <div className="pillar-detail-num">{String(pillars.indexOf(pillar) + 1).padStart(2, '0')}</div>
                  <h3 className="pillar-detail-name">{pillar.name}</h3>
                  <p className="pillar-detail-tagline">{pillar.tagline}</p>
                  <p className="pillar-detail-desc">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Closing band */}
      <section className="wrap">
        <ScrollReveal>
          <div className="dark-band text-center">
            <h2>The cycle never ends</h2>
            <p style={{ maxWidth: '560px', margin: '16px auto 24px', fontSize: '1.05rem' }}>Each pillar feeds the next. Every tea sold funds land restoration. Every course trains a future steward. Every retreat deepens the connection between people and planet.</p>
            <Link to="/explore/agriservices" className="btn btn-green">Explore our doors</Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  )
}
