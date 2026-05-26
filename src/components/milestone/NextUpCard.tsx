'use client';

import { useApp } from '@/components/portal/AppContext';
import type { JourneyStep } from '@/lib/portal-data';

export function NextUpCard({ step }: { step: JourneyStep }) {
  const app = useApp();
  return (
    <button
      type="button"
      onClick={() => app.openMilestone(step.id)}
      className="resp-card-pad"
      style={{
        width: '100%',
        textAlign: 'left',
        padding: '24px 26px',
        borderRadius: 14,
        background: '#1c1916',
        border: '1px solid rgba(245,241,234,0.08)',
        color: '#f5f1ea',
        cursor: 'pointer',
        transition: 'background .2s ease',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = '#23201c'; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = '#1c1916'; }}
    >
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 2.5, textTransform: 'uppercase', color: '#9b9388', marginBottom: 10 }}>
        What&rsquo;s next
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, lineHeight: 1.1, letterSpacing: 0.2, marginBottom: 6 }}>
        {step.full}
      </div>
      <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 13, color: 'rgba(245,241,234,0.7)', marginBottom: 12 }}>
        {step.blurb}
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: 'var(--accent)' }}>
        Preview →
      </div>
    </button>
  );
}
