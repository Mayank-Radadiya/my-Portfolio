# Architecture & Design Spec: Portfolio Redesign

- **Date**: 2026-10-09
- **Status**: Approved
- **Author**: Mayank R. & Pair AI Assistant
- **Primary Source**: `newDesign/` reference portfolio

---

## 1. Executive Summary

This specification defines the complete redesign of Mayank R.'s developer portfolio. The design faithfully recreates the visual language, typography, micro-interactions, animations, and ambient effects from the `newDesign` reference portfolio while integrating Mayank's identity, real project portfolio (FlowX, CodeHub, Zoom Clone, Learnify LMS), education history, interactive contact form, and full Next.js 14 App Router capabilities.

---

## 2. Technical Stack & Dependencies

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (`.ts`, `.tsx`)
- **Styling**: Tailwind CSS with custom themes and utility classes
- **Theming**: `next-themes` (Class-based dark/light mode)
- **Animations**: `framer-motion`, CSS keyframes, and smooth transition utilities
- **Icons**: `lucide-react`, `skillicons.dev`, and custom SVGs
- **Calendar**: `react-github-calendar`
- **Contact & Feedback**: `@emailjs/browser` & `react-hot-toast`
- **Ambient Scripts**: `oneko.js` desktop pixel pet (`/oneko/oneko.js` + `/oneko/oneko.gif`)

---

## 3. Architecture & File Structure

```text
portfolio/
├── public/
│   ├── oneko/
│   │   ├── oneko.js
│   │   └── oneko.gif
│   ├── avatar.jpeg
│   ├── flowX.mp4
│   ├── Codehub.mov
│   ├── zoom.png
│   ├── LMS.mov
│   ├── LMS.png
│   ├── Jain.png
│   ├── Kaushal.png
│   └── gurukul.png
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Root layout with fonts, ThemeProvider, Oneko loader, bottom vignette
│   │   ├── page.tsx               # Primary portfolio landing page
│   │   ├── globals.css            # Ambient grid patterns, scrollbar styling, animations
│   │   └── blogs/
│   │       ├── page.tsx           # Blog directory with tag filtering & search
│   │       └── [slug]/
│   │           └── page.tsx       # Technical article reader
│   ├── components/
│   │   ├── navbar.tsx             # Fixed frosted top bar with avatar, navigation, search pill & theme switcher
│   │   ├── search-dialog.tsx      # Command palette modal (⌘K) with keyboard navigation
│   │   ├── background-pattern.tsx # 24px subtle dot grid overlay
│   │   ├── cursor-effect.tsx      # Orange radial gradient blur following pointer (dark mode)
│   │   ├── hero-header.tsx        # Avatar, active badge, tech tags, bento widgets & stats row
│   │   ├── spotify-card.tsx       # Spotify playback card with equalizer animation
│   │   ├── tech-stack.tsx         # Skill grid with hover scaling & floating tooltips
│   │   ├── projects-section.tsx   # Video/image project cards with operational indicators
│   │   ├── experience-section.tsx # Career path & milestones
│   │   ├── education-section.tsx  # Academic background in matching bento style
│   │   ├── github-activity.tsx    # GitHub contribution graph and stats
│   │   ├── contact-section.tsx    # Sleek contact form card
│   │   ├── footer.tsx             # "Let's build something amazing" footer with social buttons
│   │   └── theme-provider.tsx     # next-themes wrapper
│   └── data/
│       ├── portfolio.ts           # Centralized data: Mayank's profile, projects, tech stack, and stats
│       └── blogs.ts               # Blog articles data and content
```

---

## 4. Visual Design & Theme System

### 4.1 Theme Tokens
- **Dark Mode**:
  - Background: `bg-black` (`#000000`)
  - Surface Cards: `bg-neutral-900/40` with `backdrop-blur-md`
  - Borders: `border-neutral-800` (Hover: `border-neutral-700`)
  - Primary Text: `text-white`
  - Muted Text: `text-neutral-400`
  - Subtle Text: `text-neutral-500`
  - Accent Ring: `bg-amber-300` (Avatar back-glow)
