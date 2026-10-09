export interface TechStackItem {
  name: string;
  icon: string;
  desc: string;
  category?: "frontend" | "backend" | "database" | "tools" | "devops";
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
  highlights: readonly string[];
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
      value: "15+",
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
    {
      name: "React",
      icon: "https://skillicons.dev/icons?i=react",
      desc: "UI Library",
      category: "frontend",
    },
    {
      name: "Next.js",
      icon: "https://skillicons.dev/icons?i=next",
      desc: "React Framework",
      category: "frontend",
    },
    {
      name: "TypeScript",
      icon: "https://skillicons.dev/icons?i=ts",
      desc: "Type Safety",
      category: "frontend",
    },
    {
      name: "Node.js",
      icon: "https://skillicons.dev/icons?i=nodejs",
      desc: "Runtime",
      category: "backend",
    },
    {
      name: "Express",
      icon: "https://skillicons.dev/icons?i=express",
      desc: "Backend API",
      category: "backend",
    },
    {
      name: "PostgreSQL",
      icon: "https://skillicons.dev/icons?i=postgres",
      desc: "Relational DB",
      category: "database",
    },
    {
      name: "Prisma",
      icon: "https://skillicons.dev/icons?i=prisma",
      desc: "Database ORM",
      category: "database",
    },
    {
      name: "Convex",
      icon: "https://cdn.simpleicons.org/convex/white",
      desc: "Realtime Backend",
      category: "backend",
    },
    {
      name: "Tailwind CSS",
      icon: "https://skillicons.dev/icons?i=tailwind",
      desc: "Styling",
      category: "frontend",
    },
    {
      name: "Framer Motion",
      icon: "https://cdn.simpleicons.org/framer/white",
      desc: "Motion & Animation",
      category: "frontend",
    },
    {
      name: "Docker",
      icon: "https://skillicons.dev/icons?i=docker",
      desc: "Containers",
      category: "devops",
    },
    {
      name: "tRPC",
      icon: "https://cdn.simpleicons.org/trpc/white",
      desc: "End-to-End Types",
      category: "backend",
    },
    {
      name: "Git",
      icon: "https://skillicons.dev/icons?i=git",
      desc: "Version Control",
      category: "tools",
    },
    {
      name: "Redis",
      icon: "https://skillicons.dev/icons?i=redis",
      desc: "Caching & Queues",
      category: "database",
    },
  ],

  projects: [
    {
      id: "flowx",
      title: "FlowX",
      tagline: "Low-Code Workflow Automation Platform",
      description:
        "A low-code automation platform similar to n8n and Zapier. Build automated workflows by connecting services visually with a drag-and-drop editor, AI-powered nodes, and real-time execution monitoring.",
      technologies: [
        "Next.js",
        "TypeScript",
        "tRPC",
        "PostgreSQL",
        "Prisma",
        "Tailwind CSS",
        "Better Auth",
        "Vercel AI SDK",
        "Inngest",
      ],
      image: "",
      video: "/flowX.mp4",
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
      tagline: "Online Code Editor with AI Suggestions",
      description:
        "An online code editor with a VS Code-like experience. Run code without local setup, receive AI-powered coding suggestions, and share snippets with the community.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Convex",
        "Tailwind CSS",
        "Clerk",
        "Gemini AI",
        "Monaco Editor",
      ],
      image: "",
      video: "/Codehub.mov",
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
      tagline: "Real-Time Video Conferencing Platform",
      description:
        "A real-time video conferencing app with instant meeting scheduling, screen sharing, and participant management built with Stream for WebRTC.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Clerk",
        "Stream",
        "Tailwind CSS",
        "WebRTC",
      ],
      image: "/zoom.png",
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
      tagline: "Full-Featured Learning Management System",
      description:
        "A full-featured Learning Management System where teachers create and sell courses with video hosting, and students purchase and track progress.",
      technologies: [
        "Next.js",
        "TypeScript",
        "PostgreSQL",
        "Prisma",
        "Stripe",
        "Mux",
        "Uploadthing",
        "Tailwind CSS",
      ],
      image: "/LMS.png",
      video: "/LMS.mov",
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
        "Architected and deployed full-stack web applications with Next.js, TypeScript, PostgreSQL, and Prisma.",
        "Engineered low-code automation engine (FlowX) supporting AI workflow nodes, background queues with Inngest, and secure auth.",
        "Implemented real-time collaboration features using WebRTC (Stream) and reactive databases (Convex).",
        "Built and integrated payment gateways (Stripe), media processing pipelines (Mux, Uploadthing), and AI APIs (Gemini, Vercel AI SDK).",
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
    name: "Starboy",
    artists: "The Weeknd, Daft Punk",
    albumArt:
      "https://i.scdn.co/image/ab67616d0000b2734718e2b124f79258be7bc452",
    url: "https://open.spotify.com/track/7MXVkk9YM5IZja6y13nWuh",
    isPlaying: false,
  },
};

// Convenience named exports matching portfolio consumers
export const techStack = PORTFOLIO_DATA.techStack;
export const stats = PORTFOLIO_DATA.stats;
export const experiences = PORTFOLIO_DATA.experience;
export const detailedProjects = PORTFOLIO_DATA.projects;
export const education = PORTFOLIO_DATA.education;
