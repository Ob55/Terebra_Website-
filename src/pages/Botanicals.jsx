import { Link } from 'react-router-dom'
import HealthDisclaimer from '../components/HealthDisclaimer.jsx'
import Photo from '../components/Photo.jsx'
import AccountBand from '../components/AccountBand.jsx'
import Reveal from '../components/Reveal.jsx'
import { productPhotos } from '../data/productPhotos.js'
import { uzimaTeas } from '../data/uzima.js'
import TeaCard from '../shop/TeaCard.jsx'

export default function Botanicals() {
  return (
    <div className="v3">
      <section className="wrap page-top">
        <div className="bot-intro">
          <div>
            <h1>TereBra Botanicals</h1>
            <p className="section-intro" style={{ margin: '20px 0 28px' }}>The Uzima Collection is seven caffeine-free herbal teas, blended to Dr Jack Githae’s formulas. Each 60 g pack makes 14 servings.</p>
            <Link to="/knowledge-keepers" className="btn btn-forest">Read Dr Githae’s story</Link>
          </div>
          <Photo photo={productPhotos.close} />
        </div>
      </section>

      <section className="wrap">
        <Reveal>
          <p className="section-label">The Uzima Collection</p>
          <h2>Seven teas, one tradition</h2>
        </Reveal>
        <div className="grid g4" style={{ marginTop: 32 }}>
          {uzimaTeas.map((tea, i) => <Reveal key={tea.slug} delay={(i % 4) * 60}><TeaCard tea={tea} /></Reveal>)}
        </div>
        <HealthDisclaimer className="mt-10" />
      </section>

      <AccountBand />

      <section className="wrap text-center">
        <Link to="/about" className="btn btn-forest">Learn about TereBra</Link>
      </section>
    </div>
  )
}
