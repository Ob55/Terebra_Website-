import WellnessThread from '../components/WellnessThread.jsx'
import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import Photo from '../components/Photo.jsx'
import LinkCards from '../components/LinkCards.jsx'
import { sitePhotos } from '../data/sitePhotos.js'

const ways = [
  { icon: 'harvest', title: 'Shop with us', body: 'Tell us your area and what you would like to find on the shelves.', to: '/contact?type=products', action: 'Register your interest' },
  { icon: 'community', title: 'Supply us', body: 'Farmers and grower groups, tell us what you grow, where, and when it is ready.', to: '/contact?type=products', action: 'Offer your produce' },
  { icon: 'farming', title: 'Our teas', body: 'The Uzima Collection of herbal teas, from TereBra Botanicals.', to: '/botanicals', action: 'See the teas' },
]

export default function Uzima() {
  return (
    <>
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <span className="eyebrow">Uzima Farm Shops · Planned</span>
            <h1 className="mt-3 text-4xl leading-[1.1] sm:text-5xl">From our villages to your dinner table.</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-body">
              Uzima means wholeness. We are planning farm shops that bring responsibly sourced food from
              rural growers to city families, so you know who grew your food and how.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-body">
              No shop is open yet. We will list each location here when it opens.
            </p>
            <Button to="/contact?type=products" size="lg" className="mt-8">Tell us where you would shop</Button>
          </Reveal>
          <Photo photo={sitePhotos.market} />
        </div>
      </Section>
      <Section tone="muted">
        <SectionHeading title="Be part of it early." />
        <LinkCards items={ways} className="mt-10" />
      </Section>
      <WellnessThread current="/uzima" />
    </>
  )
}
