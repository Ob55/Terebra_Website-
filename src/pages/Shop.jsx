import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import ScrollReveal from '../components/ScrollReveal'
import { useCart } from '../shop/cart'
import { getCatalogue, submitEnquiry } from '../shop/api'
import { teas } from '../data/teas'
import { services, consultancyAreas } from '../data/services'
import { activities } from '../data/wellness'
import { courses } from '../data/courses'
import './Shop.css'

const tabs = [
  { key: 'botanicals', label: 'Botanicals' },
  { key: 'agriservices', label: 'AgriServices' },
  { key: 'uzima', label: 'Farm Shops' },
  { key: 'wellness', label: 'Wellness' },
  { key: 'shule', label: 'Shule' },
]

const farmCategories = [
  { key: 'vegetables', name: 'Fresh Vegetables', desc: 'Regeneratively grown kale, spinach, tomatoes, onions and seasonal greens. Harvested daily.', price: 'From KES 100' },
  { key: 'fruits', name: 'Fruits', desc: 'Tree-ripened avocados, mangoes, passion fruit and bananas from TereBra orchards.', price: 'From KES 150' },
  { key: 'grains', name: 'Indigenous Grains', desc: 'Finger millet, sorghum, amaranth and other nutrient-dense grains grown without synthetic inputs.', price: 'From KES 300/kg' },
  { key: 'herbs', name: 'Fresh Herbs & Spices', desc: 'Farm-fresh rosemary, basil, lemongrass, turmeric and indigenous herbs for cooking and wellness.', price: 'From KES 80' },
  { key: 'honey', name: 'Raw Honey', desc: 'Unprocessed honey from hives in restored forest. Single-origin, traceable to apiary.', price: 'KES 1,500/500g' },
  { key: 'eggs', name: 'Free-Range Eggs', desc: 'From hens raised on pasture with supplemental organic feed. No hormones or antibiotics.', price: 'KES 500/tray' },
]

function EnquiryForm({ type, item, onClose }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) return
    setStatus('sending')
    try {
      await submitEnquiry({
        type,
        item: item || type,
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || undefined,
        message: form.message.trim() || undefined,
      })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="enquiry-success">
        <strong>Thank you!</strong>
        <p>We have received your interest and will be in touch shortly.</p>
        <button className="btn btn-outline btn-sm" onClick={onClose}>Close</button>
      </div>
    )
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Name *</label>
        <input type="text" value={form.name} onChange={set('name')} required />
      </div>
      <div className="form-group">
        <label>Phone *</label>
        <input type="tel" value={form.phone} onChange={set('phone')} placeholder="0712 345 678" required />
      </div>
      <div className="form-group">
        <label>Email</label>
        <input type="email" value={form.email} onChange={set('email')} />
      </div>
      <div className="form-group">
        <label>Message</label>
        <textarea value={form.message} onChange={set('message')} rows={2} placeholder="Any specific requirements or questions" />
      </div>
      <div className="enquiry-actions">
        <button type="submit" className="btn btn-green btn-sm" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : 'Submit'}
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>Cancel</button>
        {status === 'error' && <p className="form-error">Could not send. Try again or WhatsApp us.</p>}
      </div>
    </form>
  )
}

