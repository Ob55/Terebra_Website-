import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Button from './Button.jsx'
import { WHATSAPP_URL } from '../data/site.js'

const OPEN = import.meta.env.VITE_SHULE_CHAT === 'on'
const MAX_CHARS = 1000

const starters = ['How do I start a small tree nursery?', 'How can I improve tired soil?', 'What does TereBra do?']

const failures = {
  busy: 'You have asked a lot of questions in a short time. Please wait a few minutes and try again.',
  default: 'The assistant could not answer just now. Please try again, or ask us on WhatsApp.',
}

/** Chat with the Shule assistant (api/shule-chat.js). The conversation lives in this page only. */
export default function ShuleChat() {
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const log = useRef(null)

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [messages, busy])

  if (!OPEN) {
    return (
      <div className="rounded-card border border-line bg-surface p-6 sm:p-8">
        <h3 className="text-2xl">The assistant opens soon.</h3>
        <p className="mt-3 text-base leading-relaxed text-body">
          You will be able to ask it about land, farming and indigenous plants. For now, ask our team.
        </p>
        <Button href={WHATSAPP_URL} className="mt-6">Ask us on WhatsApp</Button>
      </div>
    )
  }

  const ask = async (text) => {
    const question = text.trim()
    if (!question || busy) return
    const next = [...messages, { role: 'user', content: question }]
    setMessages(next)
    setDraft('')
    setError('')
    setBusy(true)
    try {
      const res = await fetch('/api/shule-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Keep the last few turns, always starting from a question.
        body: JSON.stringify({ messages: next.slice(-9) }),
        signal: AbortSignal.timeout(45000),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.reply) throw new Error(data.error)
      setMessages([...next, { role: 'assistant', content: data.reply }])
    } catch (e) {
      setMessages(messages)
      setDraft(question)
      setError(failures[e.message] || failures.default)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-col rounded-card border border-line bg-surface shadow-card">
      <div ref={log} role="log" aria-label="Conversation" tabIndex={0} className="flex h-96 flex-col gap-4 overflow-y-auto p-5 sm:p-6">
        {!messages.length && (
          <div>
            <p className="text-base text-ink">Ask about land, farming, indigenous plants or TereBra.</p>
            <div className="mt-4 flex flex-col items-start gap-2">
              {starters.map((s) => (
                <button key={s} type="button" onClick={() => ask(s)} className="rounded-2xl border border-line px-4 py-2.5 text-left text-sm font-medium text-brand-800 transition-colors duration-micro hover:bg-muted">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <p
            key={i}
            className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${
              m.role === 'user' ? 'self-end bg-forest text-white' : 'self-start bg-muted text-ink'
            }`}
          >
            <span className="sr-only">{m.role === 'user' ? 'You: ' : 'Assistant: '}</span>
            {m.content}
          </p>
        ))}
        {busy && <p className="self-start rounded-2xl bg-muted px-4 py-3 text-sm text-body">Thinking…</p>}
      </div>
      {error && <p role="alert" className="mx-5 mb-3 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}
      <form
        className="flex gap-3 border-t border-line p-4"
        onSubmit={(e) => {
          e.preventDefault()
          ask(draft)
        }}
      >
        <label htmlFor="shule-question" className="sr-only">Your question</label>
        <input
          id="shule-question"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          maxLength={MAX_CHARS}
          autoComplete="off"
          placeholder="Type your question"
          className="min-w-0 flex-1 rounded-full border border-line px-4 py-2.5 text-sm text-ink placeholder:text-body/60"
        />
        <Button type="submit" disabled={busy || !draft.trim()} className="disabled:opacity-50">Ask</Button>
      </form>
      <p className="px-5 pb-4 text-xs leading-relaxed text-body">
        This is an AI assistant and it can be wrong. It cannot give medical advice, so please leave out
        personal and health details. See our <Link to="/privacy" className="underline underline-offset-2">privacy policy</Link>.
      </p>
    </div>
  )
}
