import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import { IconTree, IconHarvest, IconOutgrower, IconArrowRight } from '../components/icons/Icons.jsx'

// Only verified figures are ever published here (Website Upgrade Brief).
// Until Terebra confirms them, each measure shows what we report, not a number.
const measures = [
  {
    Icon: IconTree,
    title: 'Restoration',
    items: ['Hectares restored', 'Indigenous trees and shrubs planted', 'Species propagated in our nurseries'],
  },
  {
    Icon: IconHarvest,
    title: 'Sourcing',
    items: ['Farmers and growers supplying TereBra', 'Share of products traceable to source', 'Value returned to producers'],
  },
  {
    Icon: IconOutgrower,
    title: 'Livelihoods',
    items: ['People involved in our work', 'Knowledge keepers in benefit-sharing agreements', 'Reinvestment in land and communities'],
  },
]

export default function Impact() {
  return (
    <>
      <Section>
        <SectionHeading
          eyebrow="Impact and partnerships"
          as="h1"
          title="Measured honestly. Shared openly."
          intro="Funders and partners should see exactly what their support achieves. We publish only figures we have verified, never estimates presented as facts."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {measures.map(({ Icon, title, items }, i) => (
            <Reveal key={title} delay={i * 80} className="flex h-full flex-col rounded-card border border-line bg-surface p-7">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-badge-bg text-brand-700">
                <Icon width={20} height={20} />
              </span>
              <h2 className="mt-4 text-2xl">{title}</h2>
              <ul className="mt-4 flex-1 space-y-3">
                {items.map((item) => (
                  <li key={item} className="flex items-baseline justify-between gap-4 border-b border-line pb-3 text-sm">
                    <span className="text-body">{item}</span>
                    <span className="shrink-0 text-xs font-semibold uppercase tracking-wider text-soil">Being verified</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading
          eyebrow="Our partners"
          title="Partners we name with their permission."
          intro="We list partner organisations only once they have agreed in writing. Stories from the field and partner acknowledgements will appear here as they are confirmed."
        />
      </Section>

      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal variant="left" className="rounded-card bg-forest p-8 text-white sm:p-10">
            <span className="eyebrow text-brand">Funders and investors</span>
            <h2 className="mt-3 text-3xl text-white">Request our profile.</h2>
            <p className="mt-3 max-w-md text-base leading-relaxed text-white/75">
              Learn how the 360° model creates community and environmental value, and how your
              support flows back into the land.
            </p>
            <Button to="/contact?type=partnership" size="lg" className="mt-7">
              Request the profile or a call
              <IconArrowRight width={18} height={18} className="transition-transform duration-micro ease-soft group-hover:translate-x-1 motion-reduce:transform-none" />
            </Button>
          </Reveal>
          <Reveal variant="right" delay={80} className="rounded-card border border-line bg-muted p-8 sm:p-10">
            <span className="eyebrow">Restoration and research partners</span>
            <h2 className="mt-3 text-3xl">Work on the loop with us.</h2>
            <p className="mt-3 max-w-md text-base leading-relaxed text-body">
              NGOs, conservancies, counties, CSR teams and research institutions: tell us about the
              land, species or questions you are working on.
            </p>
            <Button to="/contact?type=restoration" variant="dark" size="lg" className="mt-7">
              Send a project enquiry
            </Button>
          </Reveal>
        </div>
      </Section>
    </>
  )
}
