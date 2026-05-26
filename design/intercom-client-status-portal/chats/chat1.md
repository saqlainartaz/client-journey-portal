# Company Brand Analysis

_Started 2026-05-25 20:32 UTC_

---

## User

insidesuccesstv.com 
insidesuccess.com
mawercapital.com


these are our companies. 

get the design style

## Assistant

_[tool: list_files]_

_[tool: web_search]_

_[tool: web_search]_

_[tool: web_search]_

_[tool: list_files]_

_[tool: web_fetch]_

_[tool: web_fetch]_

_[tool: web_fetch]_

_[tool: questions_v2]_

I pulled the visual DNA from your sites. Here's what I'm seeing across the three brands:

**Mawer Capital** — Bold black + signature **red (#E50914-ish)**, all-caps headlines, "Living the Red Life," premium/aggressive entrepreneurial energy.

**Inside Success TV** — Cinematic dark theme, red accents, Telly Awards-winning premium TV studio aesthetic, big editorial typography with italic emphasis ("THE *WORLD'S LEADING STUDIO*").

**Inside Success** — Same family: dark/black, red signature, glossy media-brand presentation.

The unifying DNA: **black + red, all-caps editorial type, premium/cinematic, celebrity-grade polish.**

Before I build the Intercom Client Status Portal, a few quick questions:

## User

Questions answered:
- portal_purpose: This is for client journy, it will show things like a step by step in process. Acceptance, onboarding, contract, script call, press realease, cast landing page, thumbnail/poster design status, episode status and etc. Client can login use their email to get data
- intercom_role: no relation to this project
- brand_lean: Inside Success TV (cinematic, premium TV studio feel)
- modules: TV show casting & production timeline (for ISTV clients), Service / project status (progress bars, milestones), Documents & contracts, Calendar / upcoming sessions & events
- primary_screen: Dashboard / overview
- variations: 2-3 variations to compare (different visual treatments)
- device: Both — responsive web
- tone: Premium luxury (think Netflix / Apple TV+ — moody, cinematic, big imagery)
- logo_files: uploads/logo_files-1779741612303.jpeg

## Assistant

_[tool: view_image]_

_[tool: update_todos]_

Strong direction. Let me build it. I'll create 3 cinematic variations of the Client Journey Dashboard side-by-side on a canvas.

_[tool: copy_files]_

_[tool: copy_starter_component]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

Now shared data + components, then the three variations.

_[tool: write_file]_

Now the three variation dashboards. Starting with the Netflix-style Marquee.

_[tool: write_file]_

_[tool: write_file]_

_[tool: update_todos]_

_[tool: done]_

_[tool: fork_verifier_agent]_

Live in the canvas — three cinematic directions for **The Architect** client journey:

1. **Marquee** — Netflix-style hero with the poster, a 9-card horizontal "season" of milestones, "Up Next This Week", and a documents/feed split.
2. **Editorial** — Apple TV+ refined feel: italic serif accents, vertical storyline with dated chapters, dot-connector timeline, paper-tone CTAs.
3. **Control Room** — Production-ops console: sidebar nav, live metrics with sparklines, kanban swim lanes (Pre-Production / Publicity & Web / Production & Release), and a live studio feed.

All three share the same data model (9 journey steps, 4 sessions, 5 documents, producer Vanessa Reyes) so you can compare treatments fairly. Click any artboard to focus it fullscreen.

Tell me which direction to push further — I can mix moves across them (e.g. Marquee hero + Editorial storyline + Control Room metrics), add the login screen, or build out a sub-screen like Documents or a single milestone detail.

## User

too heavy, make a little less. Also Too complicated for clients

## Assistant

_[tool: update_todos]_

Hearing you — clients need clarity, not a production console. Let me strip these back to "where am I / what's next / who do I talk to."

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

Now shrink the artboards and update labels.

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: update_todos]_

_[tool: done]_

_[tool: snip]_

_[tool: fork_verifier_agent]_

