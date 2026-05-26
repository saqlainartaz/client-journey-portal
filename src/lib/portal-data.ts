import { MILESTONE_IDS, type MilestoneId } from './mock-data';

export type JourneyStep = {
  id: MilestoneId;
  n: number;
  short: string;
  full: string;
  blurb: string;
  note: string;
  subSteps?: { id: string; label: string }[];
  covers?: string[];
  deliverables?: string[];
  tool?: string;
};

export const JOURNEY: readonly JourneyStep[] = [
  {
    id: 'onboarding',
    n: 1,
    short: 'Onboarding',
    full: 'Onboarding',
    blurb: 'Complete these before booking your studio session.',
    note: "After your purchase, a welcome email lands in your inbox. You’ll work through the onboarding call, form, photo submission, and script call — these unlock your studio booking.",
    subSteps: [
      { id: 'welcome', label: 'Welcome email received' },
      { id: 'call', label: 'Onboarding call' },
      { id: 'form', label: 'Onboarding form' },
      { id: 'photos', label: 'Photo submission' },
      { id: 'script', label: 'Script call' },
    ],
  },
  {
    id: 'booking',
    n: 2,
    short: 'Studio Booking',
    full: 'Booking Your Studio Session',
    blurb: 'Book your session and prep on a pre-shoot call.',
    note: "Once onboarding is complete, you can book your studio session. After booking, we’ll schedule a pre-shoot call so you walk onto set knowing exactly what to expect.",
    subSteps: [
      { id: 'book', label: 'Studio session booked' },
      { id: 'preshoot', label: 'Pre-shoot prep call' },
    ],
    covers: [
      'Arrival instructions',
      'Wardrobe guidance',
      'Talking points',
      'What to expect on shoot day',
    ],
  },
  {
    id: 'shoot',
    n: 3,
    short: 'Shoot Day',
    full: 'Shoot Day',
    blurb: 'Our team is with you on set, start to finish.',
    note: 'On filming day, our team is present and available throughout your shoot. You focus on the story — we handle the rest.',
  },
  {
    id: 'postshoot',
    n: 4,
    short: 'Post-Shoot',
    full: 'Post-Shoot',
    blurb: 'Photos, B-roll guidance, and next steps land in your inbox.',
    note: "After filming, you’ll receive a post-shoot email with everything you need for the editing phase.",
    deliverables: [
      'Photos from shoot day',
      'B-roll instructions (if applicable)',
      'Next steps and what to expect',
    ],
  },
  {
    id: 'review',
    n: 5,
    short: 'Episode Review',
    full: 'Episode Review',
    blurb: 'You watch the cut, leave timestamped notes, we revise.',
    note: 'When your episode is ready, we send you a Frame.io link. Drop timestamped comments anywhere in the cut — our editor picks them up and works through every note.',
    tool: 'Frame.io',
  },
  {
    id: 'launch',
    n: 6,
    short: 'Approval & Launch',
    full: 'Approval and Launch',
    blurb: 'Sign the release, then your episode goes live.',
    note: "Once you’re happy with the cut, we send an approval and release form. Sign and return it — and your episode moves to launch with your full delivery suite.",
    deliverables: ['Live episode', 'Trailer', 'Reels', 'Social clips'],
  },
  {
    id: 'support',
    n: 7,
    short: 'Ongoing Support',
    full: 'Ongoing Support',
    blurb: 'We stay with you after the episode launches.',
    note: 'After your episode launches, our team remains available to support you with any questions and remaining deliverables.',
  },
];

// Sanity: tuple order matches MILESTONE_IDS so currentStepId indexing is consistent.
// (No runtime check; kept inline as a maintenance note.)
void MILESTONE_IDS;

export type PackageTier = 'Standard' | 'Premium' | 'VIP';

export type ClientProfile = {
  name: string;
  title: string;
  initials: string;
  show: string;
  company: string;
  package: PackageTier;
  packageBlurb: string;
  totalSteps: number;
};

export const CLIENT: ClientProfile = {
  name: 'Marcus Chen',
  title: 'Founder & CEO, Atlas Ventures',
  initials: 'MC',
  show: 'The Architect',
  company: 'Atlas Ventures',
  package: 'VIP',
  packageBlurb: 'Founder Series · Inside Success TV',
  totalSteps: JOURNEY.length,
};

export const SUPPORT = {
  email: 'support@insidesuccesstv.com',
  name: 'Inside Success Studios',
  hours: 'Available throughout your journey — and after launch.',
};

export type DeliverablePhase = 'Design' | 'Production' | 'Post-launch';

export type Deliverable = {
  id: string;
  name: string;
  phase: DeliverablePhase;
  icon: string;
  reviewAt: number;
  deliveredAt: number;
  url?: string;
  desc: string;
  note?: string;
  noRevisions?: boolean;
};

