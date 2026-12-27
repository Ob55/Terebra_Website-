import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import ScrollReveal from '../../components/ScrollReveal'
import { teas } from '../../data/teas'
import { useCart } from '../../shop/cart'

export default function Botanicals() {
  const { addItem } = useCart()

  return (
    <>
      <SEO title="Botanicals" path="/explore/botanicals" description="The Uzima Collection: seven herbal teas rooted in 56 years of indigenous botanical research by Dr Jack Githae." />

      <section className="wrap">
        <ScrollReveal>
          <span className="tag tag-soil">Door 3</span>
          <h1 style={{ marginTop: '12px' }}>TereBra Botanicals</h1>
          <p className="section-intro">The Uzima Collection: seven herbal teas, each crafted from indigenous East African botanicals studied by Dr Jack Githae over 56 years. Rooted in science. Grounded in tradition.</p>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '48px', alignItems: 'center' }}>
            <div>
              <img src="/products/jars-800.webp" alt="Uzima Collection jars" loading="lazy" style={{ borderRadius: 'var(--radius)', width: '100%' }} />
            </div>
            <div>
              <h2>The Uzima Collection</h2>
              <p style={{ marginTop: '16px' }}>Each tea in the Uzima Collection addresses a specific dimension of wellbeing. The blends draw on Dr Githae&rsquo;s catalogue of over 400 documented plant species, combining traditional knowledge with modern preparation methods.</p>
              <p style={{ marginTop: '16px' }}>All teas are hand-blended in small batches, sun-dried and packed at source. 60 g per pack. KES 4,000.</p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <div className="grid g3" style={{ marginTop: '24px' }}>
          {teas.map((tea, i) => (
            <ScrollReveal key={tea.slug} delay={i * 60}>
              <div className="card">
                <img src={tea.image} alt={tea.name} loading="lazy" style={{ borderRadius: 'var(--radius-sm)', width: '100%', height: '200px', objectFit: 'cover', marginBottom: '16px' }} />
                <h3>{tea.name}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--gold)', fontStyle: 'italic', marginBottom: '8px' }}>{tea.meaning}</p>
                <p style={{ color: 'var(--grey)', fontSize: '0.9rem', marginBottom: '16px' }}>{tea.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ color: 'var(--forest)' }}>KES {tea.price.toLocaleString()}</strong>
                  <button className="btn btn-green btn-sm" onClick={() => addItem(tea.slug)}>Add to cart</button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <div className="health-notice">
            <strong>Health notice:</strong> These herbal teas are traditional wellness products. They are not intended to diagnose, treat, cure or prevent any disease. If you are pregnant, nursing or on medication, consult your healthcare provider before use.
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap text-center">
        <ScrollReveal>
          <Link to="/about/knowledge-keepers" className="btn btn-forest">Meet the Knowledge Keepers</Link>
        </ScrollReveal>
      </section>
    </>
  )
}
