import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import ScrollReveal from '../../components/ScrollReveal'
import { teas } from '../../data/teas'
import { useCart } from '../../shop/cart'
import './Botanicals.css'

export default function Botanicals() {
  const { addItem } = useCart()

  return (
    <>
      <SEO title="Botanicals" path="/explore/botanicals" description="The Uzima Collection: seven herbal teas rooted in 56 years of indigenous botanical research by Dr Jack Githae." />

      <section className="wrap">
        <ScrollReveal>
          <h1>TereBra Botanicals</h1>
          <p className="section-intro">The Uzima Collection: seven herbal teas, each crafted from indigenous East African botanicals studied by Dr Jack Githae over 56 years. Rooted in science. Grounded in tradition.</p>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <div className="bot-intro">
            <div>
              <div className="bot-hero-card">
                <span className="bot-hero-title">Seven Teas.<br/>One Tradition.</span>
              </div>
            </div>
            <div>
              <h2>The Uzima Collection</h2>
              <p className="bot-body-text">Each tea in the Uzima Collection addresses a specific dimension of wellbeing. The blends draw on Dr Githae&rsquo;s catalogue of over 400 documented plant species, combining traditional knowledge with modern preparation methods.</p>
              <p className="bot-body-text">All teas are hand-blended in small batches, sun-dried and packed at source. 60 g per pack. KES 4,000.</p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <div className="grid g3 bot-tea-grid">
          {teas.map((tea, i) => (
            <ScrollReveal key={tea.slug} delay={i * 60}>
              <div className="card">
                <img src={tea.image} alt={tea.name} loading="lazy" className="bot-tea-img" />
                <h3>{tea.name}</h3>
                <p className="bot-tea-meaning">{tea.meaning}</p>
                <p className="bot-tea-desc">{tea.description}</p>
                <div className="bot-tea-footer">
                  <strong className="bot-tea-price">KES {tea.price.toLocaleString()}</strong>
                  <button className="btn btn-green btn-sm" onClick={() => addItem(tea.slug)}>Add to cart</button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="wrap">
        <ScrollReveal>
          <div className="health-notice">
            <strong>Health notice:</strong> These herbal teas are traditional wellness products. They are not intended to diagnose, treat, cure or prevent any disease. If you are pregnant, nursing or on medication, consult your healthcare provider before use.
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap text-center">
        <ScrollReveal>
          <Link to="/about" className="btn btn-forest">Learn About TereBra</Link>
        </ScrollReveal>
      </section>
    </>
  )
}
