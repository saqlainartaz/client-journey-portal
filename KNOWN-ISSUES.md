# Known issues

Consolidated punch list across all porting phases. Items are grouped by category. Each entry says **what** the issue is and **where** it lives so a future fix has a clear starting point.

For a manual review checklist before any release, see [`REVIEW-CHECKLIST.md`](./REVIEW-CHECKLIST.md).

---

## A. Production gaps — need a backend or product decision

These are not bugs in the prototype port; the prototype itself is fully mocked. Each item below blocks a real production launch.

### Auth

- **No real authentication.** `src/lib/mock-auth.tsx` stores `csp.loggedIn` and `csp.email` in `localStorage`. There are no cookies, sessions, magic-link emails, OAuth flows, or server-side redirects. A user can flip the flag in DevTools and impersonate the sample client.
- **6-digit code is never validated.** On `/login`, typing any 6 characters auto-submits and succeeds. The "Use sample account" shortcut bypasses the code entirely.
- **Sample user is hardcoded.** Regardless of which email a user signs in with, the portal displays Marcus Chen / Atlas Ventures / VIP. Replace `SAMPLE_USER`-equivalent handling in `mock-auth.tsx` with the real user payload from the auth response.
- **No server-side route protection.** All gating is done client-side in `<AuthGate>`. A signed-out user can prefetch any `(app)/*` route's static HTML. Real auth must add Next.js middleware for server-side redirects.

### Data

- **`currentStepId` is hardcoded** to `'review'` in `src/lib/mock-data.ts` (`CURRENT_STEP_ID`). All status derivations (Dashboard stepper, Milestone hero, Deliverables status pills, Activities timeline state, How-to "For you now" highlight) read from this single constant. Replace with the value from the real client record.
- **`CLIENT`, `JOURNEY`, `DELIVERABLES`, `DOCUMENTS`** in `src/lib/portal-data.ts` are static literals. They represent one fixed client with a fixed set of milestones and assets. Real production needs a server-side data layer that returns per-client values.

### Documents

- **No real downloads.** The trailing `download` icon on Documents rows and Milestone `AttachmentsCard` rows is decorative. Clicking does nothing. Production needs signed URLs or a streaming download endpoint per document.
- **No real document preview.** Non-LINK rows show `cursor: pointer` and a hover state but have no click handler — they look interactive but aren't.
- **Document URLs for LINK rows point to generic homepages** (`https://insidesuccess.tv/`, `https://insidesuccess.com/`, `https://app.frame.io/`). They open in a new tab, but to the wrong destinations. Real production needs per-document URLs.

### Deliverables

- **Card URLs are generic.** Poster, Cast Page, Press Release all point to `https://insidesuccess.tv/`, not specific asset URLs.
- **`Supporting Graphics` deliverable has no URL at all** in `portal-data.ts`. The card renders as non-clickable (`<div>`, not `<a>`) even when status is `delivered`. From the client's perspective the asset is "delivered" but they can't access it.
- **No way to leave feedback on individual deliverables** other than the Episode (which links to Frame.io). Cast Page, Poster, Press Release have no "request changes" path.
- **Mock previews are decorative SVG/CSS art**, not real asset thumbnails. Production needs generated thumbnails or screenshots of the actual deliverables.
- **Hero copy "Eight assets across three phases" is hardcoded** in `src/components/deliverables/Hero.tsx`. If `DELIVERABLES.length` changes, the copy goes stale.

### Submit Links

- **No real submission.** Clicking "Send to our team" sets a `confirmation` flag and runs a 1.8s `setTimeout`; no `fetch`, no email, no anything. Production needs a real endpoint, error handling, and a loading state during the submission.
- **No URL format validation.** Any non-empty string after trim is accepted. A user can submit `"hello world"` and it gets added to the pending list.
- **Pending list does not persist** across modal opens (by design — per phase constraints). Closing the modal at any path wipes the list. Production may want to persist drafts.

### How-to

- **No real article copy.** Every guide expands to a placeholder callout ("Full article coming soon — email support for anything urgent"). Real production needs article content (likely in MDX or a CMS) wired into `GUIDES[].body` or similar.
- **Featured "Read guide →" pill is a decorative `<span>`**, not a real button or link. The matching highlighted row in "All guides" is the actual entry point. Either wire the featured CTA to scroll-to-and-open that row, or remove the pill until there's a destination.
- **FAQ teaser items are non-interactive `<li>` rows** (per your Phase 2f instruction). They show chevrons but have no destination. Either build out FAQ as a real accordion with answers or remove the chevrons.

### Activities

- **CTA text "View record" for done steps** implies a historical record view, but clicking lands on the regular `/milestone/<id>` page with a status of "Complete." There's no distinct "record" view. Either differentiate the milestone view by status, or change the CTA copy.

### Login

- **Inert anchors:** "Need help?" in the top nav strip, "Talk to your producer" under the form, and the footer's `Privacy / Terms / Support` are styled as clickable but have no `href` and no handler.

---

## B. UX debt — false affordances, polish gaps

These items work without bugs but communicate the wrong thing to users.

### Decorative-looking-interactive elements

