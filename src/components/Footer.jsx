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
              <li><Link to="/explore/uzima">Uzima Farm Shops</Link></li>
              <li><Link to="/explore/botanicals">Botanicals</Link></li>
              <li><Link to="/explore/wellness">Wellness</Link></li>
              <li><Link to="/explore/shule">Shule</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">Our Story</Link></li>
              <li><Link to="/about/360">360° Approach</Link></li>
              <li><Link to="/about/knowledge-keepers">Knowledge Keepers</Link></li>
              <li><Link to="/shop">Shop</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><Link to="/services/land-restoration">Land Restoration</Link></li>
              <li><Link to="/services/consultancy">Consultancy</Link></li>
              <li><Link to="/services/book">Book a Consultation</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>
              <li>{site.address}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} TereBra Ltd. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
