import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import Header, { type SectionId } from './Header'
import Footer from './Footer'

type Props = {
  children: ReactNode
  active?: SectionId
  trackSections?: boolean
}

/** The rounded grey card every page sits in, with the top bar and footer. */
export default function Layout({ children, active, trackSections }: Props) {
  const { pathname } = useLocation()

  // A client-side move to another page starts at the top, unless it targets a section.
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0)
  }, [pathname])

  // Scroll reveals: anything marked data-reveal fades up once it enters the view.
  useEffect(() => {
    document.documentElement.classList.add('ready')
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in')
          io.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  return (
    <div className="card">
      <Header active={active} trackSections={trackSections} />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
