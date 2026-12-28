import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { serviceIcons } from '../components/icons/Icons.jsx'
import { suppliedPhotos } from '../data/suppliedPhotos.js'
import { v3Photos } from '../data/v3Photos.js'

// Layout from Dennis's v3 design. No shop is open, so everything here is a plan. Claims such as "100%
// traceable" and "0 synthetic chemicals", and prices, are left out until confirmed (docs/sign-off.md).
const journey = [
  { title: 'Seed', body: 'Indigenous varieties chosen for flavour, nutrition and the local climate.' },
  { title: 'Soil', body: 'Compost and cover crops that build living soil.' },
  { title: 'Grow', body: 'Kenyan growers producing food close to the land they know.' },
  { title: 'Harvest', body: 'Picked when ready and handled with care.' },
  { title: 'Shop', body: 'On the shelf with the story of who grew it and where.' },
  { title: 'Table', body: 'Good food for your family, with value going back to the grower.' },
]

const shelves = [
  { icon: '🥬', title: 'Fresh produce', body: 'Seasonal vegetables, fruits and herbs.', items: ['Leafy greens', 'Tomatoes', 'Avocados', 'Root vegetables', 'Herbs'] },
  { icon: '🌾', title: 'Indigenous grains', body: 'Traditional grains that have fed communities for generations.', items: ['Finger millet', 'Sorghum', 'Amaranth'] },
  { icon: '🍵', title: 'Herbal teas', body: 'Dr Githae’s teas for everyday moments.', items: ['The Uzima Collection', 'From TereBra Botanicals'] },
  { icon: '🍯', title: 'Pantry staples', body: 'Everyday basics from Kenyan producers.', items: ['Honey', 'Cooking oils', 'Dried legumes', 'Spices'] },
]

// The design's six commitments, worded as aims because no shop is open.
const aims = [
  { icon: 'advisory', title: 'Know your grower', body: 'We want you to see who grew your food, and where.' },
  { icon: 'farming', title: 'Care for the soil', body: 'We want to work with growers who look after their land.' },
  { icon: 'nursery', title: 'Indigenous varieties', body: 'We want traditional grains, greens and roots on the shelf.' },
  { icon: 'restore', title: 'In season', body: 'We want the selection to follow the growing seasons.' },
  { icon: 'community', title: 'Fair returns', body: 'We want growers to share in the value of what they grow.' },
  { icon: 'valuechain', title: 'Less waste', body: 'We want packaging that can be used again or composted.' },
]

export default function Uzima() {
  return (
    <div className="v3">
      <section className="uzima-hero">
        <div className="uzima-hero-bg">
          <img {...v3Photos.shop} />
          <div className="uzima-hero-overlay" />
        </div>
        <div className="uzima-hero-content wrap">
          <div className="hero-text">
            <h1>Uzima Farm Shops</h1>
            <p className="uzima-hero-sub">From our villages to your dinner table. We are planning farm shops that link rural growers with city families.</p>
            <div className="hero-row">
              <div className="uzima-hero-badge"><span className="uzima-badge-dot" /><span>Planned</span></div>
              <Link to="/contact?type=products" className="btn btn-green">Register interest</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="uzima-vision">
        <div className="wrap">
          <Reveal className="uzima-vision-inner">
            <div className="uzima-vision-text">
              <p className="section-label">The vision</p>
              <h2>Know your food</h2>
              <p>Uzima means wholeness. We want you to know who grew your food and how. No shop is open yet, and we will list each one here when it opens.</p>
            </div>
            <div className="uzima-vision-img">
              <img src={`${suppliedPhotos.farmShop.base}-960.webp`} alt={suppliedPhotos.farmShop.alt} loading="lazy" />
              <p className="photo-note">{suppliedPhotos.farmShop.caption}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="wrap">
        <Reveal className="text-center">
          <p className="section-label">The plan</p>
          <h2>From seed to table</h2>
        </Reveal>
        <div className="uzima-timeline">
          <div className="uzima-timeline-line" />
          {journey.map((s, i) => (
            <Reveal key={s.title}>
              <div className={`uzima-tl-item ${i % 2 ? 'uzima-tl-right' : 'uzima-tl-left'}`}>
                <div className="uzima-tl-dot" aria-hidden="true">0{i + 1}</div>
                <div className="uzima-tl-card"><h3>{s.title}</h3><p>{s.body}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="uzima-cat-section">
        <div className="wrap">
          <Reveal className="text-center">
            <p className="section-label">What we hope to stock</p>
            <h2>Four shelves to start with</h2>
          </Reveal>
          <div className="uzima-cat-grid">
            {shelves.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div className="uzima-cat-card">
                  <div className="uzima-cat-icon" aria-hidden="true">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <ul className="uzima-cat-items">{s.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap">
        <Reveal className="text-center">
          <p className="section-label">What we are aiming for</p>
          <h2>Six commitments</h2>
        </Reveal>
        <div className="uzima-values">
          {aims.map((v, i) => {
            const Icon = serviceIcons[v.icon]
            return (
              <Reveal key={v.title} delay={i * 60}>
                <div className="uzima-val-card">
                  <div className="uzima-val-icon"><Icon width={26} height={26} aria-hidden="true" /></div>
                  <h3>{v.title}</h3>
                  <p>{v.body}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="uzima-cta-section">
        <div className="wrap">
          <Reveal className="uzima-cta-card">
            <div className="uzima-cta-left">
              <h2>Be the first to shop</h2>
              <p>Tell us where you would shop, or what you grow and could supply. We will let you know when the first shop opens.</p>
              <div className="uzima-cta-buttons">
                <Link to="/contact?type=products" className="btn btn-green">Register interest</Link>
                <Link to="/botanicals" className="btn btn-outline">Browse Botanicals</Link>
              </div>
            </div>
            <div className="uzima-cta-checklist">
              <h3 className="card-title">What we are planning</h3>
              <ul>
                <li>The story of who grew each item</li>
                <li>Fresh produce in season</li>
                <li>Indigenous grains and herbal teas</li>
                <li>A fair share for growers</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
