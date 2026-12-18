import type { ProjectItem } from '../data/projects'
import { caseStudies } from '../data/caseStudies'

/** Where a project card or icon goes: its case study when one exists, otherwise the live site or repo. */
export function projectLink(project: ProjectItem) {
  const study = caseStudies.find((s) => s.project === project.title)
  if (study) return { internal: true as const, href: `/projects/${study.slug}`, label: 'Case study' }
  return {
    internal: false as const,
    href: project.href,
    label: project.kind === 'GitHub Repo' ? 'GitHub' : 'Live site',
  }
}
