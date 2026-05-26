export const MILESTONE_IDS = [
  'onboarding',
  'booking',
  'shoot',
  'postshoot',
  'review',
  'launch',
  'support',
] as const;

export type MilestoneId = (typeof MILESTONE_IDS)[number];

export function isMilestoneId(id: string): id is MilestoneId {
  return (MILESTONE_IDS as readonly string[]).includes(id);
}

// Hardcoded for v1. Replaces what was originally the "Tweaks → current step" knob in the prototype.
export const CURRENT_STEP_ID: MilestoneId = 'review';

// Labels for the milestone route's "not found" copy. Real labels live on JOURNEY (see portal-data.ts);
// keep this short map here so mock-data has no cross-file dependency cycle.
export const MILESTONE_LABELS: Record<MilestoneId, string> = {
  onboarding: 'Onboarding',
  booking: 'Studio Booking',
  shoot: 'Shoot Day',
  postshoot: 'Post-Shoot',
  review: 'Episode Review',
  launch: 'Approval & Launch',
  support: 'Ongoing Support',
};
