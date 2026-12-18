import Avatar from './Avatar'
import { education, experiences, openSource, profile, skills } from '../../data/profile'

// The CV summary opens with one long sentence; it becomes the headline and the
// rest reads as the lead paragraph.
const cut = profile.summary.indexOf('. ') + 1
const headline = profile.summary.slice(0, cut)
const rest = profile.summary.slice(cut).trim()

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <h2 id="about-title" className="sr-only">
        About {profile.name}
      </h2>
      <div className="about-face" data-reveal>
        <Avatar model />
      </div>
      <p className="big-text" data-reveal>
        {headline}
      </p>
      <p className="lead" data-reveal>
        {rest}
      </p>

      <div className="exp">
        <h3 className="section-label" data-reveal>
          Experience
        </h3>
        <ol className="exp__list">
          {experiences.map((job) => (
            <li key={`${job.company}-${job.period}`} data-reveal>
              <details className="exp__item">
                <summary>
                  <span className="exp__period">{job.period}</span>
                  <span className="exp__role">
                    {job.role}
                    <span>
                      {job.company} · {job.mode}
                    </span>
                  </span>
                  <span className="exp__toggle" aria-hidden="true" />
                </summary>
                <ul className="exp__points">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ol>
      </div>

      <div className="skills">
        <h3 className="section-label" data-reveal>
          My skills
        </h3>
        <div className="stack" data-reveal>
          {skills.map((group) => (
            <div className="stack__group" key={group.label}>
              <h4>{group.label}</h4>
              <ul className="chips">
                {group.items.map((item) => (
                  <li className="chip" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="facts">
        <div data-reveal>
          <h3>Education</h3>
          <ul className="facts__list">
            {education.map((e) => (
              <li key={e.title}>
                {e.title}
                <span>
                  {e.school} · {e.note}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal>
          <h3>Open source</h3>
          <ul className="facts__list">
            {openSource.map((o) => (
              <li key={o.repo}>
                <a className="u" href={o.href} target="_blank" rel="noopener">
                  {o.repo}
                </a>
                {o.points.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="resume" data-reveal>
        <a className="file" href={profile.resume} target="_blank" rel="noopener">
          <span className="file__icon">
            <span className="doc-icon" aria-hidden="true">
              <b>PDF</b>
              <i />
              <i />
              <i />
            </span>
          </span>
          <span className="file__label">Rudy-Paningal-CV.pdf</span>
        </a>
      </div>
    </section>
  )
}
