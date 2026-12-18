import { useSyncExternalStore } from 'react'
import { profile } from '../../data/profile'

const format = new Intl.DateTimeFormat('en-GB', {
  timeZone: profile.timeZone,
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

function now() {
  const p = Object.fromEntries(format.formatToParts(new Date()).map((x) => [x.type, x.value]))
  return `${p.weekday} ${p.day} ${p.month}, ${p.hour}:${p.minute}`
}

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 10_000)
  return () => window.clearInterval(id)
}

/**
 * Live local time in Depok (Asia/Jakarta). The prerendered HTML cannot know
 * the time, so the server snapshot is a neutral label and the real clock takes
 * over right after hydration.
 */
export default function Clock() {
  const time = useSyncExternalStore(subscribe, now, () => '')
  return (
    <span className="pill pill--clock" aria-label="Local time in Depok, Indonesia">
      {time || 'Depok, WIB'}
    </span>
  )
}
