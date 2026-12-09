import Field from './Field.jsx'
import Button from './Button.jsx'
import ConsentCheckbox from './ConsentCheckbox.jsx'
import { Honeypot, FormStatus } from './FormBits.jsx'
import { useFormSubmit } from '../hooks/useFormSubmit.js'
import { consultancy } from '../data/consultancy.js'

/** Lead form for the "Book a consultation" page. */
export default function ConsultationForm() {
  const { status, errors, formError, handleSubmit } = useFormSubmit({
    required: ['name', 'email', 'consent'],
  })

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <Honeypot />
      <input type="hidden" name="enquiry_type" value="consultancy" />
      <Field name="name" label="Full name" placeholder="Your name" autoComplete="name" required error={errors.name} />
      <Field type="email" name="email" label="Email" placeholder="you@example.com" autoComplete="email" required error={errors.email} />
      <Field type="tel" name="phone" label="Phone or WhatsApp (optional)" placeholder="+254 7XX XXX XXX" autoComplete="tel" />
      <Field as="select" name="service" label="What would you like to discuss?" defaultValue={consultancy[0].title}>
        {consultancy.map((s) => (
          <option key={s.title}>{s.title}</option>
        ))}
        <option>Not sure yet</option>
      </Field>
      <Field name="location" label="Where is the land? (optional)" placeholder="County or nearest town" />
      <Field as="textarea" name="message" label="Anything else we should know? (optional)" placeholder="Size of the land, what grows there now, what you hope for" />

      <div>
        <ConsentCheckbox />
        {errors.consent && <p className="mt-1 text-xs text-red-600">Please confirm so we can reply to you.</p>}
      </div>

      <FormStatus status={status} formError={formError} />

      <Button type="submit" size="lg" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending…' : 'Book a consultation'}
      </Button>
      <p className="text-xs text-body">No obligation. We reply within two working days.</p>
    </form>
  )
}
