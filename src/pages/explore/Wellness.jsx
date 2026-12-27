import { useState } from 'react'
import SEO from '../../components/SEO'
import ScrollReveal from '../../components/ScrollReveal'
import { activities, wellnessTypes, wellnessLevels } from '../../data/wellness'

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
      <SEO title="TereBra Wellness" path="/explore/wellness" description="Forest hikes, yoga, mindfulness workshops and wellness retreats in nature. Upcoming activities and registration." />

      <section className="wrap">
        <ScrollReveal>
          <span className="tag" style={{ background: '#1F3D2B20', color: 'var(--forest)' }}>Door 4</span>
          <h1 style={{ marginTop: '12px' }}>TereBra Wellness</h1>
          <p className="section-intro">Reconnect with nature through forest hikes, yoga, mindfulness workshops and immersive retreats in regenerated landscapes.</p>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <h2>Upcoming activities</h2>
          <div style={{ display: 'flex', gap: '12px', marginTop: '20px', marginBottom: '32px', flexWrap: 'wrap' }}>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              style={{ padding: '8px 16px', borderRadius: '999px', border: '1px solid var(--grey-line)', fontFamily: 'var(--font-body)', fontSize: '0.9rem', background: 'var(--white)' }}
            >
              <option value="">All types</option>
              {wellnessTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              style={{ padding: '8px 16px', borderRadius: '999px', border: '1px solid var(--grey-line)', fontFamily: 'var(--font-body)', fontSize: '0.9rem', background: 'var(--white)' }}
            >
              <option value="">All levels</option>
              {wellnessLevels.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>

          {filtered.length === 0 ? (
            <p style={{ color: 'var(--grey)', textAlign: 'center', padding: '40px 0' }}>No activities match your filters. Try adjusting your selection.</p>
          ) : (
            <div className="grid g2">
              {filtered.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </div>
          )}
        </ScrollReveal>
      </section>

      <section className="wrap text-center">
        <ScrollReveal>
          <h2>Want to stay informed?</h2>
          <p className="section-intro center">Join our wellness community for early access to events and special rates.</p>
          <a href={`https://wa.me/${(import.meta.env.VITE_WHATSAPP || '+254726535597').replace(/[^0-9]/g, '')}?text=I'm%20interested%20in%20TereBra%20Wellness%20activities`} className="btn btn-green" target="_blank" rel="noopener noreferrer">
            WhatsApp us
          </a>
        </ScrollReveal>
      </section>
    </>
  )
}

function ActivityCard({ activity }) {
  const [expanded, setExpanded] = useState(false)
  const dateStr = new Date(activity.date).toLocaleDateString('en-KE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div className="card" style={{ cursor: 'pointer' }} onClick={() => setExpanded(!expanded)}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
        <div>
          <span className="tag tag-green">{activity.type}</span>
          <h3 style={{ margin: '8px 0 4px' }}>{activity.title}</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--grey)' }}>{dateStr} &middot; {activity.time}</p>
          <p style={{ fontSize: '0.85rem', color: 'var(--grey)' }}>{activity.location} &middot; {activity.level}</p>
        </div>
        <strong style={{ color: 'var(--forest)', whiteSpace: 'nowrap' }}>KES {activity.price.toLocaleString()}</strong>
      </div>
      {expanded && (
        <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--grey-line)' }}>
          <p style={{ color: 'var(--grey)', fontSize: '0.9rem' }}>{activity.description}</p>
          <p style={{ fontSize: '0.85rem', marginTop: '12px' }}>Capacity: {activity.capacity} people</p>
          <a
            href={`https://wa.me/${(import.meta.env.VITE_WHATSAPP || '+254726535597').replace(/[^0-9]/g, '')}?text=I'd%20like%20to%20register%20for%20${encodeURIComponent(activity.title)}%20on%20${activity.date}`}
            className="btn btn-green btn-sm"
            style={{ marginTop: '12px' }}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
          >
            Register via WhatsApp
          </a>
        </div>
      )}
    </div>
  )
}