- **Light Mode**:
  - Background: `bg-neutral-100` (`#f5f5f5`)
  - Surface Cards: `bg-white/60` with `backdrop-blur-md`
  - Borders: `border-neutral-200` (Hover: `border-neutral-300`)
  - Primary Text: `text-neutral-900`
  - Muted Text: `text-neutral-600`
  - Subtle Text: `text-neutral-500`
  - Accent Ring: `bg-sky-200` (Avatar back-glow)

### 4.2 Ambient Overlays
1. **Background Dot Grid (`BackgroundPattern`)**:
   - Fixed radial gradient dots spaced at `24px 24px` with `opacity-3%` to add texture without distraction.
2. **Cursor Glow Effect (`CursorEffect`)**:
   - `w-96 h-96 rounded-full pointer-events-none blur-3xl`
   - Gradient: `radial-gradient(circle, rgba(251,146,60,0.15) 0%, transparent 70%)`
   - Active in dark mode; smoothly follows mouse client coordinates.
3. **Bottom Blur Vignette**:
   - Fixed bottom overlay (`h-[100px]`, `z-40`, `pointer-events-none`) with `backdrop-filter: blur(16px)` and gradient mask providing a fade at the viewport bottom.

---

## 5. Component Specifications

### 5.1 Navbar & Search Command Palette (`⌘K`)
- **Fixed Top Bar**: Max-width `max-w-3xl`, padded with avatar anchor on left, navigation links (`Work` -> `#work`, `Projects` -> `#projects`, `Blogs` -> `/blogs`), and utility controls on right.
- **Search Button**: Pill with `⌘K` keyboard badge; triggers `SearchDialog`.
- **Theme Toggle**: Circular button alternating Sun/Moon with smooth rotation.
- **Search Dialog**:
  - Full-screen backdrop modal with `Esc` or click-outside dismissal.
  - Live search input filtering across Pages, Sections, and Blog posts.
  - Arrow key and `Enter` selection with smooth scrolling to in-page anchors.

### 5.2 Hero & Bento Header
- **Identity & Masthead**:
  - Avatar: Circular image (`/avatar.jpeg`) in a rounded colored frame (`amber-300` / `sky-200`).
  - Status Indicator: Pinging green dot with "Available for opportunities" indicator.
  - Title: "Hi, I'm Mayank — A Full-Stack Developer."
  - Highlighted Tagline: Inline dashed pill tags with embedded SVG logos for **TypeScript**, **React**, **Next.js**, **Node.js**, **PostgreSQL**.
  - Action Row: "Resume / CV" button (direct PDF link) and "Get in touch" (anchor to `#contact`).
  - Social Links: GitHub, LinkedIn, X (`@_Mayank_005`), and direct email.
- **Stats Row (4 Columns)**:
  - Projects Shipped (`8+`), GitHub Commits (`900+`), Technologies (`15+`), Lines of Code (`25k+`).
- **Bento Status Row (3 Columns)**:
  - **Location**: MapPin icon + `Bengaluru, India`.
  - **Live IST Clock**: Real-time ticker displaying Indian Standard Time (`HH:MM:SS AM/PM IST`).
  - **Current Focus**: Pulsing green dot + `CURRENT FOCUS: Building FlowX` + Code icon.

### 5.3 Spotify Card
- Card surface displaying:
  - Live album artwork or high-resolution record cover.
  - Animated pulsing green Spotify equalizer icon.
  - "Now playing" / "Favorite track" status.
  - Song title and artist details.
  - External link button opening directly on Spotify.
  - Graceful static fallback when no live stream is connected, ensuring zero layout shifts or empty states.

### 5.4 Tech Stack & Tools Section
- Grouped showcase of frontend, backend, database, and dev tools.
- Rendered as 48px square cards with icons from `skillicons.dev` and custom SVGs.
- Hover state: `scale-110 shadow-lg shadow-neutral-900/50`.
- Tooltip: Dynamic tooltip floating above each card showing name and description on hover.

