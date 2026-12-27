import { Link } from 'react-router-dom'
import Reveal from './Reveal.jsx'
import { IconArrowRight, serviceIcons } from './icons/Icons.jsx'

const card = 'flex h-full flex-col gap-3 rounded-card border border-line bg-surface p-6'

/** Grid of cards: `{ icon, title, body, to, action, status }`. A card without `to` is plain text. */
export default function LinkCards({ items, columns = 'lg:grid-cols-3', className = '' }) {
  return (
    <ul className={`grid gap-5 sm:grid-cols-2 ${columns} ${className}`}>
      {items.map(({ icon, title, body, to, action, status }, i) => {
        const Icon = serviceIcons[icon]
        const content = (
          <>
            {status && <span className="self-start rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-soil">{status}</span>}
            {Icon && (
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-badge-bg text-brand-700">
                <Icon width={20} height={20} aria-hidden="true" />
              </span>
            )}
            <h3 className="text-xl text-ink">{title}</h3>
            <p className="flex-1 text-sm leading-relaxed text-body">{body}</p>
            {to && (
              <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-brand-800">
                {action}
                <IconArrowRight width={16} height={16} aria-hidden="true" className="transition-transform duration-micro ease-soft group-hover:translate-x-1 motion-reduce:transform-none" />
              </span>
            )}
          </>
        )
        return (
          <Reveal as="li" key={title} delay={(i % 3) * 70}>
            {to ? (
              <Link to={to} className={`group ${card} transition-all duration-ui ease-soft hover:-translate-y-1 hover:border-brand/50 hover:shadow-lift motion-reduce:transform-none`}>
                {content}
              </Link>
            ) : (
              <div className={card}>{content}</div>
            )}
          </Reveal>
        )
      })}
    </ul>
  )
}