export const DELIVERABLES: readonly Deliverable[] = [
  { id: 'poster', name: 'Poster', phase: 'Design', icon: 'image', reviewAt: 2, deliveredAt: 4,
    url: 'https://insidesuccess.tv/', desc: 'Your key visual.',
    note: 'Built from your onboarding form. Typically receives the most feedback — keep edit requests clear.' },
  { id: 'castpage', name: 'Cast Page', phase: 'Design', icon: 'page', reviewAt: 2, deliveredAt: 4,
    url: 'https://insidesuccess.tv/', desc: 'Your dedicated page on InsideSuccess.tv.',
    note: 'Built from your bio, photos, and brand details.' },
  { id: 'press', name: 'Press Release', phase: 'Design', icon: 'doc', reviewAt: 2, deliveredAt: 4,
    url: 'https://insidesuccess.com/', desc: 'Announcement-ready release.',
    note: 'Created from your onboarding form. Distributed at launch.' },
  { id: 'graphics', name: 'Supporting Graphics', phase: 'Design', icon: 'spark', reviewAt: 2, deliveredAt: 4,
    desc: 'Branded assets that travel with your show.' },
  { id: 'episode', name: 'Episode', phase: 'Production', icon: 'film', reviewAt: 4, deliveredAt: 5,
    url: 'https://app.frame.io/', desc: 'Your full episode — the headline deliverable.',
    note: 'Edits handled in Frame.io with timestamped comments.' },
  { id: 'trailer', name: 'Trailer', phase: 'Post-launch', icon: 'play', reviewAt: 5, deliveredAt: 6, noRevisions: true,
    url: 'https://insidesuccess.tv/', desc: 'A short trailer cut from your final episode.',
    note: 'Delivered as final — no revision rounds.' },
  { id: 'reels', name: 'Reels', phase: 'Post-launch', icon: 'mobile', reviewAt: 5, deliveredAt: 6, noRevisions: true,
    url: 'https://insidesuccess.tv/', desc: 'Vertical short-form clips.',
    note: 'Delivered as final — no revision rounds.' },
  { id: 'social', name: 'Social Clips', phase: 'Post-launch', icon: 'sparkle', reviewAt: 5, deliveredAt: 6, noRevisions: true,
    url: 'https://insidesuccess.tv/', desc: 'Highlight clips for your social channels.',
    note: 'Delivered as final — no revision rounds.' },
];

export type DeliverableStatus = 'queued' | 'in-review' | 'delivered';

export function deliverableStatus(d: Deliverable, currentStepIndex: number): DeliverableStatus {
  if (currentStepIndex >= d.deliveredAt) return 'delivered';
  if (currentStepIndex >= d.reviewAt) return 'in-review';
  return 'queued';
}

export type DocType = 'PDF' | 'DOCX' | 'LINK';
export type DocStatus = 'shared' | 'awaiting' | 'review' | 'queued' | 'signed';

export type DocumentEntry = {
  id: string;
  name: string;
  type: DocType;
  size: string;
  updated: string;
  status: DocStatus;
  stepId: MilestoneId;
  pages?: number;
  url?: string;
  desc?: string;
};

export const DOCUMENTS: readonly DocumentEntry[] = [
  { id: 'd1', name: 'Welcome packet', type: 'PDF', size: '1.8 MB', updated: 'on signup', status: 'shared', pages: 12, stepId: 'onboarding' },
  { id: 'd2', name: 'Onboarding form', type: 'PDF', size: '120 KB', updated: 'this week', status: 'awaiting', pages: 6, stepId: 'onboarding' },
  { id: 'd3', name: 'Pre-shoot prep guide', type: 'PDF', size: '2.4 MB', updated: 'this week', status: 'review', pages: 9, stepId: 'booking' },
  { id: 'd4', name: 'Wardrobe & styling notes', type: 'PDF', size: '1.1 MB', updated: 'this week', status: 'shared', pages: 5, stepId: 'booking' },
  { id: 'd5', name: 'Talking points — working draft', type: 'DOCX', size: '180 KB', updated: 'this week', status: 'review', pages: 3, stepId: 'booking' },
  { id: 'd6', name: 'Photo submission — guidelines', type: 'PDF', size: '820 KB', updated: 'earlier', status: 'shared', pages: 4, stepId: 'onboarding' },
  { id: 'd7', name: 'Release & approval form', type: 'PDF', size: '240 KB', updated: 'on approval', status: 'queued', pages: 7, stepId: 'launch' },
  { id: 'l1', name: 'Episode review on Frame.io', type: 'LINK', size: 'External', updated: 'when episode is ready', status: 'review', stepId: 'review',
    url: 'https://app.frame.io/', desc: 'Drop timestamped comments anywhere in the cut.' },
  { id: 'l2', name: 'Your Cast Page (preview)', type: 'LINK', size: 'External', updated: 'pending approval', status: 'review', stepId: 'launch',
    url: 'https://insidesuccess.tv/', desc: 'Your dedicated page on InsideSuccess.tv.' },
  { id: 'l3', name: 'Live episode page', type: 'LINK', size: 'External', updated: 'on launch', status: 'queued', stepId: 'launch',
    url: 'https://insidesuccess.tv/', desc: 'Where your episode goes live for the world.' },
  { id: 'l4', name: 'Press release — public URL', type: 'LINK', size: 'External', updated: 'at launch', status: 'queued', stepId: 'launch',
    url: 'https://insidesuccess.com/', desc: 'Distributed through publicity at launch.' },
  { id: 'l5', name: 'Client journey guide', type: 'LINK', size: 'External', updated: 'evergreen', status: 'shared', stepId: 'onboarding',
    url: 'https://insidesuccess.tv/', desc: 'The full how-it-works guide for your show.' },
];
