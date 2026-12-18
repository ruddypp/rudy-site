import { Fragment, useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Avatar from './Avatar'
import { profile } from '../../data/profile'
import { projects, type ProjectItem } from '../../data/projects'
import { projectLink } from '../../lib/projectLink'

// Top-left corner of each icon relative to the hero centre, in projects.ts order.
// Hand-placed so nothing overlaps the head or the intro line.
const DESKTOP: [number, number][] = [
  [-420, -250], [240, -290], [380, -90], [260, 150],
  [-310, -70], [-450, 140], [-250, 210], [400, -270],
]
const MOBILE: [number, number][] = [
  [-160, -330], [-26, -345], [108, -330], [-160, -230],
  [108, -230], [-160, 215], [-26, 240], [108, 215],
]

// The intro line, split so it can be typed out one character at a time while
// keeping its final layout. `br` breaks everywhere, `m` breaks only on phones.
const INTRO: (string | 'br' | 'm')[] = [
  `Hello, my name is ${profile.firstName}.`, 'm',
  ' I am a', 'br',
  ` ${profile.role}`, 'm',
  ` based in ${profile.location}.`,
]

function introLine(): ReactNode[] {
  let n = 0
  return INTRO.map((part, i) => {
    if (part === 'br') return <br key={i} />
    if (part === 'm') return <span key={i} className="m-br" />
    return (
      <Fragment key={i}>
        {[...part].map((c) => (
          <span key={n++} className="ch">
            {c}
          </span>
        ))}
      </Fragment>
    )
  })
}

function FileIcon({ project, index }: { project: ProjectItem; index: number }) {
  const link = projectLink(project)
  const [x, y] = DESKTOP[index % DESKTOP.length]
  const [mx, my] = MOBILE[index % MOBILE.length]
  const style = { '--x': `${x}px`, '--y': `${y}px`, '--mx': `${mx}px`, '--my': `${my}px` } as CSSProperties
  const className = y < 0 ? 'file is-top' : 'file'
  const body = (
    <>
      <span className="file__icon">
        <span className="file__thumb">
          {project.image ? (
            <img src={project.image} alt="" width={70} height={70} loading="lazy" decoding="async" />
          ) : (
            project.short.slice(0, 2)
          )}
        </span>
      </span>
      <span className="file__label">{project.short}</span>
      <span className="ql" aria-hidden="true">
        <span className="ql__img">
          {project.image ? <img src={project.image} alt="" width={240} height={100} loading="lazy" decoding="async" /> : null}
        </span>
        <span className="ql__title">{project.title}</span>
        <span className="ql__line">{project.stack.slice(0, 3).join(' · ')}</span>
      </span>
      <span className="sr-only"> — {link.internal ? `read the ${project.title} case study` : `open ${project.title}`}</span>
    </>
  )
  return link.internal ? (
    <Link className={className} style={style} to={link.href}>
      {body}
    </Link>
  ) : (
    <a className={className} style={style} href={link.href} target="_blank" rel="noopener">
      {body}
    </a>
  )
}

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null)
  const originRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const logosRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const stage = stageRef.current
    const origin = originRef.current
    const hero = heroRef.current
    const wrap = wrapRef.current
    const text = textRef.current
    const logos = logosRef.current
    if (!stage || !origin || !hero || !wrap || !text || !logos) return

    // Shrink the whole scene on small screens so the icons always fit.
    const mobile = window.matchMedia('(max-width: 760px)')
    const fit = () => {
      const [bw, bh] = mobile.matches ? [350, 740] : [960, 660]
      origin.style.setProperty('--s', Math.min(1, stage.clientWidth / bw, stage.clientHeight / bh).toFixed(3))
    }
    fit()
    window.addEventListener('resize', fit)

    const root = document.documentElement
    const timers: number[] = []
    let raf = 0
    let caret: HTMLSpanElement | null = null
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms))
    const finish = () => {
      caret?.remove()
      root.classList.remove('intro')
    }

    // The loading intro: the bubble counts to 100%, says welcome, the intro
    // line types itself out and the project icons burst out from behind the
    // head. index.html adds `intro` only on a first visit without reduced motion.
    if (root.classList.contains('intro')) {
      const w = window as Window & { __introTimer?: number }
      window.clearTimeout(w.__introTimer)
      try {
        sessionStorage.setItem('intro-played', '1')
      } catch {
        /* storage blocked: the intro may simply play again next time */
      }

      const start = performance.now() + 300
      const duration = 1800
      const step = (t: number) => {
        const p = Math.min(1, Math.max(0, (t - start) / duration))
        const e = 1 - Math.pow(1 - p, 2.2)
        text.textContent = `loading ${Math.round(e * 100)}%`
        text.classList.add('is-live')
        wrap.classList.toggle('is-light', e > 0.76)
        if (p < 1) {
          raf = requestAnimationFrame(step)
          return
        }
        later(() => {
          text.classList.add('is-swap')
          later(() => {
            text.textContent = 'welcome!'
            text.classList.remove('is-swap')
            hero.classList.add('is-typed')
            const chars = [...hero.querySelectorAll<HTMLSpanElement>('.ch')]
            caret = document.createElement('span')
            caret.className = 'caret'
            caret.setAttribute('aria-hidden', 'true')
            let i = 0
            const tick = () => {
              chars[i].classList.add('on')
              chars[i].after(caret!)
              i++
              if (i < chars.length) later(tick, chars[i - 1].textContent === '.' ? 260 : 38)
              else later(finish, 1800)
            }
            later(tick, 450)
            later(() => {
              logos.querySelectorAll<HTMLElement>('.file').forEach((f, n) => f.style.setProperty('--d', `${n * 70}ms`))
              logos.classList.add('is-out')
            }, 260)
          }, 200)
        }, 250)
      }
      raf = requestAnimationFrame(step)
    }

    return () => {
      window.removeEventListener('resize', fit)
      cancelAnimationFrame(raf)
      timers.forEach((t) => window.clearTimeout(t))
      finish()
    }
  }, [])

  return (
    <section id="home" className="stage" ref={stageRef} aria-labelledby="home-title">
      <h1 id="home-title" className="sr-only">
        {`${profile.name} — ${profile.role} based in ${profile.location}`}
      </h1>
      <div className="stage__origin" ref={originRef}>
        <nav className="logos" aria-label="Selected projects" ref={logosRef}>
          {projects.slice(0, DESKTOP.length).map((project, i) => (
            <FileIcon key={project.title} project={project} index={i} />
          ))}
        </nav>
        <div className="hero" ref={heroRef}>
          <div className="bubble-wrap" ref={wrapRef}>
            <p className="bubble">
              <span className="bubble__text" ref={textRef}>
                welcome!
              </span>
            </p>
            <svg className="bubble-tail" viewBox="0 0 20 14" aria-hidden="true">
              <path fill="currentColor" d="M1 1.5C7 .2 12 .3 19 1.6c-3.4 1.4-5.2 3.8-5.5 10.9L1 1.5Z" />
            </svg>
          </div>
          <div className="face">
            <div className="face__float">
              <Avatar model />
            </div>
          </div>
          <div className="hero__intro-wrap">
            <div>
              <p className="hero__intro" aria-hidden="true">
                {introLine()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
