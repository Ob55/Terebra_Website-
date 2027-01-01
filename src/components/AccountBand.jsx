import Reveal from './Reveal.jsx'
import { REGISTER_URL, SIGN_IN_URL } from '../data/site.js'

/** The way into the patient portal, which is a separate site (the Terebra ERP). Makes no health claims. */
export default function AccountBand() {
  return (
    <section className="wrap">
      <Reveal className="dark-band account-band">
        <div>
          <p className="section-label">Your account</p>
          <h2>Register or sign in first</h2>
          <p style={{ marginTop: 12 }}>Then tell us your goal. Our care team contacts you within one working day, by call or WhatsApp.</p>
        </div>
        <div className="account-band-actions">
          <a href={REGISTER_URL} className="btn btn-green">Register</a>
          <a href={SIGN_IN_URL} className="btn btn-outline">Sign in</a>
        </div>
      </Reveal>
    </section>
  )
}
