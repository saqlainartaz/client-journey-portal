# Manual review checklist

Use this list to do a structured pass over the application before any release or major commit. It complements the automated checks (`npm run build`, `grep -r "design/" src/`) with the things only a human can verify.

**Note on lint**: there is no `npm run lint` in this project — it was scaffolded with `--no-eslint`. Skip any "run lint" step. If a `lint` script is added later, add it to the automated section below.

---

## Automated pre-checks

Run before doing the manual pass:

- [ ] `npm run build` — finishes with **zero** TypeScript / build errors. All 9 routes listed.
- [ ] `grep -r "design/" src/ || true` — no hits (the read-only design boundary is intact).
- [ ] `grep -rnE "TODO|FIXME|XXX" src/ || true` — no hits (no leftover scratchwork).
- [ ] `grep -rnE "console\.(log|warn|error|debug|info)" src/ || true` — no hits (no leftover debug calls).
- [ ] Dev server starts cleanly on `http://localhost:3000`.

---

## Route-by-route review

Open each route in two viewports (desktop ≥1440px, mobile ≤375px) and confirm the items below.

### `/login`

- [ ] Cinematic split: marquee on left, frosted-glass form on right.
- [ ] Headline reads "Your show. / One sign-in away." (second line in red).
- [ ] Email form stage shows "SIGN IN · Welcome back." with the email input and red CTA.
- [ ] Submitting a valid email transitions to stage 2 with 6 code inputs.
- [ ] Typing 6 characters auto-advances and signs in after ~280ms; lands on `/dashboard`.
- [ ] "Use sample account" button signs in immediately.
- [ ] "← change email" returns to stage 1 with the email preserved.
- [ ] Footer: "© 2026 Inside Success Studios" + Privacy / Terms / Support.
- [ ] Mobile: marquee hidden; form takes full width; footer collapses gracefully.

### `/dashboard`

- [ ] Welcome line + giant "The Architect" Anton headline + VIP red pill + italic blurb.
- [ ] "You're here · Step 5 of 7" with red glow dot.
- [ ] Sticky cream sidebar with "YOUR JOURNEY · 63 % · Done 4 / 7 · Currently on: Episode Review".
- [ ] 7-step stepper: 4 done with check, step 5 with "NOW" badge, steps 6–7 numbered.
- [ ] Red progress track glows through the completed portion.
- [ ] "Activities ahead" shows 2 cards (Approval and Launch, Ongoing Support).
- [ ] Deliverables summary: "4 delivered · 0 in review · 4 coming up" + "See all deliverables" pill.
- [ ] Footer: "We're with you at every stage." + red EmailSupportCard.
- [ ] Mobile: hero stacks, sidebar moves below, stepper drops to 2-column grid.

### `/milestone/<id>`

For each of the 7 valid IDs (`onboarding`, `booking`, `shoot`, `postshoot`, `review`, `launch`, `support`):

- [ ] Status dot color matches: done = green check, active = accent glow, queued = mute.
- [ ] "Step N of 7 · Complete/In progress/Upcoming" label is correct.
- [ ] Hero title shows the full step name (e.g. "Booking Your Studio Session").
- [ ] Previous/Next pills are present except at boundaries (`onboarding` has no Previous; `support` has no Next).
- [ ] Cards in the main column reflect the step's data:
  - `onboarding`: ChecklistCard (5 items) + AttachmentsCard.
  - `booking`: ChecklistCard (2) + CoversCard (4) + AttachmentsCard.
  - `shoot`: ExpectationsCard.
  - `postshoot`: DeliverablesCard.
  - `review`: ExpectationsCard.
  - `launch`: DeliverablesCard + AttachmentsCard (1 doc, no LINK rows).
  - `support`: ExpectationsCard (no NextUpCard in sidebar).
- [ ] Sticky sidebar: StepInJourney + NextUpCard (where applicable) + EmailSupportCard (compact).
- [ ] BackButton lands on `/dashboard`. Prev/Next pills route to the correct adjacent step.
- [ ] Mobile: cards stack; sidebar moves below; prev/next pill labels collapse to icons via `.resp-hide-mobile`.

For `/milestone/invalid-id`:

- [ ] "MILESTONE NOT FOUND" heading in Anton.
- [ ] "← Back to dashboard" link routes to `/dashboard`.

### `/documents`

