import Button from '../components/Button.jsx'
import Section from '../components/Section.jsx'
import { IconCheck, IconMail, IconPhone, IconTruck } from '../components/icons/Icons.jsx'
import { kes } from './ShopContext.jsx'

const next = [
  { Icon: IconMail, title: 'Your receipt', text: 'If you gave us an email address, your receipt is on its way there. Check your spam folder if you do not see it.' },
  { Icon: IconPhone, title: 'We call you', text: 'We contact you on the number you gave us to agree the day, and the fee if you chose delivery.' },
  { Icon: IconTruck, title: 'You get your tea', text: 'Pick it up at Sharp Center, Muthaiga, or we bring it to you.' },
]

/** What a customer sees once the order is paid. */
export default function ThankYou({ order, help }) {
  return (
    <Section tone="muted">
      <div className="mx-auto max-w-3xl">
        <div role="status" className="text-center">
          <span aria-hidden="true" className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand text-forest ring-8 ring-brand/20">
            <IconCheck width={36} height={36} />
          </span>
          <p className="eyebrow mt-8">Payment received</p>
          <h1 className="mt-3 text-4xl leading-[1.1] text-ink sm:text-5xl">
            Thank you. <em className="text-soil">Asante sana.</em>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-body">
            Your order is paid and we are getting it ready.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-card bg-surface shadow-card ring-1 ring-line">
          <dl className="grid gap-px bg-line sm:grid-cols-3">
            {[['Order number', order.orderNo], ['M-Pesa receipt', order.receipt || 'On its way'], ['Paid', kes(order.total)]].map(([k, v]) => (
              <div key={k} className="bg-forest px-6 py-5 text-white">
                <dt className="text-xs font-medium text-white/70">{k}</dt>
                <dd className="mt-1 text-lg font-semibold tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="px-6 py-4">
            <h2 className="sr-only">What you ordered</h2>
            <ul className="divide-y divide-line">
              {order.items.map((l) => (
                <li key={l.name} className="flex justify-between gap-4 py-4 text-base text-ink">
                  <span>{l.name} <span className="text-body">× {l.qty}</span></span>
                  <span className="shrink-0 font-medium tabular-nums">{kes(l.total)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h2 className="mt-14 text-center text-2xl text-ink">What happens next</h2>
        <ol className="mt-8 grid gap-8 sm:grid-cols-3">
          {next.map(({ Icon, title, text }) => (
            <li key={title} className="flex gap-4 sm:block sm:text-center">
              <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-badge-bg text-brand-800 sm:mx-auto">
                <Icon width={22} height={22} />
              </span>
              <div>
                <h3 className="font-sans text-base font-semibold text-ink sm:mt-4">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-body">{text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <Button to="/shop" size="lg">Back to the shop</Button>
          <Button href={help} variant="outline" size="lg">Get help on WhatsApp</Button>
        </div>
      </div>
    </Section>
  )
}
