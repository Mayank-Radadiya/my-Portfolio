# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Recreate the reference portfolio from `newDesign` in Mayank R.'s Next.js project with complete interaction fidelity, personal branding, projects, education, blogs, and responsive design.

**Architecture:** Native Next.js 14 App Router application with `next-themes` dark/light modes, Framer Motion animations, ambient effects (`oneko.js` pet, cursor glow, dot grid), bento layout widgets, rich projects showcase with video previews, command palette (`⌘K`), and dedicated blog archive and reader pages.

**Tech Stack:** Next.js 14, React 18/19, TypeScript, Tailwind CSS, Framer Motion, Lucide React, `react-github-calendar`, `@emailjs/browser`, `react-hot-toast`.

**Spec:** `docs/superpowers/specs/2026-10-09-portfolio-redesign-design.md`

## Global Constraints

- Must build directly inside the existing project structure (`src/app/`, `src/components/`, `src/data/`, `public/`).
- Preserve existing assets: `/avatar.jpeg`, `/flowX.mp4`, `/Codehub.mov`, `/zoom.png`, `/LMS.mov`, `/Jain.png`, `/Kaushal.png`, `/gurukul.png`.
- Color tokens: Pure black (`#000000`) canvas in dark mode; clean light grey (`#f5f5f5`) in light mode; subtle 24px dot pattern at 3% opacity.
- Fix any package dependency mismatch so `bun run build` succeeds with zero errors.
- No dummy lorem ipsum or placeholder text. All copy must accurately represent Mayank R.

---

### Task 1: Environment & Dependency Alignment

**Files:**
- Modify: `package.json`
- Modify: `public/oneko/` (copy from `newDesign/public/oneko`)

**Interfaces:**
- Consumes: `newDesign/public/oneko/oneko.js`, `newDesign/public/oneko/oneko.gif`
- Produces: Working build environment and accessible `/oneko/` assets

- [ ] **Step 1: Check and align dependencies in package.json**
Align `next`, `react`, `react-dom`, and install `react-github-calendar` without conflicts.

- [ ] **Step 2: Copy oneko assets to public directory**
Copy `newDesign/public/oneko/oneko.js` and `newDesign/public/oneko/oneko.gif` to `public/oneko/`.

- [ ] **Step 3: Run package install and verify build works**
Run `bun install` and test `bun run build` to confirm the baseline compiles cleanly.

- [ ] **Step 4: Commit**
```bash
git add package.json bun.lockb public/oneko
git commit -m "chore: align dependencies and add oneko pet assets"
```

---

### Task 2: Centralized Portfolio & Blog Data Models

**Files:**
- Create: `src/data/portfolio.ts`
- Create: `src/data/blogs.ts`

