import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import ScrollReveal from '../../components/ScrollReveal'
import { activities, wellnessTypes, wellnessLevels } from '../../data/wellness'
import './Wellness.css'

const pillars = [
  {
    key: 'hike',
    title: 'Forest Hikes',
    desc: 'Guided walks through restored indigenous forest. Learn about native trees, medicinal plants and ecosystem recovery while immersing yourself in nature.',
    img: '/wellness/hike-1.jpeg',
    gallery: ['/wellness/hike-2.jpg', '/wellness/hike-3.jpeg', '/wellness/hike-4.jpeg'],
  },
  {
    key: 'yoga',
    title: 'Yoga & Movement',
    desc: 'Sunrise sessions surrounded by ancient trees. From gentle beginner flows to forest bathing with breathwork, find your practice in nature.',
    img: '/wellness/yoga-1.webp',
    gallery: ['/wellness/yoga-2.jpg', '/wellness/yoga-3.avif'],
  },
  {
    key: 'breathwork',
    title: 'Breathwork',
    desc: 'Guided breathing practices in the forest canopy. Calm the nervous system, sharpen focus and reconnect with your body through intentional breath.',
    img: '/wellness/breath-1.webp',
    gallery: ['/wellness/breath-2.webp', '/wellness/breath-3.jpg'],
  },
  {
    key: 'workshop',
    title: 'Workshops & Retreats',
    desc: 'Herbal tea blending masterclasses, mindfulness intensives and multi-day wellness retreats combining movement, nature and farm-to-table meals.',
    img: '/wellness/workshop-1.jpg',
    gallery: ['/wellness/workshop-2.webp', '/wellness/workshop-3.jpeg'],
  },
]

