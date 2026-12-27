import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import ScrollReveal from '../../components/ScrollReveal'
import './UzimaFarmShops.css'

const categories = [
  { name: 'Fresh produce', icon: '🥬', desc: 'Seasonal vegetables, fruits and herbs harvested within 48 hours of delivery.', items: ['Leafy greens', 'Tomatoes', 'Avocados', 'Herbs', 'Root vegetables'] },
  { name: 'Indigenous grains', icon: '🌾', desc: 'Nutrient-dense traditional grains that have sustained communities for centuries.', items: ['Millet', 'Sorghum', 'Amaranth', 'Finger millet'] },
  { name: 'Herbal & wellness', icon: '🍵', desc: 'The Uzima Collection teas and dried herbs for everyday wellness.', items: ['Seven herbal teas', 'Dried botanicals', 'Wellness blends'] },
  { name: 'Pantry staples', icon: '🍯', desc: 'Cold-pressed oils, raw honey and minimally processed foods from regenerative farms.', items: ['Honey', 'Cooking oils', 'Dried legumes', 'Spices'] },
]

const values = [
  { icon: <TraceIcon />, title: 'Full traceability', text: 'Every product traceable to the farm, the field and the season it was grown.' },
  { icon: <LeafIcon />, title: 'Regenerative methods', text: 'Grown without synthetic chemicals in soil-first farming systems.' },
  { icon: <SeedIcon />, title: 'Indigenous varieties', text: 'Traditional grains, greens and roots that are nutritionally superior.' },
  { icon: <CalendarIcon />, title: 'Seasonal rotation', text: 'Rotating selections that follow natural growing cycles.' },
  { icon: <HandshakeIcon />, title: 'Fair returns', text: 'Direct sourcing from outgrower communities at fair prices.' },
  { icon: <RecycleIcon />, title: 'Zero-waste packaging', text: 'Compostable and reusable packaging as standard.' },
]

