import type { JourneyStep } from '@/lib/portal-data';

const BODIES: Partial<Record<JourneyStep['id'], string>> = {
  shoot:
    'On the day, our team is present from arrival through wrap. You’ll have a producer on call, wardrobe support, and a director walking you through every setup. Focus on telling your story — we handle the rest.',
  review:
    'You’ll receive a Frame.io link to your episode. Watch at your own pace, drop timestamped comments anywhere in the cut, and our editor will pick them up and turn an updated cut around.',
  support:
    'Your episode is live — but we’re not gone. For questions, additional assets, or anything else, email is always the fastest route. We typically reply the same day.',
};

export function ExpectationsCard({ step }: { step: JourneyStep }) {
  const body = BODIES[step.id];
  if (!body) return null;
  return (
    <section
      className="resp-card-pad"
      style={{
        padding: '30px 34px',
        borderRadius: 14,
        background: '#1c1916',
        border: '1px solid rgba(245,241,234,0.08)',
      }}
    >
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: '#9b9388', marginBottom: 6 }}>
        What to expect
      </div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 3vw, 28px)', margin: '0 0 18px', letterSpacing: 0.3 }}>
        {step.full}
      </h2>
      <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 17, color: 'rgba(245,241,234,0.82)', lineHeight: 1.6, margin: 0 }}>
        {body}
      </p>
    </section>
  );
}
