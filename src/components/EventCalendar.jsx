import { useEffect, useRef, useState } from 'react'
import Button from './Button.jsx'
import EventScene from './EventScene.jsx'
import { actionFor, dayOf, events, eventTypes, levels, longDate, monthOf, weekdayOf } from '../data/wellness.js'

const typeName = (e) => eventTypes.find((t) => t.id === e.type).one

const statusText = (e) =>
  e.status === 'planned' ? 'Provisional date' : e.status === 'full' ? 'Fully booked' : `${e.places} places left`

const priceText = (e) => (e.price ? `KES ${e.price.toLocaleString('en-KE')} each` : 'Price to be confirmed')

const levelTone = {
  Easy: 'bg-badge-bg text-brand-800',
  Moderate: 'bg-gold/25 text-ink',
  Hard: 'bg-soil text-white',
  'Very hard': 'bg-ink text-white',
}

function Level({ level }) {
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${levelTone[level]}`}>{level}</span>
}

function DateBlock({ date }) {
  return (
    <span className="absolute left-4 top-4 grid w-16 rounded-lg bg-surface py-2 text-center shadow-lift">
      <span className="text-xs font-semibold text-soil">{weekdayOf(date)}</span>
      <span className="font-display text-2xl font-semibold leading-tight text-ink">{dayOf(date)}</span>
      <span className="text-xs font-semibold text-ink">{monthOf(date)}</span>
    </span>
  )
}

function Facts({ event, className = '' }) {
  const facts = [
    ['Distance', event.distance],
    ['Time', event.hours],
    ['Highest point', event.height],
    ['Starts', event.start],
  ].filter(([, v]) => v)
  return (
    <dl className={`flex flex-wrap gap-x-6 gap-y-3 ${className}`}>
      {facts.map(([k, v]) => (
        <div key={k}>
          <dt className="text-xs text-body">{k}</dt>
          <dd className="text-sm font-semibold text-ink">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

function Card({ event, onOpen, onBook }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface transition-shadow duration-ui ease-soft hover:shadow-lift">
      <div className="relative">
        <EventScene event={event} className="block aspect-[5/3] w-full" />
        <DateBlock date={event.date} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-semibold text-brand-800">{typeName(event)}</span>
          <Level level={event.level} />
        </div>
        <h3 className="mt-2 text-xl leading-snug">{event.title}</h3>
        <p className="mt-1 text-sm text-body">{event.place}</p>
        <Facts event={{ ...event, height: undefined }} className="mt-4 border-t border-line pt-4" />
        <p className="mt-4 flex-1 text-sm leading-relaxed text-body">{event.summary}</p>
        <p className="mt-4 text-sm text-ink">
          <span className="font-semibold">{priceText(event)}</span>
          <span className="block text-body">{statusText(event)}</span>
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button onClick={() => onBook(event)}>
            {actionFor[event.status]}
            <span className="sr-only"> for {event.title}</span>
          </Button>
          <Button variant="outline" onClick={() => onOpen(event)}>
            Details
            <span className="sr-only"> of {event.title}</span>
          </Button>
        </div>
      </div>
    </article>
  )
}

function List({ title, items, ordered }) {
  const Tag = ordered ? 'ol' : 'ul'
  return (
    <div>
      <h3 className="text-lg">{title}</h3>
      <Tag className={`mt-2 space-y-1.5 pl-5 text-sm leading-relaxed text-body marker:text-brand-700 ${ordered ? 'list-decimal' : 'list-disc'}`}>
        {items.map((i) => <li key={i}>{i}</li>)}
      </Tag>
    </div>
  )
}

const chip = (on) =>
  `inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors duration-micro ${
    on ? 'border-forest bg-forest text-white' : 'border-line bg-surface text-ink hover:border-forest'
  }`

/** Upcoming hikes, yoga and workshops, with filters and a details pop-up. */
export default function EventCalendar({ onBook }) {
  const [type, setType] = useState('all')
  const [level, setLevel] = useState('all')
  const [today, setToday] = useState('') // set after mount, so the prerendered page still matches
  const [active, setActive] = useState(null)
  const dialog = useRef(null)

  useEffect(() => setToday(new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Nairobi' })), [])

  const upcoming = events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date))
  const shown = upcoming.filter((e) => (type === 'all' || e.type === type) && (level === 'all' || e.level === level))
  const open = (e) => {
    setActive(e)
    dialog.current?.showModal()
  }
  const book = (e) => {
    dialog.current?.close()
    onBook(e)
  }

  return (
    <>
      <div className="mt-8 flex flex-wrap items-center gap-2">
        {[{ id: 'all', name: 'Everything' }, ...eventTypes].map((t) => (
          <button key={t.id} type="button" aria-pressed={type === t.id} onClick={() => setType(t.id)} className={chip(type === t.id)}>
            {t.name}
            <span className="font-normal tabular-nums opacity-75">{t.id === 'all' ? upcoming.length : upcoming.filter((e) => e.type === t.id).length}</span>
          </button>
        ))}
        <label className="flex items-center gap-2 text-sm font-semibold text-ink sm:ml-auto">
          Level
          <select value={level} onChange={(e) => setLevel(e.target.value)} className="min-h-11 rounded-full border border-line bg-surface px-4 text-sm font-medium text-ink">
            <option value="all">Any level</option>
            {levels.map((l) => <option key={l.name}>{l.name}</option>)}
          </select>
        </label>
      </div>

      <p role="status" className="sr-only">{shown.length} activities shown</p>
      {shown.length ? (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {shown.map((e) => (
            <li key={e.id}>
              <Card event={e} onOpen={open} onBook={onBook} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 flex flex-col items-start gap-4 rounded-card border border-line bg-surface p-6">
          <p className="text-base text-body">
            {upcoming.length ? 'Nothing planned matches that choice yet.' : 'New dates are on the way. Tell us what you would like to do and when.'}
          </p>
          {upcoming.length > 0 && (
            <Button variant="outline" onClick={() => { setType('all'); setLevel('all') }}>Show everything</Button>
          )}
        </div>
      )}

      <dialog
        ref={dialog}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        aria-label={active?.title ?? 'Activity'}
        className="max-h-[92dvh] w-[min(94vw,46rem)] overflow-y-auto rounded-card bg-surface p-0 shadow-pop backdrop:bg-forest/80"
      >
        {active && (
          <>
            <div className="relative">
              <EventScene event={active} className="block h-44 w-full sm:h-56" />
              <DateBlock date={active.date} />
              <button
                type="button"
                onClick={() => dialog.current.close()}
                aria-label="Close"
                className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-surface text-ink shadow-lift"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-brand-800">{typeName(active)}</span>
                <Level level={active.level} />
              </div>
              <h2 className="mt-2 text-3xl">{active.title}</h2>
              <p className="mt-2 text-base text-ink">{longDate(active.date)}{active.status === 'planned' && ' (provisional)'}</p>
              <p className="text-base text-body">{active.place}</p>
              <Facts event={active} className="mt-5 rounded-card bg-muted p-4" />
              <p className="mt-5 text-base leading-relaxed text-body">{active.summary}</p>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <List title="The plan" items={active.plan} ordered />
                <List title="What to bring" items={active.bring} />
              </div>
              {active.note && <p className="mt-6 rounded-card border border-gold/50 bg-gold/10 px-4 py-3 text-sm leading-relaxed text-ink">{active.note}</p>}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                <p className="text-sm text-ink">
                  <span className="font-semibold">{priceText(active)}</span>
                  <span className="block text-body">{statusText(active)}</span>
                </p>
                <Button size="lg" onClick={() => book(active)}>{actionFor[active.status]}</Button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
