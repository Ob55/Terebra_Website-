import Reveal from './Reveal.jsx'

/** Vertical timeline: a rule with a node per stage. */
export default function Timeline({ items }) {
  return (
    <ol className="relative border-l-2 border-line pl-8">
      {items.map((item, i) => (
        <Reveal as="li" key={item.title} delay={i * 60} className="relative pb-9 last:pb-0">
          <span
            aria-hidden="true"
            className="absolute -left-[2.6rem] top-1 grid h-5 w-5 place-items-center rounded-full bg-forest ring-4 ring-surface"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          </span>
          <h3 className="text-lg text-ink">{item.title}</h3>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-body">{item.body}</p>
        </Reveal>
      ))}
    </ol>
  )
}
