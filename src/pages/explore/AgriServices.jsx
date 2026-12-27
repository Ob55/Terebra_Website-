import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import ScrollReveal from '../../components/ScrollReveal'
import './AgriServices.css'

const valueChain = [
  { phase: 'Assess', label: 'Land Strategy & Tenure', items: ['Site identification', 'Due diligence', 'Acquisition structuring', 'Tenure formalisation'], color: '#1F3D2B' },
  { phase: 'Design', label: 'Restoration & Development', items: ['Soil rehabilitation', 'Water harvesting', 'Irrigation design', 'Field layout'], color: '#2D5A3E' },
  { phase: 'Build', label: 'Production Setup', items: ['Crop planning', 'Input sourcing', 'Infrastructure', 'Utility installation'], color: '#3A7752' },
  { phase: 'Operate', label: 'Farm Management', items: ['Agronomic oversight', 'Workforce planning', 'Performance monitoring', 'Quality systems'], color: '#4D9466' },
  { phase: 'Harvest', label: 'Post-Harvest & Value Add', items: ['Drying & grading', 'Storage solutions', 'Processing', 'Packaging'], color: '#5FB17A' },
  { phase: 'Scale', label: 'Outgrower & Compliance', items: ['Smallholder networks', 'Extension services', 'Offtake management', 'Regulatory compliance'], color: '#7AC943' },
]

const capabilities = [
  { icon: 'strategy', title: 'Strategy & Advisory', desc: 'Investment-grade feasibility studies, market analysis and agricultural strategy for institutional investors, development agencies and sovereign funds.' },
  { icon: 'restoration', title: 'Land Restoration', desc: 'Degraded-land rehabilitation using indigenous species, contour management and water harvesting. Measurable outcomes with remote-sensing monitoring.' },
  { icon: 'operations', title: 'Operations Management', desc: 'End-to-end farm operations from planting calendars to harvest logistics. Data-driven decision-making with real-time field reporting.' },
  { icon: 'outgrower', title: 'Outgrower Programmes', desc: 'Smallholder network design and management with input finance, extension, training and guaranteed offtake at pre-agreed prices.' },
]

const outcomes = [
  { metric: '3,200', unit: 'ha', label: 'under management' },
  { metric: '40+', unit: 'yrs', label: 'combined experience' },
  { metric: '5', unit: 'regions', label: 'across Kenya' },
  { metric: '85%', unit: '', label: 'yield improvement (avg)' },
  { metric: '12', unit: 'crops', label: 'managed commercially' },
  { metric: '3', unit: 'active', label: 'production sites' },
]

