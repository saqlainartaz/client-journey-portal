'use client';

import { useApp } from '@/components/portal/AppContext';
import { Icon } from '@/components/portal/Icon';
import type { JourneyStep } from '@/lib/portal-data';
import type { SteppedJourneyStep } from './JourneyStepper';

function AheadCard({ step }: { step: JourneyStep }) {
  const app = useApp();
  return (
    <button
      onClick={() => app.openMilestone(step.id)}
      className="resp-card-pad"
      style={{
        textAlign: 'left',
        padding: '24px 26px',
        borderRadius: 14,
        cursor: 'pointer',
        background: '#1c1916',
        border: '1px solid rgba(245,241,234,0.08)',
        color: '#f5f1ea',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        minHeight: 200,
        transition: 'background .2s ease, transform .2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = '#23201c';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = '#1c1916';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: '#9b9388', letterSpacing: 1.5 }}>
          {String(step.n).padStart(2, '0')}
        </span>
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: '#7a7368' }}>
          Upcoming
        </span>
      </div>
      <div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, lineHeight: 1.1, letterSpacing: 0.2, marginBottom: 8 }}>
          {step.full}
        </div>
        <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 14, color: 'rgba(245,241,234,0.78)', lineHeight: 1.5 }}>
          {step.blurb}
        </div>
      </div>
      <div
        style={{
          marginTop: 'auto',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          fontFamily: 'var(--font-sans)',
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 1.5,
          textTransform: 'uppercase',
          color: 'var(--accent)',
        }}
      >
        Preview <Icon name="arrow" size={11} />
      </div>
    </button>
  );
}

export function ActivitiesAhead({
  steps,
  currentIndex,
}: {
  steps: SteppedJourneyStep[];
  currentIndex: number;
}) {
  const app = useApp();
  const upcoming = steps.slice(currentIndex + 1, currentIndex + 4);

  if (upcoming.length === 0) {
    return (
      <section className="resp-pad" style={{ padding: '60px clamp(20px, 5vw, 64px) 10px' }}>
        <div
          style={{
            padding: '40px 44px',
            borderRadius: 14,
            textAlign: 'center',
            background: 'linear-gradient(135deg, rgba(228,36,44,0.18), #1c1916)',
            border: '1px solid rgba(228,36,44,0.30)',
          }}
        >
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 700, marginBottom: 10 }}>
            You&rsquo;ve reached the end of the journey
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 42px)', lineHeight: 1, letterSpacing: 0.3, marginBottom: 10 }}>
            Your episode is live.
          </div>
          <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 16, color: 'rgba(245,241,234,0.78)', maxWidth: 560, margin: '0 auto' }}>
            Our team remains available for questions and remaining deliverables — just send us a note.
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="resp-pad" style={{ padding: '60px clamp(20px, 5vw, 64px) 10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 22, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: '#9b9388', marginBottom: 6 }}>
            What&rsquo;s next
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 3.4vw, 34px)', margin: 0, letterSpacing: 0.3 }}>
            Activities ahead
          </h2>
        </div>
        <button
          onClick={() => app.goto('activities')}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#f5f1ea',
            cursor: 'pointer',
            fontFamily: 'var(--font-sans)',
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: 'uppercase',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          See full journey <Icon name="arrow" size={11} />
        </button>
      </div>

      <div
        className="resp-stack-3"
        style={{ display: 'grid', gridTemplateColumns: `repeat(${upcoming.length}, 1fr)`, gap: 16 }}
      >
        {upcoming.map((s) => (
          <AheadCard key={s.id} step={s} />
        ))}
      </div>
    </section>
  );
}
