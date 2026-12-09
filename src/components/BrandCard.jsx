import Button from './Button.jsx'
import { IconArrowRight } from './icons/Icons.jsx'

const statusTone = {
  Operating: 'bg-badge-bg text-badge-fg',
  Launching: 'bg-gold/20 text-soil',
  Planned: 'bg-muted text-body ring-1 ring-line',
}

/** One of TereBra's three brands. */
export default function BrandCard({ name, line, body, status, cta }) {
  return (
    <article className="flex h-full flex-col rounded-card border border-line bg-surface p-7 transition-all duration-ui ease-soft hover:-translate-y-1 hover:border-brand/50 hover:shadow-lift motion-reduce:transform-none">
      <span className={`self-start rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${statusTone[status]}`}>
        {status}
      </span>
      <h3 className="mt-5 text-2xl text-ink">{name}</h3>
      <p className="mt-1 font-display text-lg italic text-brand-800">{line}</p>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-body">{body}</p>
      <div className="mt-6">
        <Button to={cta.to} variant="outline">
          {cta.label}
          <IconArrowRight width={16} height={16} className="transition-transform duration-micro ease-soft group-hover:translate-x-1 motion-reduce:transform-none" />
        </Button>
      </div>
    </article>
  )
}