**Interfaces:**
- Produces: `PORTFOLIO_DATA` (Mayank's profile, bento data, projects, tech stack, experience, education, stats), `BLOG_POSTS` (blog articles metadata and markdown/JSX content)

- [ ] **Step 1: Create src/data/portfolio.ts**
Define strongly typed objects for:
- Identity: Mayank R., Full-Stack Developer, Bengaluru, India.
- Roles and summary.
- Bento stats: Projects Shipped (8+), GitHub Commits (900+), Technologies (15+), Lines of Code (25k+).
- Tech stack: React, Next.js, TypeScript, Node.js, Express, PostgreSQL, Prisma, Convex, Tailwind CSS, Framer Motion, Docker, tRPC, Git, Redis.
- Projects: FlowX (automation platform, `/flowX.mp4`), CodeHub (code editor, `/Codehub.mov`), Zoom Clone (video conferencing, `/zoom.png`), Learnify LMS (learning platform, `/LMS.mov`).
- Experience: Full-Stack Developer (Freelance & Production Projects, 2024–Present).
- Education: Jain University (B.Tech CSE), Kaushal Vidyabhavan, Gurukul Surat.

- [ ] **Step 2: Create src/data/blogs.ts**
Define articles for:
- "How DNS Resolution Works" (slug: `how-dns-resolution-works`, tags: `networking`, `systems`, `dns`)
- "What is cURL and How to Use It" (slug: `what-is-curl`, tags: `api`, `terminal`, `development`)

- [ ] **Step 3: Verify TypeScript compilation**
Run `bunx tsc --noEmit` to ensure type definitions are valid.

- [ ] **Step 4: Commit**
```bash
git add src/data/portfolio.ts src/data/blogs.ts
git commit -m "feat: create centralized portfolio and blog data models"
```

---

### Task 3: Theme Tokens, Global CSS & Ambient Effects

**Files:**
- Modify: `src/app/globals.css`
- Create: `src/components/background-pattern.tsx`
- Create: `src/components/cursor-effect.tsx`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Consumes: `next-themes`
- Produces: Ambient dot grid, radial orange cursor glow, bottom blur vignette, oneko script loader

- [ ] **Step 1: Update src/app/globals.css**
Configure theme classes for pure black canvas in dark mode (`bg-black`), light mode canvas (`bg-neutral-100`), smooth transitions, dot grid styling, and custom scrollbars.

- [ ] **Step 2: Create src/components/background-pattern.tsx**
Render fixed 24px subtle dot pattern (`radial-gradient(#333 1px, transparent 1px)` dark / `#ccc` light) at 3% opacity.

- [ ] **Step 3: Create src/components/cursor-effect.tsx**
Client component rendering `w-96 h-96` radial orange glow (`blur-3xl`, `rgba(251,146,60,0.15)`) tracking mouse client coordinates in dark mode.

- [ ] **Step 4: Update src/app/layout.tsx**
Wrap with `ThemeProvider`, embed `BackgroundPattern`, `CursorEffect`, bottom blur vignette overlay, and oneko script loader.

- [ ] **Step 5: Verify build**
Run `bun run build` to verify layout and ambient components compile.

- [ ] **Step 6: Commit**
```bash
git add src/app/globals.css src/components/background-pattern.tsx src/components/cursor-effect.tsx src/app/layout.tsx
git commit -m "feat: implement ambient theme styling, cursor effect and background pattern"
```

---

### Task 4: Navigation Bar & Command Palette (⌘K)

**Files:**
- Create: `src/components/search-dialog.tsx`
- Create: `src/components/navbar.tsx`

**Interfaces:**
- Consumes: `PORTFOLIO_DATA`, `BLOG_POSTS`, `useTheme`
- Produces: Fixed frosted top bar with ⌘K search dialog, page/anchor navigation, and theme switcher

- [ ] **Step 1: Create src/components/search-dialog.tsx**
Modal dialog with:
- Global shortcut listener (`⌘K` / `Ctrl+K`) and `Esc` close handler.
- Real-time search query filtering across sections (Work, Projects, About, Education, Contact) and blog articles.
- Quick link badges when input is empty.
- Smooth scrolling or route transition on item selection.

- [ ] **Step 2: Create src/components/navbar.tsx**
Fixed top navigation bar with:
- Left: Avatar thumbnail linked to `/` and section links (`Work`, `Projects`, `Blogs`).
- Right: Search trigger button with `⌘K` badge and Theme toggle button (Sun/Moon).
- Smooth blur backdrop.

- [ ] **Step 3: Verify in browser / build**
Run `bun run build` to ensure search dialog and navbar pass TypeScript and linting checks.

- [ ] **Step 4: Commit**
```bash
git add src/components/search-dialog.tsx src/components/navbar.tsx
git commit -m "feat: add fixed navigation bar and command palette search dialog"
```

---

### Task 5: Hero Header, Bento Widgets & Spotify Card

**Files:**
- Create: `src/components/hero-header.tsx`
- Create: `src/components/spotify-card.tsx`

**Interfaces:**
- Consumes: `PORTFOLIO_DATA.identity`, `PORTFOLIO_DATA.stats`, `PORTFOLIO_DATA.bento`
- Produces: Masthead with avatar, active presence badge, dashed tech badges, 4-col stats grid, bento row (live IST clock, Bengaluru location, current focus: FlowX), and Spotify playback card

- [ ] **Step 1: Create src/components/hero-header.tsx**
Render:
- Avatar with `/avatar.jpeg` and accent ring (`amber-300` / `sky-200`) + pinging green status dot.
- Headline: "Hi, I'm Mayank — A Full-Stack Developer."
- Paragraph with embedded dashed tech badges (TypeScript, React, Next.js, Node.js, PostgreSQL).
- Resume and Contact action buttons + social icons row.
- 4-column stats grid (Projects Shipped, GitHub Commits, Technologies, Lines of Code).
- Bento status row (Bengaluru location, ticking live IST clock with second updates, Current Focus: Building FlowX).

- [ ] **Step 2: Create src/components/spotify-card.tsx**
Render:
- Album art with rounded corners.
- Animated green Spotify equalizer icon.
- "Now playing" / "Favorite track" status indicator.
- Track name, artist details, and direct Spotify link.
- Graceful default track display so the card is never blank.

- [ ] **Step 3: Verify build**
Run `bun run build`.

- [ ] **Step 4: Commit**
```bash
git add src/components/hero-header.tsx src/components/spotify-card.tsx
git commit -m "feat: add hero header with bento widgets and spotify card"
```

---

### Task 6: Interactive Tech Stack Section

**Files:**
- Create: `src/components/tech-stack.tsx`

**Interfaces:**
- Consumes: `PORTFOLIO_DATA.techStack`
- Produces: Grid of 48px skill cards with hover scaling and floating tooltips

- [ ] **Step 1: Create src/components/tech-stack.tsx**
Render:
- Section header: "Expertise / Tech Stack & Tools".
- Flex wrap container of 48px rounded-xl cards with icons from `skillicons.dev` and SVGs.
- Hover interaction: `scale-110 shadow-lg border-neutral-600`.
- Floating tooltip displaying technology name and category description.

- [ ] **Step 2: Verify build**
Run `bun run build`.

- [ ] **Step 3: Commit**
```bash
git add src/components/tech-stack.tsx
git commit -m "feat: implement interactive tech stack section with animated tooltips"
```

---

### Task 7: Featured Projects Showcase

**Files:**
- Create: `src/components/projects-section.tsx`

**Interfaces:**
- Consumes: `PORTFOLIO_DATA.projects`
- Produces: Responsive 2-column project grid with video/image previews, tech chips, operational indicators, and show more/less toggle

- [ ] **Step 1: Create src/components/projects-section.tsx**
Render:
- Header: "Featured / Projects" + "View All on GitHub" link.
- Card grid featuring FlowX, CodeHub, Zoom Clone, Learnify LMS:
  - Video preview (`/flowX.mp4`, `/Codehub.mov`, `/LMS.mov`) with autoplay, loop, muted, playsInline.
  - Image preview for Zoom Clone (`/zoom.png`).
  - Action icons (Globe for live site, Github for repository).
  - Description and technology pills with mini icons.
  - Operational footer: green status dot ("All Systems Operational") + "View Details" link.
- "Show More Projects" / "Show Less" toggle button.

- [ ] **Step 2: Verify build**
Run `bun run build`.

- [ ] **Step 3: Commit**
```bash
git add src/components/projects-section.tsx
git commit -m "feat: create featured projects showcase with media previews and status tags"
```

---

### Task 8: Experience, Education & GitHub Activity

**Files:**
- Create: `src/components/experience-section.tsx`
- Create: `src/components/education-section.tsx`
- Create: `src/components/github-activity.tsx`

**Interfaces:**
- Consumes: `PORTFOLIO_DATA.experience`, `PORTFOLIO_DATA.education`, `PORTFOLIO_DATA.githubUsername`
- Produces: Career path milestones, education bento cards, and GitHub contribution calendar

- [ ] **Step 1: Create src/components/experience-section.tsx**
Bento card for Mayank's Full-Stack Developer milestones with period pill and orange `ChevronRight` markers.

- [ ] **Step 2: Create src/components/education-section.tsx**
Bento cards for Jain University, Kaushal Vidyabhavan, and Gurukul Surat with logos and graduation years.

- [ ] **Step 3: Create src/components/github-activity.tsx**
Card with total contributions count, and `react-github-calendar` styled with emerald cells for `@Mayank-Radadiya`.

- [ ] **Step 4: Verify build**
Run `bun run build`.

- [ ] **Step 5: Commit**
```bash
git add src/components/experience-section.tsx src/components/education-section.tsx src/components/github-activity.tsx
git commit -m "feat: add experience, education and github activity sections"
```

---

### Task 9: Contact Section, Footer & Main Page Assembly

**Files:**
- Create: `src/components/contact-section.tsx`
- Create: `src/components/footer.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: All components from Tasks 5–8, `@emailjs/browser`, `react-hot-toast`
- Produces: Complete main landing page `/`

- [ ] **Step 1: Create src/components/contact-section.tsx**
Interactive form with Name, Email, Message inputs, submit button with loading state, and toast feedback.

- [ ] **Step 2: Create src/components/footer.tsx**
"Let's build something amazing" gradient header, subtext, mailto link, social buttons, and copyright line.

- [ ] **Step 3: Assemble src/app/page.tsx**
Integrate `HeroHeader`, `SpotifyCard`, `TechStack`, `ExperienceSection`, `ProjectsSection`, `EducationSection`, `GitHubActivity`, `ContactSection`, and `Footer` in sequence with subtle dividers matching the reference.

- [ ] **Step 4: Verify build**
Run `bun run build`.

- [ ] **Step 5: Commit**
```bash
git add src/components/contact-section.tsx src/components/footer.tsx src/app/page.tsx
git commit -m "feat: assemble main portfolio page with contact section and footer"
```

---

### Task 10: Blogs Directory & Article Readers

**Files:**
- Create: `src/app/blogs/page.tsx`
- Create: `src/app/blogs/[slug]/page.tsx`

**Interfaces:**
- Consumes: `BLOG_POSTS` from `src/data/blogs.ts`
- Produces: Complete `/blogs` directory with tag filters and `/blogs/[slug]` reading pages

- [ ] **Step 1: Create src/app/blogs/page.tsx**
Blogs archive page with:
- Header and description.
- Popular tag filter pills ("All", "Networking", "Systems", "APIs") with active states.
- Responsive grid of blog cards with cover image, tags, title, description, and read time.

- [ ] **Step 2: Create src/app/blogs/[slug]/page.tsx**
Article reader page with:
- Dynamic route resolution based on slug.
- Article header: category pill, title, date, read time.
- Deep technical content ported from reference (*How DNS Resolution Works* and *What is cURL and How to Use It*).
- Syntax-highlighted code blocks, diagrams, and back link to `/blogs`.

- [ ] **Step 3: Verify build**
Run `bun run build` to confirm all dynamic routes generate cleanly.

- [ ] **Step 4: Commit**
```bash
git add src/app/blogs/page.tsx src/app/blogs/[slug]/page.tsx
git commit -m "feat: implement blogs hub and individual article readers"
```

---

### Task 11: End-to-End Verification & Polish

**Files:**
- Test all pages and interactions in development and production builds.

**Interfaces:**
- Produces: Production-ready portfolio verified across all requirements.

- [ ] **Step 1: Run production build and typecheck**
Run `bun run build` and ensure exit code is 0.

- [ ] **Step 2: Verify interactive features**
- Oneko cat pet follows cursor.
- Cursor orange glow tracks pointer in dark mode.
- Navbar search dialog (`⌘K`) filters and navigates to sections and blogs.
- Dark/Light mode toggle smoothly changes all colors.
- Video previews in projects play smoothly.
- Contact form submits and shows feedback toast.
- Blog articles render completely with code snippets and diagrams.

- [ ] **Step 3: Final git commit and summary**
```bash
git status
git commit -m "feat: complete portfolio recreation with full interaction fidelity"
```
