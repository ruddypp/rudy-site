/**
 * Everything personal on the site comes from Rudy's CV. Keep this file in
 * step with the CV rather than writing new claims into components.
 */

export const profile = {
  name: 'Rudy Paningal',
  firstName: 'Rudy',
  initials: 'RP',
  role: 'Fullstack Developer',
  location: 'Depok, Indonesia',
  region: 'Depok, West Java',
  timeZone: 'Asia/Jakarta',
  status: 'Open to new roles',
  email: 'paningalrudy@gmail.com',
  phone: '+62 812-8523-3142',
  phoneHref: 'tel:+6281285233142',
  linkedin: 'https://www.linkedin.com/in/rudypaningal',
  github: 'https://github.com/ruddypp',
  resume: '/Rudy-Paningal-CV.pdf',
  summary:
    'Fullstack Developer with over 2 years of professional experience building production business applications, including operations management systems covering inventory, calibration, maintenance, rental, work orders, and document approval workflows. Skilled in relational database design, RESTful API integration, role-based access control, and data migration using Laravel, Next.js, Node.js, PostgreSQL, and C#/.NET. Experienced working remotely with a cross-border team in Malaysia and delivering solutions from requirements gathering to deployment. Hands-on with Microsoft Dynamics 365 Business Central (AL extensions) and currently building expertise in Dynamics 365 Finance & Operations (X++, data entities, OData integration).',
}

/**
 * Profile photo slot. Until a real photo exists the site renders a grey tile
 * with the initials. To use a photo, drop it at public/images/avatar.webp and
 * set this to '/images/avatar.webp'.
 */
export const AVATAR_SRC: string | null = null

export interface SkillGroup {
  label: string
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['JavaScript', 'TypeScript', 'PHP', 'C#', 'SQL', 'Go', 'Solidity'],
  },
  {
    label: 'Frameworks & Libraries',
    items: ['Laravel', 'Next.js', 'React', 'Express', 'ASP.NET', 'Vite', 'React Native', 'Electron', 'FastAPI'],
  },
  {
    label: 'Databases & Tools',
    items: ['MySQL', 'PostgreSQL', 'Prisma ORM', 'Git', 'GitHub', 'Docker', 'CI/CD (GitHub Actions)', 'Linux', 'Cloudflare'],
  },
  {
    label: 'Business Systems & ERP',
    items: [
      'Operations modules (inventory, calibration, maintenance, rental)',
      'REST/OData API integration',
      'Data migration',
      'Role-based security',
      'Microsoft Dynamics 365 Business Central (AL extensions)',
      'Dynamics 365 F&O and X++ (in progress)',
    ],
  },
]

export interface Experience {
  role: string
  company: string
  mode: string
  period: string
  points: string[]
}

export const experiences: Experience[] = [
  {
    role: 'Fullstack Web Developer',
    company: 'Daiki Media (Malaysia)',
    mode: 'Remote',
    period: 'Jun 2026 – Present',
    points: [
      'Build and maintain custom Laravel CMS platforms for multiple clinic, spa, and service clients, including OTP-based authentication, role-based admin access, and production deployment.',
      'Develop SEO-optimized client websites with Next.js and TypeScript, implementing content, metadata, and structured data directly from client requirement documents.',
      'Built an internal SEO analytics dashboard integrating the Google Search Console and Google Analytics 4 APIs, with scheduled data sync and backups automated through GitHub Actions.',
      'Develop custom WordPress plugins for JSON-LD schema, redirects, and multilingual pages across client websites.',
      'Collaborate remotely with project managers and developers in Malaysia through daily planning, progress reporting, and pull-request based code review.',
    ],
  },
  {
    role: 'Technical SEO Intern',
    company: 'detik.com',
    mode: 'On-site',
    period: 'Nov 2026 – Present',
    points: [
      'Built and operate an automated sitemap audit system for five detik.com channels, with scheduled runs, AI-assisted analysis, Excel and PDF reports, and email alerts for high-impact findings.',
      'Analyzed Google core update impact on CNBC Indonesia and CNN Indonesia through weekly and daily Search Console reports comparing before, during, and after periods.',
      'Identified keyword cannibalization across 109 Quran Online pages during their migration to a new subdomain and delivered a 66-URL redirect plan to the SEO product team.',
      'Conducted technical SEO audits of nine regional detik.com portals, detikJatim, detikWolipop, and IndonesiaNow, covering crawlability, redirects, broken links, sitemaps, and server response time, based on Google Search documentation.',
      'Tracked weekly migration performance (impressions, clicks, CTR, position) in Google Search Console and Sheets, and traced 404 errors on 20.detik.com to relative-link patterns.',
    ],
  },
  {
    role: 'Fullstack Developer',
    company: 'PT. Parramata Baraya International',
    mode: 'Hybrid',
    period: 'Mar 2025 – Dec 2025',
    points: [
      'Designed and developed a production operations management system covering inventory, calibration, maintenance, rental, work orders, equipment checklists, and handover reports, used by 10 internal users.',
      'Built multi-stage document approval workflows with digital signatures, two-admin approval rules, rejection and revision flows, and records locked after completion.',
      'Generated signed PDF documents for work orders, checklists, and handover reports with QR-code verification, plus private storage for purchase orders and scanned documents.',
      'Designed PostgreSQL schemas and Prisma migrations, including idempotent data migrations for workflow changes and transaction-level advisory locks to prevent concurrent approval conflicts.',
      'Implemented JWT authentication with three-role access control (admin, technician, work-order admin), per-document ownership checks, and REST APIs serving both the web app and a mobile client.',
      'Built scheduled inspections, reminders, and notifications, together with admin dashboards, audit history, reporting, and user performance tracking.',
      'Built responsive interfaces with Next.js, React, TypeScript, and Tailwind CSS, and maintained 132 automated release checks and Docker-based deployment.',
    ],
  },
  {
    role: 'Fullstack Developer',
    company: 'Freelance',
    mode: 'Self Employed',
    period: 'Oct 2024 – Present',
    points: [
      'Delivered 9 web applications for 6 clients using Laravel, Next.js, React, PostgreSQL, and MySQL.',
      'Developed authentication, authorization, and API integration features across multiple projects.',
      'Built decision-support systems utilizing Fuzzy SERVQUAL and AHP methodologies.',
      'Participated in deployment, hosting configuration, and maintenance activities.',
      'Collaborated directly with clients to gather requirements and deliver customized solutions.',
    ],
  },
]

export const education = [
  {
    title: 'Bachelor of Computer Science, Informatics Engineering',
    school: 'Universitas Pamulang',
    note: 'Graduated 2026',
  },
  {
    title: 'Student Exchange, Kampus Merdeka',
    school: 'Mataram University',
    note: 'Graduated 2023',
  },
]

export const openSource = [
  {
    repo: 'AvaloniaUI/Avalonia',
    href: 'https://github.com/AvaloniaUI/Avalonia/pull/21579',
    points: [
      'Merged PR #21579 fixing X11 WindowDecorations.BorderOnly window resizing behavior in Avalonia.',
      'Improved resize-grip and chrome hit-testing handling for BorderOnly windows on Linux/X11.',
      'Manually validated the fix on Fedora GNOME through XWayland.',
    ],
  },
]