Lighter and much simpler. Each board now answers just three questions a client cares about:

1. **Spotlight** — Warm paper / light mode. Big editorial cover ("The Architect"), one "you're here" card with a single CTA, a clean horizontal stepper of all 9 milestones, three sessions + producer.
2. **Stage** — Calm dark, one focused "you're here" card (current step + progress + premiere date), simple vertical milestone list, next session and producer on the side.
3. **Premiere** — A single centered screen. Circular progress dial that doubles as the journey map (tick marks light up as steps complete), three upcoming sessions, producer. Almost nothing else.

Tell me which one you want me to push forward and I'll build the rest of the portal around it (login, individual milestone detail page, documents, sessions).

## User

second one is good, lets work on it

## Assistant

_[tool: read_file]_

_[tool: update_todos]_

Going to build out the full Stage portal — login, dashboard, milestone detail, documents, schedule, and a message thread — all interactive and responsive.

_[tool: copy_starter_component]_

_[tool: write_file]_

_[tool: write_file]_

## User

sorry i choose this one: 01 · Spotlight — light, editorial paper

but make iut darj mode

## Assistant

_[tool: read_file]_

_[tool: delete_file]_

Got it — Spotlight, in dark mode, and built out into the full interactive portal. Let me clear the old variations and build the live app.

_[tool: str_replace_edit]_

_[tool: grep]_

_[tool: read_file]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: show_html]_

_[tool: update_todos]_

_[tool: done]_

_[tool: grep]_

_[tool: read_file]_

_[tool: str_replace_edit]_

_[tool: grep]_

_[tool: done]_

_[tool: snip]_

_[tool: fork_verifier_agent]_

Spotlight, dark — and now a working portal. Here's what's live:

**Login** — Cinematic split: editorial marquee on the left, glassmorphic sign-in card on the right with email → 6-digit code flow. "Use sample account" gets you straight in.

**Dashboard** — Editorial cover for *The Architect*, glowing red "You're here · Step 5 of 9" card with the right CTA, inverted cream "Your journey" card on the right (52%, 81 days to premiere), full horizontal 9-step stepper (click any dot to jump to that milestone), 3 upcoming sessions, producer card.

**Milestone detail** — Click any step or "Open milestone". Full Press Release page: status, owner/lead/due/progress, two-page document preview with an inline sticky comment, related files, activity timeline, lead person, where this fits in the journey, and the next milestone.

**Documents** — "Needs your attention" callout for the press release draft + W-9, then filterable list (All / Needs review / Needs signature / Signed / Reference) with search.

**Schedule** — Upcoming/Past toggle, full session list with dates and add-to-calendar, mini June calendar with events dotted, "reschedule with Vanessa" CTA. Premiere night is a headline event.

**Messages drawer** — Slide-out from anywhere via the chat icon in the nav. Real producer thread with Vanessa, working composer (try sending — she replies). 

**Tweaks** — Accent color, current step (move yourself through the journey to see how everything reacts), and a logged-in toggle to revisit the login screen.

Mobile bottom nav and responsive layouts kick in below 820px. Tell me what to push next — I can build out the show/episodes page, an episode detail, the press release inline reader, or polish a specific screen.

## User

Verifier agent check completed

## User

Remove the lead on this step and your producer always reacahable to support @ insiudsuccsstv.cvom

email support always reacahveble

remove the next on ytour calender wording and change to next steps or somethign 

change session this month to activies ahead or something

remove dates from the steps for now

Change the sessions concept it doestnr wrok like that:


HERE IS THE CLIENT JOURNEYT:

After your episode launches, our team remains available to support you with any questions and remaining deliverables.

## User

Remove the lead on this step and your producer always reacahable to support @ insiudsuccsstv.cvom

email support always reacahveble

remove the next on ytour calender wording and change to next steps or somethign 

change session this month to activies ahead or something

remove dates from the steps for now

Change the sessions concept it doestnr wrok like that:


HERE IS THE CLIENT JOURNEYT:

