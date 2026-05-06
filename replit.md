# FindMyAI

AI tool discovery platform — helps developers, founders, designers, students, and marketers find exactly the right AI tools for their workflow through smart search, role-based discovery, category browsing, workflow builder, daily picks, tool comparison, and best-choice helper.

## Run & Operate

- `pnpm --filter @workspace/findmyai run dev` — run the FindMyAI frontend (port 19372)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- No backend needed — pure local JSON data

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 18 + Vite + Tailwind CSS + shadcn/ui
- Routing: wouter
- Animation: framer-motion
- Icons: lucide-react, react-icons
- Data: Local JSON files (no database, no backend API)

## Where things live

- `artifacts/findmyai/src/` — main app source
- `artifacts/findmyai/src/data/tools.json` — 40+ real AI tools
- `artifacts/findmyai/src/data/workflows.json` — 8 curated workflow guides
- `artifacts/findmyai/src/types/index.ts` — TypeScript types + constants
- `artifacts/findmyai/src/lib/data.ts` — all data access helpers (search, filter, recommendations)
- `artifacts/findmyai/src/pages/` — one file per route
- `artifacts/findmyai/src/components/` — shared components

## Architecture decisions

- **No backend / no database** — all data lives in JSON files. Fast, zero infrastructure.
- **Local search algorithm** — `searchTools()` in `lib/data.ts` uses weighted field scoring (name=10, tagline=6, tags=4, etc.) plus popularity tiebreaking. No external search service.
- **Role-based discovery** — every tool has a `roleFit: Role[]` field enabling role-filtered browsing.
- **Daily picks algorithm** — deterministic day-of-year offset on popularity-sorted tool list, changes each day.
- **Best choice helper** — `getBestChoice()` scores tools by role fit + search relevance + experience level + speed-vs-flexibility slider preference.
- **wouter for routing** — lightweight, works well with Vite + BASE_URL path prefix.

## Product

- **Homepage** — hero search, featured tools, daily picks teaser, role-based discovery
- **Explore** — full searchable/filterable tool browser (40+ tools)
- **Categories** — browse 11 tool categories
- **Tool Detail** — full profile with use cases, limitations, when to use, related tools
- **Compare** — side-by-side comparison of 2-3 tools
- **Workflow Builder** — guided tool selection for specific goals (8 workflows)
- **Best Choice Helper** — 3-question quiz that recommends top 3 tools
- **Daily Picks** — fresh tool recommendations every day, filterable by role
- **About** — editorial mission page

## User preferences

- Production-ready AI discovery platform with 40+ real tools
- No fake/placeholder data — all real tool data
- Clean, opinionated tool recommendations (not a generic directory)

## Gotchas

- `index.css` CSS variables must use space-separated HSL values (no `hsl()` wrapper)
- Google Font @import must be the VERY FIRST LINE of `index.css` (before `@import "tailwindcss"`)
- Do not import React explicitly — Vite JSX transformer handles it
- Use `useParams` from wouter (not react-router) for route params
- `framer-motion` already in package.json — no need to install

## Pointers

- See `.local/skills/react-vite/SKILL.md` for frontend build guidelines
- See `.local/skills/pnpm-workspace` for monorepo structure