### 5.5 Featured Projects Section
- Projects grid displaying:
  1. **FlowX**: Low-code automation platform with AI workflow nodes (video preview `/flowX.mp4`).
  2. **CodeHub**: Online code editor with Monaco editor and Gemini AI (video preview `/Codehub.mov`).
  3. **Zoom Clone**: Real-time video conferencing with Stream WebRTC (image preview `/zoom.png`).
  4. **Learnify LMS**: Learning Management System with Stripe & Mux video streaming (video preview `/LMS.mov`).
- Card Features:
  - Media container with zoom on hover.
  - Title with Live Globe link and GitHub link.
  - Project description.
  - Technology badges with individual mini logos.
  - Status footer: green operational pulse ("All Systems Operational") + "View Details" link.
- "Show More Projects" / "Show Less" toggle button with chevron.

### 5.6 Experience & Education
- **Experience**: Clean bento card with role ("Full-Stack Developer"), organization ("Freelance & Production Projects"), calendar pill ("2024 — Present"), and bulleted achievements with orange `ChevronRight` markers.
- **Education**: Matching styled cards for:
  - **Jain University**: B.Tech in Computer Science & Engineering (2022 — 2026).
  - **Kaushal Vidyabhavan**: Higher Secondary Education (2020 — 2022).
  - **Gurukul Surat**: Secondary Education (2013 — 2020).
  - Includes institution logos (`/Jain.png`, `/Kaushal.png`, `/gurukul.png`).

### 5.7 GitHub Activity
- Total contribution count with emerald highlight.
- Responsive GitHub contribution calendar styled with green contribution cells for `@Mayank-Radadiya`.

### 5.8 Contact Section & Footer
- **Contact Card**: Clean bento card container with fields for Name, Email, Message, and Submit button with loading and success toast notifications.
- **Footer**:
  - Gradient header: "Let's build something amazing."
  - Subtext: "Open to engineering roles, freelance projects, and collaborations".
  - Social buttons with hover scale.
  - Copyright line: "© 2026 Crafted with ♥ by Mayank R."

### 5.9 Blogs System (`/blogs` and `/blogs/[slug]`)
- **Blog Archive (`/blogs`)**:
  - Title and subtitle.
  - Dynamic popular tag filter pills ("All", "Networking", "Systems", "APIs", etc.).
  - Grid of blog post cards with cover image, tags, title, snippet, and read time.
- **Blog Reader (`/blogs/[slug]`)**:
  - Header with publication date, read time, and title.
  - Deep technical articles ported from reference (*How DNS Resolution Works* and *What is cURL and How to Use It*).
  - Styled headings, syntax-highlighted code blocks, step breakdown diagrams, and back navigation link to `/blogs`.

---

## 6. Oneko Pet Integration

- File assets: `/public/oneko/oneko.js` and `/public/oneko/oneko.gif`.
- Loaded via a dedicated client hook in `src/app/layout.tsx` or `src/app/page.tsx`.
- Checks `window.__ONEKO_LOADED__` to prevent duplicate initialization.
- Respects `prefers-reduced-motion` media query.

---

## 7. Error Handling & Edge Cases

- **Asset Fallbacks**: Video players support loop, mute, autoPlay, and playsInline, with fallbacks if media fails to load.
- **Hydration Safety**: Time widget initializes after mount (`useEffect`) to prevent SSR mismatch between server and client clock.
- **Theme Hydration**: `suppressHydrationWarning` on `<html>` tag to allow `next-themes` to update classes without warnings.
- **Search Dialog**: Handles empty queries gracefully with quick links, handles keyboard shortcuts cross-platform (`⌘K` on Mac, `Ctrl+K` on Windows/Linux).

---

## 8. Verification & Quality Gates

- **Build Verification**: `bun run build` must succeed without errors.
- **Route Verification**:
  - `/` (Home): All sections render, oneko cat moves, clock ticks, videos play, search dialog opens with `⌘K`.
  - `/blogs` (Blogs Hub): Tag filtering works, blog cards navigate.
  - `/blogs/how-dns-resolution-works`: Article renders with full diagrams and code blocks.
  - `/blogs/what-is-curl`: Article renders with full examples and styling.
- **Theme Verification**: Toggle theme switches between deep black canvas and light grey canvas across all components and subpages.
