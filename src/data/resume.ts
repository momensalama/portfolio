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
    title: "AI Journal",
    href: "https://fullstack-nextjs-journal-ai-app.vercel.app",
    source: "https://github.com/momensalama/fullstack-nextjs-journal-ai-app",
    description:
      "A journaling app with autosave, AI-powered sentiment analysis, and semantic search across past entries. I extended a course project with Groq for analysis and Gemini embeddings for search.",
    image: {
      src: "/images/projects/ai-journal.webp",
      alt: "Journal dashboard with a question field and summaries of past entries",
    },
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Groq", "Gemini"],
  },
  {
    title: "Issue Tracker",
    href: "https://next-js-v15-fundamentals.vercel.app",
    source: "https://github.com/momensalama/Next.js-full-stack-app",
    description:
      "An app for managing issues by status and priority. I added automated dashboard tests and GitHub Actions CI to the original course project.",
    image: {
      src: "/images/projects/issue-tracker.webp",
      alt: "Mode issue tracker landing page",
    },
    technologies: ["Next.js", "TypeScript", "Drizzle", "PostgreSQL", "Vitest"],
  },
  {
    title: "The Wild Oasis",
    href: "https://fullstack-next-js-v14.vercel.app",
    source: "https://github.com/momensalama/Next.js-full-stack-hotel-system",
    description:
      "A cabin booking demo with sign-in, availability checks, and reservation management. I adapted it from a course project and improved cabin image sizing and error handling.",
    image: {
      src: "/images/projects/wild-oasis.webp",
      alt: "The Wild Oasis booking homepage with a cabin by the water",
    },
    technologies: ["Next.js", "TypeScript", "Supabase", "Auth.js", "Tailwind CSS"],
  },
];

export const DATA = {
  name: "Momen Salama",
  initials: "MS",
  role: "Frontend Engineer",
  url: "https://momensalama.pages.dev",
  location: "Cairo, Egypt",
  locationLink: "https://www.google.com/maps/place/Cairo,+Egypt",
  available: true,
  availabilityLabel: "Open to frontend roles",
  availabilityDescription:
    "I’m open to frontend engineering roles, including remote work, and select freelance projects.",
  description:
    "Momen Salama is a frontend engineer in Cairo, Egypt, with experience building accessible interfaces, design systems, and real-time document editing tools.",
  summary:
    "I care about what we build, why we build it, and how people experience it. I enjoy building web products that make complex things easier.",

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
    { group: "Frontend", items: ["React", "Next.js", "Vue.js", "Tailwind CSS"] },
    {
      group: "Web engineering",
      items: ["Accessibility", "Design systems", "Responsive design", "Internationalization (i18n)", "RTL layouts"],
    },
    { group: "APIs and data", items: ["REST APIs", "Node.js", "PostgreSQL"] },
    { group: "Testing", items: ["Vitest", "Playwright"] },
    { group: "Developer tools", items: ["Git", "Docker", "GitHub Actions"] },
  ],

  work: [
    {
      company: "Naseh",
      href: "https://naseh.qa",
      location: "Qatar (Remote)",
      title: "Frontend Engineer",
      start: "Apr 2026",
      end: "Nov 2026",
      context: "A legal tech platform for teams to manage, review, and collaborate on documents.",
      feature: {
        title: "Real-time document editing",
        description:
          "Developed co-editing for contracts and policies, including live cursors and comments. Used Yjs, Hocuspocus, and PostgreSQL to keep edits in sync and save changes.",
      },
      highlights: [
        "Improved Arabic and English editing with offline recovery and right-to-left document exports.",
        "Shipped a document review interface and built a REST API endpoint that supplies six dashboard charts with access-controlled data.",
        "Standardized 28 action menus across Arabic and English interfaces.",
        "Eliminated 99 instances of manual accessibility wiring.",
        "Added Playwright coverage for contract uploads and integration tests for collaborative editing.",
        "Reduced CI test runtime by 27.9% (19m 19s to 13m 56s) by reusing PGlite snapshots while preserving test isolation. The timings are from comparable runs.",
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
        "Built an embeddable widget that supported different branding across four client websites.",
        "Migrated 15+ components from JavaScript to TypeScript and wrote onboarding docs that cut developer setup time from two weeks to one.",
      ],
    },
    {
      company: "Area99",
      location: "Germany (Remote)",
      title: "Frontend Developer",
      start: "Sep 2024",
      end: "Mar 2025",
      highlights: [
        "Refactored 10+ Vue.js components for reuse and improved validation and error handling in key workflows.",
      ],
    },
  ],

  education: [
    {
      school: "Helwan University",
      href: "https://www.capu.edu.eg/?lang=en",
      degree: "B.Sc. in Computer Science and Statistics",
      start: "2021",
      end: "2025",
    },
  ],

  projects,
} as const;
