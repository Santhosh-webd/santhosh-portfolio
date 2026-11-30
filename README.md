# Santhosh D: Portfolio

Personal portfolio built with Next.js (App Router), React and TypeScript.

## Requirements

Node.js 20.9 or newer.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the EmailJS values
npm run dev                  # http://localhost:3000
```

## Scripts

| Command                | Purpose                      |
| ---------------------- | ---------------------------- |
| `npm run dev`          | Development server           |
| `npm run build`        | Production build             |
| `npm run start`        | Serve the production build   |
| `npm run lint`         | ESLint                       |
| `npm run typecheck`    | Route types and TypeScript   |
| `npm run format`       | Format with Prettier         |
| `npm run format:check` | Check formatting             |

## Environment variables

| Variable                          | Purpose                               |
| --------------------------------- | ------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`            | Deployed URL, used for SEO metadata   |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID`  | EmailJS service for the contact form  |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | EmailJS template for the contact form |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`  | EmailJS public key                    |

`.env.local` is not committed, so set these on the hosting provider too. They are read at
build time: rebuild after changing them.

## Project structure

```
src/
  app/          Routes, root layout, metadata, robots, sitemap, error and 404 pages
  features/     One folder per page section (home, about, education, skills, projects, contact)
  components/   Shared layout (navbar, footer) and providers
  data/         Page content: projects, skills, education, navigation
  config/       Site details, environment access, fonts
  types/        Shared TypeScript types
  styles/       One stylesheet per section, imported in order by the root layout
  assets/       Images processed by next/image
public/         Files served as they are (resume)
```

## Conventions

- Components are Server Components unless they need state or browser APIs (`'use client'`).
- To change content, edit `src/data` or `src/config/site.ts`, not the components.
- Import with the `@/` alias for anything outside the current folder.
