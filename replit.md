# Sanjushree R — Portfolio

A full-stack personal portfolio website for Sanjushree R (AI & Data Science, B.Tech), built for the Thiranex internship task. Features a React frontend, Node.js/Express backend, and PostgreSQL database for storing projects.

## Run & Operate

- `pnpm --filter @workspace/portfolio run dev` — run the frontend (port auto-assigned via workflow)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080 internally, served at /api)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS + framer-motion
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (zod/v4), drizzle-zod
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/portfolio/src/pages/Home.tsx` — main portfolio page (assembles all sections)
- `artifacts/portfolio/src/components/` — individual section components (Navbar, Hero, About, Education, Skills, Projects, Certifications, Contact, Footer)
- `artifacts/portfolio/src/index.css` — theme (dark navy + purple/cyan palette)
- `artifacts/api-server/src/routes/projects.ts` — projects CRUD API
- `lib/db/src/schema/projects.ts` — projects table schema
- `lib/api-spec/openapi.yaml` — API contract source of truth

## Architecture decisions

- Dark mode by default (`.dark` class on root div) — suits the AI/tech brand
- Projects stored in PostgreSQL and fetched via `/api/projects` — satisfies Thiranex full-stack requirement
- Framer-motion scroll-triggered animations on each section (useInView)
- Single-page scroll layout with sticky navbar and active-section detection
- Space Grotesk (display) + Inter (body) font pairing

## Product

Personal portfolio for Sanjushree R — an AI & Data Science undergrad applying for the Thiranex internship. Sections: Hero, About, Education, Skills, Projects (live from DB), Certifications, Contact.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- After OpenAPI spec changes, run `pnpm --filter @workspace/api-spec run codegen` before touching frontend hooks
- DB schema changes: run `pnpm --filter @workspace/db run push` then restart API server workflow
- The `app-font-sans` variable in index.css must reference the Google Fonts import order first

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
