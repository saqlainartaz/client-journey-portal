# Inside Success — Client Portal

A cinematic, dark-mode client journey portal for Inside Success TV clients. Built as a **Next.js App Router + TypeScript** application. Clients log in to track their show's progress through seven milestones (Onboarding → Studio Booking → Shoot Day → Post-Shoot → Episode Review → Approval & Launch → Ongoing Support), view documents, activities, deliverables, and how-to guides.

This repository is the production rewrite of a design prototype originally built in HTML/CSS/JSX (Babel-in-browser) at [claude.ai/design](https://claude.ai/design). The original handoff bundle lives under [`design/intercom-client-status-portal/`](./design/intercom-client-status-portal/) and is **read-only reference** — production code never imports from it.

## Status

**All prototype screens ported.** The application is at full visual + behavioural parity with the Claude Design handoff. Auth, data, document downloads, and link submissions are all mocked — there is no backend.

Implemented screens: Login, Dashboard, Milestone detail (`/milestone/[id]` for all 7 journey steps + "not found" branch), Documents, Activities, Deliverables, How-to. Submit Links is implemented as an overlay modal accessible from every app route via the TopNav button.

Production gaps and UX debt are tracked in [`KNOWN-ISSUES.md`](./KNOWN-ISSUES.md). A structured manual review checklist is in [`REVIEW-CHECKLIST.md`](./REVIEW-CHECKLIST.md).

## Getting started

```bash
npm install
npm run dev    # → http://localhost:3000
```

The dev server starts on port 3000 by default. On first visit you'll be redirected to `/login`; submit any email to sign in as the sample client (Marcus Chen / Atlas Ventures / VIP).

## Available scripts

```bash
npm run dev      # start the Next.js dev server
npm run build    # production build — must pass with zero TS/build errors
npm run start    # serve the production build locally
```

There is **no `lint` script** — the project was scaffolded with `--no-eslint`. Add an ESLint config and a `lint` script later if needed; do not assume `npm run lint` exists when writing verification steps.

## Routes

| URL | Description |
|---|---|
| `/` | Redirects to `/dashboard` (if logged in) or `/login` |
| `/login` | Email-based mock login (cinematic split, 3-stage magic-link flow + "Use sample account" shortcut) |
| `/dashboard` | Client journey overview: editorial cover, "You're here" focus card, 7-step stepper, "Activities ahead", Deliverables summary, support footer |
| `/milestone/[id]` | Per-milestone detail with hero, checklist/covers/deliverables/attachments (or `ExpectationsCard` fallback), prev/next nav, sticky sidebar. Valid IDs: `onboarding`, `booking`, `shoot`, `postshoot`, `review`, `launch`, `support`. Invalid IDs render a "Milestone not found" page with a link back to `/dashboard`. |
| `/documents` | Library with "Needs your attention" callout, search + 6 filter chips, full document table. LINK rows open externally; non-LINK rows are decorative (no real download). |
| `/activities` | Vertical timeline of all 7 journey steps with status dots and tag rows. Each row links to its `/milestone/[id]`. |
| `/deliverables` | Cinematic gallery: Episode headline card + 4-card Design row + 3-card Post-launch row + "Worth knowing" tips. Status derives from `currentStepId`. |
| `/howto` | Featured guide (matches `currentStepId`) + 9-row accordion of all guides + FAQ teaser + Email support. |

Overlay (not a route): **Submit Links Modal**, opened from the red "Submit links" button in the TopNav on every `(app)/*` route. Slides in from the right, supports 4 close paths (X / backdrop / Esc / send auto-close), resets state on every close.

## Project layout

```
src/
├─ app/
│  ├─ layout.tsx                Root layout: next/font + <Providers>
│  ├─ providers.tsx             MockAuthProvider + AppProvider
│  ├─ page.tsx                  Root redirect (/dashboard or /login)
│  ├─ globals.css               Imports tokens.css; baseline body styles
│  ├─ login/page.tsx            Renders <LoginScreen />
│  └─ (app)/                    Auth-gated route group (<AuthGate> + <AppShell>)
│     ├─ layout.tsx
│     ├─ dashboard/page.tsx
│     ├─ milestone/[id]/page.tsx
│     ├─ documents/page.tsx
│     ├─ activities/page.tsx
│     ├─ deliverables/page.tsx
│     └─ howto/page.tsx
├─ components/
│  ├─ AuthGate.tsx              Client-only gate for the (app) route group
│  ├─ RouteStub.tsx             (Retained for use during future scaffolding; no longer in any route)
│  ├─ portal/                   AppShell, AppContext, TopNav, ProfileMenu, MobileBottomNav,
│  │                            ResponsiveStyles, ISLogo, Icon, Avatar, Pill, BackButton,
│  │                            EmailSupportCard, PageHeader
│  ├─ login/                    LoginScreen, LoginBackdrop (+ AvatarInline)
│  ├─ dashboard/                Dashboard, DashCover, YouAreHereCard, YourJourneyCard,
│  │                            JourneyStepper (incl. StepDot), ActivitiesAhead (incl. AheadCard),
│  │                            DeliverablesSummary, SupportFoot
│  ├─ milestone/                MilestoneDetail, MilestoneHero, ChecklistCard, CoversCard,
│  │                            DeliverablesCard, AttachmentsCard (incl. DocRow), ExpectationsCard,
│  │                            StepInJourney, NextUpCard
│  ├─ documents/                DocumentsPage, ActionDocCard, DocRow
│  ├─ deliverables/             DeliverablesPage, Hero (incl. ProgressBlock), EpisodeCard
│  │                            (incl. EpisodeVisual), PhaseHeader, Card (+STATUS_STYLE),
│  │                            mocks.tsx (7 SVG/CSS previews), ImportantToKnow (incl. Tip)
│  ├─ activities/               ActivitiesPage, ActivityRow
│  ├─ howto/                    HowToPage, Featured (incl. BookMock), GuideRow, FAQTeaser,
│  │                            guides-data.ts (local 9-guide table + STEP_TO_GUIDE map)
│  └─ submit-links/             SubmitLinksModal (incl. Header, Intro, Field, Confirmation,
│                               PendingItem), SubmitLinksModalSlot
├─ lib/
│  ├─ mock-auth.tsx             localStorage-backed mock auth + sample user
│  ├─ mock-data.ts              MILESTONE_IDS, MILESTONE_LABELS, CURRENT_STEP_ID (= 'review')
│  └─ portal-data.ts            JOURNEY, CLIENT, SUPPORT, DELIVERABLES, DOCUMENTS,
│                               deliverableStatus, types
└─ styles/tokens.css            Design tokens (mirrors design/.../project/tokens.css)
public/
└─ logo-inside-success.jpg      Brand logo (not yet used in the AppShell — see KNOWN-ISSUES)
design/                         Read-only design handoff. Do not import from here.
```

## Conventions

- `design/` is **strictly read-only** — production code never imports from it. Enforced via `grep -r "design/" src/` returning no hits at the end of every change.
- Styling uses **plain CSS + the prototype's `tokens.css`**. Fonts loaded via `next/font` in `src/app/layout.tsx` and exposed as CSS variables consumed by `tokens.css`. No Tailwind, no CSS-in-JS library.
- **Server Components by default**; `'use client'` only where required (hooks, browser APIs, event handlers that can't be CSS-only).
- **Hover effects are CSS-only** wherever a component would otherwise need to become a Client Component just for `onMouseEnter`/`onMouseLeave`. Hover rules are injected via a single `<style>` block at the page level (see `DeliverablesPage`, `ActivitiesPage`).
- **Mock auth lives only inside `src/lib/mock-auth.tsx`** and reads/writes `localStorage` only inside `useEffect`. Server Components never read auth state.
- **`currentStepId` is hardcoded** to `'review'` in `src/lib/mock-data.ts` (`CURRENT_STEP_ID`). Edit that constant to preview the app at a different journey step.

## Limitations

See [`KNOWN-ISSUES.md`](./KNOWN-ISSUES.md) for the full list of production gaps, UX debt, and accessibility polish items.

## Design reference

The full design handoff lives under `design/intercom-client-status-portal/`:

- `README.md` — Claude Design's instructions for coding agents
- `chats/chat1.md` — design conversation showing how the user landed on the "Spotlight dark" direction
- `project/Client Portal.html` — prototype entry point
- `project/tokens.css` — source of truth for the design tokens (mirrored verbatim into `src/styles/tokens.css`)
- `project/app-*.jsx` — per-screen prototype components, used as the visual spec for each route's port
- `project/shared.jsx`, `project/app-shared.jsx` — reusable primitives and AppShell building blocks from the prototype
- `project/assets/logo-inside-success.jpg` — brand logo (copied into `public/logo-inside-success.jpg`)
