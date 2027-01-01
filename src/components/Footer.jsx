import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { footerBrandLinks, footerCompanyLinks, footerContactLinks, footerLegalLinks } from '../data/nav.js'
import { ADDRESS, EMAIL, LEGAL_NAME, PHONE, PHONE_HREF, REGISTER_URL, SIGN_IN_URL, TAGLINE } from '../data/site.js'

const Links = ({ items }) => items.map((i) => <li key={i.to}><Link to={i.to}>{i.label}</Link></li>)

export default function Footer() {
  return (
    <div className="v3">
      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-brand">
              <Logo tone="light" />
              <p>{TAGLINE}</p>
            </div>
            <div className="footer-col">
              <h2 className="footer-title">Explore</h2>
              <ul><Links items={footerBrandLinks} /></ul>
            </div>
            <div className="footer-col">
              <h2 className="footer-title">Company</h2>
              <ul><Links items={footerCompanyLinks} /></ul>
            </div>
            <div className="footer-col">
              <h2 className="footer-title">Get in touch</h2>
              <ul>
                <li><a href={REGISTER_URL}>Register</a></li>
                <li><a href={SIGN_IN_URL}>Sign in</a></li>
                <Links items={footerContactLinks} />
                <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
                <li><a href={PHONE_HREF}>{PHONE}</a></li>
                <li>{ADDRESS.street}<br />{ADDRESS.locality}<br />{ADDRESS.postal}</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 {LEGAL_NAME}. All rights reserved.</p>
            <p>Powered by Ignis Innovation</p>
            <div className="footer-legal">
              {footerLegalLinks.map((i) => <Link key={i.to} to={i.to}>{i.label}</Link>)}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