export default function UzimaFarmShops() {
  return (
    <>
      <SEO title="Uzima Farm Shops" path="/explore/uzima" description="Farm-to-table food retail coming soon. Fresh, traceable produce direct from TereBra farms." />

      {/* Hero with dual images */}
      <section className="uzima-hero">
        <div className="uzima-hero-bg">
          <img src="/farmshop/farmshop-1.avif" alt="Uzima Farm Shop produce" loading="eager" />
          <div className="uzima-hero-overlay" />
        </div>
        <div className="uzima-hero-content wrap">
          <ScrollReveal>
            <h1>Uzima Farm Shops</h1>
            <p className="uzima-hero-sub">Farm-to-table retail, rooted in regenerative agriculture. Every item carries a provenance story: who grew it, where, and how.</p>
            <div className="uzima-hero-actions">
              <div className="uzima-hero-badge">
                <span className="uzima-badge-dot" />
                <span>Opening soon</span>
              </div>
              <a href={`https://wa.me/${(import.meta.env.VITE_WHATSAPP || '+254726535597').replace(/[^0-9]/g, '')}?text=I'm%20interested%20in%20Uzima%20Farm%20Shops`} className="btn btn-green" target="_blank" rel="noopener noreferrer">Register interest</a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Vision Statement */}
      <section className="uzima-vision">
        <div className="wrap">
          <ScrollReveal>
            <div className="uzima-vision-inner">
              <div className="uzima-vision-text">
                <p className="section-label">The vision</p>
                <h2>Know your food</h2>
                <p>Uzima means life. Our farm shops are designed so that every transaction supports regenerative farming, fair livelihoods and indigenous biodiversity. When you buy from Uzima, you are investing in the land that grew your food.</p>
              </div>
              <div className="uzima-vision-img">
                <img src="/farmshop/farmshop-2.webp" alt="Fresh produce from TereBra farms" loading="lazy" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Journey: Seed to Table */}
      <section className="wrap">
        <ScrollReveal>
          <p className="section-label text-center">The Uzima promise</p>
          <h2 className="text-center">From seed to table</h2>
        </ScrollReveal>

        <div className="uzima-timeline">
          <div className="uzima-timeline-line" />
          {[
            { num: '01', title: 'Seed', desc: 'Indigenous, open-pollinated varieties selected for nutrition, flavour and climate resilience.' },
            { num: '02', title: 'Soil', desc: 'Regenerative practices build living soil. Composting, cover crops, no-till.' },
            { num: '03', title: 'Grow', desc: 'Outgrower networks and TereBra farms produce under strict quality protocols.' },
            { num: '04', title: 'Harvest', desc: 'Picked at peak ripeness. Cold-chain logistics preserve freshness.' },
            { num: '05', title: 'Shop', desc: 'Every item presented with its full provenance story and nutritional profile.' },
            { num: '06', title: 'Table', desc: 'Fresh, clean and traceable. Every purchase supports regenerative farming.' },
          ].map((s, i) => (
            <ScrollReveal key={s.num} delay={i * 60}>
              <div className={`uzima-tl-item ${i % 2 === 0 ? 'uzima-tl-left' : 'uzima-tl-right'}`}>
                <div className="uzima-tl-dot">{s.num}</div>
                <div className="uzima-tl-card">
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="uzima-cat-section">
        <div className="wrap">
          <ScrollReveal>
            <p className="section-label text-center">What you will find</p>
            <h2 className="text-center">Four categories, one standard</h2>
          </ScrollReveal>

          <div className="uzima-cat-grid">
            {categories.map((cat, i) => (
              <ScrollReveal key={cat.name} delay={i * 80}>
                <div className="uzima-cat-card">
                  <div className="uzima-cat-icon">{cat.icon}</div>
                  <h3>{cat.name}</h3>
                  <p>{cat.desc}</p>
                  <ul className="uzima-cat-items">
                    {cat.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values / Commitments */}
      <section className="wrap">
        <ScrollReveal>
          <p className="section-label text-center">The Uzima standard</p>
          <h2 className="text-center">Six commitments</h2>
        </ScrollReveal>

        <div className="uzima-values">
          {values.map((v, i) => (
            <ScrollReveal key={v.title} delay={i * 60}>
              <div className="uzima-val-card">
                <div className="uzima-val-icon">{v.icon}</div>
                <h4>{v.title}</h4>
                <p>{v.text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Impact Numbers */}
      <section className="wrap">
        <ScrollReveal>
          <div className="dark-band">
            <div className="uzima-impact-row">
              {[
                { num: '100%', label: 'traceable to source' },
                { num: '0', label: 'synthetic chemicals' },
                { num: '48hr', label: 'field to shelf' },
                { num: '100%', label: 'regenerative' },
              ].map((s) => (
                <div key={s.label} className="uzima-impact-num">
                  <strong>{s.num}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* CTA */}
      <section className="uzima-cta-section">
        <div className="wrap">
          <ScrollReveal>
            <div className="uzima-cta-card">
              <div className="uzima-cta-left">
                <h2>Be the first to shop</h2>
                <p>We are building something fresh. Register your interest and we will let you know the moment Uzima Farm Shops opens.</p>
                <div className="uzima-cta-buttons">
                  <a href={`https://wa.me/${(import.meta.env.VITE_WHATSAPP || '+254726535597').replace(/[^0-9]/g, '')}?text=I'm%20interested%20in%20Uzima%20Farm%20Shops`} className="btn btn-green" target="_blank" rel="noopener noreferrer">Register interest</a>
                  <Link to="/explore/botanicals" className="btn btn-outline">Browse Botanicals</Link>
                </div>
              </div>
              <div className="uzima-cta-right">
                <div className="uzima-cta-checklist">
                  <h4>What to expect</h4>
                  <ul>
                    <li>Full provenance on every item</li>
                    <li>Regeneratively grown produce</li>
                    <li>Indigenous grains and botanicals</li>
                    <li>Fair-trade sourcing</li>
                    <li>Zero-waste packaging</li>
                  </ul>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}

function TraceIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 14l7 7L24 7" />
      <circle cx="14" cy="14" r="12" />
    </svg>
  )
}
function LeafIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 24V12" />
      <path d="M14 12C14 7 9 3 4 2c0 7 3 10 10 10z" />
      <path d="M14 16c0-4 5-8 10-9-0 7-3 9-10 9z" />
    </svg>
  )
}
function SeedIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="14" cy="16" rx="6" ry="8" />
      <path d="M14 8V4" />
      <path d="M10 6l4-2 4 2" />
    </svg>
  )
}
function CalendarIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="22" height="20" rx="3" />
      <path d="M3 11h22" />
      <path d="M9 3v4M19 3v4" />
    </svg>
  )
}
function HandshakeIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 14h4l4 4 4-4h4" />
      <path d="M2 10h6l6 6 6-6h6" />
    </svg>
  )
}
function RecycleIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 20l-4-7h8" />
      <path d="M20 20l4-7h-8" />
      <path d="M14 6l4 7H10" />
    </svg>
  )
}
