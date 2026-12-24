import { Link } from 'react-router-dom'

/** Data Protection Act, 2019 consent line shared by every form, including checkout. */
export default function ConsentCheckbox({ purpose = 'to respond to my enquiry' }) {
  return (
    <label className="flex items-start gap-2.5 text-xs leading-relaxed text-body">
      <input type="checkbox" name="consent" value="yes" required className="mt-0.5 h-4 w-4 rounded border-line accent-brand-700" />
      <span>
        I agree that TereBra may use the information I provide {purpose}. See our{' '}
        <Link to="/privacy" className="font-medium text-brand-800 underline underline-offset-2">
          privacy policy
        </Link>
        .
      </span>
    </label>
  )
}