- [ ] PageHeader: "YOUR LIBRARY · Documents · italic sub".
- [ ] "Needs your attention" callout: 5 ActionDocCards (2 awaiting/review files + 3 LINK rows).
- [ ] Filter bar with search input + 6 chips: All / Needs review / Needs signature / Links / Signed / Reference.
- [ ] Counter on right reads "{N} files".
- [ ] Each chip filter behaves correctly:
  - All → 12
  - Needs review → 4
  - Needs signature → 1
  - Links → 5
  - Signed → 0 (empty state)
  - Reference → 4
- [ ] Search "release" → 2 files. Search "guide" → 3 files. Reference + "guide" → 2 files.
- [ ] LINK rows have `target="_blank" rel="noopener noreferrer"` and a "↗" suffix on the name.
- [ ] Mobile: chips wrap, ActionDocCards stack, table degrades to icon + name only.

### `/activities`

- [ ] PageHeader with progress chip (63% / Done 4/7).
- [ ] 7 cards, one per journey step, with the rail running through their dots.
- [ ] Step statuses match Dashboard: 4 done, 1 active, 2 queued.
- [ ] Each card has the right CTA text: done → "View record", active → "Open this step", queued → "See what to expect".
- [ ] Each card is a `<Link>` to `/milestone/<step.id>` (real anchor — supports middle-click open-in-new-tab).
- [ ] Tag rows where applicable (subSteps for steps 1-2, covers for step 2, deliverables for steps 4 + 6).
- [ ] Mobile: progress chip wraps below the heading; cards stack cleanly.

### `/deliverables`

- [ ] Hero with VIP pill + "Everything we're making for you." + ProgressBlock ("4 of 8 delivered" + 3-band bar).
- [ ] EpisodeCard in **In review** state: red dot, "Headline deliverable · In review", "Open in Frame.io" CTA with `target="_blank"`.
- [ ] EpisodeVisual: radial glow, skyline polygon, play badge, "THE ARCHITECT" + "Marcus Chen · Round 1 · review".
- [ ] Design row: PhaseHeader "01 · DESIGN", 4 cards (Poster, Cast Page, Press Release, Supporting Graphics).
- [ ] 3 of the Design cards are real `<a target="_blank">` anchors; the 4th (Supporting Graphics) renders as `<div>` because its `url` is undefined in `portal-data.ts`. **This is a known issue** (see `KNOWN-ISSUES.md` Section A).
- [ ] Post-launch row: PhaseHeader "03 · POST-LAUNCH" with "No revisions" badge, 3 queued cards with blur overlay + "Coming up" badge.
- [ ] Footer: ImportantToKnow (3 tips with red left border) + EmailSupportCard.
- [ ] Mobile: hero stacks, both grids drop to 1-column, EpisodeCard 2-col stacks.

### `/howto`

- [ ] PageHeader "GUIDES & RESOURCES · How-to".
- [ ] Featured guide for current step shows "FOR WHERE YOU ARE NOW · Reviewing your episode" with BookMock on the right.
- [ ] 9 GuideRow cards, in order 01-09. Row 5 ("Reviewing your episode") has "For you now" badge.
- [ ] Click row 1 → expands. Click row 5 → row 1 closes, row 5 opens. Click row 5 again → closes (single-open accordion).
- [ ] Expanded body shows topic list + "Full article coming soon" callout with a real `mailto:` link.
- [ ] Sticky aside: FAQTeaser (6 items, non-interactive `<li>`) + EmailSupportCard.
- [ ] Mobile: BookMock hidden via `.resp-hide-mobile`; main grid stacks; aside moves below.

---

## Interactive elements

Confirm each works on a representative page:

### TopNav

- [ ] Logo click → `/dashboard`.
- [ ] Nav links highlight active route (red underline).
- [ ] Email support button → opens mail client (`mailto:`).
- [ ] **Submit links button** → opens the SubmitLinksModal.
- [ ] Avatar click → profile dropdown opens.
- [ ] Profile dropdown: "Help & guides" → `/howto`. "Sign out" → `/login` and clears localStorage.
- [ ] Profile dropdown closes on Esc or outside-click.
- [ ] At <1200px, support / submit button labels collapse to icon only.
- [ ] At <1024px, the entire user chip (avatar + name + chevron) hides.
- [ ] At <820px, desktop nav links hide; MobileBottomNav appears.

### MobileBottomNav (visible <820px)

- [ ] 5 items: Home, Journey, Package, Docs, How-to.
- [ ] Each highlights when its route is active.
- [ ] Each navigates correctly.

### SubmitLinksModal

