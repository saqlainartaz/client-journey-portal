/* global React */
// Shared data + small components for the Inside Success client portal.
// Journey reflects the real InsideSuccess.tv flow (package purchase → episode launch).

// ─────────────────────────────  JOURNEY  ─────────────────────────────
// 7 steps from onboarding through ongoing support. No fixed timelines —
// the source notes explicitly say timelines are not provided. Sub-steps
// give clients a clear checklist of what's expected at each phase.

const JOURNEY = [
{
  id: 'onboarding',
  n: 1,
  short: 'Onboarding',
  full: 'Onboarding',
  blurb: 'Complete these before booking your studio session.',
  note: 'After your purchase, a welcome email lands in your inbox. You’ll work through the onboarding call, form, photo submission, and script call — these unlock your studio booking.',
  subSteps: [
  { id: 'welcome', label: 'Welcome email received' },
  { id: 'call', label: 'Onboarding call' },
  { id: 'form', label: 'Onboarding form' },
  { id: 'photos', label: 'Photo submission' },
  { id: 'script', label: 'Script call' }]

},
{
  id: 'booking',
  n: 2,
  short: 'Studio Booking',
  full: 'Booking Your Studio Session',
  blurb: 'Book your session and prep on a pre-shoot call.',
  note: 'Once onboarding is complete, you can book your studio session. After booking, we’ll schedule a pre-shoot call so you walk onto set knowing exactly what to expect.',
  subSteps: [
  { id: 'book', label: 'Studio session booked' },
  { id: 'preshoot', label: 'Pre-shoot prep call' }],

  covers: [
  'Arrival instructions',
  'Wardrobe guidance',
  'Talking points',
  'What to expect on shoot day']

},
{
  id: 'shoot',
  n: 3,
  short: 'Shoot Day',
  full: 'Shoot Day',
  blurb: 'Our team is with you on set, start to finish.',
  note: 'On filming day, our team is present and available throughout your shoot. You focus on the story — we handle the rest.'
},
{
  id: 'postshoot',
  n: 4,
  short: 'Post-Shoot',
  full: 'Post-Shoot',
  blurb: 'Photos, B-roll guidance, and next steps land in your inbox.',
  note: 'After filming, you’ll receive a post-shoot email with everything you need for the editing phase.',
  deliverables: [
  'Photos from shoot day',
  'B-roll instructions (if applicable)',
  'Next steps and what to expect']

},
{
  id: 'review',
  n: 5,
  short: 'Episode Review',
  full: 'Episode Review',
  blurb: 'You watch the cut, leave timestamped notes, we revise.',
  note: 'When your episode is ready, we send you a Frame.io link. Drop timestamped comments anywhere in the cut — our editor picks them up and works through every note.',
  tool: 'Frame.io'
},
{
  id: 'launch',
  n: 6,
  short: 'Approval & Launch',
  full: 'Approval and Launch',
  blurb: 'Sign the release, then your episode goes live.',
  note: 'Once you’re happy with the cut, we send an approval and release form. Sign and return it — and your episode moves to launch with your full delivery suite.',
  deliverables: [
  'Live episode',
  'Trailer',
  'Reels',
  'Social clips']

},
{
  id: 'support',
  n: 7,
  short: 'Ongoing Support',
  full: 'Ongoing Support',
  blurb: 'We stay with you after the episode launches.',
  note: 'After your episode launches, our team remains available to support you with any questions and remaining deliverables.'
}];


// ───────────────────────  Deliverables  ───────────────────────
// Inside Success TV deliverables split into the three phases from the
// deliverables guide. Each has a reviewAt/deliveredAt step index — used to
// derive a live status from whichever step the client is currently on.
//
// Step indices (0-based):  0 onboarding  1 booking  2 shoot  3 postshoot
//                          4 review      5 launch   6 support

