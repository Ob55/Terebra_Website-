import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import HealthDisclaimer from '../components/HealthDisclaimer.jsx'
import { expertise } from '../data/consultancy.js'
import { shopSections } from '../data/shopSections.js'
import { shopItems } from '../data/uzima.js'
import { v3Photos } from '../data/v3Photos.js'
import TeaCard from '../shop/TeaCard.jsx'

// Dennis's v3 tabs over our own cart (shop/ShopContext.jsx) and checkout. Only the teas use the cart
// (docs/shop.md); everything else is arranged with our team. /shop#uzima opens a tab.
const tabs = [...shopSections].sort((a, b) => (b.id === 'botanicals') - (a.id === 'botanicals'))

export default function Shop() {
  const { hash } = useLocation()
  const [active, setActive] = useState('botanicals')
  useEffect(() => {
    if (tabs.some((t) => `#${t.id}` === hash)) setActive(hash.slice(1))
  }, [hash])
  const section = tabs.find((t) => t.id === active)

  return (
    <div className="v3">
      <section className="wrap page-top">
        <h1>Shop</h1>
        <p className="section-intro" style={{ margin: '16px 0 0' }}>Herbal teas, trees and advice for your land, food from Kenyan growers, activities and courses.</p>
        <div className="shop-tabs" role="group" aria-label="Shop sections">
          {tabs.map((t) => (
            <button key={t.id} type="button" aria-pressed={t.id === active} className={`shop-tab${t.id === active ? ' active' : ''}`} onClick={() => setActive(t.id)}>
              {t.name}
            </button>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 16, paddingBottom: 72 }}>
        <div className="shop-section-header">
          <div>
            <h2>{section.title}</h2>
            <p>{section.intro}</p>
          </div>
          <Link to={`/${section.id}`} className="btn btn-outline btn-sm">Learn more</Link>
        </div>
        {section.items ? (
          <div className="grid g3">
            {section.items.map((item) => (
              <div key={item.title} className="card shop-product shop-service">
                {item.photo && <img src={v3Photos[item.photo].src} alt="" loading="lazy" />}
                {item.status && <span className="tag tag-gold">{item.status}</span>}
                <h3>{item.title}</h3>
                <p className="shop-svc-desc">{item.body}</p>
                <div className="product-footer"><Link to={item.to} className="btn btn-green btn-sm">{item.action}</Link></div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid g4">{shopItems.map((tea) => <TeaCard key={tea.slug} tea={tea} />)}</div>
            <HealthDisclaimer className="mt-10" />
          </>
        )}
        {section.id === 'agriservices' && (
          <div className="shop-areas-band">
            <h3>Areas of expertise</h3>
            <div className="shop-areas-list">{expertise.map((a) => <span key={a} className="shop-area-tag">{a}</span>)}</div>
            <Link to="/consultation" className="btn btn-forest btn-sm">Book a consultation</Link>
          </div>
        )}
      </section>
    </div>
  )
}
