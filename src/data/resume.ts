type Project = {
  title: string;
  href: string;
  source: string;
  description: string;
  technologies: string[];
  image: { src: string; alt: string };
};

const projects: Project[] = [
  {
    title: "The Wild Oasis",
    href: "https://fullstack-next-js-v14.vercel.app",
    source: "https://github.com/momensalama/Next.js-full-stack-hotel-system",
    description:
      "The customer-facing booking site for a small boutique hotel. Guests browse cabins, sign in, and complete a reservation on any device.",
    image: {
      src: "/images/projects/wild-oasis.webp",
      alt: "The Wild Oasis booking homepage with a cabin by the water",
    },
    technologies: ["Next.js", "TypeScript", "Supabase", "Auth.js", "Tailwind CSS"],
  },
  {
    title: "AI Journal",
    href: "https://fullstack-nextjs-journal-ai-app.vercel.app",
    source: "https://github.com/momensalama/fullstack-nextjs-journal-ai-app",
    description:
      "A Next.js journaling app built from a course starter, with autosave, AI-generated summaries and sentiment, and search across past entries.",
    image: {
      src: "/images/projects/ai-journal.webp",
      alt: "AI Journal with a question field and cards showing summaries of past entries",
    },
    technologies: ["Next.js", "TypeScript", "Prisma", "Neon", "Groq", "Gemini"],
  },
  {
    title: "Issue Tracker",
    href: "https://next-js-v15-fundamentals.vercel.app",
    source: "https://github.com/momensalama/Next.js-full-stack-app",
    description:
      "An issue management app adapted from Next.js Fundamentals, with dashboard tests for populated and empty states and CI checks in GitHub Actions.",
    image: {
      src: "/images/projects/issue-tracker.webp",
      alt: "Mode issue tracker homepage",
    },
    technologies: ["Next.js", "TypeScript", "Drizzle", "PostgreSQL", "Vitest"],
  },
];

export const DATA = {
  name: "Momen Salama",
  initials: "MS",
  role: "Frontend Engineer",
  url: "https://momensalama.momensalama712.workers.dev",
  location: "Cairo, Egypt",
  locationLink: "https://www.google.com/maps/place/Cairo,+Egypt",
  available: true,
  description:
    "Momen Salama is a frontend engineer in Cairo working with React, TypeScript, accessible design systems, and end-to-end testing.",
  summary:
    "I love building for the web. I’m especially interested in accessibility and the small details that make a site easier to use.",

  avatarUrl: "/images/momen-salama-portrait.webp",
  cvUrl: "/Momen-Salama-Frontend.pdf",

  contact: {
    email: "momensalamawork@gmail.com",
    tel: "+201032037280",
    social: [
      { name: "GitHub", url: "https://github.com/momensalama" },
      { name: "LinkedIn", url: "https://www.linkedin.com/in/momensalamaa/" },
      { name: "X", url: "https://x.com/momen_salamaa" },
    ],
  },

  skills: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "HTML", "CSS"] },
    { group: "UI", items: ["React", "Next.js", "Vue.js", "Tailwind CSS"] },
    { group: "Engineering", items: ["Design systems", "Web accessibility", "Vitest", "Playwright", "GitHub Actions", "Docker", "Git"] },
  ],

  work: [
    {
      company: "Naseh",
      href: "https://naseh.qa",
      location: "Qatar (Remote)",
      title: "Frontend Engineer",
      start: "Apr 2026",
      end: "Nov 2026",
      feature: {
        title: "Real-time document editing",
        description:
          "Built live co-editing for contracts and policies with shared cursors and comments. Used Yjs, Hocuspocus, and PostgreSQL to sync and persist changes.",
      },
      highlights: [
        "Worked through who could edit or complete a review at each stage. Added integration tests for collaborative editing and Playwright coverage for contract uploads.",
        "Improved the Arabic and English contract editor, including placeholders, recovery after offline edits, and right-to-left document exports.",
        "Shipped a document review interface and built a REST endpoint powering six dashboard charts with access-controlled data.",
        "Standardized 28 menus and removed 99 instances of duplicated accessibility code across bilingual interfaces.",
        "Reduced CI test runtime by 27.9% with PGlite snapshots while preserving test isolation.",
      ],
    },
    {
      company: "Hams.ai",
      href: "https://hams.ai",
      location: "Saudi Arabia (Remote)",
      title: "Frontend Engineer",
      start: "Jul 2025",
      end: "Nov 2025",
      highlights: [
        "Built an embeddable multi-brand widget used by four client websites and migrated 15+ components from JavaScript to TypeScript.",
        "Wrote onboarding documentation that cut developer setup time from two weeks to one.",
      ],
    },
    {
      company: "Area99",
      href: "https://area99.com",
      location: "Germany (Remote)",
      title: "Frontend Developer",
      start: "Sep 2024",
      end: "Mar 2025",
      highlights: [
        "Refactored 10+ Vue.js components into reusable modules and improved validation and error handling across key workflows.",
      ],
    },
  ],

  education: [
    {
      school: "Helwan University",
      href: "https://www.helwan.edu.eg",
      degree: "B.Sc. in Computer Science and Statistics",
      start: "2021",
      end: "2025",
    },
  ],

  projects,
} as const;
