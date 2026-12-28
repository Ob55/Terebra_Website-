import { useRef, useState } from 'react'
import BookingForm from '../components/BookingForm.jsx'
import Reveal from '../components/Reveal.jsx'
import { suppliedPhotos } from '../data/suppliedPhotos.js'
import { sitePhotos } from '../data/sitePhotos.js'
import { activities } from '../data/wellness.js'

const large = (p) => `${p.base}-${p.widths[0]}.webp`

const paths = [
  { photo: suppliedPhotos.hike, title: 'Forest hikes', body: 'Guided walks to learn about native trees and how land recovers.' },
  { photo: suppliedPhotos.yoga, title: 'Yoga and movement', body: 'Gentle outdoor sessions, for beginners and regulars.' },
  { photo: sitePhotos.homeForest, title: 'Forest breathwork', body: 'Slow breathing and quiet time under the trees.' },
  { photo: suppliedPhotos.herbs, title: 'Workshops and retreats', body: 'Hands-on sessions about plants and food, and longer stays in nature.' },
]

const types = [...new Set(activities.map((a) => a.type))]

export default function Wellness() {
  const [type, setType] = useState('')
  const [choice, setChoice] = useState(activities[0].title)
  const booking = useRef(null)
  const register = (what) => {
    setChoice(what)
    booking.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  return (
    <>
      <div className="v3">
        <section className="well-hero">
          <div className="well-hero-bg">
            <img src={large(suppliedPhotos.hike)} alt={suppliedPhotos.hike.alt} />
            <div className="well-hero-overlay" />
          </div>
          <div className="well-hero-content wrap">
            <div className="hero-text">
              <h1>TereBra Wellness</h1>
              <p>Reconnect with nature through forest hikes, yoga, breathwork, workshops and retreats.</p>
              <div className="hero-row">
                <div className="well-hero-badge"><span className="well-badge-dot" /><span>Coming soon</span></div>
              </div>
              <div className="hero-row">
                <a href="#book" className="btn btn-green">Register interest</a>
                <a href="#activities" className="btn well-btn-outline">View activities</a>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap">
          <Reveal className="text-center">
            <p className="section-label">What we are planning</p>
            <h2>Four pathways to wellness</h2>
          </Reveal>
          <div className="well-pillars">
            {paths.map((p, i) => (
              <Reveal key={p.title}>
                <div className={`well-pillar ${i % 2 ? 'well-pillar-reverse' : ''}`}>
                  <img src={large(p.photo)} alt={p.photo.alt} className="well-pillar-main" loading="lazy" />
                  <div className="well-pillar-body">
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="wrap" id="activities">
          <Reveal>
            <p className="section-label">Planned experiences</p>
            <h2>Activities</h2>
            <p className="section-intro" style={{ margin: '12px 0 0' }}>Dates, places and prices are still being agreed. Register and we will tell you first.</p>
          </Reveal>
          <div className="well-filters">
            <select value={type} onChange={(e) => setType(e.target.value)} className="well-select" aria-label="Type of activity">
              <option value="">All types</option>
              {types.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="well-activity-grid">
            {activities.filter((a) => !type || a.type === type).map((a) => (
              <div key={a.id} className="well-activity-card">
                <div className="well-activity-img">
                  <img src={large(suppliedPhotos[a.photo])} alt="" loading="lazy" />
                  <span className="well-activity-type">{a.type}</span>
                  <span className="well-activity-soon">Coming soon</span>
                </div>
                <div className="well-activity-body">
                  <h3>{a.title}</h3>
                  <p className="well-activity-meta">{a.time}</p>
                  <p className="well-activity-desc">{a.body}</p>
                  <div className="well-activity-footer"><span className="well-activity-level">{a.level}</span></div>
                  <button type="button" onClick={() => register(a.title)} className="btn btn-green btn-sm well-activity-cta" aria-label={`Register interest in ${a.title}`}>Register interest</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="v3">
        <section className="well-cta-section" id="book" ref={booking}>
          <div className="wrap well-cta" style={{ alignItems: 'start' }}>
            <div className="well-cta-body">
              <h2>Be the first to experience it</h2>
              <p>Choose an activity, or ask for something private for yourself, your family or your team. We reply within two working days.</p>
              <p style={{ marginTop: 16, fontSize: '0.9rem' }}>Our activities do not replace medical care. If you have a health condition, check with your doctor first.</p>
            </div>
            <div className="card"><BookingForm choice={choice} onChoice={setChoice} /></div>
          </div>
        </section>
      </div>
    </>
  )
}
