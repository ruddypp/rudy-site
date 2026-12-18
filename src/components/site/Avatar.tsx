import { AVATAR_SRC, profile } from '../../data/profile'

/**
 * The one place the profile photo is drawn. While AVATAR_SRC is null it shows
 * a grey tile with the initials; set AVATAR_SRC in src/data/profile.ts once
 * the photo is in public/ and every avatar on the site switches over.
 */
export default function Avatar({ small = false }: { small?: boolean }) {
  return (
    <div className={small ? 'avatar avatar--sm' : 'avatar'} aria-hidden={AVATAR_SRC ? undefined : true}>
      {AVATAR_SRC ? (
        <img src={AVATAR_SRC} alt={profile.name} width={640} height={768} draggable={false} />
      ) : (
        <span className="avatar__initials">{profile.initials}</span>
      )}
    </div>
  )
}