export default function Wellness() {
  const [typeFilter, setTypeFilter] = useState('')
  const [levelFilter, setLevelFilter] = useState('')

  const filtered = activities.filter((a) => {
    if (typeFilter && a.type !== typeFilter) return false
    if (levelFilter && a.level !== levelFilter) return false
    return true
  })

  return (
    <>
      <SEO title="TereBra Wellness" path="/explore/wellness" description="Forest hikes, yoga, breathwork, workshops and wellness retreats in regenerated landscapes across Kenya." />

      {/* Hero */}
      <section className="well-hero">
        <div className="well-hero-bg">
          <img src="/wellness/hike-2.jpg" alt="Forest hike through restored indigenous landscape" loading="eager" />
          <div className="well-hero-overlay" />
        </div>
        <div className="well-hero-content wrap">
          <ScrollReveal>
            <span className="tag" style={{ background: 'rgba(255,255,255,0.15)', color: 'var(--white)', backdropFilter: 'blur(4px)' }}>Door 4</span>
            <h1>TereBra Wellness</h1>
            <p>Reconnect with nature through forest hikes, yoga, breathwork, workshops and immersive retreats in regenerated landscapes.</p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '28px', flexWrap: 'wrap' }}>
              <a href="#activities" className="btn btn-green">View upcoming activities</a>
              <a href={`https://wa.me/${(import.meta.env.VITE_WHATSAPP || '+254726535597').replace(/[^0-9]/g, '')}?text=I'm%20interested%20in%20TereBra%20Wellness`} className="btn well-btn-outline" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Four Pillars with Images */}
      <section className="wrap">
        <ScrollReveal>
          <p className="section-label text-center">Our offerings</p>
          <h2 className="text-center">Four pathways to wellness</h2>
          <p className="section-intro center">Each experience takes place in restored forests and regenerated landscapes. Nature is not the backdrop; it is the practice.</p>
        </ScrollReveal>

        <div className="well-pillars">
          {pillars.map((pillar, i) => (
            <ScrollReveal key={pillar.key} delay={i * 100}>
              <div className={`well-pillar ${i % 2 === 1 ? 'well-pillar-reverse' : ''}`}>
                <div className="well-pillar-imgs">
                  <img src={pillar.img} alt={pillar.title} className="well-pillar-main" loading="lazy" />
                  <div className="well-pillar-thumbs">
                    {pillar.gallery.map((g) => (
                      <img key={g} src={g} alt="" className="well-pillar-thumb" loading="lazy" />
                    ))}
                  </div>
                </div>
                <div className="well-pillar-body">
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                  <a href="#activities" className="btn btn-outline btn-sm" style={{ marginTop: '16px' }}>See activities</a>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Stats Band */}
      <section className="wrap">
        <ScrollReveal>
          <div className="dark-band">
            <div className="well-stats">
              {[
                { num: '4', label: 'activity types' },
                { num: '6+', label: 'upcoming events' },
                { num: '2', label: 'locations' },
                { num: '100%', label: 'in nature' },
              ].map((s) => (
                <div key={s.label} className="well-stat">
                  <strong>{s.num}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Activities Calendar */}
      <section className="wrap" id="activities">
        <ScrollReveal>
          <p className="section-label">What is coming up</p>
          <h2>Upcoming activities</h2>
          <div className="well-filters">
            <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="well-select">
              <option value="">All types</option>
              {wellnessTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <select value={levelFilter} onChange={(e) => setLevelFilter(e.target.value)} className="well-select">
              <option value="">All levels</option>
              {wellnessLevels.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
        </ScrollReveal>

        {filtered.length === 0 ? (
          <p className="well-empty">No activities match your filters. Try adjusting your selection.</p>
        ) : (
          <div className="well-activity-grid">
            {filtered.map((activity, i) => (
              <ScrollReveal key={activity.id} delay={i * 80}>
                <ActivityCard activity={activity} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </section>

      {/* Image Mosaic */}
      <section className="wrap">
        <ScrollReveal>
          <div className="well-mosaic">
            <img src="/wellness/yoga-2.jpg" alt="Yoga in nature" className="well-mosaic-lg" loading="lazy" />
            <img src="/wellness/breath-2.webp" alt="Breathwork session" className="well-mosaic-sm" loading="lazy" />
            <img src="/wellness/workshop-2.webp" alt="Wellness workshop" className="well-mosaic-sm" loading="lazy" />
            <img src="/wellness/hike-3.jpeg" alt="Forest trail" className="well-mosaic-sm" loading="lazy" />
          </div>
        </ScrollReveal>
      </section>

      {/* CTA */}
      <section className="well-cta-section">
        <div className="wrap">
          <ScrollReveal>
            <div className="well-cta">
              <div className="well-cta-body">
                <h2>Join the wellness community</h2>
                <p>Get early access to events, special rates and seasonal retreats. Connect with a community rooted in nature, movement and restoration.</p>
                <div style={{ display: 'flex', gap: '12px', marginTop: '24px', flexWrap: 'wrap' }}>
                  <a href={`https://wa.me/${(import.meta.env.VITE_WHATSAPP || '+254726535597').replace(/[^0-9]/g, '')}?text=I'd%20like%20to%20join%20the%20TereBra%20Wellness%20community`} className="btn btn-green" target="_blank" rel="noopener noreferrer">
                    Join via WhatsApp
                  </a>
                  <Link to="/contact" className="btn btn-outline">Get in touch</Link>
                </div>
              </div>
              <div className="well-cta-side">
                <img src="/wellness/yoga-1.webp" alt="Wellness experience" loading="lazy" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}

function ActivityCard({ activity }) {
  const [expanded, setExpanded] = useState(false)
  const dateStr = new Date(activity.date).toLocaleDateString('en-KE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  const typeImages = {
    Hike: '/wellness/hike-4.jpeg',
    Yoga: '/wellness/yoga-3.avif',
    Workshop: '/wellness/workshop-3.jpeg',
    Retreat: '/wellness/breath-3.jpg',
  }

  return (
    <div className="well-activity-card" onClick={() => setExpanded(!expanded)}>
      <div className="well-activity-img">
        <img src={typeImages[activity.type] || typeImages.Hike} alt={activity.title} loading="lazy" />
        <span className="well-activity-type">{activity.type}</span>
      </div>
      <div className="well-activity-body">
        <h3>{activity.title}</h3>
        <p className="well-activity-meta">{dateStr}</p>
        <p className="well-activity-meta">{activity.time} &middot; {activity.location}</p>
        <div className="well-activity-footer">
          <span className="well-activity-level">{activity.level}</span>
          <strong className="well-activity-price">KES {activity.price.toLocaleString()}</strong>
        </div>
        {expanded && (
          <div className="well-activity-expanded">
            <p>{activity.description}</p>
            <p className="well-activity-capacity">Capacity: {activity.capacity} people</p>
            <a
              href={`https://wa.me/${(import.meta.env.VITE_WHATSAPP || '+254726535597').replace(/[^0-9]/g, '')}?text=I'd%20like%20to%20register%20for%20${encodeURIComponent(activity.title)}%20on%20${activity.date}`}
              className="btn btn-green btn-sm"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              Register via WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