export default function AgriServices() {
  return (
    <>
      <SEO title="AgriServices" path="/explore/agriservices" description="Institutional-grade land restoration, farm advisory and sustainable agriculture services across Kenya." />

      {/* Hero with image */}
      <section className="agri-hero">
        <div className="agri-hero-bg">
          <img src="/photos/home-forest-800.webp" alt="TereBra agricultural operations" loading="eager" />
          <div className="agri-hero-overlay" />
        </div>
        <div className="agri-hero-content wrap">
          <ScrollReveal>
            <span className="tag tag-green">Door 1</span>
            <h1>AgriServices</h1>
            <p>Institutional-grade agriculture, delivered in Kenya. From land strategy and soil restoration to farm management and post-harvest logistics, we bring 40 years of expertise to every engagement.</p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '28px', flexWrap: 'wrap' }}>
              <Link to="/services/book" className="btn btn-green">Request a consultation</Link>
              <Link to="/contact" className="btn agri-btn-outline">Talk to our team</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* McKinsey-style Value Chain */}
      <section className="wrap">
        <ScrollReveal>
          <p className="section-label text-center">Our integrated approach</p>
          <h2 className="text-center">Agricultural Value Chain</h2>
          <p className="section-intro center">We operate across the full agricultural value chain, from initial land assessment through to scaled outgrower programmes. Each phase builds on the last.</p>
        </ScrollReveal>

        <div className="value-chain">
          {valueChain.map((step, i) => (
            <ScrollReveal key={step.phase} delay={i * 80}>
              <div className="vc-step" style={{ '--vc-color': step.color }}>
                <div className="vc-phase-badge">{step.phase}</div>
                <div className="vc-arrow" />
                <h4 className="vc-title">{step.label}</h4>
                <ul className="vc-items">
                  {step.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="vc-footer">
            <div className="vc-footer-bar" />
            <div className="vc-footer-labels">
              <span>Enabling layers</span>
            </div>
            <div className="vc-enablers">
              {['Data & Analytics', 'Regulatory & Compliance', 'Community Engagement', 'Climate Resilience'].map((e) => (
                <span key={e} className="vc-enabler">{e}</span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Capabilities Grid */}
      <section className="wrap">
        <ScrollReveal>
          <p className="section-label">What sets us apart</p>
          <h2>Core capabilities</h2>
        </ScrollReveal>

        <div className="agri-capabilities">
          {capabilities.map((cap, i) => (
            <ScrollReveal key={cap.icon} delay={i * 80}>
              <div className="cap-card">
                <div className="cap-icon">
                  {cap.icon === 'strategy' && <StrategyIcon />}
                  {cap.icon === 'restoration' && <RestorationIcon />}
                  {cap.icon === 'operations' && <OperationsIcon />}
                  {cap.icon === 'outgrower' && <OutgrowerIcon />}
                </div>
                <h3>{cap.title}</h3>
                <p>{cap.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Image + Text Section */}
      <section className="wrap">
        <ScrollReveal>
          <div className="agri-split">
            <div className="agri-split-img">
              <img src="/photos/restored-800.webp" alt="Restored agricultural land in Kenya" loading="lazy" />
            </div>
            <div className="agri-split-body">
              <p className="section-label">Proven track record</p>
              <h2>From degraded land to productive enterprise</h2>
              <p>We have transformed thousands of hectares of degraded land into productive, sustainable agricultural operations. Our approach combines institutional rigour with deep local knowledge, creating assets that deliver returns while regenerating ecosystems.</p>
              <p style={{ marginTop: '16px' }}>Every engagement follows our six-phase value chain: assess, design, build, operate, harvest and scale. This structured methodology ensures predictable outcomes and measurable impact.</p>
              <Link to="/services/land-restoration" className="btn btn-forest" style={{ marginTop: '24px' }}>Learn about land restoration</Link>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Outcomes Dashboard */}
      <section className="wrap">
        <ScrollReveal>
          <div className="dark-band">
            <p className="section-label text-center" style={{ color: 'var(--gold)' }}>Performance at a glance</p>
            <h2 className="text-center">Outcomes that matter</h2>
            <div className="outcomes-grid">
              {outcomes.map((o) => (
                <div key={o.label} className="outcome-cell">
                  <div className="outcome-num">
                    <span className="outcome-metric">{o.metric}</span>
                    {o.unit && <span className="outcome-unit">{o.unit}</span>}
                  </div>
                  <span className="outcome-label">{o.label}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Client Types */}
      <section className="wrap">
        <ScrollReveal>
          <p className="section-label text-center">Who we work with</p>
          <h2 className="text-center">Built for institutional clients</h2>
          <p className="section-intro center">We serve organisations that require rigour, transparency and scalable agricultural solutions.</p>
        </ScrollReveal>
        <div className="grid g3">
          {[
            { title: 'Institutional investors', desc: 'Pension funds, family offices and development finance institutions seeking agricultural asset exposure with professional management.', cta: 'Investment advisory' },
            { title: 'Development agencies', desc: 'Multilateral and bilateral organisations designing agricultural programmes that need implementation expertise on the ground.', cta: 'Programme delivery' },
            { title: 'Landowners & corporates', desc: 'Private landowners and corporate entities looking to develop, restore or optimise agricultural land holdings in Kenya.', cta: 'Land development' },
          ].map((client, i) => (
            <ScrollReveal key={client.title} delay={i * 100}>
              <div className="card client-card">
                <div className="client-icon-ring">{client.title[0]}</div>
                <h3>{client.title}</h3>
                <p>{client.desc}</p>
                <span className="tag tag-green" style={{ marginTop: '16px' }}>{client.cta}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="agri-cta-section">
        <div className="wrap">
          <ScrollReveal>
            <div className="agri-cta">
              <div className="agri-cta-body">
                <h2>Start a conversation about your land</h2>
                <p>Whether you are exploring a new agricultural investment, restoring degraded land, or looking for professional farm management, our team is ready to help. Book a consultation or request a proposal.</p>
                <div style={{ display: 'flex', gap: '12px', marginTop: '28px', flexWrap: 'wrap' }}>
                  <Link to="/services/book" className="btn btn-green">Book a consultation</Link>
                  <Link to="/contact" className="btn btn-outline">Request a proposal</Link>
                </div>
              </div>
              <div className="agri-cta-side">
                <div className="agri-cta-card">
                  <h4>What to expect</h4>
                  <ul>
                    <li>30-minute introductory call</li>
                    <li>Preliminary site assessment</li>
                    <li>Tailored scope and proposal</li>
                    <li>No obligation</li>
                  </ul>
                </div>
                <div className="agri-cta-card" style={{ marginTop: '16px' }}>
                  <h4>Prefer to talk now?</h4>
                  <p>Call us on <a href="tel:+254726535597">+254 726 535 597</a> or <a href="https://wa.me/254726535597" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--green)' }}>WhatsApp</a></p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}

function StrategyIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 28V12l12-8 12 8v16" />
      <path d="M12 28V18h8v10" />
      <path d="M4 12h24" />
    </svg>
  )
}

function RestorationIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 28V14" />
      <path d="M16 14C16 10 12 6 8 4c0 6 2 10 8 10z" />
      <path d="M16 18c0-4 4-8 8-10-0 6-2 10-8 10z" />
      <path d="M4 28h24" />
    </svg>
  )
}

function OperationsIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="16" cy="16" r="4" />
      <path d="M16 4v4M16 24v4M4 16h4M24 16h4" />
      <path d="M7.5 7.5l2.8 2.8M21.7 21.7l2.8 2.8M7.5 24.5l2.8-2.8M21.7 10.3l2.8-2.8" />
    </svg>
  )
}

function OutgrowerIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="16" cy="8" r="4" />
      <circle cx="6" cy="24" r="3" />
      <circle cx="16" cy="24" r="3" />
      <circle cx="26" cy="24" r="3" />
      <path d="M16 12v9M6 21v-5l10-4M26 21v-5l-10-4" />
    </svg>
  )
}
