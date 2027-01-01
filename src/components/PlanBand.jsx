import Reveal from './Reveal.jsx'
import { PLAN_URL, SIGN_IN_URL } from '../data/site.js'

/** The way into the patient portal, which is a separate site (the Terebra ERP). Makes no health claims. */
export default function PlanBand() {
  return (
    <section className="wrap">
      <Reveal className="dark-band plan-band">
        <div>
          <p className="section-label">Your wellness plan</p>
          <h2>What do you want to achieve?</h2>
          <p style={{ marginTop: 12 }}>Pick your goal and create an account. Our care team contacts you within one working day, by call or WhatsApp.</p>
        </div>
        <div className="plan-band-actions">
          <a href={PLAN_URL} className="btn btn-green">Get my plan</a>
          <a href={SIGN_IN_URL} className="plan-band-link">Already have an account? Sign in</a>
        </div>
      </Reveal>
    </section>
  )
}
