import { ArrowUpRight } from 'lucide-react'
import Avatar from './Avatar'
import ContactForm from './ContactForm'
import { profile } from '../../data/profile'
import { trackEvent } from '../../lib/analytics'

const contacts = [
  { label: 'Email', method: 'email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'Phone', method: 'phone', value: profile.phone, href: profile.phoneHref },
  { label: 'LinkedIn', method: 'linkedin', value: 'linkedin.com/in/rudypaningal', href: profile.linkedin },
  { label: 'GitHub', method: 'github', value: 'github.com/ruddypp', href: profile.github },
]

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <h2 id="contact-title" className="big-text" data-reveal>
        Let&apos;s work together.
      </h2>
      <p className="lead" data-reveal>
        {profile.status}. Send a message here or reach me directly.
      </p>

      <div className="contact-grid">
        <div className="thread" data-reveal>
          <div className="thread__head">
            <Avatar small />
            <span className="thread__name">{profile.name}</span>
          </div>
          <div className="thread__body">
            <span className="thread__time">Today</span>
            <p className="msg">Hi, I&apos;m {profile.firstName}.</p>
            <p className="msg">Tell me about the role or the project you have in mind.</p>
          </div>
          <ContactForm />
        </div>

        <div className="links" data-reveal>
          {contacts.map((c) => {
            const external = c.href.startsWith('http')
            return (
              <a
                key={c.label}
                href={c.href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener' : undefined}
                onClick={() => trackEvent('contact_click', { method: c.method })}
              >
                <span>
                  <small>{c.label}</small>
                  <strong>{c.value}</strong>
                </span>
                <ArrowUpRight aria-hidden="true" strokeWidth={1.6} />
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