export default function Shop() {
  const [activeTab, setActiveTab] = useState('botanicals')
  const [catalogue, setCatalogue] = useState(null)
  const [loading, setLoading] = useState(true)
  const [enquiryFor, setEnquiryFor] = useState(null)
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
      <SEO title="Shop" path="/shop" description="Shop TereBra products and services: herbal teas, agri consultancy, farm produce, wellness activities and courses. M-Pesa checkout." />

      <section className="wrap">
        <ScrollReveal>
          <h1>Shop</h1>
          <p className="section-intro">Browse all products and services across TereBra's five doors. Purchase teas directly or register interest for services and upcoming offerings.</p>
        </ScrollReveal>

        <div className="shop-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={`shop-tab${activeTab === tab.key ? ' active' : ''}`}
              onClick={() => { setActiveTab(tab.key); setEnquiryFor(null) }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      <section className="wrap">
        {activeTab === 'botanicals' && (
          <>
            <div className="shop-section-header">
              <div>
                <h2>Herbal Teas</h2>
                <p>The Uzima Collection: seven teas rooted in 56 years of indigenous botanical research. 60 g per pack.</p>
              </div>
              <Link to="/explore/botanicals" className="btn btn-outline btn-sm">Learn more</Link>
            </div>
            {loading ? (
              <p className="shop-loading">Loading catalogue...</p>
            ) : !shopOpen ? (
              <div className="dark-band text-center">
                <h2>Shop opening soon</h2>
                <p className="shop-soon-text">Our herbal teas are being prepared for sale. Check back soon or WhatsApp us for updates.</p>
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
                        <span className="tag tag-grey">Out of stock</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="health-notice shop-health-notice">
              <strong>Health notice:</strong> These herbal teas are traditional wellness products. They are not intended to diagnose, treat, cure or prevent any disease.
            </div>
          </>
        )}

        {activeTab === 'agriservices' && (
          <>
            <div className="shop-section-header">
              <div>
                <h2>Consultancy Services</h2>
                <p>Institutional-grade agricultural and land management services. Book a consultation or request a proposal.</p>
              </div>
              <Link to="/explore/agriservices" className="btn btn-outline btn-sm">Learn more</Link>
            </div>
            <div className="grid g3">
              {services.map((svc) => (
                <div key={svc.key} className="card shop-service">
                  <span className="tag tag-green">Consultancy</span>
                  <h3>{svc.title}</h3>
                  <p className="shop-svc-desc">{svc.description}</p>
                  <div className="product-footer">
                    <span className="shop-price-tbd">Pricing on request</span>
                    {enquiryFor === svc.key ? (
                      <div className="shop-enquiry-inline">
                        <EnquiryForm type="consultation" item={svc.title} onClose={() => setEnquiryFor(null)} />
                      </div>
                    ) : (
                      <button className="btn btn-green btn-sm" onClick={() => setEnquiryFor(svc.key)}>Book consultation</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="shop-areas-band">
              <h3>Areas of expertise</h3>
              <div className="shop-areas-list">
                {consultancyAreas.map((area) => (
                  <span key={area} className="shop-area-tag">{area}</span>
                ))}
              </div>
              <Link to="/services/book" className="btn btn-forest btn-sm">Book a free discovery call</Link>
            </div>
          </>
        )}

        {activeTab === 'uzima' && (
          <>
            <div className="shop-section-header">
              <div>
                <h2>Farm Produce</h2>
                <p>Regeneratively grown produce direct from TereBra farms. Zero synthetic chemicals. Full provenance on every item.</p>
              </div>
              <Link to="/explore/uzima" className="btn btn-outline btn-sm">Learn more</Link>
            </div>
            <div className="dark-band text-center shop-coming-soon">
              <span className="tag tag-gold">Coming Soon</span>
              <h2>Uzima Farm Shops are opening soon</h2>
              <p className="shop-soon-text">Register your interest below and we will notify you when fresh produce is available for order.</p>
            </div>
            <div className="grid g3">
              {farmCategories.map((cat) => (
                <div key={cat.key} className="card shop-product">
                  <span className="tag tag-soil">{cat.price}</span>
                  <h3>{cat.name}</h3>
                  <p className="shop-svc-desc">{cat.desc}</p>
                  <div className="product-footer">
                    <span className="tag tag-gold">Coming Soon</span>
                    {enquiryFor === cat.key ? (
                      <div className="shop-enquiry-inline">
                        <EnquiryForm type="products" item={cat.name} onClose={() => setEnquiryFor(null)} />
                      </div>
                    ) : (
                      <button className="btn btn-outline btn-sm" onClick={() => setEnquiryFor(cat.key)}>Register interest</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'wellness' && (
          <>
            <div className="shop-section-header">
              <div>
                <h2>Wellness Activities</h2>
                <p>Forest hikes, yoga, breathwork, workshops and retreats in restored indigenous forest.</p>
              </div>
              <Link to="/explore/wellness" className="btn btn-outline btn-sm">Learn more</Link>
            </div>
            <div className="grid g3">
              {activities.map((act) => (
                <div key={act.id} className="card shop-product">
                  <img src={act.img} alt={act.title} loading="lazy" />
                  <div className="shop-act-meta">
                    <span className="tag tag-green">{act.type}</span>
                    <span className="tag tag-grey">{act.level}</span>
                  </div>
                  <h3>{act.title}</h3>
                  <p className="shop-svc-desc">{act.description}</p>
                  <div className="shop-act-details">
                    <span>{act.time}</span>
                    <span>{act.location}</span>
                    <span>Max {act.capacity} people</span>
                  </div>
                  <div className="product-footer">
                    <span className="shop-price-tbd">{act.price ? `KES ${act.price.toLocaleString()}` : 'TBD'}</span>
                    {enquiryFor === act.id ? (
                      <div className="shop-enquiry-inline">
                        <EnquiryForm type="wellness" item={act.title} onClose={() => setEnquiryFor(null)} />
                      </div>
                    ) : (
                      <button className="btn btn-green btn-sm" onClick={() => setEnquiryFor(act.id)}>Register interest</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'shule' && (
          <>
            <div className="shop-section-header">
              <div>
                <h2>Courses & Education</h2>
                <p>Learn regenerative agriculture, herbal science, nutrition and sustainable living from practitioners.</p>
              </div>
              <Link to="/explore/shule" className="btn btn-outline btn-sm">Learn more</Link>
            </div>
            <div className="grid g3">
              {courses.map((course) => (
                <div key={course.key} className="card shop-product">
                  <img src={course.img} alt={course.title} loading="lazy" />
                  <div className="shop-act-meta">
                    <span className="tag tag-green">{course.duration}</span>
                    <span className="tag tag-grey">{course.level}</span>
                  </div>
                  <h3>{course.title}</h3>
                  <p className="shop-svc-desc">{course.description}</p>
                  <div className="product-footer">
                    <span className="shop-price-tbd">TBD</span>
                    {enquiryFor === course.key ? (
                      <div className="shop-enquiry-inline">
                        <EnquiryForm type="courses" item={course.title} onClose={() => setEnquiryFor(null)} />
                      </div>
                    ) : (
                      <button className="btn btn-green btn-sm" onClick={() => setEnquiryFor(course.key)}>Register interest</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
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
