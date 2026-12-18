export interface CaseStudySection {
  heading: string
  body: string[]
}

export interface CaseStudy {
  slug: string
  /** Must match the `title` of an entry in projects.ts */
  project: string
  metaTitle: string
  metaDescription: string
  /** Front-loaded answer block: AI search engines cite the opening of a page far more often than the body, so this stays self-contained. */
  summary: string
  role: string
  year: string
  sections: CaseStudySection[]
  /** Outcome figures. Left empty until verified numbers exist — never estimated. */
  results: string[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'indomesh-cipta-pratama',
    project: 'Indomesh Cipta Pratama',
    metaTitle: 'Indomesh Cipta Pratama — Industrial Catalogue on Laravel',
    metaDescription:
      'A 14-page industrial catalogue for a wire mesh conveyor manufacturer, built on Laravel with eight spec-driven product pages and a CMS the client runs themselves.',
    summary:
      'Indomesh Cipta Pratama is a 14-page industrial catalogue for an Indonesian manufacturer of wire mesh conveyors, roller chains, sprockets, and related transmission parts. Built on Laravel with a purpose-made CMS, it gives each of the eight product lines its own specification-led page rather than collapsing the catalogue into a single products list.',
    role: 'Full stack development',
    year: '2025',
    sections: [
      {
        heading: 'What industrial buyers actually search for',
        body: [
          'Buyers in this category do not search for the company. They search for the part and the material: a wire mesh conveyor belt in SS304, a stainless roller chain, a specific sprocket. The company name enters the search only after the part has been found somewhere.',
          'That makes a single products page the wrong shape. It forces eight distinct searches onto one URL, where each product gets a paragraph and none gets a page that can rank for or fully answer its own query.',
        ],
      },
      {
        heading: 'One page per product line',
        body: [
          'Each of the eight product lines has its own page: wire mesh conveyor, wire mesh chain conveyor, roller chain in stainless steel, table top chain, trolley chain, gear and sprocket, coupling and pulley, and gear box.',
          'These are not stub pages. A product page runs to roughly 700 words and is organised the way a buyer evaluates: what the part is for, which working environments it suits, which processes it fits, the main specifications, and the weave variants worth considering — balanced weave, compound balanced, and so on. It closes by moving from requirement to production rather than with a generic contact prompt.',
          'The page titles carry the same specificity, naming the material grades a buyer types, so the search result matches the search.',
        ],
      },
      {
        heading: 'A CMS scoped to the business',
        body: [
          'Industrial catalogues move. Specifications get revised, variants get added, client references grow. When every edit needs a developer, the edits stop happening, and a catalogue that drifts out of date stops matching what buyers search for.',
          'So I built a CMS covering exactly what this business needs: products, media, client references, and enquiries. Constraining the scope is the point — an admin interface learnable in one sitting is one that actually gets used. Products are stored as structured records with specifications in defined fields rather than as free text, which keeps eight product pages consistent and lets each one present its details in a predictable place.',
          'The supporting pages — about, clients, media, contact — are part of the same system, so the whole site stays under the client\u2019s control rather than only the parts that were easy to make editable.',
        ],
      },
      {
        heading: 'Delivered as HTML, not as an app',
        body: [
          'Laravel renders the catalogue server-side with Blade templates, so every product page arrives as complete HTML. For a supplier whose buyers arrive by searching part names, a catalogue that only materialises after JavaScript runs is a catalogue that risks not being indexed at all.',
          'Each product page carries structured data describing the product, and all 14 URLs are declared in a sitemap at the site root alongside a robots file. Alpine.js supplies the small amount of interactivity the admin panel needs without pulling in a framework, and Tailwind CSS handles the design system.',
        ],
      },
    ],
    results: [],
  },
  {
    slug: 'cms-company-profile',
    project: 'CMS Company Profile',
    metaTitle: 'CMS Company Profile — Custom CMS for a Commodity Supplier',
    metaDescription:
      'A company profile site and custom CMS for an Indonesian agricultural commodity supplier, built with Next.js, Prisma, and Supabase across six product categories.',
    summary:
      'A company profile website with a purpose-built CMS for an Indonesian agricultural commodity supplier, covering six product categories: coconut shell charcoal, palm sugar, crystal sugar, coffee beans, fermented cocoa beans, and industrial salt. Built with Next.js, TypeScript, Prisma, and Supabase, it renders server-side so the catalogue is readable by search engines without JavaScript.',
    role: 'Full stack development',
    year: '2025',
    sections: [
      {
        heading: 'The problem with static company profiles',
        body: [
          'Commodity suppliers have catalogues that move. Grades change, specifications get revised, product lines get added or dropped with the season. When every one of those edits needs a developer, the edits do not happen — and a catalogue that no longer matches what buyers search for is worse than no catalogue at all.',
          'The alternative most suppliers are offered is a general-purpose CMS carrying hundreds of features for blogging, commerce, and marketing that a commodity exporter will never touch. Those systems get abandoned because the interface asks the client to learn a product, not to update a price.',
        ],
      },
      {
        heading: 'A CMS scoped to the business',
        body: [
          'I built a CMS that does exactly what this business needs and nothing else: manage products, manage media, manage client references, and handle incoming enquiries.',
          'Constraining the scope is the point. An admin interface that can be learned in one sitting is an interface that gets used, and a catalogue that gets updated is the whole reason the site exists. Every feature not built is one fewer thing standing between the client and a price change.',
          'Products are modelled as structured records with their specifications in defined fields rather than as free-form text. That keeps the catalogue consistent across six categories, and it means each product page presents its details in a predictable place — which matters for buyers scanning quickly and for search engines reading the page.',
        ],
      },
      {
        heading: 'Rendering and the data layer',
        body: [
          'The site runs on Next.js with server-side rendering, so the catalogue is present in the HTML that search engines receive. For a supplier whose buyers find them by searching product names, a catalogue that only appears after JavaScript runs is a catalogue that may not be indexed at all.',
          'Prisma provides the typed data layer over the product, media, and enquiry models, which means the schema and the application code cannot drift apart. Supabase handles the database and storage. TypeScript covers the models end to end, so a product cannot be saved missing a field that its page depends on.',
          'Enquiries land in the same system as the catalogue, tied to the product they came from — so a question about a grade of palm sugar arrives with the context of which product prompted it, rather than as an anonymous form submission.',
        ],
      },
      {
        heading: 'Why this shape suits B2B',
        body: [
          'B2B commodity buyers search differently from consumers. They search for the product name and the specification, they compare a small number of suppliers, and they want to reach a person quickly.',
          'That argues for a catalogue that is complete, structured, fast to scan, and always current — and against the marketing-heavy company profile that most suppliers end up with. Giving the client direct control over the catalogue is what keeps that promise true six months after launch, which is the part most company profile projects never solve.',
        ],
      },
    ],
    results: [],
  },
]

export const caseStudyBySlug = (slug: string) => caseStudies.find((c) => c.slug === slug)
