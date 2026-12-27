import { Link } from 'react-router-dom'
import { site } from '../data/site'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/logo-light.png" alt="TereBra" width="140" height="46" />
            <p>{site.tagline}</p>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><Link to="/explore/agriservices">AgriServices</Link></li>
              <li><Link to="/explore/uzima">Farm Shops</Link></li>
              <li><Link to="/explore/botanicals">Botanicals</Link></li>
              <li><Link to="/explore/wellness">Wellness</Link></li>
              <li><Link to="/explore/shule">Shule</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/shop">Shop</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Get in touch</h4>
            <ul>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>
              <li>{site.address}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 TereBra Ltd. All rights reserved.</p>
          <div className="footer-powered">
            <span>Powered by</span>
            <img src="/ignis-logo.png" alt="Ignis Innovation" height="28" />
          </div>
          <div className="footer-legal">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
