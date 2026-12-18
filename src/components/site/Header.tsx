import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Roll from './Roll'
import Clock from './Clock'
import { profile } from '../../data/profile'
import { trackEvent } from '../../lib/analytics'

export type SectionId = 'home' | 'about' | 'works' | 'contact'

const NAV: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'works', label: 'Works' },
  { id: 'contact', label: 'Contacts' },
]

type Props = {
  /** Highlighted item. On the home page it follows the section in view. */
  active?: SectionId
  /** Follow the sections on the page instead of a fixed item. */
  trackSections?: boolean
}

export function StatusPill() {
  return (
    <span className="pill">
      <span className="dot" aria-hidden="true" />
      {profile.status}
    </span>
  )
}

export function ContactPill() {
  return (
    <a
      className="pill pill--dark"
      href={`mailto:${profile.email}`}
      onClick={() => trackEvent('contact_click', { method: 'email' })}
    >
      <Roll text="Contact Me" />
      <ArrowUpRight aria-hidden="true" strokeWidth={1.6} />
    </a>
  )
}

export default function Header({ active, trackSections = false }: Props) {
  const [current, setCurrent] = useState<SectionId | undefined>(active)
  const [open, setOpen] = useState(false)
  const barRef = useRef<HTMLElement>(null)

  // Frosted bar once the page has scrolled.
  useEffect(() => {
    const bar = barRef.current
    if (!bar) return
    const onScroll = () => bar.classList.toggle('is-glass', window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // On the home page the highlighted item follows the section in view.
  useEffect(() => {
    if (!trackSections || !('IntersectionObserver' in window)) return
    const sections = NAV.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement => !!el)
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id as SectionId)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [trackSections])

  // Close the compact menu with Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="topbar" ref={barRef}>
      <nav className={open ? 'nav is-open' : 'nav'} aria-label="Main">
        <a className="nav__logo" href="/" aria-label={`${profile.name}, home`}>
          rp<i>.</i>
        </a>
        <button
          className="nav__burger"
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="nav-items"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
        <div className="nav__items" id="nav-items">
          {NAV.map((item, i) => (
            <a
              key={item.id}
              className="nav__item"
              href={`/#${item.id}`}
              aria-current={current === item.id ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              <small>{i + 1}</small>
              <Roll text={item.label} />
            </a>
          ))}
        </div>
      </nav>
      <div className="actions">
        <Clock />
        <StatusPill />
        <ContactPill />
      </div>
    </header>
  )
}