After your episode launches, our team remains available to support you with any questions and remaining deliverables.

## Assistant

_[tool: update_todos]_

On it. Let me make all these changes.

_[tool: read_file]_

Got it. Complete rework with the real 7-step journey, deliverables, and email support — no more producer/sessions concept.

_[tool: read_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: read_file]_

_[tool: str_replace_edit]_

_[tool: write_file]_

_[tool: delete_file]_

_[tool: grep]_

_[tool: grep]_

_[tool: str_replace_edit]_

_[tool: grep]_

_[tool: str_replace_edit]_

_[tool: done]_

_[tool: update_todos]_

_[tool: snip]_

_[tool: fork_verifier_agent]_

Reworked around the real 7-step InsideSuccess.tv journey:

**Journey** — Onboarding → Studio Booking → Shoot Day → Post-Shoot → Episode Review → Approval & Launch → Ongoing Support. No dates anywhere (matches your source — timelines aren't published).

**Dashboard**
- "You're here" card now includes the step's checklist (e.g. for Booking: book session + pre-shoot call), with sub-steps shown inline
- Stepper labels only, no dates
- New **"Activities ahead"** section showing the next 2-3 upcoming journey steps as clickable preview cards
- New **"Your deliverables"** strip — Poster, Cast Page, Bio, Press Release, Social Assets, Episode, Trailer, Reels
- New **"We're with you at every stage"** + Email support card replaces the producer panel

**Milestone detail** — Adapts per step:
- **Onboarding**: checklist of 5 sub-items (welcome email + 4 required tasks) with done/up-next/pending states
- **Booking**: checklist + "On your pre-shoot call we'll cover" (arrival / wardrobe / talking points / what to expect)
- **Post-Shoot & Launch**: deliverables card listing exactly what you receive
- **Shoot Day & Review**: prose "what to expect" card
- Right rail: step-in-journey position, next step preview, compact Email support card

**Activities page** (was Sessions) — Vertical timeline of all 7 steps with the source notes, tagged with their checklists/covers/deliverables, plus a "required before filming" callout.

**Email support** — `support@insidesuccesstv.com` everywhere a producer/lead used to be. Top-nav button, mailto on every CTA, dedicated card on dashboard/milestone/activities.

**Messages drawer & schedule page removed.** Use the tweak "Current step" to jump between journey stages and see how each one renders. Tell me what to refine.

## User

these are the client deliverables just to double check:

ALSO CREATE DELIVERABLE WHERE THE ONE COMPLETED WILL BE ADDED - if not done already

## Assistant

_[tool: update_todos]_

Got it — updating deliverables to the real 3-phase structure and adding a "completed" section.

_[tool: str_replace_edit]_

_[tool: grep]_

_[tool: read_file]_

_[tool: str_replace_edit]_

_[tool: run_script]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: done]_

_[tool: update_todos]_

_[tool: snip]_

_[tool: fork_verifier_agent]_

Deliverables now match the real 3-phase guide. Here's what's live:

**8 deliverables, grouped by phase:**
- **Design** — Poster · Cast Page · Press Release · Supporting Graphics (built from your onboarding form)
- **Production** — Episode (edits via Frame.io with timestamped comments)
- **Post-launch** — Trailer · Reels · Social Clips (final, no revisions — each card calls that out)

**Live status tied to the journey step:**
Each deliverable computes its own status from where the client currently is. At the default "Episode Review" step:
- 4 Design assets show as **Delivered**
- Episode shows as **In review**
- Trailer/Reels/Social show as **Coming up**

**New "Completed deliverables" section** — when anything is delivered, a green-accented strip appears at the top of the Deliverables section listing exactly what's been completed (with the phase tag). It's empty at the start of the journey and fills up as the client progresses. Move the **Current step** tweak to watch it populate.

**Progress strip** — Top-right of the deliverables section: `4/8 delivered` + a two-tone bar (green = delivered, red = in review).

