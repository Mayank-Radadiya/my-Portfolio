export interface TechStackItem {
  name: string;
  icon: string;
  desc: string;
  category?: "frontend" | "backend" | "database" | "ai" | "devops" | "tools";
  evidence?: string;
}

export interface StatItem {
  label: string;
  value: string;
  iconName: "Layers" | "GitBranch" | "Cpu" | "Code";
  color?: string;
}

export interface BentoData {
  location: string;
  timezone: string;
  currentFocus: string;
  status: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  technologies: readonly string[];
  image: string;
  video: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  status: string;
  metrics: readonly ProjectMetric[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: readonly (string | {
    title: string;
    description: string;
    icon: "block" | "pickaxe" | "campfire" | "emerald";
  })[];
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  href: string;
  logoUrl: string;
  location: string;
  description: string;
}

export interface SocialLink {
  name: string;
  url: string;
  username: string;
}

export interface Identity {
  name: string;
  initials: string;
  role: string;
  location: string;
  locationLink: string;
  avatarUrl: string;
  resumeUrl: string;
  headline: string;
  subheadline: string;
  summary: string;
  bio: string;
  roles: readonly string[];
}

export interface ContactData {
  email: string;
  socials: {
    github: SocialLink;
    linkedin: SocialLink;
    x: SocialLink;
  };
}

export interface SpotifyTrack {
  name: string;
  artists: string;
  albumArt: string;
  url: string;
  previewUrl?: string;
  previewStartSec?: number;
  isPlaying: boolean;
}

export interface PortfolioData {
  identity: Identity;
  contact: ContactData;
  githubUsername: string;
  stats: readonly StatItem[];
  bento: BentoData;
  techStack: readonly TechStackItem[];
  projects: readonly Project[];
  experience: readonly ExperienceItem[];
  education: readonly EducationItem[];
  spotify: SpotifyTrack;
}

export const PORTFOLIO_DATA: PortfolioData = {
  identity: {
    name: "Mayank R.",
    initials: "MR",
    role: "Full-Stack Developer",
    location: "Bengaluru, India",
    locationLink: "https://www.google.com/maps/place/Bengaluru",
    avatarUrl: "/avatar.jpeg",
    resumeUrl: "#",
    headline: "Hi, I'm Mayank — A Full-Stack Developer.",
    subheadline: "A Full Stack web developer.",
    summary:
      "I build fast, reliable web applications with TypeScript, Next.js, and Node.js. From automated workflows to real-time collaboration tools — I turn complex ideas into clean, scalable products. Currently pursuing Computer Science at Jain University, Bengaluru.",
    bio: "I'm a Full Stack developer passionate about building scalable web applications and AI-integrated systems. I love turning complex ideas into clean, performant products with a strong focus on system architecture, fluid animations, and seamless user experience.",
    roles: [
      "Full-Stack Developer",
      "Open Source Enthusiast",
      "UI/UX Thinker",
    ],
  },

  contact: {
    email: "mayankradadiya2@gmail.com",
    socials: {
      github: {
        name: "GitHub",
        url: "https://github.com/Mayank-Radadiya",
        username: "Mayank-Radadiya",
      },
      linkedin: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/mayank-radadiya-693583241/",
        username: "mayank-radadiya-693583241",
      },
      x: {
        name: "X",
        url: "https://x.com/_Mayank_005",
        username: "_Mayank_005",
      },
    },
  },

  githubUsername: "Mayank-Radadiya",

  stats: [
    {
      label: "Projects Shipped",
      value: "8+",
      iconName: "Layers",
      color: "text-white/70",
    },
    {
      label: "GitHub Commits",
      value: "900+",
      iconName: "GitBranch",
      color: "text-white/70",
    },
    {
      label: "Technologies",
      value: "28",
      iconName: "Cpu",
      color: "text-white/70",
    },
    {
      label: "Lines of Code",
      value: "25k+",
      iconName: "Code",
      color: "text-white/70",
    },
  ],

  bento: {
    location: "Bengaluru, India",
    timezone: "Asia/Kolkata",
    currentFocus: "Building FlowX",
    status: "Available for opportunities",
  },