| Component | Element | Issue |
|---|---|---|
| `src/components/documents/DocRow.tsx` | Non-LINK rows | `cursor: pointer` + hover background change with no `onClick`. Hover state signals "click me," but the row does nothing. Either remove the cursor/hover OR wire a preview. |
| `src/components/documents/ActionDocCard.tsx` | "Sign" and "Review" pills on non-LINK variants | Look like prominent red call-to-action buttons. They're styled `<span>`s with no handler. The whole card is not a link unless it's a LINK doc. |
| `src/components/milestone/ChecklistCard.tsx` | "Start" button on the active checklist row | Renders a red "START" button but has no `onClick`. |
| `src/components/milestone/AttachmentsCard.tsx` | Trailing `download` icon on each `DocRow` | Decorative. |
| `src/components/howto/Featured.tsx` | "Read guide →" pill | Decorative `<span>` (see Section A). |
| `src/components/howto/BookMock.tsx` (inline in Featured) | Decorative paper-card visual | Static "INSIDE SUCCESS / Title / How-to guide #NN" treatment regardless of which guide is featured. |
| `src/components/login/LoginScreen.tsx` | `Need help?`, `Talk to your producer`, footer `Privacy / Terms / Support` | Inert anchors (see Section A). |

### Misleading state copy

- **Activities CTA "View record"** (see Section A).
- **Milestone "Open this step" / "View record" / "See what to expect"** on the same destination — only the heading/status pill differs once you arrive.

### Hardcoded copy that may drift

- `Hero.tsx` (Deliverables): "Eight assets across three phases" is a literal string.
- `KNOWN-ISSUES.md`: This file. Update when items are resolved.

---

## C. Accessibility polish — production v2 items

These are correctness items, not blockers. Each one is small enough to be a single PR.

### Modal (`SubmitLinksModal`)

- **No focus trap.** Once the modal is open, Tab can escape into the page behind it. Add a focus-trap (~30 lines without a dependency, or use a small library if your team prefers).
- **No return-focus to the trigger button on close.** Focus drops to `<body>` when the modal closes. Capture the active element on open, restore on close.

### Keyboard navigation

- **No styled `:focus-visible` ring** anywhere — `ActivityRow` `<Link>`s, `GuideRow` accordion toggles, Documents row buttons, Deliverables card anchors, and TopNav links all rely on the browser's default outline. Keyboard users get inconsistent visual feedback.
- **TopNav profile dropdown has no focus trap.** Tab can escape out of the menu while it's open.

### Screen-reader cues

- **Documents search input has no `aria-live` region** announcing result counts. A screen-reader user typing in the box gets no feedback on how many docs matched.
- **`Card` status pills in Deliverables** are styled with backdrop-blur and color but have no explicit `aria-label` for the status. Acceptable since the visible text reads it out (`"Delivered"`, `"In review"`, `"Coming up"`), but consider an `aria-label` if styling ever hides the text.

### Icon-only buttons

Several icon-only buttons have `aria-label`s already (`Close` on modal X, `Remove` on pending items, `Sign out` row in `ProfileMenu`). Double-check during a release pass that any new icon-only button gets a label too.

---

## D. Resolved (no action needed)

Items previously called out that have been fixed. Listed here so they aren't re-flagged.

- **Dashboard `DashCover` mobile/tablet layout** — the outer `gridTemplateColumns: '1fr 380px'` used to cramp the hero at narrow widths because only the inner `.resp-stack-3` collapsed. **Fixed in Phase 2a** by adding `resp-stack` to the outer section className; below 1024px the entire grid collapses to a single column and the hero, "You're here" card, and YourJourneyCard stack cleanly. Verified at 375px, 768px, 1023px, and 1440px.

- **Login page modal infrastructure** — `SubmitLinksModalSlot` is mounted inside `AppShell`, which only wraps the `(app)` route group. `/login` is outside that group, so the modal does **not** mount when signed out. Verified in Phase 2g.

- **LINK rows in Milestone `AttachmentsCard`** — would have rendered `"undefined pages · External · updated …"` if displayed (the prototype's literal output). **Fixed in Phase 2b** with a `type !== 'LINK'` filter inside the card. LINK rows are first-class on the Documents page where the row layout handles them explicitly.

---

## Suggested order to address Section A items in a production push

1. **Real auth** (cookies/sessions + server-side middleware + email magic-link delivery). Unblocks deleting the entire `mock-auth.tsx` and reading `currentStepId` / `CLIENT` from session data.
2. **Real per-client data layer** (replaces the static literals in `portal-data.ts`). Unblocks per-show URLs, dates, statuses, deliverable previews.
3. **Real document storage + download URLs** (S3 signed URLs or equivalent). Wires up the existing UI without component changes — just swap `DOCUMENTS` to come from the backend.
4. **Real Submit Links endpoint** + email notification to the studio team. The modal already collects, queues, and confirms; only the network call is missing.
5. **Article copy in How-to** (MDX files or CMS). Wire into `GUIDES[].body` and render in the accordion expanded body.
6. **Accessibility pass** (Section C) — focus traps, focus rings, aria-live, return-focus. Bundle into a single PR.