**Journey copy updated** to match the guide:
- Episode Review: now mentions Frame.io and timestamped comments
- Approval & Launch: mentions the approval + release form signing
- Launch deliverables: "Social clips" (not "Social assets") to match guide

Try the **Current step** tweak through onboarding → support to see deliverables transition from queued → in review → delivered.

## User

in documents tab also add the link doc 


and take the deliverables and make a new page

and everyone clickable hyperlink

## Assistant

_[tool: update_todos]_

Got it — adding a Deliverables page, link-type documents, and making cards properly clickable.

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: write_file]_

_[tool: str_replace_edit]_

_[tool: grep]_

_[tool: read_file]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: done]_

_[tool: update_todos]_

_[tool: snip]_

_[tool: fork_verifier_agent]_

Done — three updates:

**New Deliverables page** (Deliverables in the nav). The full grouped-by-phase view moved here:
- Header progress: `X delivered · X in review · X coming` with a two-tone bar
- **Completed** strip at the top (green-accented) listing every delivered item — each is a clickable hyperlink that opens in a new tab
- Three phase sections (Design / Production / Post-launch) with row-style cards
- Delivered + In-review rows are full hyperlinks (the whole row is clickable, with a hover slide); queued rows are dimmed and inert
- Sidebar with "Worth knowing" tips (Frame.io for episode edits, post-launch is final) + Email support

**Dashboard summary card** — the dashboard now has a single big clickable card linking to Deliverables ("4 delivered · 1 in review · 3 coming up · See all deliverables →") plus a 4-item completed preview strip below, each item linking to its URL.

**Documents tab gets links** — 5 new `LINK` documents added:
- Episode review on Frame.io
- Your Cast Page (preview)
- Live episode page
- Press release public URL
- Client journey guide

Links have their own row visual (green arrow icon, "Link" type label, "Opens in a new tab" subtitle, ↗ marker on the title) and a new **Links** category filter. Every link and file row is now an actual `<a>` or full-row click target — no more decorative-only rows. Hover state and `cursor:pointer` everywhere.

Tell me what to refine.

## User

Verifier agent check completed

## User

The overview should have the name of the show the program they purchses eg vip or standard etc Instead of this

## User

The overview should have the name of the show the program they purchses eg vip or standard etc Instead of this

## Assistant

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: done]_

Done — the overview hero now shows:

**THE ARCHITECT** (show name, big display)
**[VIP PACKAGE]** (gradient red pill) · *Founder Series · Inside Success TV* (italic sub-line)

The fictional "rebuilt a $400M empire" tagline is gone — replaced with practical package + program info.

A new **Package tier** radio in Tweaks lets you toggle between **Standard / Premium / VIP** to preview each tier.

Tell me if you want the package pill positioned differently, or if there are more tiers / specific package descriptions to add.

## User

work on hte comments

## Assistant

_[tool: snip]_

_[tool: grep]_

_[tool: read_file]_

_[tool: list_files]_

_[tool: eval_js_user_view]_

I can see two comment anchors are pinned in the top nav (one on the header, one on the **MC avatar/user chip**) — but the comment text itself doesn't surface in my view of the conversation. Could you paste what the comments say? Or rephrase the change you want to those elements — I'll get on it right away.

## User

Okay, I want you to redesign the liver page. I hate it as for the notification one, remove it near the email support, add another button that does submit links and then also design how-to page where there will be things like onboarding onboarding. Stuff I will let send you stuff, I just create the page for now.

## Assistant

_[tool: snip]_

_[tool: update_todos]_

On it. Removing bell, adding Submit Links button, How-to page stub, and redesigning Deliverables from scratch with a much more visual treatment.

_[tool: str_replace_edit]_

_[tool: grep]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

Now the big redesign — Deliverables as a visual gallery with mock previews.

_[tool: read_file]_

_[tool: str_replace_edit]_

_[tool: done]_

_[tool: update_todos]_

_[tool: fork_verifier_agent]_

All four changes are live:

