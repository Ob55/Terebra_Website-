import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import Field from './Field.jsx'
import Button from './Button.jsx'
import ConsentCheckbox from './ConsentCheckbox.jsx'
import { Honeypot, FormStatus } from './FormBits.jsx'
import { useFormSubmit } from '../hooks/useFormSubmit.js'
import { enquiryTypes } from '../data/enquiryTypes.js'

/**
 * Enquiry form. Every submission carries `enquiry_type` so it can be routed
 * (restoration, partnership, consultancy, products, research, media).
 *
 * - `type` fixes the enquiry type (used for inline forms, e.g. on Land
 *   restoration) and hides the selector.
 * - Otherwise `/contact?type=<value>` preselects it. That is applied after
 *   mount, so the prerendered HTML and the first client render match.
 */
export default function ContactForm({ type, submitLabel = 'Send enquiry', messageLabel = 'Message', messagePlaceholder = 'Tell us briefly what you have in mind' }) {
  const { status, errors, formError, handleSubmit } = useFormSubmit({
    required: ['name', 'email', 'message', 'consent'],
  })
  const [params] = useSearchParams()
  const selectRef = useRef(null)
  const wanted = params.get('type')

  useEffect(() => {
    if (type || !selectRef.current || !wanted) return
    if (enquiryTypes.some((t) => t.value === wanted)) selectRef.current.value = wanted
  }, [type, wanted])

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <Honeypot />
      {type ? <input type="hidden" name="enquiry_type" value={type} /> : null}

      {!type && (
        <Field as="select" name="enquiry_type" label="What is your enquiry about?" defaultValue="restoration" ref={selectRef}>
          {enquiryTypes.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </Field>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Full name" placeholder="Your name" autoComplete="name" required error={errors.name} />
        <Field name="organisation" label="Organisation (optional)" placeholder="Company, NGO, county…" autoComplete="organization" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field type="email" name="email" label="Email" placeholder="you@example.com" autoComplete="email" required error={errors.email} />
        <Field type="tel" name="phone" label="Phone or WhatsApp (optional)" placeholder="+254 7XX XXX XXX" autoComplete="tel" />
      </div>
      <Field as="textarea" name="message" label={messageLabel} placeholder={messagePlaceholder} required error={errors.message} />

      <div>
        <ConsentCheckbox />
        {errors.consent && <p className="mt-1 text-xs text-red-600">Please confirm so we can reply to you.</p>}
      </div>

      <FormStatus status={status} formError={formError} />

      <div>
        <Button type="submit" size="lg" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Sending…' : submitLabel}
        </Button>
      </div>
    </form>
  )
}
