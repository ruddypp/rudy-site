import { Link } from 'react-router-dom'
import Layout from '../components/site/Layout'
import WorkCard from '../components/site/WorkCard'
import Roll from '../components/site/Roll'
import Seo, { SITE_URL } from '../components/seo/Seo'
import { caseStudyBySlug } from '../data/caseStudies'
import { projects } from '../data/projects'

export default function CaseStudy({ slug }: { slug: string }) {
  const study = caseStudyBySlug(slug)
  const project = projects.find((p) => p.title === study?.project)

  if (!study) return null

  const path = `/projects/${study.slug}`
  const more = projects.filter((p) => p.title !== study.project).slice(0, 3)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: study.metaTitle,
        description: study.metaDescription,
        author: { '@type': 'Person', name: 'Rudy Paningal', url: `${SITE_URL}/` },
        publisher: { '@type': 'Person', name: 'Rudy Paningal', url: `${SITE_URL}/` },
        mainEntityOfPage: `${SITE_URL}${path}`,
        image: project?.image ? `${SITE_URL}${project.image}` : undefined,
        inLanguage: 'en',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Works', item: `${SITE_URL}/#works` },
          { '@type': 'ListItem', position: 3, name: study.project, item: `${SITE_URL}${path}` },
        ],
      },
    ],
  }

  return (
    <Layout active="works">
      <Seo
        title={study.metaTitle}
        description={study.metaDescription}
        path={path}
        type="article"
        image={project?.image}
        jsonLd={jsonLd}
      />

      <div className="project-head">
        <nav aria-label="Breadcrumb">
          <ol className="crumbs">
            <li><Link to="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><a href="/#works">Works</a></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{study.project}</li>
          </ol>
        </nav>
        <h1>{study.project}</h1>
      </div>

      <article className="browser">
        <div className="chrome" aria-hidden="true">
          <span className="chrome__lights"><i /><i /><i /></span>
          <span className="chrome__url">{project ? project.href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') : study.slug}</span>
          <span className="chrome__spacer" />
        </div>
        <div className="doc">
          <div className="doc__intro">
            <span className="tag"><small>01</small>Case study</span>
            <h2>{study.metaTitle.split(' — ')[1] ?? study.metaTitle}</h2>
            <p>{study.summary}</p>
            <ul className="meta">
              <li><span>Role</span>{study.role}</li>
              <li><span>Year</span>{study.year}</li>
              {project ? <li><span>Stack</span>{project.stack.join(', ')}</li> : null}
            </ul>
          </div>

          {project?.image ? (
            <figure className="doc__shot" style={{ margin: 0 }}>
              <img src={project.image} alt={`${study.project} homepage`} width={1200} height={500} loading="lazy" decoding="async" />
            </figure>
          ) : null}

          {study.sections.map((section) => (
            <section className="doc__row" key={section.heading}>
              <h3>{section.heading}</h3>
              <div>
                {section.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}

          {study.results.length > 0 ? (
            <section className="doc__row">
              <h3>Results</h3>
              <div>
                {study.results.map((result) => (
                  <p key={result}>{result}</p>
                ))}
              </div>
            </section>
          ) : null}

          <div className="doc__cta">
            {project ? (
              <a className="btn" href={project.href} target="_blank" rel="noopener">
                <Roll text="Visit the live site" />
              </a>
            ) : null}
            <a className="btn btn--ghost" href="/#contact">
              <Roll text="Start a project like this" />
            </a>
          </div>
        </div>
      </article>

      <aside className="window" aria-label="More works">
        <div className="window__bar">
          <span className="chrome__lights" aria-hidden="true"><i /><i /><i /></span>
          More works
        </div>
        <div className="window__frame">
          {more.map((p) => (
            <WorkCard key={p.title} project={p} showDescription={false} />
          ))}
        </div>
      </aside>
    </Layout>
  )
}
