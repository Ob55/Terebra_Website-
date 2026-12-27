import SEO from '../../components/SEO'
import ScrollReveal from '../../components/ScrollReveal'

export default function UzimaFarmShops() {
  return (
    <>
      <SEO title="Uzima Farm Shops" path="/explore/uzima" description="Farm-to-table food retail coming soon. Fresh, traceable produce direct from TereBra farms." />

      <section className="wrap">
        <ScrollReveal>
          <span className="tag tag-gold">Door 2</span>
          <h1 style={{ marginTop: '12px' }}>Uzima Farm Shops</h1>
          <p className="section-intro">Fresh, traceable produce direct from TereBra farms to your table. Know exactly where your food was grown, by whom, and how.</p>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <div className="dark-band text-center">
            <span className="tag tag-gold">Coming soon</span>
            <h2 style={{ marginTop: '16px' }}>We are preparing something fresh</h2>
            <p style={{ maxWidth: '560px', margin: '16px auto 0', fontSize: '1.05rem' }}>Uzima Farm Shops will bring regeneratively grown produce, indigenous grains and seasonal specialities direct from our farms to dedicated retail points. Every item will carry a full provenance story.</p>
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <h2>What to expect</h2>
          <div className="grid g3" style={{ marginTop: '24px' }}>
            {[
              { title: 'Full traceability', text: 'Every product traceable to the farm, the field and the season it was grown.' },
              { title: 'Regenerative produce', text: 'Grown without synthetic chemicals in soil-first farming systems.' },
              { title: 'Indigenous varieties', text: 'Traditional grains, greens and roots that are nutritionally superior and culturally significant.' },
              { title: 'Seasonal selections', text: 'Rotating menus that follow natural growing cycles.' },
              { title: 'Fair trade', text: 'Direct sourcing from outgrower communities at fair prices.' },
              { title: 'Zero-waste packaging', text: 'Compostable and reusable packaging as standard.' },
            ].map((f) => (
              <div key={f.title} className="card">
                <h4 style={{ color: 'var(--gold)', marginBottom: '8px' }}>{f.title}</h4>
                <p style={{ color: 'var(--grey)', fontSize: '0.9rem' }}>{f.text}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap text-center">
        <ScrollReveal>
          <h2>Get notified when we open</h2>
          <p className="section-intro center">Leave your email and we will let you know when Uzima Farm Shops launches.</p>
          <form onSubmit={(e) => e.preventDefault()} style={{ maxWidth: '400px', margin: '0 auto', display: 'flex', gap: '12px' }}>
            <input type="email" placeholder="your@email.com" required style={{ flex: 1, padding: '12px 16px', border: '1px solid var(--grey-line)', borderRadius: '999px', fontFamily: 'var(--font-body)', fontSize: '0.95rem' }} />
            <button type="submit" className="btn btn-green btn-sm">Notify me</button>
          </form>
        </ScrollReveal>
      </section>
    </>
  )
}
