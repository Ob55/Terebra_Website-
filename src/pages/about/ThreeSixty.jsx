import SEO from '../../components/SEO'
import ScrollReveal from '../../components/ScrollReveal'
import { pillars } from '../../data/pillars'

export default function ThreeSixty() {
  return (
    <>
      <SEO title="360° Approach" path="/about/360" description="Seven interconnected pillars form TereBra's holistic approach to wellness: Restore, Grow, Nourish, Renew, Discover, Preserve and Empower." />

      <section className="wrap">
        <ScrollReveal>
          <p className="section-label">360° Approach</p>
          <h1>Seven pillars, one circle of care</h1>
          <p className="section-intro">Every pillar strengthens the others. Restored land grows nutritious food. Nutritious food fuels wellness. Wellness inspires learning. Learning empowers communities to restore more land. This is our regenerative cycle.</p>
        </ScrollReveal>
      </section>

      {pillars.map((pillar, i) => (
        <section key={pillar.key} className="wrap">
          <ScrollReveal>
            <div style={{ display: 'grid', gridTemplateColumns: i % 2 === 0 ? '1fr 1.2fr' : '1.2fr 1fr', gap: '48px', alignItems: 'center' }}>
              {i % 2 === 1 && (
                <div>
                  <span className="tag" style={{ background: `${pillar.color}20`, color: pillar.color }}>{pillar.name}</span>
                  <h2 style={{ margin: '12px 0 8px' }}>{pillar.tagline}</h2>
                  <p style={{ color: 'var(--grey)' }}>{pillar.description}</p>
                </div>
              )}
              <div>
                <img src={pillar.image} alt={pillar.name} loading="lazy" style={{ borderRadius: 'var(--radius)', width: '100%', height: '320px', objectFit: 'cover' }} />
              </div>
              {i % 2 === 0 && (
                <div>
                  <span className="tag" style={{ background: `${pillar.color}20`, color: pillar.color }}>{pillar.name}</span>
                  <h2 style={{ margin: '12px 0 8px' }}>{pillar.tagline}</h2>
                  <p style={{ color: 'var(--grey)' }}>{pillar.description}</p>
                </div>
              )}
            </div>
          </ScrollReveal>
        </section>
      ))}

      <section className="wrap">
        <ScrollReveal>
          <div className="dark-band text-center">
            <h2>The cycle never ends</h2>
            <p style={{ maxWidth: '560px', margin: '16px auto 0', fontSize: '1.05rem' }}>Each pillar feeds the next. Every tea sold funds land restoration. Every course trains a future steward. Every retreat deepens the connection between people and planet.</p>
          </div>
        </ScrollReveal>
      </section>
    </>
  )
}
