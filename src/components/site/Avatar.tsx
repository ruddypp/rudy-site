import { useEffect, useRef, useState } from 'react'
import { AVATAR_SRC, profile } from '../../data/profile'

type Props = {
  small?: boolean
  /** Load the interactive 3D head (client only, after first paint). */
  model?: boolean
}

/**
 * The one place the profile picture is drawn, in three layers:
 * 1. a grey tile with the initials (SSR, no JS, before load, or on failure),
 * 2. a photo instead of the tile when AVATAR_SRC is set in src/data/profile.ts,
 * 3. the 3D head (public/models/avatar-rudy-3d.glb) on top once it has loaded.
 * three.js is imported lazily, so it never runs during prerendering and is not
 * in the main bundle.
 */
export default function Avatar({ small = false, model = false }: Props) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const host = hostRef.current
    if (!model || !host) return
    let cancelled = false
    let dispose: (() => void) | undefined

    const start = () => {
      import('./avatar3d')
        .then(({ mountAvatar }) => {
          if (cancelled) return
          dispose = mountAvatar(host, {
            onReady: () => setReady(true),
            onError: () => {
              dispose?.()
              dispose = undefined
              setReady(false)
            },
          })
        })
        .catch(() => {
          /* chunk failed to load: the tile stays */
        })
    }

    // Wait until the browser is idle after first paint.
    const idle = 'requestIdleCallback' in window
    const handle = idle ? window.requestIdleCallback(start, { timeout: 2500 }) : window.setTimeout(start, 800)

    return () => {
      cancelled = true
      if (idle) window.cancelIdleCallback(handle)
      else window.clearTimeout(handle)
      dispose?.()
    }
  }, [model])

  const classes = ['avatar', small ? 'avatar--sm' : '', ready ? 'is-3d' : ''].filter(Boolean).join(' ')

  return (
    <div className={classes} aria-hidden={AVATAR_SRC ? undefined : true}>
      {AVATAR_SRC ? (
        <img src={AVATAR_SRC} alt={profile.name} width={640} height={768} draggable={false} />
      ) : (
        <span className="avatar__initials">{profile.initials}</span>
      )}
      {model ? <div className="avatar__3d" ref={hostRef} /> : null}
    </div>
  )
}
