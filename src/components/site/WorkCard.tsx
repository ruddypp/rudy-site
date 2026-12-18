import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { ProjectItem } from '../../data/projects'
import { projectLink } from '../../lib/projectLink'

export default function WorkCard({ project, showDescription = true }: { project: ProjectItem; showDescription?: boolean }) {
  const link = projectLink(project)
  const body = (
    <>
      <div className="work__img">
        {project.image ? (
          <img src={project.image} alt={`${project.title} homepage`} width={1200} height={500} loading="lazy" decoding="async" />
        ) : (
          <div className="work__mono" aria-hidden="true">
            <b>{project.short.slice(0, 2)}</b>
            <span>{project.stack.join(' · ')}</span>
          </div>
        )}
        <span className="work__arrow" aria-hidden="true">
          {link.label}
          <ArrowUpRight strokeWidth={1.6} />
        </span>
      </div>
      <h3 className="work__title">
        {project.title}
        <span>{project.stack.slice(0, 3).join(' · ')}</span>
      </h3>
      {showDescription ? <p className="work__desc">{project.description}</p> : null}
    </>
  )

  return link.internal ? (
    <Link className="work" to={link.href} data-reveal>
      {body}
    </Link>
  ) : (
    <a className="work" href={link.href} target="_blank" rel="noopener" data-reveal>
      {body}
    </a>
  )
}
