import WorkCard from './WorkCard'
import { projects } from '../../data/projects'

export default function Works() {
  return (
    <section id="works" className="section" aria-labelledby="works-title">
      <h2 id="works-title" className="big-text" data-reveal>
        Selected works
      </h2>
      <p className="lead" data-reveal>
        Business systems, web apps and company sites I have built, plus a Dynamics 365 Business Central extension.
      </p>
      <div className="works-grid">
        {projects.map((project) => (
          <WorkCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  )
}
