/**
 * Required on product and Knowledge Keepers pages (Website Upgrade Brief,
 * "Health claims and compliance guardrails").
 */
export default function HealthDisclaimer({ className = '' }) {
  return (
    <aside
      aria-label="Health notice"
      className={`rounded-card border border-line bg-muted px-5 py-4 text-sm leading-relaxed text-body ${className}`}
    >
      <strong className="font-semibold text-ink">A note on health.</strong> Herbal and botanical
      products are not a substitute for medical advice. Please consult a qualified health
      professional before using them, particularly if you are pregnant, taking medication or
      caring for a child.
    </aside>
  )
}