**Top nav** — bell is gone. **Submit links** button (red, filled) sits next to Email support.

**Submit Links modal** — slides in from the right. Pick a type (Photo gallery / Social handle / Visual reference / B-roll / Website / Other), paste a URL, optional note. "Add another link" stacks pending submissions in the panel. "Send to our team" shows a green confirmation screen. The user will only ever send links — no file uploads.

**How-to page** — new **How-to** tab in the nav. 
- Category strip across the top
- Featured "Start here" card with a faux book mockup (rotated cream paper with the guide title)
- 9 expandable guide rows: Onboarding, Studio Booking, Pre-shoot Prep, On Shoot Day, Reviewing Your Episode (Frame.io), Reviewing Design Assets, Approval & Release, Launch Day, Ongoing Support
- Each guide expands to show its sub-topics in numbered chips + a "Full article coming soon — email support meanwhile" placeholder card
- Sidebar with FAQ teaser (6 questions from the source) + Email support

**Deliverables — full redesign:**
- Editorial hero ("Everything we're making for you. Eight assets across three phases.") with the package pill and a richer 3-stat progress block
- **The episode card** — huge 2-up centerpiece. Left side is a cinematic poster-style visual (red glow, skyline silhouette, big play badge, episode title overlay). Right side has the headline status + Frame.io CTA when in review (or "Watch episode" when delivered, or "Available after design approval" when queued)
- **Design assets row** — 4 cards each with a hand-drawn mock preview:
  - **Poster** — black-red poster art with "THE ARCHITECT" title and red glow
  - **Cast Page** — webpage mock with browser chrome and tile grid
  - **Press Release** — cream paper mockup with "FOR IMMEDIATE RELEASE" and body lines
  - **Supporting Graphics** — 2x2 brand swatch grid
- **Post-launch row** — 3 cards:
  - **Trailer** — 16:9 video frame with play button + progress bar
  - **Reels** — vertical phone mockup with status bar and social icons
  - **Social Clips** — 3-square grid showing different crops
- Each card has a status pill overlay (Delivered / In review / Coming up). Delivered + in-review cards are full hyperlinks with hover lift; queued ones are dimmed with a darken overlay
- "Worth knowing" tips + Email support at the bottom

Tweaks panel still has accent / current step / package tier / logged-in. Move "Current step" through the 7 steps to see deliverable statuses change.

## User

Verifier agent check completed

## Assistant

_[tool: snip]_

_[tool: grep]_

_[tool: grep]_

_[tool: run_script]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: done]_

_[tool: fork_verifier_agent]_

Both fixes in:

1. **Literal `\u2019` purged** — bulk-replaced across all 6 affected files (deliverables hero, how-to expanded placeholders, dashboard support footer, milestone "what to expect" prose, FAQ kicker, support card title). They now render with real curly apostrophes.

2. **Top nav at 820-1100px** — added `whiteSpace: nowrap` to all desktop nav links so "How-to" stays single-line, and added an intermediate `max-width: 1024px` media query that hides the entire user chip (avatar + name) so nothing overflows past the right edge before the mobile bottom-nav kicks in at 820px.

Verifier rechecking. Tell me what's next.

## User

Verifier agent check completed

## Assistant

_[tool: snip]_

Clean — both fixes confirmed. What's next?

## User

reiterate on all things, fix desing issues and inconsistencies, find missing points and do a deep reveiw and fix

## Assistant

_[tool: read_file]_

_[tool: grep]_

_[tool: grep]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: grep]_

_[tool: read_file]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: done]_

_[tool: fork_verifier_agent]_

Deep review pass done. Key polishes shipped:

**Documents** — `ActionDocCard` now handles LINK rows (no "undefined pages", clickable to URL in new tab, "Open" CTA + arrow instead of "Review"). DocRow subtitle gracefully skips the pages line when missing.

**Activities** — Dropped the redundant "Required before filming" callout (it's already in the Onboarding step's checklist). Replaced with a calmer "No fixed timelines" note explaining why dates aren't published.

