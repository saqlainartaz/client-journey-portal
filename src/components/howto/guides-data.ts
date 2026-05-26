import type { MilestoneId } from '@/lib/mock-data';
import type { IconName } from '@/components/portal/Icon';

export type GuideId =
  | 'onboarding'
  | 'booking'
  | 'preshoot'
  | 'shoot'
  | 'review'
  | 'design'
  | 'approval'
  | 'launch'
  | 'support';

export type GuideEntry = {
  id: GuideId;
  n: number;
  title: string;
  blurb: string;
  icon: IconName;
  minutes: number;
  tag: string;
  topics: string[];
};

export const GUIDES: readonly GuideEntry[] = [
  {
    id: 'onboarding',
    n: 1,
    title: 'Onboarding',
    blurb:
      'Everything you need to do after you sign on — welcome email, onboarding call, form, photos, script call.',
    icon: 'spark',
    minutes: 5,
    tag: 'Getting started',
    topics: [
      'Welcome packet walkthrough',
      'Completing the onboarding form',
      'Photo submission do’s and don’ts',
      'Your script call',
    ],
  },
  {
    id: 'booking',
    n: 2,
    title: 'Booking your studio session',
    blurb: 'When you can book, how the pre-shoot call works, and what gets covered.',
    icon: 'calendar',
    minutes: 4,
    tag: 'Pre-production',
    topics: ['Eligibility to book', 'The pre-shoot prep call', 'Arrival logistics', 'Locking your date'],
  },
  {
    id: 'preshoot',
    n: 3,
    title: 'Pre-shoot prep',
    blurb: 'Wardrobe, talking points, and getting your head right before shoot day.',
    icon: 'eye',
    minutes: 6,
    tag: 'Pre-production',
    topics: ['Wardrobe guidelines', 'Talking points & story arc', 'What to expect on the day', 'Bringing personal items'],
  },
  {
    id: 'shoot',
    n: 4,
    title: 'On shoot day',
    blurb: 'A walk-through of what happens from arrival to wrap.',
    icon: 'film',
    minutes: 7,
    tag: 'Production',
    topics: ['Arrival & check-in', 'Wardrobe and styling on set', 'Interview structure', 'B-roll capture'],
  },
  {
    id: 'review',
    n: 5,
    title: 'Reviewing your episode',
    blurb: 'How to leave great feedback in Frame.io — timestamped, actionable, fast to act on.',
    icon: 'play',
    minutes: 5,
    tag: 'Post-production',
    topics: [
      'How Frame.io works',
      'Writing useful comments',
      'Asking for the right revisions',
      'What happens next',
    ],
  },
  {
    id: 'design',
    n: 6,
    title: 'Reviewing your design assets',
    blurb: 'Poster, Cast Page, Press Release — what to look for and how to give feedback.',
    icon: 'image',
    minutes: 5,
    tag: 'Design',
    topics: [
      'Poster review',
      'Cast Page sign-off',
      'Press release approval',
      'Why the poster gets the most feedback',
    ],
  },
  {
    id: 'approval',
    n: 7,
    title: 'Approval and signing your release',
    blurb: 'The final step before your episode goes live.',
    icon: 'check',
    minutes: 3,
    tag: 'Launch',
    topics: ['The approval & release form', 'What you’re signing', 'Timeline expectations'],
  },
  {
    id: 'launch',
    n: 8,
    title: 'Launch day',
    blurb: 'What goes live, where, and what you’ll get from us in the post-launch deliverables.',
    icon: 'play',
    minutes: 4,
    tag: 'Launch',
    topics: ['When your episode drops', 'Trailer & reels delivery', 'Social rollout', 'What is not revisable'],
  },
  {
    id: 'support',
    n: 9,
    title: 'Ongoing support',
    blurb: 'After launch — how to reach us, what we can help with, what we can’t.',
    icon: 'mail',
    minutes: 2,
    tag: 'After launch',
    topics: ['Email support hours', 'Common post-launch requests', 'Sharing your episode further'],
  },
];

// Map client's current journey step → most relevant guide.
// Note: postshoot maps to 'design' (design-asset guide is more relevant at that stage
// than a generic post-shoot guide). Carried verbatim from the prototype.
export const STEP_TO_GUIDE: Record<MilestoneId, GuideId> = {
  onboarding: 'onboarding',
  booking: 'booking',
  shoot: 'shoot',
  postshoot: 'design',
  review: 'review',
  launch: 'approval',
  support: 'support',
};
