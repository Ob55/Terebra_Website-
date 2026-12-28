import { Link } from 'react-router-dom'
import Photo from '../components/Photo.jsx'
import Reveal from '../components/Reveal.jsx'
import { doors } from '../data/doors.js'
import { pillarPhotos } from '../data/pillarPhotos.js'
import { pillars } from '../data/pillars.js'

export default function ThreeSixty() {
  return (
    <div className="v3">
      <section className="wrap page-top">
        <p className="section-label">360° approach</p>
        <h1>Seven pillars, one circle of care</h1>
        <p className="section-intro" style={{ margin: '20px 0 0' }}>Every pillar strengthens the others. Restored land grows good food, good food supports wellbeing, and what people learn helps them restore more land.</p>
      </section>

      {pillars.map((p, i) => {
        const door = doors.find((d) => d.to === p.door)
        return (
          <section key={p.id} id={p.id} className="wrap" style={{ scrollMarginTop: 72 }}>
            <Reveal className={`pillar-row${i % 2 ? ' pillar-row-flip' : ''}`}>
              <Photo photo={pillarPhotos[p.id]} />
              <div>
                <span className="tag tag-green">{p.name}</span>
                <h2 style={{ margin: '14px 0 12px' }}>{p.line}</h2>
                <p>{p.detail}</p>
                <Link to={p.door} className="text-link" style={{ display: 'inline-block', marginTop: 16 }}>Go to {door.name}</Link>
              </div>
            </Reveal>
          </section>
        )
      })}

      <section className="wrap">
        <Reveal className="dark-band text-center">
          <h2>The cycle never ends</h2>
          <p style={{ maxWidth: 560, margin: '16px auto 24px' }}>Each pillar feeds the next, and the last leads back to the first.</p>
          <Link to="/contact?type=partnership" className="btn btn-green">Work with us</Link>
        </Reveal>
      </section>
    </div>
  )
}
