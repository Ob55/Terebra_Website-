import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { brands, knowledgePlatform } from '../data/brands.js'
import { doors } from '../data/doors.js'
import { TAGLINE } from '../data/site.js'

const programmes = doors.filter((d) => ['/wellness', '/shule'].includes(d.to))

export default function OurBrands() {
  return (
    <div className="v3">
      <section className="wrap page-top">
        <p className="section-label">Our brands</p>
        <h1>One enterprise, five doors</h1>
        <p className="section-intro" style={{ margin: '20px 0 0' }}>TereBra brings three commercial brands and two programmes together under one name.</p>
      </section>

      <section className="wrap">
        <Reveal className="dark-band text-center">
          <p className="section-label">Master brand</p>
          <h2>TereBra</h2>
          <p className="band-quote">{TAGLINE}</p>
          <p style={{ maxWidth: 560, margin: '16px auto 0' }}>One enterprise whose parts support each other, with value flowing back to rural producers and the land.</p>
        </Reveal>
      </section>

      <section className="wrap">
        <Reveal><h2>Commercial brands</h2></Reveal>
        <div className="grid g3" style={{ marginTop: 24 }}>
          {brands.map((b, i) => (
            <Reveal key={b.id} delay={i * 60}>
              <div className="card">
                <span className="tag tag-green">Door {i + 1} · {b.status}</span>
                <h3 className="card-title" style={{ marginTop: 14 }}>{b.name}</h3>
                <p className="card-text">{b.body}</p>
                <Link to={b.cta.to} className="text-link" style={{ display: 'inline-block', marginTop: 16 }}>{b.cta.label}</Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap">
        <Reveal><h2>Programmes</h2></Reveal>
        <div className="grid g2" style={{ marginTop: 24 }}>
          {programmes.map((d, i) => (
            <Reveal key={d.to} delay={i * 60}>
              <div className="card">
                <span className="tag tag-gold">Door {i + 4}</span>
                <h3 className="card-title" style={{ marginTop: 14 }}>{d.name}</h3>
                <p className="card-text">{d.thread}</p>
                <Link to={d.to} className="text-link" style={{ display: 'inline-block', marginTop: 16 }}>Explore {d.name}</Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap">
        <Reveal className="card">
          <p className="section-label">{knowledgePlatform.line}</p>
          <h2>{knowledgePlatform.name}</h2>
          <p style={{ maxWidth: 720, margin: '16px 0 24px' }}>{knowledgePlatform.body}</p>
          <Link to="/contact?type=partnership" className="btn btn-green">Partner with us</Link>
        </Reveal>
      </section>
    </div>
  )
}
