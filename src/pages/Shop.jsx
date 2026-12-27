import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import ScrollReveal from '../components/ScrollReveal'
import { useCart } from '../shop/cart'
import { getCatalogue } from '../shop/api'
import { teas } from '../data/teas'
import { doors } from '../data/doors'
import './Shop.css'

const tabs = [
  { key: 'botanicals', label: 'Botanicals' },
  { key: 'agriservices', label: 'AgriServices' },
  { key: 'uzima', label: 'Farm Shops' },
  { key: 'wellness', label: 'Wellness' },
  { key: 'shule', label: 'Shule' },
]

export default function Shop() {
  const [activeTab, setActiveTab] = useState('botanicals')
  const [catalogue, setCatalogue] = useState(null)
  const [loading, setLoading] = useState(true)
  const { items, addItem, updateQty, removeItem, count } = useCart()

  useEffect(() => {
    getCatalogue()
      .then(setCatalogue)
      .catch(() => setCatalogue({ open: false, items: [] }))
      .finally(() => setLoading(false))
  }, [])

  const shopOpen = catalogue?.open
  const getPrice = (slug) => {
    const item = catalogue?.items?.find((i) => i.slug === slug)
    return item?.price ?? null
  }
  const inStock = (slug) => {
    const item = catalogue?.items?.find((i) => i.slug === slug)
    return item?.inStock ?? false
  }

  const cartTotal = items.reduce((sum, item) => {
    const price = getPrice(item.slug) ?? teas.find((t) => t.slug === item.slug)?.price ?? 0
    return sum + price * item.qty
  }, 0)

  return (
    <>
      <SEO title="Shop" path="/shop" description="Shop TereBra Botanicals herbal teas, book consultations and wellness activities. M-Pesa checkout." />

      <section className="wrap">
        <ScrollReveal>
          <h1>Shop</h1>
          <p className="section-intro">Browse products and services across all five doors.</p>
        </ScrollReveal>

        <div className="shop-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={`shop-tab${activeTab === tab.key ? ' active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      <section className="wrap">
        {activeTab === 'botanicals' && (
          <>
            {loading ? (
              <p style={{ textAlign: 'center', color: 'var(--grey)', padding: '40px 0' }}>Loading catalogue...</p>
            ) : !shopOpen ? (
              <div className="dark-band text-center">
                <h2>Shop opening soon</h2>
                <p style={{ marginTop: '12px' }}>Our herbal teas are being prepared for sale. Check back soon or WhatsApp us for updates.</p>
              </div>
            ) : (
              <div className="grid g3">
                {teas.map((tea) => (
                  <div key={tea.slug} className="card shop-product">
                    <img src={tea.image} alt={tea.name} loading="lazy" />
                    <h3>{tea.name}</h3>
                    <p className="tea-meaning">{tea.meaning}</p>
                    <p className="tea-desc">{tea.description}</p>
                    <div className="product-footer">
                      <strong>KES {(getPrice(tea.slug) ?? tea.price).toLocaleString()}</strong>
                      {inStock(tea.slug) ? (
                        <button className="btn btn-green btn-sm" onClick={() => addItem(tea.slug)}>Add to cart</button>
                      ) : (
                        <span className="tag" style={{ background: 'var(--grey-light)', color: 'var(--grey)' }}>Out of stock</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="health-notice" style={{ marginTop: '32px' }}>
              <strong>Health notice:</strong> These herbal teas are traditional wellness products. They are not intended to diagnose, treat, cure or prevent any disease.
            </div>
          </>
        )}

        {activeTab !== 'botanicals' && (
          <div className="text-center" style={{ padding: '60px 0' }}>
            <h2>{doors.find((d) => d.key === activeTab)?.name}</h2>
            <p style={{ color: 'var(--grey)', marginTop: '12px', maxWidth: '480px', marginLeft: 'auto', marginRight: 'auto' }}>
              {doors.find((d) => d.key === activeTab)?.description}
            </p>
            <Link to={doors.find((d) => d.key === activeTab)?.path} className="btn btn-outline" style={{ marginTop: '24px' }}>
              Learn more
            </Link>
          </div>
        )}
      </section>

      {count > 0 && (
        <div className="cart-bar wrap">
          <div className="cart-bar-inner">
            <div className="cart-summary">
              <strong>{count} item{count !== 1 ? 's' : ''}</strong>
              <span>KES {cartTotal.toLocaleString()}</span>
            </div>
            <div className="cart-items-mini">
              {items.map((item) => {
                const tea = teas.find((t) => t.slug === item.slug)
                return (
                  <div key={item.slug} className="cart-item-mini">
                    <span>{tea?.name ?? item.slug}</span>
                    <div className="qty-controls">
                      <button onClick={() => updateQty(item.slug, item.qty - 1)}>-</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.slug, item.qty + 1)}>+</button>
                    </div>
                    <button className="cart-remove" onClick={() => removeItem(item.slug)}>&times;</button>
                  </div>
                )
              })}
            </div>
            <Link to="/checkout/new" className="btn btn-green">Checkout</Link>
          </div>
        </div>
      )}
    </>
  )
}
