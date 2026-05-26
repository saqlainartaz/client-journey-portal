'use client';

import { CLIENT, type JourneyStep } from '@/lib/portal-data';
import { useApp } from '@/components/portal/AppContext';
import { YouAreHereCard } from './YouAreHereCard';
import { YourJourneyCard } from './YourJourneyCard';

export function DashCover({
  current,
  currentIndex,
  totalSteps,
  pct,
  doneCount,
}: {
  current: JourneyStep;
  currentIndex: number;
  totalSteps: number;
  pct: number;
  doneCount: number;
}) {
  const app = useApp();
  const pkg = app.packageName;
  return (
    <section
      className="resp-pad resp-stack"
      style={{
        padding: '60px clamp(20px, 5vw, 64px) 48px',
        display: 'grid',
        gridTemplateColumns: '1fr 380px',
        gap: 48,
        alignItems: 'flex-start',
      }}
    >
      <div className="resp-stack-3">
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: '#9b9388', marginBottom: 18 }}>
          Welcome back, {CLIENT.name.split(' ')[0]}
        </div>
        <h1
          className="resp-hero"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(64px, 9vw, 104px)',
            lineHeight: 0.95,
            margin: '0 0 24px',
            letterSpacing: 0.4,
            paddingBottom: 4,
          }}
        >
          {CLIENT.show}
        </h1>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 38, flexWrap: 'wrap' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 16px',
              borderRadius: 999,
              background: 'linear-gradient(135deg, var(--accent), #8b0509)',
              color: '#fff',
              boxShadow: '0 8px 20px -8px rgba(228,36,44,0.5)',
              fontFamily: 'var(--font-sans)',
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 2.5,
              textTransform: 'uppercase',
            }}
          >
            <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: '#fff' }} />
            {pkg} package
          </span>
          <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 18, color: 'rgba(245,241,234,0.78)' }}>
            {CLIENT.packageBlurb}
          </span>
        </div>

        <YouAreHereCard step={current} index={currentIndex + 1} total={totalSteps} />
      </div>

      <YourJourneyCard pct={pct} doneCount={doneCount} total={totalSteps} current={current} />
    </section>
  );
}
