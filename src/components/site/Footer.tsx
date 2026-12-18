import { ContactPill, StatusPill } from './Header'
import { profile } from '../../data/profile'
import { trackEvent } from '../../lib/analytics'

// Fixed at build time so the prerendered year and the hydrated year always match.
declare const __BUILD_YEAR__: number

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__status">
        <StatusPill />
        <ContactPill />
      </div>
      <p className="footer__copy">Copyright © {__BUILD_YEAR__} by {profile.name}.</p>
      <ul className="footer__links">
        <li>
          <a href={profile.linkedin} target="_blank" rel="noopener" onClick={() => trackEvent('contact_click', { method: 'linkedin' })}>
            LinkedIn
          </a>
        </li>
        <li>
          <a href={profile.github} target="_blank" rel="noopener" onClick={() => trackEvent('contact_click', { method: 'github' })}>
            GitHub
          </a>
        </li>
        <li>
          <a href={`mailto:${profile.email}`} onClick={() => trackEvent('contact_click', { method: 'email' })}>
            Email
          </a>
        </li>
        <li>
          <a href={profile.phoneHref} onClick={() => trackEvent('contact_click', { method: 'phone' })}>
            Phone
          </a>
        </li>
        <li>
          <a href={profile.resume} target="_blank" rel="noopener">
            Resume
          </a>
        </li>
      </ul>
    </footer>
  )
}
