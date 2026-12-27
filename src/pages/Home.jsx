import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import ScrollReveal from '../components/ScrollReveal'
import { doors } from '../data/doors'
import { pillars } from '../data/pillars'
import './Home.css'

export default function Home() {
  return (
    <>
      <SEO path="/" />

      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <img src="/hero/nursery-1200.webp" alt="TereBra nursery in the highlands" loading="eager" />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content wrap">
          <div className="hero-card">
            <span className="tag tag-green">Wellness enterprise</span>
            <h1>Wellness starts with the land.</h1>
            <p>From soil restoration to herbal science, farm-to-table food to forest retreats, TereBra reconnects you to nature through five integrated doors.</p>
            <div className="hero-actions">
              <Link to="/explore/botanicals" className="btn btn-green">Explore Botanicals</Link>
              <Link to="/shop" className="btn btn-outline">Visit Shop</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Five Doors */}
      <section className="wrap">
        <ScrollReveal>
          <p className="section-label">Five doors, one destination</p>
          <h2>Choose your path to wellness</h2>
          <p className="section-intro">Each door opens to a different dimension of natural wellbeing, all connected through our 360° approach.</p>
        </ScrollReveal>
        <div className="doors-grid">
          {doors.map((door, i) => (
            <ScrollReveal key={door.key} delay={i * 80}>
              <Link to={door.path} className="door-card" style={{ '--door-color': door.color }}>
                <span className="door-num">0{i + 1}</span>
                <h3>{door.name}</h3>
                <p className="door-label">{door.label}</p>
                <p>{door.description}</p>
                <span className="door-arrow">&rarr;</span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Uzima Philosophy */}
      <section className="wrap">
        <ScrollReveal>
          <div className="philosophy-grid">
            <div>
              <p className="section-label">The Uzima philosophy</p>
              <h2>Health begins long before illness.</h2>
            </div>
            <div>
              <p>Uzima means &ldquo;life&rdquo; and &ldquo;vitality&rdquo; in Swahili. Our approach is rooted in a simple truth: human health is inseparable from the health of the land, the food we eat and the ecosystems that sustain us.</p>
              <p style={{ marginTop: '16px' }}>This is One Health: the understanding that the wellbeing of people, animals and the environment are interconnected.</p>
              <div className="one-health-card">
                <strong>One Health</strong>
                <p>People. Animals. Environment. Interconnected.</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 360° Approach */}
      <section className="wrap text-center">
        <ScrollReveal>
          <p className="section-label">Our 360° approach</p>
          <h2>Seven pillars, one circle of care</h2>
          <p className="section-intro center">Every pillar strengthens the others. Restored land grows nutritious food. Nutritious food fuels wellness. Wellness inspires learning. Learning empowers communities to restore more land.</p>
        </ScrollReveal>

        <div className="pillars-wheel">
          {pillars.map((p, i) => (
            <ScrollReveal key={p.key} delay={i * 60}>
              <div className="pillar-item" style={{ '--pillar-color': p.color }}>
                <div className="pillar-icon-ring">
                  <span className="pillar-initial">{p.name[0]}</span>
                </div>
                <h4>{p.name}</h4>
                <p className="pillar-tagline">{p.tagline}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <Link to="/about/360" className="btn btn-forest" style={{ marginTop: '32px' }}>Explore our 360° approach</Link>
        </ScrollReveal>
      </section>

      {/* Commitment Cards */}
      <section className="wrap">
        <ScrollReveal>
          <p className="section-label">What we stand for</p>
          <h2>Our commitments</h2>
        </ScrollReveal>
        <div className="grid g3 commitment-cards">
          {[
            { title: 'Restore', text: 'We restore degraded landscapes to productive, biodiverse ecosystems.', img: '/photos/restored-800.webp' },
            { title: 'Nourish', text: 'We grow and source food that is clean, traceable and nutritionally complete.', img: '/photos/market-800.webp' },
            { title: 'Empower', text: 'We build local knowledge and economic opportunity through every programme.', img: '/photos/species-800.webp' },
          ].map((c, i) => (
            <ScrollReveal key={c.title} delay={i * 100}>
              <div className="commitment-card">
                <img src={c.img} alt={c.title} loading="lazy" />
                <div className="commitment-body">
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Knowledge Keepers Teaser */}
      <section className="wrap">
        <ScrollReveal>
          <div className="kk-teaser">
            <div className="kk-image">
              <img src="/photos/kk-forest-800.webp" alt="Dr Jack Githae in the forest" loading="lazy" />
            </div>
            <div className="kk-body">
              <p className="section-label">Knowledge Keepers</p>
              <h2>56 years of botanical wisdom</h2>
              <p>Dr Jack Githae has spent over five decades studying East African medicinal plants, working with KEMRI, FAO, UNDP and SAMTECH. His knowledge is the foundation of the Uzima Collection.</p>
              <div className="kk-stats">
                <div><strong>56</strong><span>years of research</span></div>
                <div><strong>15</strong><span>volumes documented</span></div>
                <div><strong>400+</strong><span>plant species catalogued</span></div>
              </div>
              <Link to="/about/knowledge-keepers" className="btn btn-forest">Meet the Knowledge Keepers</Link>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Farm to Table */}
      <section className="bg-forest" style={{ padding: '80px 0' }}>
        <div className="wrap">
          <ScrollReveal>
            <div className="dark-band" style={{ background: 'transparent' }}>
              <p className="section-label" style={{ color: 'var(--gold)' }}>From our farms to your table</p>
              <h2 style={{ color: 'var(--ivory)' }}>Every product tells a story of restoration</h2>
              <div className="grid g3" style={{ marginTop: '40px' }}>
                {[
                  { title: 'Traceable origins', text: 'Know exactly where your food was grown and by whom.' },
                  { title: 'Regenerative methods', text: 'No synthetic chemicals. Soil-first agriculture that heals the land.' },
                  { title: 'Fair returns', text: 'Outgrower communities earn living wages through sustainable supply chains.' },
                ].map((item) => (
                  <div key={item.title} style={{ color: 'var(--ivory)' }}>
                    <h4 style={{ color: 'var(--green)', marginBottom: '8px' }}>{item.title}</h4>
                    <p style={{ opacity: 0.85 }}>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Audience Next Steps */}
      <section className="wrap">
        <ScrollReveal>
          <p className="section-label text-center">Start where you are</p>
          <h2 className="text-center">Your next step</h2>
          <p className="section-intro center">Whether you are a landowner, a wellness seeker or a curious learner, there is a door for you.</p>
        </ScrollReveal>
        <div className="grid g3">
          {[
            { title: 'I own land', text: 'Restore, develop or manage your agricultural land with institutional-grade expertise.', link: '/services/book', cta: 'Book a consultation' },
            { title: 'I want wellness', text: 'Explore herbal teas, forest retreats and farm-to-table nutrition rooted in nature.', link: '/shop', cta: 'Visit the shop' },
            { title: 'I want to learn', text: 'Build skills in regenerative agriculture, herbal science and sustainable living.', link: '/explore/shule', cta: 'Explore courses' },
          ].map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 100}>
              <div className="card">
                <h3>{item.title}</h3>
                <p style={{ margin: '12px 0 20px', color: 'var(--grey)' }}>{item.text}</p>
                <Link to={item.link} className="btn btn-green btn-sm">{item.cta}</Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  )
}