  techStack: [
    // Frontend & UI (7)
    {
      name: "TypeScript",
      icon: "https://skillicons.dev/icons?i=ts",
      desc: "Strict Type Safety",
      category: "frontend",
      evidence: "FlowX, GitVision, CodeHub, ClientSpace",
    },
    {
      name: "JavaScript",
      icon: "https://skillicons.dev/icons?i=js",
      desc: "ES2024+ Core",
      category: "frontend",
      evidence: "50+ practice & full-stack repos",
    },
    {
      name: "React",
      icon: "https://skillicons.dev/icons?i=react",
      desc: "UI Architecture",
      category: "frontend",
      evidence: "All production web apps",
    },
    {
      name: "Next.js",
      icon: "https://skillicons.dev/icons?i=next",
      desc: "App Router & SSR",
      category: "frontend",
      evidence: "FlowX, CodeHub, Learnify, Repodoc",
    },
    {
      name: "Tailwind CSS",
      icon: "https://skillicons.dev/icons?i=tailwind",
      desc: "Design Systems",
      category: "frontend",
      evidence: "FlowX, GitVision, ClientSpace",
    },
    {
      name: "shadcn/ui",
      icon: "https://cdn.simpleicons.org/shadcnui/white",
      desc: "Accessible UI",
      category: "frontend",
      evidence: "ClientSpace, GitVision, FlowX",
    },
    {
      name: "TanStack Query",
      icon: "https://cdn.simpleicons.org/reactquery/FF4154",
      desc: "Server State",
      category: "frontend",
      evidence: "FlowX, GitVision, ClientSpace",
    },

    // Backend & Core CS (6)
    {
      name: "Node.js",
      icon: "https://skillicons.dev/icons?i=nodejs",
      desc: "Backend Runtime",
      category: "backend",
      evidence: "FlowX, CodeHub, RealTime_ChatApp",
    },
    {
      name: "Express",
      icon: "https://skillicons.dev/icons?i=express",
      desc: "REST APIs",
      category: "backend",
      evidence: "Node-js & API reviewer backends",
    },
    {
      name: "tRPC",
      icon: "https://cdn.simpleicons.org/trpc/398CCB",
      desc: "End-to-End Types",
      category: "backend",
      evidence: "FlowX, GitVision, ClientSpace",
    },
    {
      name: "Zod",
      icon: "https://cdn.simpleicons.org/zod/408FF7",
      desc: "Schema Validation",
      category: "backend",
      evidence: "FlowX, GitVision, Learnify, ChatApp",
    },
    {
      name: "Inngest",
      icon: "https://avatars.githubusercontent.com/u/78935958?s=64&v=4",
      desc: "Async Workflows",
      category: "backend",
      evidence: "FlowX, GitVision, ClientSpace",
    },
    {
      name: "Java",
      icon: "https://skillicons.dev/icons?i=java",
      desc: "DSA & OOP",
      category: "backend",
      evidence: "Java repo (Basic to Advanced)",
    },

    // Data & Realtime (5)
    {
      name: "PostgreSQL",
      icon: "https://skillicons.dev/icons?i=postgres",
      desc: "Relational DB",
      category: "database",
      evidence: "FlowX, Learnify, ClientSpace",
    },
    {
      name: "Prisma",
      icon: "https://skillicons.dev/icons?i=prisma",
      desc: "Type-Safe ORM",
      category: "database",
      evidence: "FlowX, Learnify, Repodoc",
    },
    {
      name: "Drizzle ORM",
      icon: "https://cdn.simpleicons.org/drizzle/C5F74F",
      desc: "SQL-First ORM",
      category: "database",
      evidence: "GitVision, ClientSpace",
    },
    {
      name: "Redis",
      icon: "https://skillicons.dev/icons?i=redis",
      desc: "Cache & Rate Limit",
      category: "database",
      evidence: "ClientSpace, RealTime_ChatApp",
    },
    {
      name: "Convex",
      icon: "https://cdn.simpleicons.org/convex/white",
      desc: "Realtime Backend",
      category: "database",
      evidence: "CodeHub",
    },

    // AI, Payments & Auth (4)
    {
      name: "Gemini AI",
      icon: "https://cdn.simpleicons.org/googlegemini/8E75B2",
      desc: "LLM Integration",
      category: "ai",
      evidence: "CodeHub, FlowX, GitVision",
    },
    {
      name: "Supabase",
      icon: "https://cdn.simpleicons.org/supabase/3FCF8E",
      desc: "Postgres & Auth",
      category: "ai",
      evidence: "ClientSpace",
    },
    {
      name: "Stripe",
      icon: "https://cdn.simpleicons.org/stripe/635BFF",
      desc: "Payments & Billing",
      category: "ai",
      evidence: "Learnify LMS, ClientSpace",
    },
    {
      name: "Clerk",
      icon: "https://cdn.simpleicons.org/clerk/6C47FF",
      desc: "Auth & RBAC",
      category: "ai",
      evidence: "GitVision, CodeHub, Zoom Clone",
    },

    // Testing & DevOps (6)
    {
      name: "Vitest",
      icon: "https://skillicons.dev/icons?i=vitest",
      desc: "Unit & Integration",
      category: "devops",
      evidence: "GitVision, Repodoc, ClientSpace",
    },
    {
      name: "Playwright",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/playwright/playwright-original.svg",
      desc: "E2E & A11y Tests",
      category: "devops",
      evidence: "GitVision, Repodoc",
    },
    {
      name: "Docker",
      icon: "https://skillicons.dev/icons?i=docker",
      desc: "Containers",
      category: "devops",
      evidence: "Docker repo & local workflows",
    },
    {
      name: "Sentry",
      icon: "https://skillicons.dev/icons?i=sentry",
      desc: "Error Monitoring",
      category: "devops",
      evidence: "FlowX, GitVision",
    },
    {
      name: "Git",
      icon: "https://skillicons.dev/icons?i=git",
      desc: "Version Control",
      category: "devops",
      evidence: "47 public GitHub repositories",
    },
    {
      name: "Vercel",
      icon: "https://skillicons.dev/icons?i=vercel",
      desc: "CI/CD & Deploy",
      category: "devops",
      evidence: "FlowX, CodeHub, Learnify, Portfolio",
    },
  ],

