# Sinan — Personal Developer Portfolio

Personal developer portfolio for **Sinan** (`sinan.is-a.dev`), built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

> **Note:** The planned canonical domain `https://sinan.is-a.dev` is configured in metadata, `robots.ts`, and `sitemap.ts`, but is not yet connected or DNS-verified.

## Features

- Dark-first visual theme with persistent dark/light toggle (zero FOUC)
- Responsive navigation with mobile menu and scroll-based active section highlighting
- Accessible semantic HTML, skip-to-content link, focus styles, and `prefers-reduced-motion` support
- Data-driven architecture separating content (`src/data/`) from UI components (`src/components/`)
- Custom SVG favicon (`src/app/icon.svg`), Open Graph / Twitter metadata, and custom 404 page
- Honest placeholders for unverified details (no invented stats, links, dates, or fake form submission)

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/)
- ESLint

## Project Structure

```text
src/
  app/
    layout.tsx        # Root layout, fonts, metadata, theme init script
    page.tsx          # Home page assembling portfolio sections
    globals.css       # Design tokens, dark/light themes, utilities
    not-found.tsx     # Custom 404 page
    icon.svg          # Custom favicon
    robots.ts         # Robots metadata route
    sitemap.ts        # Sitemap metadata route
  components/
    layout/           # Navbar, Footer, ThemeToggle
    sections/         # Hero, About, Skills, Projects, Experience, Contact
    ui/               # SectionHeading, ProjectCard, Reveal, MotionProvider, BrandIcons
  data/
    site.ts           # Site identity, links, navigation, availability toggle
    skills.ts         # Skill categories and badges
    projects.ts       # Featured project cards
    experience.ts     # Experience & education timeline
  lib/
    cn.ts             # Class name helper
  types/
    portfolio.ts      # TypeScript interfaces
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start the development server
- `npm run build` — Create a production build
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint
- `npx tsc --noEmit` — Run TypeScript type checks

## Updating Placeholder Content

1. **Personal links & contact (`src/data/site.ts`):**
   - `linkedinUrl` — set your LinkedIn profile URL
   - `email` — set your email address
   - `resumeUrl` — place your PDF at `public/resume.pdf` and set `"/resume.pdf"`
   - `availability` — set `{ label: "Open to ...", active: true }` only when confirmed
2. **Projects (`src/data/projects.ts`):**
   - Add verified `githubUrl`, `liveUrl`, `image` (in `public/`), and technologies (especially for QR Mystery).
3. **Experience & Education (`src/data/experience.ts`):**
   - Replace placeholder dates, role title, institution name, and team leadership details with exact verified values.
4. **Contact form (`src/components/sections/Contact.tsx`):**
   - Currently a frontend UI preview. Once `siteConfig.email` is set, it falls back to `mailto:`. For direct server-side delivery, add a Next.js Route Handler and connect an email provider (e.g., Resend) using environment variables.

## Environment Variables

No environment variables or secrets are required for the current static portfolio. If you later add a backend contact form, keep keys in `.env.local` (already gitignored) and configure them in your Vercel project settings.

## Deploying to GitHub & Vercel

1. Create an empty repository named `sinan-portfolio` under `github.com/sinan-mp08`.
2. Initialize Git locally and push:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio build"
   git branch -M main
   git remote add origin https://github.com/sinan-mp08/sinan-portfolio.git
   git push -u origin main
   ```
3. Import `sinan-mp08/sinan-portfolio` in your Vercel dashboard and deploy using the default Next.js preset.
4. After configuring `sinan.is-a.dev` with the exact DNS records provided by Vercel / `is-a.dev`, verify DNS propagation in Vercel Domains.
