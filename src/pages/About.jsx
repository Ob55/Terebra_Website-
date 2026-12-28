import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { pillars } from '../data/pillars.js'
import { v3Photos } from '../data/v3Photos.js'

// Layout from Dennis's v3 design, with the approved words. "40 years" and similar figures are left out
// until confirmed (docs/sign-off.md). The founders' sentence is used exactly as supplied.
const FOUNDERS =
  'TereBra’s founders share a deep passion for restoring Africa’s land with its own indigenous trees and shrubs, and for carrying the wisdom of those plants into everyday life.'

const values = [
  { title: 'Land first', body: 'Everything starts with restoring degraded land using indigenous trees and shrubs.' },
  { title: 'Knowledge is heritage', body: 'African indigenous knowledge of plants is valuable, and we work to preserve it with the people who hold it.' },
  { title: 'Nature in daily life', body: 'Our work connects people to the plants and the land they come from.' },
  { title: 'Communities share the value', body: 'Growers, collectors and knowledge keepers benefit from the work.' },
  { title: 'Respect for science', body: 'We welcome research into traditional knowledge and present our work honestly.' },
  { title: 'For generations', body: 'We want those who come after us to inherit fertile land and living knowledge.' },
]

const colors = ['#4A8A25', '#6BBA36', '#C98B2E', '#8B4A2B', '#2E5239', '#5E6158', '#1F3D2B']

export default function About() {
  return (
    <div className="v3">
      <section className="wrap page-top">
        <p className="section-label">About TereBra</p>
        <h1>Rooted in Africa. Committed to life.</h1>
        <p className="section-intro" style={{ margin: '20px 0 0' }}>TereBra is an African enterprise built around the wholeness of life. Healthy land, good food, indigenous plants and people’s wellbeing belong together.</p>
      </section>

      <section className="wrap">
        <Reveal className="agri-split">
          <div className="agri-split-body">
            <h2>Why we exist</h2>
            <p>{FOUNDERS}</p>
            <Link to="/knowledge-keepers" className="btn btn-forest" style={{ marginTop: 24 }}>Meet the Knowledge Keepers</Link>
          </div>
          <div className="agri-split-img">
            <img {...v3Photos.solar} loading="lazy" />
            <p className="photo-note">Crops growing beneath solar panels.</p>
          </div>
        </Reveal>
      </section>

      <section className="wrap">
        <Reveal className="dark-band text-center">
          <h2>Mission</h2>
          <p style={{ maxWidth: 640, marginTop: 16, marginBottom: 40 }}>To restore the land and create harmony between nature and people by regenerating degraded landscapes with African indigenous plants, safeguarding the knowledge that comes with them, and carrying that wisdom into everyday life.</p>
          <h2>Vision</h2>
          <p style={{ maxWidth: 640, marginTop: 16 }}>A society that understands the value of what sustains it, in which future generations inherit fertile land, abundant indigenous plants, living knowledge and thriving communities.</p>
        </Reveal>
      </section>

      <section className="wrap">
        <Reveal><h2 className="text-center">Our values</h2></Reveal>
        <div className="grid g3" style={{ marginTop: 32 }}>
          {values.map((v, i) => (
            <Reveal key={v.title} delay={(i % 3) * 60}>
              <div className="card">
                <h3 style={{ marginBottom: 8 }}>{v.title}</h3>
                <p style={{ color: 'var(--grey)', fontSize: '0.92rem' }}>{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap">
        <Reveal className="text-center">
          <p className="section-label">360° approach</p>
          <h2>Seven pillars, one circle of care</h2>
          <p className="section-intro center">Each pillar feeds the next, and the last leads back to the first.</p>
        </Reveal>
        <div className="pillars-circle">
          <div className="pillars-hub"><span className="pillars-hub-label">360°</span><span className="pillars-hub-sub">Uzima</span></div>
          <svg className="pillars-ring" viewBox="0 0 400 400" fill="none" aria-hidden="true">
            <circle cx="200" cy="200" r="152" stroke="var(--green)" strokeWidth="1.5" strokeDasharray="6 8" opacity="0.5" />
          </svg>
          {pillars.map((p, i) => {
            const angle = ((i * 360) / 7 - 90) * (Math.PI / 180)
            const at = (n) => `${(50 + 38 * n).toFixed(2)}%`
            return (
              <div key={p.id} className="pillar-node" style={{ left: at(Math.cos(angle)), top: at(Math.sin(angle)), '--pillar-color': colors[i] }}>
                <div className="pillar-node-dot" />
                <div className="pillar-node-label"><strong>{p.name}</strong></div>
              </div>
            )
          })}
        </div>
        <div className="pillars-detail-grid">
          {pillars.map((p, i) => (
            <Link key={p.id} to={`/360-approach#${p.id}`} className="pillar-detail-card" style={{ '--pillar-color': colors[i] }}>
              <div className="pillar-detail-accent" />
              <h3 className="pillar-detail-name">{p.name}</h3>
              <p className="pillar-detail-desc">{p.line}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap">
        <Reveal className="dark-band text-center">
          <h2>The cycle never ends</h2>
          <p style={{ maxWidth: 560, margin: '16px auto 24px' }}>Healthy land grows good food and useful plants. What people learn from them helps restore more land.</p>
          <Link to="/our-brands" className="btn btn-green">Explore our doors</Link>
        </Reveal>
      </section>
    </div>
  )
}
