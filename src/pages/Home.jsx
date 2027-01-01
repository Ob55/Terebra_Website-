import { Link } from 'react-router-dom'
import AccountBand from '../components/AccountBand.jsx'
import Reveal from '../components/Reveal.jsx'
import { v3Photos } from '../data/v3Photos.js'
import { TAGLINE } from '../data/site.js'

const doors = [
  { name: 'AgriServices', label: 'Land and agriculture', body: 'Land restoration, farm advice and sustainable agriculture in Kenya.', to: '/agriservices', color: '#4A8A25' },
  { name: 'Uzima Farm Shops', label: 'Farm-to-table food', body: 'Planned shops bringing food from Kenyan growers to your table.', to: '/uzima', color: '#C98B2E' },
  { name: 'Botanicals', label: 'Herbal teas', body: 'Seven herbal teas blended to Dr Jack Githae’s formulas.', to: '/botanicals', color: '#8B4A2B' },
  { name: 'TereBra Wellness', label: 'Mind and body', body: 'Forest hikes, yoga, workshops and retreats in nature.', to: '/wellness', color: '#1F3D2B' },
  { name: 'TereBra Shule', label: 'Learn and grow', body: 'Courses on land, farming, plants and healthy living.', to: '/shule', color: '#2B2B2B' },
]

export default function Home() {
  return (
    <div className="v3">
      <section className="hero">
        <div className="hero-bg">
          <img {...v3Photos.hero} fetchpriority="high" />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content wrap">
          <div className="hero-card">
            <span className="tag hero-tag">Wellness enterprise</span>
            <h1>{TAGLINE}</h1>
            <p>From restoring soil to herbal teas, good food and time in the forest. Five doors to natural wellbeing.</p>
            <div className="hero-actions">
              <Link to="/botanicals" className="btn btn-green">Explore Botanicals</Link>
              <Link to="/shop" className="btn btn-outline">Visit the shop</Link>
            </div>
          </div>
        </div>
      </section>

      <AccountBand />

      <section className="wrap">
        <Reveal>
          <p className="section-label">Five doors, one destination</p>
          <h2>Choose your path</h2>
        </Reveal>
        <div className="doors-grid">
          {doors.map((door, i) => (
            <Reveal key={door.to} delay={i * 80}>
              <Link to={door.to} className="door-card" style={{ '--door-color': door.color }}>
                <span className="door-num" aria-hidden="true">0{i + 1}</span>
                <h3>{door.name}</h3>
                <p className="door-label">{door.label}</p>
                <p>{door.body}</p>
                <span className="door-arrow" aria-hidden="true">&rarr;</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