const DELIVERABLES = [
// ── Design (created from your onboarding form) ──
{ id: 'poster', name: 'Poster', phase: 'Design', icon: 'image', reviewAt: 2, deliveredAt: 4,
  url: 'https://insidesuccess.tv/',
  desc: 'Your key visual.',
  note: 'Built from your onboarding form. Typically receives the most feedback — keep edit requests clear.' },
{ id: 'castpage', name: 'Cast Page', phase: 'Design', icon: 'page', reviewAt: 2, deliveredAt: 4,
  url: 'https://insidesuccess.tv/',
  desc: 'Your dedicated page on InsideSuccess.tv.',
  note: 'Built from your bio, photos, and brand details.' },
{ id: 'press', name: 'Press Release', phase: 'Design', icon: 'doc', reviewAt: 2, deliveredAt: 4,
  url: 'https://insidesuccess.com/',
  desc: 'Announcement-ready release.',
  note: 'Created from your onboarding form. Distributed at launch.' },
{ id: 'graphics', name: 'Supporting Graphics', phase: 'Design', icon: 'spark', reviewAt: 2, deliveredAt: 4,
  desc: 'Branded assets that travel with your show.',
  note: '' },

// ── Production ──
{ id: 'episode', name: 'Episode', phase: 'Production', icon: 'film', reviewAt: 4, deliveredAt: 5,
  url: 'https://app.frame.io/',
  desc: 'Your full episode — the headline deliverable.',
  note: 'Edits handled in Frame.io with timestamped comments.' },

// ── Post-launch (created from the final approved episode — no revisions) ──
{ id: 'trailer', name: 'Trailer', phase: 'Post-launch', icon: 'play', reviewAt: 5, deliveredAt: 6, noRevisions: true,
  url: 'https://insidesuccess.tv/',
  desc: 'A short trailer cut from your final episode.',
  note: 'Delivered as final — no revision rounds.' },
{ id: 'reels', name: 'Reels', phase: 'Post-launch', icon: 'mobile', reviewAt: 5, deliveredAt: 6, noRevisions: true,
  url: 'https://insidesuccess.tv/',
  desc: 'Vertical short-form clips.',
  note: 'Delivered as final — no revision rounds.' },
{ id: 'social', name: 'Social Clips', phase: 'Post-launch', icon: 'sparkle', reviewAt: 5, deliveredAt: 6, noRevisions: true,
  url: 'https://insidesuccess.tv/',
  desc: 'Highlight clips for your social channels.',
  note: 'Delivered as final — no revision rounds.' }];


const DELIVERABLE_PHASES = [
{ id: 'Design', title: 'Design assets', blurb: 'Created from your onboarding form. You review and approve before they go final.' },
{ id: 'Production', title: 'Production', blurb: 'Your episode — reviewed in Frame.io, approved with a signed release form.' },
{ id: 'Post-launch', title: 'Post-launch assets', blurb: 'Cut from your approved episode after launch. Delivered as final, no revisions.' }];


// Derive a live status (queued | in-review | delivered) for a deliverable
// based on the client's current step index in JOURNEY.
function deliverableStatus(d, currentStepIndex) {
  if (currentStepIndex >= d.deliveredAt) return 'delivered';
  if (currentStepIndex >= d.reviewAt) return 'in-review';
  return 'queued';
}

const CLIENT = {
  name: 'Marcus Chen',
  title: 'Founder & CEO, Atlas Ventures',
  initials: 'MC',
  show: 'The Architect',
  package: 'VIP', // VIP | Premium | Standard
  packageBlurb: 'Founder Series · Inside Success TV',
  totalSteps: JOURNEY.length
};

const SUPPORT = {
  email: 'support@insidesuccesstv.com',
  name: 'Inside Success Studios',
  hours: 'Available throughout your journey — and after launch.'
};

