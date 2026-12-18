import { useRef, useState, type FormEvent } from 'react'
import { ArrowUp } from 'lucide-react'
import { trackEvent } from '../../lib/analytics'
import { profile } from '../../data/profile'
import Roll from './Roll'

const RECIPIENT = profile.email

/**
 * Composes a prefilled email in the visitor's own mail client instead of
 * posting to a backend. No server, no third-party form service, and nothing
 * to keep credentials for — while still giving GA4 a lead event to count.
 *
 * To move this onto a real endpoint later, replace the body of handleSubmit
 * with a fetch to that endpoint; the fields and the tracking call stay as is.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const leadTracked = useRef(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget

    // `required` accepts a field of only spaces. Trim first and re-check, so a
    // blank enquiry is stopped with the browser's own message and never counts
    // as a lead.
    for (const field of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea')) {
      field.value = field.value.trim()
    }
    if (!form.reportValidity()) return

    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    const subject = `Project enquiry from ${name || 'the website'}`
    const body = `${message}\n\n—\n${name}\n${email}`

    // One lead per page view: resubmitting the same enquiry is not a new lead.
    if (!leadTracked.current) {
      trackEvent('generate_lead', { method: 'contact_form' })
      leadTracked.current = true
    }
    window.location.href = `mailto:${RECIPIENT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <form onSubmit={handleSubmit} className="composer">
      <div className="composer__row">
        <label className="field">
          <span>Your name</span>
          <input name="name" type="text" required autoComplete="name" placeholder="Jane Tan" />
        </label>
        <label className="field">
          <span>Your email</span>
          <input name="email" type="email" required autoComplete="email" placeholder="jane@company.com" />
        </label>
      </div>
      <label className="field">
        <span>Message</span>
        <textarea name="message" required rows={4} placeholder="A role, a project, or a system you need built." />
      </label>
      <div className="composer__foot">
        <p aria-live="polite" className="composer__note">
          {sent
            ? `Your mail app should have opened with the message ready. If it did not, email ${RECIPIENT} directly.`
            : 'Opens your own mail app with the message prefilled.'}
        </p>
        <button type="submit" className="btn">
          <Roll text="Send" />
          <ArrowUp aria-hidden="true" strokeWidth={1.8} />
        </button>
      </div>
    </form>
  )
}
