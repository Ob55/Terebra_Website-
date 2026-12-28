import { WHATSAPP_URL } from '../data/site.js'
import { IconChat } from './icons/Icons.jsx'

/** Click-to-chat button, fixed bottom-right on every page. */
export default function WhatsAppButton() {
  return (
    <div className="v3">
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="whatsapp-fab" aria-label="Chat with TereBra on WhatsApp (opens in a new tab)">
        <IconChat width={26} height={26} />
      </a>
    </div>
  )
}
