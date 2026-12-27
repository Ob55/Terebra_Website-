import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import ScrollReveal from '../../components/ScrollReveal'

export default function KnowledgeKeepers() {
  return (
    <>
      <SEO title="Knowledge Keepers" path="/about/knowledge-keepers" description="Dr Jack Githae has spent 56 years researching East African medicinal plants. His botanical knowledge is the foundation of the Uzima Collection." />

      <section className="wrap">
        <ScrollReveal>
          <p className="section-label">Knowledge Keepers</p>
          <h1>Guardians of indigenous wisdom</h1>
          <p className="section-intro">The TereBra Botanicals programme is built on decades of field research by Dr Jack Githae and a network of traditional knowledge holders across East Africa.</p>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '48px', alignItems: 'start' }}>
            <div>
              <img src="/photos/kk-forest-800.webp" alt="Dr Jack Githae" loading="lazy" style={{ borderRadius: 'var(--radius)', width: '100%' }} />
            </div>
            <div>
              <h2>Dr Jack Githae</h2>
              <p className="tag tag-gold" style={{ marginTop: '8px' }}>56 years of botanical research</p>
              <p style={{ marginTop: '20px' }}>Dr Githae has spent over five decades studying the medicinal properties of East African plants. His work spans collaborations with KEMRI, FAO, UNDP and SAMTECH, and he has documented his findings in 15 volumes of botanical research.</p>
              <p style={{ marginTop: '16px' }}>His catalogue covers more than 400 plant species, with detailed records of traditional uses, preparation methods, active compounds and safety profiles. This body of work is the scientific backbone of the Uzima Collection.</p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginTop: '32px' }}>
                {[
                  { num: '56', label: 'years of research' },
                  { num: '15', label: 'volumes documented' },
                  { num: '400+', label: 'species catalogued' },
                ].map((s) => (
                  <div key={s.label} className="card text-center" style={{ padding: '20px' }}>
                    <strong style={{ display: 'block', fontFamily: 'var(--font-heading)', fontSize: '1.8rem', color: 'var(--green)' }}>{s.num}</strong>
                    <span style={{ fontSize: '0.8rem', color: 'var(--grey)' }}>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <div className="dark-band">
            <h2>Partnerships</h2>
            <div className="grid g4" style={{ marginTop: '24px' }}>
              {['KEMRI', 'FAO', 'UNDP', 'SAMTECH'].map((org) => (
                <div key={org} className="text-center">
                  <h3 style={{ color: 'var(--green)' }}>{org}</h3>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <h2>The Indigenous Knowledge Centre</h2>
          <p style={{ marginTop: '16px', maxWidth: '720px' }}>TereBra is developing a proposal for a dedicated Indigenous Knowledge Centre to preserve, digitise and share Dr Githae's life work and the broader body of East African botanical knowledge. The centre will serve as a living archive, research facility and training ground for the next generation of Knowledge Keepers.</p>
        </ScrollReveal>
      </section>

      <section className="wrap text-center">
        <ScrollReveal>
          <Link to="/explore/botanicals" className="btn btn-green">Explore the Uzima Collection</Link>
        </ScrollReveal>
      </section>
    </>
  )
}
