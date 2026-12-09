import { WHATSAPP_URL } from '../data/site.js'
import { IconChat } from './icons/Icons.jsx'

/** Click-to-chat button, fixed bottom-right on every page. */
export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with TereBra on WhatsApp (opens in a new tab)"
      className="group fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full bg-forest px-4 py-3 text-sm font-semibold text-white shadow-pop ring-1 ring-white/10 transition-all duration-micro ease-soft hover:-translate-y-0.5 hover:bg-forest-700 motion-reduce:transform-none sm:bottom-6 sm:right-6"
    >
      <IconChat width={22} height={22} className="text-brand" />
      <span className="hidden sm:inline">WhatsApp us</span>
    </a>
  )
}
