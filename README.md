# Tide — Team time-tracker

**Industry:** Productivity SaaS — a time-tracker for small design and dev studios.

The gentle time tracker. Live timer, weekly timesheet, project reports, per-team
utilisation, and a draft-invoice preview — the whole tool most agencies actually
need, without the corporate hairball of Harvest or Toggl.

## Quick start

```bash
npm install
npm run dev   # http://localhost:3012
```

## Stack

- **Next.js 15** App Router + React 19 + TypeScript (strict)
- **Tailwind CSS v4** with `@theme` tokens (teal `#0d9488` accent — the tide)
- **Recharts** for the daily-hours bar chart and project-mix pie
- **date-fns** for time-slot formatting
- **Framer Motion** for the timer's stop/start crossfade
- **clsx** for `cn()`
- Inter (body) + JetBrains Mono (timer digits)

## What is (and isn't) real

The types in [`src/lib/types.ts`](./src/lib/types.ts) mirror Drizzle table rows — `User`, `Project`, `Task`, `Entry`. `Entry` records both `startedAt` / `endedAt` timestamps and a precomputed `seconds` field so lists don't recompute deltas on every render.

The [`store.tsx`](./src/lib/store.tsx) is an in-context stand-in for Drizzle + server actions. `startTimer` / `stopTimer` / `addEntry` are the mutations that will become server actions in production. Everything else — the KPI aggregations, the weekly grid pivot, the invoice draft, the utilisation calc — is production logic.

## Page structure

- `/`           — Timer + week summary + today's list
- `/timesheet`  — Weekly grid (project rows × 7 day columns), heat-map cells + daily / weekly totals
- `/projects`   — All projects with budget progress bars, rate, contributor count, value tracked
- `/reports`    — Project-mix pie + daily-hours bar chart + invoice preview draft
- `/team`       — Per-member utilisation cards (billable ÷ total, projects touched)
- `/settings`   — Account, tracking preferences (idle detect / pomodoro / weekly digest / iCal), integrations grid

## Signature features

- **Live-timer digits**: JetBrains Mono, tabular-nums, ticking every second. The topbar mirrors the same running clock so you always know the timer is on, no matter which page you're on.
- **`useLiveNow()` hook**: a shared 1Hz clock that any component can subscribe to without each starting its own interval.
- **Timesheet heat-map cells**: opacity scaled to the largest cell in the grid — the busy days lean darker teal automatically.
- **Budget bars flip to warning colour** past 90% — the same primitive Harvest wraps in three modals.
- **Draft invoice** with hours × rate line items — the last mile every "just track time" tool skips.
- **Idle-detection setting** UI-scaffolded (would post `Presence.detect: 10min` in the real app).
- **iCal feed toggle** in settings — the "publish tracked time as a subscribable calendar URL" feature that busy freelancers actually pay for.

## Design system

Teal `#0d9488` as the sole accent — the tool colour, not the brand colour. Timer digits use JetBrains Mono for the tabular-nums monospace clock feel. Every card and border sits on a token in [`src/app/globals.css`](./src/app/globals.css).

## Deploy

```bash
npm run build
npm run start
```

Zero external dependencies for the portfolio version.

## What this project demonstrates

- **Internal-tool taste**: this is Notion/Attio/Linear in spirit — quiet, dense, correct. Not Bootstrap admin template.
- **Interval / clock discipline**: `useLiveNow()` runs a single `setInterval` at 1 s and every component that needs current time subscribes to it. No component starts its own interval.
- **Data-shape thinking**: the seed has three team members contributing to shared projects so the reports and team page actually have something to say — it's not a solo-user demo.
- **The invoice preview**: the small but decisive feature that turns a time tracker into something a freelancer will actually pay for. Present in v1.
- **Production-shaped codebase**: swap `useStore` for server actions, swap seed for Drizzle queries, swap `currentUser` for NextAuth session — and this is the same product.

## Inspiration

- [toggl.com](https://toggl.com) — the timer + list pattern
- [harvestapp.com](https://harvestapp.com) — weekly grid + invoice workflow
- [linear.app](https://linear.app) — sidebar / topbar shell, ink scale
- [notion.so](https://notion.so) — quiet card + border pattern
