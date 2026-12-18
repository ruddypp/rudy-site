export interface ProjectItem {
  title: string;
  /** Short label for the file icons on the home hero. */
  short: string;
  description: string;
  stack: string[];
  /** Screenshot in public/projects. Without one the card shows a typographic tile. */
  image?: string;
  href: string;
  kind: "Live Preview" | "GitHub Repo";
}

export const projects: ProjectItem[] = [
  {
    title: "Equipment Rental – Business Central",
    short: "BC Rental",
    description:
      "Business Central AL extension with an equipment master, rental orders, release and return flow, automatic Sales Invoices, and a Rental Manager role center with an overdue returns list.",
    stack: ["AL", "Dynamics 365 Business Central", "VS Code"],
    href: "https://github.com/ruddypp/bc-equipment-rental",
    kind: "GitHub Repo",
  },
  {
    title: "Indomesh Cipta Pratama",
    short: "Indomesh",
    description:
      "Industrial company profile and CMS for wiremesh, conveyor, and custom fabrication, with product, media, client, and enquiry management.",
    stack: ["Laravel", "PHP", "Blade", "Tailwind CSS", "Alpine.js"],
    image: "/projects/indomesh-cipta-pratama-home.webp",
    href: "https://indomeshciptapratama.com/",
    kind: "Live Preview",
  },
  {
    title: "ASUS Service Quality Monitoring",
    short: "ASUS SQM",
    description:
      "Service-quality monitoring system that collects customer surveys and applies Fuzzy SERVQUAL gap analysis with reporting and improvement recommendations.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Recharts"],
    image: "/projects/asus-service-quality-home.webp",
    href: "https://asus-ten.vercel.app/",
    kind: "Live Preview",
  },
  {
    title: "SwapMate",
    short: "SwapMate",
    description:
      "AI-guided token swaps on Uniswap v4 with natural-language intent parsing, risk checks, batch swaps, wallet analytics, and testnet execution.",
    stack: ["Next.js", "TypeScript", "Uniswap v4", "Wagmi", "Groq AI"],
    image: "/projects/swapmate-home.webp",
    href: "https://swapmate-eight.vercel.app/",
    kind: "Live Preview",
  },
  {
    title: "Andelin",
    short: "Andelin",
    description:
      "A platform for user booking and managing appointments for orderin web application, mobile, desktop application and admin panel with a clean and intuitive interface.",
    stack: ["Laravel", "Blade", "Bootstrap", "MySQL", "Midtrans"],
    image: "/projects/andelin-home.webp",
    href: "https://andelin.ruddypp.site",
    kind: "Live Preview",
  },
  {
    title: "E-Ensiklopedia Budaya",
    short: "Ensiklopedia",
    description:
      "Interactive education platform that combines science lessons with Madurese culture, complete with glossary, multimedia content, and admin tools.",
    stack: ["Laravel", "React", "Tailwind"],
    image: "/projects/ensiklopedia-home.webp",
    href: "https://ensiklopediaetnosainsmadura.site",
    kind: "Live Preview",
  },
  {
    title: "CMS Company Profile",
    short: "CMS Profile",
    description:
      "Content management system for creating and managing company profiles with a modern, responsive design.",
    stack: ["Next.js", "TypeScript", "prisma", "Tailwind", "supabase"],
    image: "/projects/cms-company-profile-home.webp",
    href: "https://www.jayafoodabdiindonesia.site/",
    kind: "Live Preview",
  },
  {
    title: "Signet",
    short: "Signet",
    description:
      "A decentralized identity solution for secure and private digital interactions.",
    stack: ["React", "TypeScript", "Web3", "Vite", "Tailwind", "Story Protocol"],
    image: "/projects/signet-home.webp",
    href: "https://signet.my.id",
    kind: "Live Preview",
  },
];
