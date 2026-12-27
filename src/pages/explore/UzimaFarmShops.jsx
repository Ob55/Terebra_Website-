import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import ScrollReveal from '../../components/ScrollReveal'
import './UzimaFarmShops.css'

const journey = [
  { step: '01', title: 'Seed', desc: 'Indigenous, open-pollinated varieties selected for nutrition, flavour and climate resilience.', icon: '🌱' },
  { step: '02', title: 'Soil', desc: 'Regenerative practices build living soil without synthetic inputs. Composting, cover crops, no-till.', icon: '🌍' },
  { step: '03', title: 'Grow', desc: 'Smallholder outgrower networks and TereBra-managed farms produce under strict quality protocols.', icon: '☀️' },
  { step: '04', title: 'Harvest', desc: 'Picked at peak ripeness. Cold-chain logistics preserve freshness from field to shelf.', icon: '🌾' },
  { step: '05', title: 'Shop', desc: 'Uzima Farm Shops present every item with its full provenance story and nutritional profile.', icon: '🏪' },
  { step: '06', title: 'Table', desc: 'You eat food that is fresh, clean and traceable. Every purchase supports regenerative farming.', icon: '🍽️' },
]

const categories = [
  { name: 'Fresh produce', desc: 'Seasonal vegetables, fruits and herbs harvested within 48 hours of delivery.', items: 'Leafy greens, tomatoes, avocados, herbs, root vegetables' },
  { name: 'Indigenous grains', desc: 'Nutrient-dense traditional grains that have sustained communities for centuries.', items: 'Millet, sorghum, amaranth, finger millet' },
  { name: 'Herbal & wellness', desc: 'The Uzima Collection teas and dried herbs for everyday wellness.', items: 'Seven herbal teas, dried botanicals, wellness blends' },
  { name: 'Pantry staples', desc: 'Cold-pressed oils, raw honey and minimally processed foods from regenerative farms.', items: 'Honey, cooking oils, dried legumes, spices' },
]

export default function UzimaFarmShops() {
  return (
    <>
      <SEO title="Uzima Farm Shops" path="/explore/uzima" description="Farm-to-table food retail coming soon. Fresh, traceable produce direct from TereBra farms." />

      {/* Hero */}
      <section className="uzima-hero">
        <div className="uzima-hero-bg">
          <img src="/farmshop/farmshop-1.avif" alt="Uzima Farm Shop produce" loading="eager" />
          <div className="uzima-hero-overlay" />
        </div>
        <div className="uzima-hero-content wrap">
          <ScrollReveal>
            <span className="tag tag-gold">Door 2</span>
            <h1>Uzima Farm Shops</h1>
            <p>Fresh, traceable produce direct from TereBra farms to your table. Know exactly where your food was grown, by whom, and how.</p>
            <div className="uzima-hero-badge">
              <span className="uzima-badge-dot" />
              <span>Opening soon</span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Farm-to-Table Journey (McKinsey-style flow) */}
      <section className="wrap">
        <ScrollReveal>
          <p className="section-label text-center">The Uzima promise</p>
          <h2 className="text-center">From seed to table, fully traceable</h2>
          <p className="section-intro center">Every product in an Uzima Farm Shop carries a provenance story. This is the journey your food takes.</p>
        </ScrollReveal>

        <div className="uzima-journey">
          {journey.map((s, i) => (
            <ScrollReveal key={s.step} delay={i * 70}>
              <div className="journey-step">
                <div className="journey-icon">{s.icon}</div>
                <div className="journey-connector" />
                <div className="journey-num">{s.step}</div>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* What we will sell */}
      <section className="wrap">
        <ScrollReveal>
          <p className="section-label">What you will find</p>
          <h2>Four categories, one standard</h2>
        </ScrollReveal>

        <div className="uzima-categories">
          {categories.map((cat, i) => (
            <ScrollReveal key={cat.name} delay={i * 80}>
              <div className="category-card">
                <div className="category-header">
                  <h3>{cat.name}</h3>
                </div>
                <p className="category-desc">{cat.desc}</p>
                <div className="category-items">
                  <span className="category-items-label">Featured</span>
                  <p>{cat.items}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Values Grid */}
      <section className="wrap">
        <ScrollReveal>
          <div className="dark-band">
            <p className="section-label text-center" style={{ color: 'var(--gold)' }}>The Uzima standard</p>
            <h2 className="text-center">Six commitments to quality</h2>
            <div className="uzima-values-grid">
              {[
                { title: 'Full traceability', text: 'Every product traceable to the farm, the field and the season it was grown.' },
                { title: 'Regenerative methods', text: 'Grown without synthetic chemicals in soil-first farming systems.' },
                { title: 'Indigenous varieties', text: 'Traditional grains, greens and roots that are nutritionally superior.' },
                { title: 'Seasonal rotation', text: 'Rotating selections that follow natural growing cycles.' },
                { title: 'Fair returns', text: 'Direct sourcing from outgrower communities at fair prices.' },
                { title: 'Zero-waste packaging', text: 'Compostable and reusable packaging as standard.' },
              ].map((v) => (
                <div key={v.title} className="uzima-value">
                  <div className="uzima-value-check">✓</div>
                  <h4>{v.title}</h4>
                  <p>{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Image + Impact Section */}
      <section className="wrap">
        <ScrollReveal>
          <div className="uzima-impact-split">
            <div className="uzima-impact-img">
              <img src="/farmshop/farmshop-2.jpg" alt="Fresh produce from TereBra farms" loading="lazy" />
            </div>
            <div className="uzima-impact-body">
              <p className="section-label">Beyond retail</p>
              <h2>Every purchase regenerates</h2>
              <p>Uzima Farm Shops are designed as the consumer-facing layer of a regenerative system. Revenue flows back to the land through restoration programmes, outgrower communities and indigenous seed banking.</p>
              <div className="uzima-impact-stats">
                <div>
                  <strong>100%</strong>
                  <span>traceable to source</span>
                </div>
                <div>
                  <strong>0</strong>
                  <span>synthetic chemicals</span>
                </div>
                <div>
                  <strong>48hr</strong>
                  <span>field-to-shelf</span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* CTA */}
      <section className="uzima-cta-section">
        <div className="wrap text-center">
          <ScrollReveal>
            <h2>Be the first to know</h2>
            <p className="section-intro center">We are preparing something fresh. Leave your details and we will let you know the moment Uzima Farm Shops opens.</p>
            <div className="uzima-cta-actions">
              <form onSubmit={(e) => e.preventDefault()} className="uzima-notify-form">
                <input type="email" placeholder="your@email.com" required />
                <button type="submit" className="btn btn-green btn-sm">Notify me</button>
              </form>
              <p className="uzima-cta-alt">
                Or <a href={`https://wa.me/${(import.meta.env.VITE_WHATSAPP || '+254726535597').replace(/[^0-9]/g, '')}?text=I'm%20interested%20in%20Uzima%20Farm%20Shops`} target="_blank" rel="noopener noreferrer">WhatsApp us</a> to register your interest
              </p>
            </div>
            <div style={{ marginTop: '32px' }}>
              <Link to="/explore/botanicals" className="btn btn-outline">Browse Botanicals (available now)</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
