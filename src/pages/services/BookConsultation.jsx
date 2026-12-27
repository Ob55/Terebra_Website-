import { useState } from 'react'
import SEO from '../../components/SEO'
import ScrollReveal from '../../components/ScrollReveal'
import { submitEnquiry } from '../../shop/api'
import { consultancyAreas } from '../../data/services'

export default function BookConsultation() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', organisation: '', service: '', location: '', message: '' })
  const [status, setStatus] = useState('idle')
  const [errors, setErrors] = useState({})

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim() || form.name.trim().length < 2) errs.name = 'Name is required'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Valid email is required'
    if (!form.message.trim()) errs.message = 'Tell us about your project'
    if (Object.keys(errs).length) { setErrors(errs); return }

    setErrors({})
    setStatus('sending')
    try {
      await submitEnquiry({ enquiry_type: 'consultation', ...form })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <section className="wrap text-center" style={{ paddingTop: '120px' }}>
        <h2>Thank you</h2>
        <p style={{ color: 'var(--grey)', marginTop: '12px' }}>Your consultation request has been received. Our team will be in touch within two working days.</p>
      </section>
    )
  }

  return (
    <>
      <SEO title="Book a Consultation" path="/services/book" description="Book a consultation with TereBra's agricultural and wellness advisory team." />

      <section className="wrap">
        <ScrollReveal>
          <p className="section-label">Services</p>
          <h1>Book a Consultation</h1>
          <p className="section-intro">Tell us about your project and our team will get back to you within two working days.</p>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <form onSubmit={handleSubmit} style={{ maxWidth: '640px' }}>
          <div className="form-group">
            <label>Name *</label>
            <input type="text" value={form.name} onChange={set('name')} />
            {errors.name && <p className="form-error">{errors.name}</p>}
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input type="email" value={form.email} onChange={set('email')} />
            {errors.email && <p className="form-error">{errors.email}</p>}
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input type="tel" value={form.phone} onChange={set('phone')} />
          </div>
          <div className="form-group">
            <label>Organisation</label>
            <input type="text" value={form.organisation} onChange={set('organisation')} />
          </div>
          <div className="form-group">
            <label>Area of interest</label>
            <select value={form.service} onChange={set('service')}>
              <option value="">Select an area</option>
              {consultancyAreas.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Location</label>
            <input type="text" value={form.location} onChange={set('location')} placeholder="County or region" />
          </div>
          <div className="form-group">
            <label>Tell us about your project *</label>
            <textarea value={form.message} onChange={set('message')} />
            {errors.message && <p className="form-error">{errors.message}</p>}
          </div>

          <div style={{ display: 'none' }} aria-hidden="true">
            <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
          </div>

          <button type="submit" className="btn btn-green" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : 'Request consultation'}
          </button>
          {status === 'error' && <p className="form-error" style={{ marginTop: '12px' }}>Something went wrong. Please try again or contact us directly.</p>}
        </form>
      </section>
    </>
  )
}
