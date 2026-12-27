import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import ScrollReveal from '../../components/ScrollReveal'
import { brands } from '../../data/brands'

export default function OurBrands() {
  return (
    <>
      <SEO title="Our Brands" path="/about/brands" description="TereBra unifies five brands under one wellness enterprise: AgriServices, Uzima Farm Shops, Botanicals, TereBra Wellness and TereBra Shule." />

      <section className="wrap">
        <ScrollReveal>
          <p className="section-label">Our Brands</p>
          <h1>One enterprise, five doors</h1>
          <p className="section-intro">The TereBra master brand unifies three commercial brands and two programmes under a single wellness philosophy.</p>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <div className="dark-band text-center">
            <p className="section-label" style={{ color: 'var(--gold)' }}>Master brand</p>
            <h2>{brands.master.name}</h2>
            <p style={{ fontFamily: 'var(--font-heading)', fontStyle: 'italic', fontSize: '1.2rem', marginTop: '8px' }}>{brands.master.tagline}</p>
            <p style={{ marginTop: '16px', maxWidth: '560px', marginLeft: 'auto', marginRight: 'auto' }}>{brands.master.description}</p>
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <h2>Commercial brands</h2>
          <div className="grid g3" style={{ marginTop: '24px' }}>
            {brands.commercial.map((b) => (
              <div key={b.key} className="card">
                <span className="tag tag-green">{b.key === 'agriservices' ? 'Door 1' : b.key === 'uzima' ? 'Door 2' : 'Door 3'}</span>
                <h3 style={{ margin: '12px 0 8px' }}>{b.name}</h3>
                <p style={{ color: 'var(--grey)', fontSize: '0.9rem' }}>{b.description}</p>
                <Link to={`/explore/${b.key}`} className="btn btn-ghost" style={{ marginTop: '12px', paddingLeft: 0 }}>Learn more &rarr;</Link>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <h2>Programmes</h2>
          <div className="grid g2" style={{ marginTop: '24px' }}>
            {brands.programmes.map((b) => (
              <div key={b.key} className="card">
                <span className="tag tag-gold">{b.key === 'wellness' ? 'Door 4' : 'Door 5'}</span>
                <h3 style={{ margin: '12px 0 8px' }}>{b.name}</h3>
                <p style={{ color: 'var(--grey)', fontSize: '0.9rem' }}>{b.description}</p>
                <Link to={`/explore/${b.key}`} className="btn btn-ghost" style={{ marginTop: '12px', paddingLeft: 0 }}>Learn more &rarr;</Link>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>
    </>
  )
}
