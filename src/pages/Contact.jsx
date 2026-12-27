import { useState } from 'react'
import SEO from '../components/SEO'
import ScrollReveal from '../components/ScrollReveal'
import { submitEnquiry } from '../shop/api'
import { enquiryTypes } from '../data/enquiryTypes'
import { site } from '../data/site'

export default function Contact() {
  const [form, setForm] = useState({ enquiry_type: '', name: '', email: '', phone: '', organisation: '', message: '' })
  const [status, setStatus] = useState('idle')
  const [errors, setErrors] = useState({})
  const [honeypot, setHoneypot] = useState('')

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    if (honeypot) return

    const errs = {}
    if (!form.name.trim() || form.name.trim().length < 2) errs.name = 'Name is required'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Valid email is required'
    if (!form.message.trim()) errs.message = 'Message is required'
    if (Object.keys(errs).length) { setErrors(errs); return }

    setErrors({})
    setStatus('sending')
    try {
      await submitEnquiry({ ...form })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <section className="wrap text-center" style={{ paddingTop: '120px' }}>
        <SEO title="Contact" path="/contact" />
        <h2>Message sent</h2>
        <p style={{ color: 'var(--grey)', marginTop: '12px' }}>Thank you for reaching out. We will get back to you within two working days.</p>
      </section>
    )
  }

  return (
    <>
      <SEO title="Contact" path="/contact" description="Get in touch with TereBra. Enquiries about agriculture, botanicals, wellness, courses and partnerships." />

      <section className="wrap">
        <ScrollReveal>
          <h1>Contact us</h1>
          <p className="section-intro">Have a question, a project idea or want to partner with us? We would love to hear from you.</p>
        </ScrollReveal>
      </section>

      <section className="wrap">
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '48px' }}>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>What is this about?</label>
              <select value={form.enquiry_type} onChange={set('enquiry_type')}>
                <option value="">Select a topic</option>
                {enquiryTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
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
              <label>Message *</label>
              <textarea value={form.message} onChange={set('message')} />
              {errors.message && <p className="form-error">{errors.message}</p>}
            </div>

            <div style={{ display: 'none' }} aria-hidden="true">
              <input type="text" name="company_website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
            </div>

            <button type="submit" className="btn btn-green" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send message'}
            </button>
            {status === 'error' && <p className="form-error" style={{ marginTop: '12px' }}>Something went wrong. Please try again.</p>}
          </form>

          <div>
            <div className="card">
              <h3>Get in touch</h3>
              <div style={{ marginTop: '20px' }}>
                <p style={{ fontWeight: 500, marginBottom: '4px' }}>Email</p>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
              <div style={{ marginTop: '20px' }}>
                <p style={{ fontWeight: 500, marginBottom: '4px' }}>Phone</p>
                <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
              </div>
              <div style={{ marginTop: '20px' }}>
                <p style={{ fontWeight: 500, marginBottom: '4px' }}>Location</p>
                <p style={{ color: 'var(--grey)' }}>{site.address}</p>
              </div>
              <div style={{ marginTop: '20px' }}>
                <p style={{ fontWeight: 500, marginBottom: '4px' }}>WhatsApp</p>
                <a href={`https://wa.me/${site.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--green)' }}>
                  Chat with us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
