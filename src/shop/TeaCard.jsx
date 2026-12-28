import { Link } from 'react-router-dom'
import { AddButton } from './AddToCart.jsx'
import { kes } from './ShopContext.jsx'

/** One tea. It can be added to the cart only with `onSale: true` in data/uzima.js. */
export default function TeaCard({ tea }) {
  return (
    <div className="card tea-card">
      <img src={`${tea.pack.base}-600.webp`} alt={tea.pack.alt} width="600" height="800" loading="lazy" />
      <h3>{tea.name} {tea.descriptor}</h3>
      <p className="tea-meaning">{tea.name}, {tea.meaning}</p>
      <div className="product-footer">
        <strong>{kes(tea.price)}</strong>
        {tea.onSale ? <AddButton tea={tea} /> : <span className="tea-soon">On sale soon</span>}
      </div>
      {!tea.onSale && <Link to="/contact?type=products" className="text-link">Join the waitlist</Link>}
    </div>
  )
}
