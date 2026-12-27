import { Link } from 'react-router-dom'
import Section from './Section.jsx'
import { doors } from '../data/doors.js'

/** Closes each of the five pages: this page's part in wellness, and links to the other four. */
export default function WellnessThread({ current }) {
  const here = doors.find((d) => d.to === current)
  return (
    <Section tone="forest">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <div>
          <h2 className="font-sans text-sm font-semibold text-brand">{here.part}, for wellness</h2>
          <p className="mt-4 max-w-2xl font-display text-2xl leading-snug text-white sm:text-3xl">{here.thread}</p>
        </div>
        <ul className="divide-y divide-white/15 border-y border-white/15">
          {doors.filter((d) => d !== here).map((d) => (
            <li key={d.to}>
              <Link to={d.to} className="flex items-baseline justify-between gap-4 py-3 text-white transition-colors duration-micro hover:text-brand">
                <span className="font-semibold">{d.part}</span>
                <span className="text-right text-sm text-white/75">{d.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
