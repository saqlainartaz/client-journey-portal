# CLAUDE.md — Client Journey portal

Guidance for future Claude sessions working in this repo.

## What this project is

A Next.js App Router + TypeScript rewrite of a Claude Design HTML/JSX prototype. The production app for Inside Success TV's **Client Journey Portal** — clients log in to track a 7-step show production journey and access documents/deliverables.

**Current state (Phase 3, audit complete):** All client-facing prototype screens are ported — Login, Dashboard, Milestone detail, Documents, Activities, Deliverables, How-to. The `SubmitLinksModal` overlay is also ported and wired into `TopNav` via `AppContext.submitOpen` / `setSubmitOpen`. The app is at full visual + behavioural parity with the prototype. Auth, data, and submissions are mocked (no backend). Production gaps and UX debt are tracked in [`KNOWN-ISSUES.md`](./KNOWN-ISSUES.md).

**This project is NOT a Trigger.dev automation.** The parent `C:\Users\saqla\Documents\CLAUDE.md` describes a Trigger.dev automation builder workflow. That guidance does **not** apply here. Do not create `src/trigger/...` tasks, do not look for `mcp__trigger__*` tools, do not follow the deploy-to-Trigger.dev checklist. Treat this directory as a standalone Next.js project.

## Important conventions

- **`design/` is strictly read-only reference.** Never import from `design/` in production code. Copy assets out into `src/` or `public/` if needed.
- **Source of truth for visual tokens is `src/styles/tokens.css`.** It mirrors the prototype's `tokens.css` verbatim. Do not introduce a parallel token system or Tailwind.
- **Fonts are loaded via `next/font` in `src/app/layout.tsx`** and exposed as CSS variables (`--next-font-display`, `--next-font-sans`, etc.) that `tokens.css` consumes. If `next/font` fails at build time (network/offline), **report the exact error first**; only as a last resort fall back to `@import` in `tokens.css`.
- **Client/server boundary**:
  - `localStorage` is touched only inside `src/lib/mock-auth.tsx`, only inside `useEffect`.
  - Server Components never read auth state. Auth gating for `(app)/*` is handled by `<AuthGate>` in `src/app/(app)/layout.tsx`.
  - Client-only providers live in `src/app/providers.tsx`. To add a new client-only provider (theme, react-query, etc.), wrap it there — don't add `"use client"` to `app/layout.tsx`.
  - **Hover effects are CSS-only** wherever possible — a single `<style>` block injected at the page level (see `DeliverablesPage` and `ActivitiesPage`) keeps `Card` / `ActivityRow` / `GuideRow` from needing `'use client'` just for `onMouseEnter`/`onMouseLeave`.
- **Milestone IDs are validated** in `src/app/(app)/milestone/[id]/page.tsx` against `MILESTONE_IDS` in `src/lib/mock-data.ts`. If you add or rename a milestone, update both the tuple and the labels map. The labels currently live in `MILESTONE_LABELS` in `mock-data.ts`; the full step data (with `subSteps`, `covers`, `deliverables`, etc.) lives in `JOURNEY` in `portal-data.ts`.
- **`AppContext` state** exposes: `view` (derived from pathname), `currentStepId` (hardcoded to `'review'`), `packageName`, `goto(view)`, `openMilestone(id)`, `signOut()`, plus `submitOpen` / `setSubmitOpen` for the Submit-Links modal. The modal mounts once inside `AppShell` via `<SubmitLinksModalSlot />`, which is a small client island so `AppShell` can stay a Server Component.
- **Mock auth and mock data are intentional.** Replacing them with real backends is the largest production gap — see `KNOWN-ISSUES.md`.

## When iterating on a screen

All page-level ports are complete. Future work is **iteration** on existing components, not net-new screens. The prototype at `design/intercom-client-status-portal/project/` remains the visual spec — any visual change should be checked against the corresponding `app-*.jsx` file (or `Client Portal.html` for cross-screen composition).

When changing a screen:

1. Find the production component under `src/components/<feature>/`. (Feature folders mirror the prototype filenames: `dashboard/`, `milestone/`, `documents/`, `activities/`, `deliverables/`, `howto/`, `submit-links/`, plus shared primitives in `portal/`.)
2. Refer to the matching `design/intercom-client-status-portal/project/app-*.jsx` file as the visual/behavioural spec.
3. Use tokens (`var(--ink-2)`, `var(--red-1)`, `var(--font-display)`, etc.) — never raw hex.
4. Prefer Server Components. Only add `'use client'` if the change actually needs hooks, browser APIs, or non-CSS event handlers.
5. Do **not** port the prototype's `tweaks-panel.jsx` — it's a design-time editor, not part of the production app.
6. Re-run the verification protocol below before declaring complete.

## Out of scope right now (do not introduce without an explicit new plan)

- Tailwind
- Real auth (cookies, sessions, magic-link email, OAuth)
- Any backend / API routes / server actions beyond the trivial
- Any database
- Deployment configuration (Vercel/Netlify/etc.)
- git init or commits — the user controls the git workflow; do not initialize a git repo, do not commit, do not push without explicit user approval

## Known limitations

See [`KNOWN-ISSUES.md`](./KNOWN-ISSUES.md) for the full list (production gaps, UX debt, accessibility polish). A structured manual review checklist is in [`REVIEW-CHECKLIST.md`](./REVIEW-CHECKLIST.md).

Two items worth highlighting here because they affect daily work:

- **`npm run lint` does not exist** — the project was scaffolded with `--no-eslint`. Don't include it in verification steps. If/when an ESLint config and `lint` script are added, update the verification protocol below.
- **`currentStepId` is hardcoded to `'review'`** in `src/lib/mock-data.ts` (`CURRENT_STEP_ID`). Change that constant to preview the app at a different journey step. The Tweaks panel that originally exposed this knob is intentionally not ported.

## Verification protocol

When making changes, before declaring complete:

```bash
npm run build
```

Must finish with **zero** TypeScript or build errors.

And — to confirm the read-only design boundary is preserved — run:

```bash
grep -r "design/" src/
```

Must return no results (or empty + exit 1). Production code must never import from `design/`.