// ───────────────────────────  Documents  ────────────────────────────
// Updated to reflect the real things a client touches across the 7 steps.
// Type LINK rows open externally (Frame.io episode review, public cast page, etc).
const DOCUMENTS = [
{ id: 'd1', name: 'Welcome packet', type: 'PDF', size: '1.8 MB', updated: 'on signup', status: 'shared', pages: 12, stepId: 'onboarding' },
{ id: 'd2', name: 'Onboarding form', type: 'PDF', size: '120 KB', updated: 'this week', status: 'awaiting', pages: 6, stepId: 'onboarding' },
{ id: 'd3', name: 'Pre-shoot prep guide', type: 'PDF', size: '2.4 MB', updated: 'this week', status: 'review', pages: 9, stepId: 'booking' },
{ id: 'd4', name: 'Wardrobe & styling notes', type: 'PDF', size: '1.1 MB', updated: 'this week', status: 'shared', pages: 5, stepId: 'booking' },
{ id: 'd5', name: 'Talking points — working draft', type: 'DOCX', size: '180 KB', updated: 'this week', status: 'review', pages: 3, stepId: 'booking' },
{ id: 'd6', name: 'Photo submission — guidelines', type: 'PDF', size: '820 KB', updated: 'earlier', status: 'shared', pages: 4, stepId: 'onboarding' },
{ id: 'd7', name: 'Release & approval form', type: 'PDF', size: '240 KB', updated: 'on approval', status: 'queued', pages: 7, stepId: 'launch' },
// ── Links (open in a new tab) ──
{ id: 'l1', name: 'Episode review on Frame.io', type: 'LINK', size: 'External', updated: 'when episode is ready', status: 'review', stepId: 'review',
  url: 'https://app.frame.io/',
  desc: 'Drop timestamped comments anywhere in the cut.' },
{ id: 'l2', name: 'Your Cast Page (preview)', type: 'LINK', size: 'External', updated: 'pending approval', status: 'review', stepId: 'launch',
  url: 'https://insidesuccess.tv/',
  desc: 'Your dedicated page on InsideSuccess.tv.' },
{ id: 'l3', name: 'Live episode page', type: 'LINK', size: 'External', updated: 'on launch', status: 'queued', stepId: 'launch',
  url: 'https://insidesuccess.tv/',
  desc: 'Where your episode goes live for the world.' },
{ id: 'l4', name: 'Press release — public URL', type: 'LINK', size: 'External', updated: 'at launch', status: 'queued', stepId: 'launch',
  url: 'https://insidesuccess.com/',
  desc: 'Distributed through publicity at launch.' },
{ id: 'l5', name: 'Client journey guide', type: 'LINK', size: 'External', updated: 'evergreen', status: 'shared', stepId: 'onboarding',
  url: 'https://insidesuccess.tv/',
  desc: 'The full how-it-works guide for your show.' }];


// ───── Small primitives ─────

function Avatar({ initials, size = 32, tone = 'red' }) {
  const bg = tone === 'red' ? 'linear-gradient(135deg,#ff2d2d,#8b0509)' : 'linear-gradient(135deg,#3a3a42,#18181b)';
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', background: bg, color: '#fff',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: size * 0.38, letterSpacing: 0.5,
      boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)'
    }} data-comment-anchor="d2fbb45b9c-div-209-5">{initials}</div>);

}

function StatusDot({ status, size = 8 }) {
  const color = status === 'done' ? 'var(--green)' : status === 'active' ? 'var(--red-0)' : 'var(--mute-1)';
  const glow = status === 'active' ? '0 0 12px var(--red-glow)' : 'none';
  return <span style={{ display: 'inline-block', width: size, height: size, borderRadius: '50%', background: color, boxShadow: glow }} />;
}

function Pill({ children, tone = 'neutral', style = {} }) {
  const tones = {
    red: { bg: 'rgba(229,9,20,0.14)', fg: '#ff5a5a', bd: 'rgba(229,9,20,0.35)' },
    green: { bg: 'rgba(74,222,128,0.10)', fg: '#5fe39a', bd: 'rgba(74,222,128,0.28)' },
    amber: { bg: 'rgba(228,169,60,0.10)', fg: '#f0bf5a', bd: 'rgba(228,169,60,0.28)' },
    neutral: { bg: 'rgba(255,255,255,0.06)', fg: '#d4d4d8', bd: 'rgba(255,255,255,0.12)' },
    paper: { bg: '#f5f1ea', fg: '#0a0a0b', bd: '#f5f1ea' }
  }[tone] || {};
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '4px 10px', borderRadius: 999, fontFamily: 'var(--font-sans)',
      fontSize: 11, fontWeight: 600, letterSpacing: 0.8, textTransform: 'uppercase',
      background: tones.bg, color: tones.fg, border: `1px solid ${tones.bd}`,
      ...style
    }}>{children}</span>);

}

