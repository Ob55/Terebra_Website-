import WellnessThread from '../components/WellnessThread.jsx'
import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import LinkCards from '../components/LinkCards.jsx'
import ShuleChat from '../components/ShuleChat.jsx'
import { courses, subjects } from '../data/courses.js'

export default function Shule() {
  return (
    <>
      <Section>
        <SectionHeading
          eyebrow="TereBra Shule"
          as="h1"
          title="Learn from the land, and from the people who know it."
          intro="Shule is Swahili for school. It is where we will teach what we know about land, farming and African indigenous plants."
          aside={<Button to="/contact?type=courses" size="lg">Tell me when courses open</Button>}
        />
      </Section>

      <Section tone="muted">
        {courses.length ? (
          <>
            <SectionHeading title="Courses" />
            <LinkCards
              className="mt-10"
              items={courses.map((c) => ({
                title: c.title,
                body: `${c.body} ${c.format}, ${c.length}. Starts ${c.starts}. ${c.price}.`,
                to: '/contact?type=courses',
                action: 'Ask for a place',
              }))}
            />
          </>
        ) : (
          <>
            <SectionHeading title="What we plan to teach" intro="Our first courses are being prepared. Tell us which subject you want and we will let you know when it opens." />
            <LinkCards items={subjects} className="mt-10" />
          </>
        )}
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl">Ask the Shule assistant</h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-body">
              Put your question in English or Swahili. For anything about your own land, a visit from our
              team will tell you more.
            </p>
            <Button to="/consultation" variant="outline" className="mt-6">Book a consultation</Button>
          </Reveal>
          <ShuleChat />
        </div>
      </Section>
      <WellnessThread current="/shule" />
    </>
  )
}
