import { useRef, useState } from 'react'
import WellnessThread from '../components/WellnessThread.jsx'
import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import BookingForm from '../components/BookingForm.jsx'
import EventCalendar from '../components/EventCalendar.jsx'
import LinkCards from '../components/LinkCards.jsx'
import Photo from '../components/Photo.jsx'
import { suppliedPhotos } from '../data/suppliedPhotos.js'
import { bookingLabel, bookingOptions, centres, levels } from '../data/wellness.js'

const paths = [
  { photo: suppliedPhotos.hike, title: 'Hikes', body: 'Guided walks, from an easy forest morning to a full day at altitude.' },
  { photo: suppliedPhotos.yoga, title: 'Yoga', body: 'Slow outdoor sessions with stretching, breathing and rest.' },
  { photo: suppliedPhotos.herbs, title: 'Workshops', body: 'Hands-on sessions about plants, growing and cooking.' },
]

const appointment = bookingOptions[3]

export default function Wellness() {
  const [choice, setChoice] = useState(bookingOptions[0])
  const booking = useRef(null)
  const book = (what) => {
    setChoice(what)
    booking.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  return (
    <>
      <Section tone="muted">
        <SectionHeading
          eyebrow="TereBra Wellness · Coming soon"
          as="h1"
          title="Hikes, yoga and workshops coming up."
          intro="Pick a date, see what the day involves and tell us you are coming. These dates are provisional, and we confirm each one with everyone who has registered."
          aside={<Button size="lg" variant="outline" onClick={() => book(appointment)}>Ask for an appointment</Button>}
        />
        <EventCalendar onBook={(e) => book(bookingLabel(e))} />
      </Section>

      <Section>
        <SectionHeading title="Three ways to take part" />
        <ul className="mt-10 grid gap-8 sm:grid-cols-3">
          {paths.map((p) => (
            <li key={p.title}>
              <Photo photo={p.photo} sizes="(min-width: 640px) 33vw, 100vw" />
              <h3 className="mt-4 text-xl text-ink">{p.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-body">{p.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="!pt-0">
        <SectionHeading title="Which level suits you?" />
        <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {levels.map((l) => (
            <div key={l.name} className="border-t-2 border-brand pt-4">
              <dt className="font-display text-xl font-semibold text-ink">{l.name}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-body">{l.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="muted">
        <SectionHeading title="Wellness centres" />
        {centres.length ? (
          <LinkCards
            className="mt-10"
            items={centres.map((c) => ({ title: c.name, body: `${c.place}. ${c.body} ${c.services.join(', ')}.` }))}
          />
        ) : (
          <div className="mt-6 flex max-w-xl flex-col items-start gap-5">
            <p className="text-base leading-relaxed text-body">
              We are choosing the centres we will list here. If you run one, we would like to hear from
              you.
            </p>
            <Button to="/contact?type=wellness" variant="outline">List your centre</Button>
          </div>
        )}
      </Section>

      <Section>
        <div ref={booking} id="book" className="grid scroll-mt-28 items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl">Join an activity or book your own</h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-body">
              Choose a listed activity, or ask for something private for yourself, your family or your team. We reply within two working days.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-body">
              Our activities do not replace medical care. If you have a health condition, check with your
              doctor before a hike or yoga session.
            </p>
          </Reveal>
          <div className="rounded-card border border-line bg-surface p-6 shadow-card sm:p-8">
            <BookingForm choice={choice} onChoice={setChoice} />
          </div>
        </div>
      </Section>
      <WellnessThread current="/wellness" />
    </>
  )
}