function ISLogo({ height = 20, color = '#fff' }) {
  // Reproduction of the INSIDE SUCCESS wordmark with the filmstrip middle
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, height, color, fontFamily: 'var(--font-display)', letterSpacing: 0.5, lineHeight: 1 }}>
      <span style={{ fontSize: height * 0.95, fontWeight: 400 }}>INS</span>
      <span aria-hidden style={{
        display: 'inline-block', width: height * 0.75, height: height * 0.85, background: color,
        position: 'relative', borderRadius: 1
      }}>
        <span style={{ position: 'absolute', inset: '14% 18%', background: 'var(--ink-0)', borderRadius: 1 }} />
        <span style={{ position: 'absolute', left: '10%', right: '10%', top: '8%', height: '8%', background: color, opacity: 0.7 }} />
        <span style={{ position: 'absolute', left: '10%', right: '10%', bottom: '8%', height: '8%', background: color, opacity: 0.7 }} />
      </span>
      <span style={{ fontSize: height * 0.95, fontWeight: 400 }}>DE</span>
      <span style={{ fontSize: height * 0.95, fontWeight: 400, marginLeft: height * 0.35 }}>SUCCESS</span>
    </div>);

}

// Simple icon set (line, currentColor) — keeps things crisp without an asset pipeline
function Icon({ name, size = 16, stroke = 1.6 }) {
  const c = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    play: <polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none" />,
    bell: <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8" /><path d="M10 21a2 2 0 0 0 4 0" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
    doc: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M8 13h8M8 17h6" /></>,
    chat: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z" />,
    check: <polyline points="4 12 10 18 20 6" />,
    arrow: <><path d="M5 12h14" /><path d="m13 5 7 7-7 7" /></>,
    chevron: <polyline points="9 6 15 12 9 18" />,
    home: <><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></>,
    film: <><rect x="3" y="4" width="18" height="16" rx="1" /><path d="M3 8h18M3 12h18M3 16h18M7 4v16M17 4v16" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    dot: <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />,
    download: <><path d="M12 4v12" /><polyline points="6 12 12 18 18 12" /><path d="M4 20h16" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    mic: <><rect x="9" y="3" width="6" height="12" rx="3" /><path d="M5 11a7 7 0 0 0 14 0" /><path d="M12 18v3" /></>,
    edit: <><path d="M4 20h4l10-10-4-4L4 16z" /></>,
    eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
    spark: <><path d="M12 3v6M12 15v6M3 12h6M15 12h6M6 6l4 4M14 14l4 4M6 18l4-4M14 10l4-4" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    mobile: <><rect x="7" y="3" width="10" height="18" rx="2" /><path d="M11 18h2" /></>,
    image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="m3 18 6-6 5 5 3-3 4 4" /></>,
    page: <><path d="M6 2h9l5 5v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z" /><path d="M15 2v5h5M8 12h8M8 16h6" /></>,
    sparkle: <><path d="M12 3v18M3 12h18" /></>,
    link: <><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" /><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" /></>,
    book: <><path d="M4 4h7a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H4z" /><path d="M20 4h-7a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h8z" /></>,
    upload: <><path d="M12 16V4" /><polyline points="6 10 12 4 18 10" /><path d="M4 20h16" /></>,
    external: <><path d="M14 3h7v7" /><path d="M10 14 21 3" /><path d="M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    help: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2-2.5 4" /><circle cx="12" cy="17" r="0.5" fill="currentColor" stroke="none" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9A1.7 1.7 0 0 0 10 4.6V4a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V10a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" /></>
  };
  return <svg {...c}>{paths[name]}</svg>;
}

Object.assign(window, {
  JOURNEY, DELIVERABLES, DELIVERABLE_PHASES, deliverableStatus, CLIENT, SUPPORT, DOCUMENTS,
  Avatar, StatusDot, Pill, ISLogo, Icon
});