import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { serviceIcons } from '../components/icons/Icons.jsx'
import { consultancy, expertise } from '../data/consultancy.js'

export default function Consultancy() {
  return (
    <div className="v3">
      <section className="wrap page-top">
        <p className="section-label">Services</p>
        <h1>Consultancy</h1>
        <p className="section-intro" style={{ margin: '20px 0 28px' }}>We advise farms, landowners and organisations on restoring land and building agricultural enterprises that are good for people, animals and the environment.</p>
        <Link to="/consultation" className="btn btn-green">Book a consultation</Link>
      </section>

      <section className="wrap">
        <Reveal><h2>Areas of expertise</h2></Reveal>
        <div className="grid g2" style={{ marginTop: 24 }}>
          {expertise.map((area, i) => (
            <Reveal key={area} delay={(i % 2) * 60}>
              <div className="card tick-card"><span aria-hidden="true">✓</span>{area}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap">
        <Reveal><h2>What we can help with</h2></Reveal>
        <div className="grid g3" style={{ marginTop: 24 }}>
          {consultancy.map((s, i) => {
            const Icon = serviceIcons[s.icon]
            return (
              <Reveal key={s.title} delay={(i % 3) * 60}>
                <div className="cap-card">
                  <div className="cap-icon"><Icon width={30} height={30} aria-hidden="true" /></div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="wrap">
        <Reveal className="dark-band text-center">
          <h2>Let us talk about your project</h2>
          <p style={{ maxWidth: 560, margin: '16px auto 24px' }}>Most work begins with a conversation and a site visit. We look at the soil, the water and what already grows, then write up what we recommend.</p>
          <Link to="/consultation" className="btn btn-green">Book a consultation</Link>
        </Reveal>
      </section>
    </div>
  )
}