  projects: [
    {
      id: "flowx",
      title: "FlowX",
      tagline: "Connect apps and AI in a workflow and track each step as it runs.",
      description:
        "Drag a line from a trigger to an AI model on the canvas. Run the workflow, inspect the output and compare it with previous runs.",
      technologies: [
        "Next.js",
        "Inngest",
        "Vercel AI SDK",
        "TypeScript",
        "tRPC",
        "PostgreSQL",
        "Prisma",
        "Tailwind CSS",
        "Better Auth",
      ],
      image: "/projects/flowx.webp",
      video: "/projects/flowx.mp4",
      liveUrl: "https://x-flow.vercel.app/",
      githubUrl: "https://github.com/Mayank-Radadiya/FlowX",
      featured: true,
      status: "All Systems Operational",
      metrics: [
        { label: "Execution Time", value: "<150ms" },
        { label: "Workflow Nodes", value: "20+" },
        { label: "Architecture", value: "Event-Driven" },
      ],
    },
    {
      id: "codehub",
      title: "CodeHub",
      tagline: "Run code in 10+ languages and get AI feedback in your browser.",
      description:
        "Write a snippet in the Monaco editor, run it and ask Gemini to review it. Share the code with other developers and discuss it in the comments.",
      technologies: [
        "Monaco Editor",
        "Convex",
        "Gemini AI",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Clerk",
      ],
      image: "/projects/codehub.webp",
      video: "/projects/codehub.mp4",
      liveUrl: "https://codehub-x.vercel.app/",
      githubUrl: "https://github.com/Mayank-Radadiya/CodeHub.git",
      featured: true,
      status: "All Systems Operational",
      metrics: [
        { label: "Languages", value: "10+" },
        { label: "Editor Engine", value: "Monaco" },
        { label: "AI Suggestions", value: "Gemini API" },
      ],
    },
    {
      id: "zoom-clone",
      title: "Zoom Clone",
      tagline: "Start or schedule a video call, share your screen and manage participants.",
      description:
        "Start a meeting on the spot or schedule it for later. The app uses Stream for real-time video and screen sharing, and Clerk for sign-in.",
      technologies: [
        "WebRTC",
        "Stream",
        "Clerk",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
      ],
      image: "/projects/zoom.webp",
      video: "",
      liveUrl: "https://zoom-clone-web-app.vercel.app/",
      githubUrl: "https://github.com/Mayank-Radadiya/zoom_clone",
      featured: true,
      status: "All Systems Operational",
      metrics: [
        { label: "Protocol", value: "WebRTC" },
        { label: "Engine", value: "Stream SDK" },
        { label: "Auth", value: "Clerk" },
      ],
    },
    {
      id: "learnify-lms",
      title: "Learnify LMS",
      tagline: "Sell video courses and let students track their progress lesson by lesson.",
      description:
        "Teachers upload lessons and set course prices. Students pay through Stripe, stream lessons with Mux and track which ones they’ve finished.",
      technologies: [
        "Stripe",
        "Mux",
        "PostgreSQL",
        "Next.js",
        "TypeScript",
        "Prisma",
        "Uploadthing",
        "Tailwind CSS",
      ],
      image: "/projects/learnify.webp",
      video: "/projects/learnify.mp4",
      liveUrl: "https://learnify-blue.vercel.app/",
      githubUrl: "https://github.com/Mayank-Radadiya/learnify",
      featured: true,
      status: "All Systems Operational",
      metrics: [
        { label: "Payments", value: "Stripe" },
        { label: "Video", value: "Mux Streaming" },
        { label: "Storage", value: "Uploadthing" },
      ],
    },
  ],