**How-to** — Removed the decorative category strip. Featured guide is now context-aware: "For where you are now" pulls the guide matching your current journey step (Onboarding → Onboarding guide, Episode Review → Frame.io guide, etc.). Matching row in the list gets a red "For you now" badge.

**Deliverables** — Queued cards now have a much stronger visual: heavier dim + blur and a centered "Coming up" pill so it's clearly not-yet-available.

**Dashboard** — `YouAreHereCard` checklist now matches the milestone view's logic (first half done with strikethrough, middle item active with red ring + dot, rest pending). No more "only first item checked" mismatch.

**Milestone detail** — `ExpectationsCard` now covers shoot, review *and* support steps. Previously the support step rendered an empty `<p>`.

**Copy cleanup** — All literal `\u2019` escapes already purged; verified email-support card kickers vary intentionally per context.

The verifier is running a deep sweep across all 5 pages + modal + milestone detail toggling through all 7 journey steps. I'll act on whatever it surfaces.

## User

Verifier agent check completed

## Assistant

_[tool: snip]_

_[tool: grep]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: grep]_

_[tool: str_replace_edit]_

_[tool: grep]_

_[tool: str_replace_edit]_

_[tool: grep]_

_[tool: str_replace_edit]_

_[tool: done]_

_[tool: fork_verifier_agent]_

Deep review done. Key fixes shipped from the verifier's findings:

**Headline descender clearance** — Every display-font headline that risks wrapping into its italic paragraph below got `line-height ≥ 1`, a bumped `margin-bottom`, and `paddingBottom: 4`. Applied across `PageHeader`, dashboard hero, deliverables hero, episode card title, milestone hero, and how-to featured title. Anton descenders no longer clip into the next line.

**Cramped milestone sidebar at 821-1024px** — bumped `.resp-stack` to stack at `1024px` (was `820px`). So milestone detail, deliverables footer, activities footer, and dashboard summary all go single-column earlier. The user chip in the top nav also gets hidden at 1024px to avoid overflow.

**Email anchor break-all removed** — both EmailSupportCard variants now use `whiteSpace: nowrap; overflow: hidden; text-overflow: ellipsis` so `support@insidesuccesstv.com` truncates instead of wrapping mid-word in tight columns.

Plus the earlier polish in this pass: LINK rows on Documents are properly clickable as anchors, How-to featured guide is now context-aware to the current journey step (with a "For you now" badge on the matching row), Deliverables queued state has a heavier dim + centered "Coming up" pill, Dashboard's "Your checklist" matches the milestone view's first-half-done logic, ExpectationsCard handles support step prose.

Verifier rechecking at 900px. Next thing on your list — what should we tackle?

## User

Verifier agent check completed

## Assistant

_[tool: snip]_

Clean. What's next?

## User

is the login page also ready?
also the profile icon on the nav bar should have a drop down when clicked having logout

## Assistant

_[tool: str_replace_edit]_

Login is ready — magic-link flow (email → 6-digit code → in), "Use sample account" shortcut, Google option, cinematic split layout. Functional and polished.

Adding the profile dropdown now.

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: done]_

Done. Login is fully ready (magic-link with 6-digit code, "Use sample account" shortcut, Google option, cinematic split).

**Profile dropdown** now lives on the avatar in the nav:
- Click the avatar → menu opens (closes on outside click or `Esc`)
- Header shows "Signed in as **Marcus Chen** · Atlas Ventures · VIP package"
- **Your profile** and **Account settings** rows are placeholders marked "Soon"
- **Help & guides** jumps to the How-to page
- **Sign out** (red) drops you back to the login screen

At narrow widths (<1024px) the user chip is hidden — the avatar-only stays via the mobile bottom nav.

## User

remove the continue with google

## Assistant

_[tool: snip]_

_[tool: grep]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: done]_

_[tool: snip]_

Google sign-in button + divider gone, unused `GoogleG` SVG component removed. Login is now email-only.

