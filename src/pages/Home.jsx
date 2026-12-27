import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import ScrollReveal from '../components/ScrollReveal'
import { doors } from '../data/doors'
import './Home.css'

export default function Home() {
  return (
    <>
      <SEO path="/" />

      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <img src="/hero/nursery-1200.webp" alt="TereBra nursery in the highlands" loading="eager" fetchPriority="high" />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content wrap">
          <div className="hero-card">
            <span className="tag tag-green">Wellness enterprise</span>
            <h1>Quantum wellness<br />from nature to soul.</h1>
            <p>From soil restoration to herbal science, farm-to-table food to forest retreats. Five integrated doors to natural wellbeing.</p>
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
          <h2>Choose your path</h2>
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
    </>
  )
}