- [ ] Opens when the TopNav Submit-links button is clicked.
- [ ] URL input has autofocus.
- [ ] All 6 type chips selectable; help text updates below the grid.
- [ ] "Add another link" disabled until URL is non-empty; clears URL+note on success and keeps type selected.
- [ ] Pending list appears with counter "Pending — N"; per-row remove (X) works.
- [ ] "Send to our team" button enables when URL is non-empty OR pending has entries.
- [ ] Send-without-add: typing a URL and clicking Send still works (single item flow).
- [ ] Confirmation view shows "Sent. · N link(s) are with our team..." for ~1.8s, then modal auto-closes.
- [ ] All 4 close paths work: X / backdrop / Esc / send-auto-close.
- [ ] **State resets on every close path.** Reopen → defaults: type = Photo, URL/note empty, pending = empty, no confirmation.
- [ ] Modal has `role="dialog"`, `aria-modal="true"`, `aria-label="Submit links to the studio"`.
- [ ] Modal is **not** mounted on `/login` (verify in DOM: no `aside[role="dialog"]`).

### Cross-screen navigation

- [ ] Dashboard "Open this step" → `/milestone/review` (current step).
- [ ] Dashboard stepper dots → `/milestone/<that-step>`.
- [ ] Dashboard `ActivitiesAhead` cards → `/milestone/<step>`.
- [ ] Dashboard `JourneyStepper` "See full journey →" → `/activities`.
- [ ] Dashboard `ActivitiesAhead` "See full journey" → `/activities`.
- [ ] Dashboard "See all deliverables →" → `/deliverables`.
- [ ] Milestone `AttachmentsCard` "All documents →" → `/documents`.
- [ ] Milestone Prev/Next pills → adjacent `/milestone/<id>`.
- [ ] Milestone BackButton → `/dashboard`.
- [ ] Activities rows → `/milestone/<id>`.
- [ ] Profile dropdown "Help & guides" → `/howto`.

---

## Mobile checklist

Test at 375 × 812:

- [ ] TopNav: logo + collapsed Email support icon visible. Nav, support label, submit label, and user chip all hidden.
- [ ] MobileBottomNav visible with the correct item highlighted per route.
- [ ] No horizontal overflow on any route.
- [ ] Dashboard DashCover stacks cleanly (hero → "You're here" → cream sidebar).
- [ ] Documents table degrades to icon + name only; filter chips wrap.
- [ ] Deliverables grids drop to 1-column.
- [ ] How-to BookMock is hidden.
- [ ] SubmitLinksModal takes full viewport width (`min(520px, 100vw)`).
- [ ] Sign-out drops `localStorage` and navigates back to `/login`.

---

## Accessibility quick-pass

- [ ] Modal: `role="dialog"`, `aria-modal="true"`, descriptive `aria-label`.
- [ ] Accordion toggles in How-to have `aria-expanded`.
- [ ] Icon-only buttons have `aria-label` (X close, per-row remove, profile avatar trigger, sign-out, etc.).
- [ ] No `<a>` elements without `href` and no nested interactive elements inside `<Link>`, `<button>`, or anchor wrappers.
- [ ] All decorative SVGs use `aria-hidden`.
- [ ] Keyboard: Tab through TopNav, through a Dashboard, into the modal, and back out. The modal does **not yet** have a focus trap (see `KNOWN-ISSUES.md` Section C).

---

## Visual comparison with the prototype

Open the prototype in a second browser tab:

```
file:///<absolute-path-to-this-repo>/design/intercom-client-status-portal/project/Client%20Portal.html
```

(or serve `design/intercom-client-status-portal/project/` with any static server)

Then for each route, set the prototype's "Tweaks" panel to currentStep `review` (matches our hardcoded `CURRENT_STEP_ID`) and compare side-by-side:

- [ ] Anton hero sizes match.
- [ ] Cormorant Garamond italic body matches.
- [ ] Red accent (`#e4242c`) and ink scales render the same.
- [ ] VIP red pill, "You're here" glow dot, JourneyStepper dot/ring colors, Deliverables status pills.
- [ ] Card paddings, border-radius (14px on most cards), and 1px borders.
- [ ] Spacing rhythm (gap: 16 / 24 / 32 / 60 px sections).
- [ ] Background blur on TopNav after scroll past 8px.
- [ ] Submit Links modal slide-in (300ms cubic-bezier).

If a difference matters, file it as a UX-debt entry in `KNOWN-ISSUES.md` Section B before fixing — divergence from the prototype is itself a decision.

---

## Sign-off

When everything above is green, the application is ready for a stakeholder demo or a real-auth integration sprint. The list of production gaps in `KNOWN-ISSUES.md` Section A is the next backlog.
