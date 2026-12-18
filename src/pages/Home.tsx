import Layout from '../components/site/Layout'
import Hero from '../components/site/Hero'
import About from '../components/site/About'
import Works from '../components/site/Works'
import Contact from '../components/site/Contact'
import Seo, { SITE_URL } from '../components/seo/Seo'
import { caseStudies } from '../data/caseStudies'
import { education, profile, skills } from '../data/profile'

const person = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: profile.name,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/images/rudyy.webp`,
  jobTitle: profile.role,
  description: profile.summary,
  email: `mailto:${profile.email}`,
  telephone: profile.phone.replace(/[\s-]/g, ''),
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Depok',
    addressRegion: 'West Java',
    addressCountry: 'ID',
  },
  alumniOf: education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.school })),
  knowsAbout: [...skills[0].items, ...skills[1].items, 'PostgreSQL', 'MySQL', 'Microsoft Dynamics 365 Business Central'],
  sameAs: [profile.github, profile.linkedin],
}

// Google requires ProfilePage.mainEntity to be the Person or Organization the
// page is about; `about` is valid schema.org but does not satisfy that rule,
// and the item is rejected without it. The Person is defined inline here and
// referenced by @id elsewhere, so it exists exactly once.
const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Rudy Paningal — Portfolio',
      description: 'Portfolio of Rudy Paningal, fullstack developer based in Depok, Indonesia.',
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: 'Rudy Paningal — Fullstack Developer in Depok, Indonesia',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: person,
      inLanguage: 'en',
      hasPart: caseStudies.map((study) => ({
        '@type': 'Article',
        headline: study.metaTitle,
        url: `${SITE_URL}/projects/${study.slug}`,
      })),
    },
  ],
}

export default function Home() {
  return (
    <Layout trackSections active="home">
      <Seo
        title="Rudy Paningal — Fullstack Developer in Depok, Indonesia"
        description="Fullstack developer building business systems with Laravel, Next.js, Node.js, PostgreSQL and C#/.NET, plus Dynamics 365 Business Central extensions. Open to new roles."
        path="/"
        jsonLd={homeJsonLd}
      />
      <Hero />
      <About />
      <Works />
      <Contact />
    </Layout>
  )
}
