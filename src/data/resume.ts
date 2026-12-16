// The middle fragment is emphasized on the site.
type Highlight = [text: string] | [before: string, result: string, after: string];

type Project = {
  title: string;
  href: string;
  source: string;
  description: string;
  contributions: string[];
  technologies: string[];
  image: { src: string; alt: string };
};

const projects: Project[] = [
  {
    title: "Daybook",
    href: "https://daybook.momensalama712.workers.dev",
    source: "https://github.com/momensalama/daybook",
    description: "A journal for tracking moods and asking questions about past entries.",
    contributions: [
      "Built a responsive editor that saves as you type while AI reflections run in the background.",
      "Linked answers to the entries they draw on so you can check the original wording.",
    ],
    image: {
      src: "/images/projects/daybook.webp",
      alt: "Daybook landing page with a sample journal entry and AI reflection",
    },
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Groq"],
  },
  {
    title: "Issue Tracker",
    href: "https://next-js-v15-fundamentals.vercel.app",
    source: "https://github.com/momensalama/Next.js-full-stack-app",
    description: "A dashboard for tracking tasks, priorities, and progress.",
    contributions: [
      "Added Vitest coverage for empty and populated dashboards in the Next.js Fundamentals app.",
      "Set up GitHub Actions to run lint, tests, and a production build on pull requests.",
    ],
    image: {
      src: "/images/projects/issue-tracker-dashboard.webp",
      alt: "Issue Tracker dashboard showing sample issues with their statuses and priorities",
    },
    technologies: ["Next.js", "TypeScript", "Drizzle", "PostgreSQL", "Vitest"],
  },
];

export const DATA = {
  name: "Momen Salama",
  initials: "MS",
  role: "Full-stack Engineer",
  url: "https://momensalama.pages.dev",
  location: "Cairo, Egypt",
  locationLink: "https://www.google.com/maps/place/Cairo,+Egypt",
  available: true,
  availabilityLabel: "Open to full-stack and frontend roles",
  availabilityDescription:
    "I’m open to remote full-stack and frontend roles, as well as select freelance projects.",
  description:
    "Momen Salama is a full-stack engineer based in Cairo, Egypt, with a focus on frontend development. Explore his work with React, TypeScript, Node.js, and PostgreSQL.",
  headline: "I build complete features with a focus on the frontend.",

  avatarUrl: "/images/momen-studio.jpg",
  cvUrl: "/Momen-Salama-CV.pdf",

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
    { group: "Frontend", items: ["TypeScript", "JavaScript", "React", "Next.js", "Vue.js", "HTML", "CSS", "Tailwind CSS"] },
    { group: "Backend and data", items: ["Node.js", "REST APIs", "PostgreSQL"] },
    { group: "Interface design", items: ["Accessibility", "Design systems", "Responsive design", "RTL layouts"] },
    { group: "Testing and delivery", items: ["Playwright", "Vitest", "Git", "GitHub Actions"] },
  ],

  work: [
    {
      company: "Naseh",
      href: "https://naseh.qa",
      location: "Qatar (Remote)",
      title: "Frontend Engineer",
      start: "Apr 2026",
      end: "Nov 2026",
      highlights: [
        ["Helped build a collaborative editor for contracts and policies with live cursors, comments, and AI-assisted writing. We used Yjs, Hocuspocus, and PostgreSQL to sync and store edits."],
        ["Built ", "one REST endpoint for six dashboard charts", ", applying each viewer’s access rules to the totals."],
        ["Standardized ", "28 action menus", " across Arabic and English interfaces, including keyboard navigation and right-to-left layouts."],
        ["Cut CI test time by ", "27.9%", " (19m 19s to 13m 56s) in comparable runs by reusing PGlite snapshots while keeping test databases isolated."],
        ["Shipped a document review table and wrote Playwright tests for contract uploads and editing."],
      ] satisfies Highlight[],
      articles: [
        { slug: "action-menus-in-rtl", label: "Accessible menus in Arabic and English" },
        { slug: "faster-ci-with-pglite-snapshots", label: "Faster CI with PGlite" },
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
        ["Built an embeddable widget with custom branding for ", "four client websites", "."],
        ["Migrated 15+ components from JavaScript to TypeScript and wrote onboarding docs that cut developer setup time ", "from two weeks to one", "."],
      ] satisfies Highlight[],
    },
    {
      company: "Area99",
      location: "Germany (Remote)",
      title: "Frontend Developer",
      start: "Sep 2024",
      end: "Mar 2025",
      highlights: [
        ["Refactored 10+ Vue.js components for reuse and improved validation and error handling in key workflows."],
      ] satisfies Highlight[],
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