  experience: [
    {
      role: "Full-Stack Developer",
      company: "Freelance & Production Projects",
      period: "2024 — Present",
      location: "Bengaluru, India",
      highlights: [
        {
          icon: "block",
          title: "Shipped full-stack apps",
          description: "Built and deployed Next.js and TypeScript apps backed by PostgreSQL and Prisma.",
        },
        {
          icon: "pickaxe",
          title: "Made AI workflows visual with FlowX",
          description: "Built a low-code editor for connecting AI nodes, with secure sign-in and background jobs powered by Inngest.",
        },
        {
          icon: "campfire",
          title: "Enabled real-time collaboration",
          description: "Connected users over WebRTC with Stream and kept shared data in sync with Convex.",
        },
        {
          icon: "emerald",
          title: "Integrated payments, media and AI",
          description: "Added Stripe payments, file uploads with UploadThing, video processing with Mux and AI features with Gemini and the Vercel AI SDK.",
        },
      ],
    },
  ],

  education: [
    {
      school: "Jain University",
      degree: "B.Tech in Computer Science & Engineering",
      period: "2022 — 2026",
      href: "https://www.jainuniversity.ac.in/",
      logoUrl: "/Jain.png",
      location: "Bengaluru, India",
      description:
        "Specializing in core computer science, distributed architectures, database systems, and modern web application development.",
    },
    {
      school: "Kaushal Vidyabhavan",
      degree: "Higher Secondary Education (Class XI - XII)",
      period: "2020 — 2022",
      href: "https://kaushalvidyabhavan.com/",
      logoUrl: "/Kaushal.png",
      location: "Surat, India",
      description:
        "Science stream curriculum focused on Mathematics, Physics, Chemistry, and fundamentals of Computer Science.",
    },
    {
      school: "Gurukul Surat",
      degree: "Secondary Education (Std 3 – 10)",
      period: "2013 — 2020",
      href: "https://surat.rajkotgurukul.org/",
      logoUrl: "/gurukul.png",
      location: "Surat, India",
      description:
        "Foundational education emphasizing academic excellence, discipline, problem solving, and early computing concepts.",
    },
  ],

  spotify: {
    name: "Last Christmas",
    artists: "Wham!",
    albumArt:
      "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/eb/4a/f9/eb4af984-fc68-56ab-7b89-1d070c04e1dd/5099765318524.jpg/300x300bb.jpg",
    url: "https://open.spotify.com/track/2FRnf9qhLbvw8fu4IBXx78",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e9/71/43/e9714376-096e-cd1d-2a46-df9aaca0afa7/mzaf_11188346155468060734.plus.aac.p.m4a",
    previewStartSec: 15,
    isPlaying: false,
  },
};

export interface FocusItem {
  id: "flowx" | "codehub" | "nextjs";
  label: string;
  tag: string;
  detail: string;
  progress: number;
}

/** Shared secondary real-repo skills displayed in both themes */
export const ALSO_SHIPPED_WITH = [
  "Vercel AI SDK",
  "Framer Motion",
  "Better Auth",
  "NextAuth",
  "MongoDB",
  "MySQL",
  "WebRTC",
  "Mux",
  "UploadThing",
  "Resend",
  "Postman",
  "Solidity",
] as const;

/** Shared current focus / quest entries derived from the latest Minecraft portfolio info */
export const CURRENT_FOCUS_ITEMS: readonly FocusItem[] = [
  {
    id: "flowx",
    label: "Building FlowX",
    tag: "Quest I",
    detail: "Visual AI workflow automation & node execution",
    progress: 78,
  },
  {
    id: "codehub",
    label: "Refining CodeHub AI",
    tag: "Quest II",
    detail: "Cloud Monaco editor with Gemini assistance",
    progress: 64,
  },
  {
    id: "nextjs",
    label: "Shipping Next.js Worlds",
    tag: "Quest III",
    detail: "Fast TypeScript apps with crisp pixel UX",
    progress: 90,
  },
];

export function hasValidResumeUrl(url?: string | null): url is string {
  return Boolean(url && url.trim() !== "" && url.trim() !== "#");
}

// Convenience named exports matching portfolio consumers
export const techStack = PORTFOLIO_DATA.techStack;
export const stats = PORTFOLIO_DATA.stats;
export const experiences = PORTFOLIO_DATA.experience;
export const detailedProjects = PORTFOLIO_DATA.projects;
export const education = PORTFOLIO_DATA.education;
