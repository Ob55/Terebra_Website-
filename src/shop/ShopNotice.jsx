import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Button from '../components/Button.jsx'

const copy = {
  idle: { title: 'One moment…', intro: 'Loading the shop.' },
  closed: {
    title: 'The shop is not open yet.',
    intro: 'Our teas go on sale as each one receives its approvals. Join the waitlist and we will tell you the moment it does.',
  },
  error: { title: 'We cannot reach the shop right now.', intro: 'Your cart is safe. Please try again in a moment.' },
}

/** Shown on the cart and checkout pages whenever the shop is not open. */
export default function ShopNotice({ status, onRetry }) {
  const { title, intro } = copy[status] || copy.idle
  return (
    <Section>
      <SectionHeading eyebrow="Shop · TereBra Botanicals" as="h1" title={title} intro={intro} />
      <div className="mt-8 flex flex-wrap gap-3">
        {status === 'closed' && <Button to="/contact?type=products" size="lg">Join the waitlist</Button>}
        {status === 'error' && <Button type="button" onClick={onRetry} size="lg">Try again</Button>}
        {status !== 'idle' && <Button to="/shop" variant="outline" size="lg">Back to the teas</Button>}
      </div>
    </Section>
  )
}
