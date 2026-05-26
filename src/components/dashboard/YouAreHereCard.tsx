'use client';

import { SUPPORT, type JourneyStep } from '@/lib/portal-data';
import { useApp } from '@/components/portal/AppContext';
import { Icon } from '@/components/portal/Icon';

export function YouAreHereCard({
  step,
  index,
  total,
}: {
  step: JourneyStep;
  index: number;
  total: number;
}) {
  const app = useApp();

  return (
    <div
      className="resp-card-pad"
      style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '34px 36px',
        borderRadius: 14,
        background: 'linear-gradient(180deg, rgba(228,36,44,0.10), rgba(28,25,23,0.85))',
        border: '1px solid rgba(245,241,234,0.08)',
        boxShadow: '0 30px 60px -28px rgba(0,0,0,0.6)',
        maxWidth: 760,
      }}
    >
      <div
        style={{
          position: 'absolute',
          right: -80,
          top: -80,
          width: 280,
          height: 280,
          background: 'radial-gradient(circle, var(--accent) 0%, transparent 60%)',
          opacity: 0.3,
          pointerEvents: 'none',
          filter: 'blur(8px)',
        }}
      />

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, position: 'relative' }}>
        <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', boxShadow: '0 0 12px var(--accent)' }} />
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: 2.5, textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 700 }}>
          You&rsquo;re here · Step {index} of {total}
        </span>
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 52px)', lineHeight: 1, marginBottom: 12, letterSpacing: 0.3, position: 'relative' }}>
        {step.full}
      </div>
      <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 18, color: 'rgba(245,241,234,0.82)', marginBottom: 24, lineHeight: 1.5, maxWidth: 560, position: 'relative' }}>
        {step.note}
      </div>

      {step.subSteps && step.subSteps.length > 0 && (
        <div style={{ position: 'relative', marginBottom: 28 }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 2.5, textTransform: 'uppercase', color: '#9b9388', marginBottom: 10 }}>
            Your checklist
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            {step.subSteps.map((s, i) => {
              const completed = Math.max(1, Math.floor(step.subSteps!.length / 2));
              const isDone = i < completed;
              const isActive = i === completed;
              return (
                <div
                  key={s.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    fontFamily: 'var(--font-sans)',
                    fontSize: 14,
                    color: isDone ? 'rgba(245,241,234,0.62)' : 'rgba(245,241,234,0.92)',
                  }}
                >
                  <span
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: isDone ? 'var(--accent)' : isActive ? 'rgba(228,36,44,0.20)' : 'transparent',
                      border: isDone ? 'none' : isActive ? '1.5px solid var(--accent)' : '1.5px solid rgba(245,241,234,0.20)',
                      color: '#fff',
                      flexShrink: 0,
                    }}
                  >
                    {isDone && <Icon name="check" size={11} stroke={2.5} />}
                    {isActive && <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--accent)' }} />}
                  </span>
                  <span
                    style={{
                      textDecoration: isDone ? 'line-through' : 'none',
                      textDecorationColor: 'rgba(245,241,234,0.25)',
                    }}
                  >
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', position: 'relative' }}>
        <button
          onClick={() => app.openMilestone(step.id)}
          style={{
            padding: '14px 24px',
            background: 'var(--accent)',
            color: '#fff',
            border: 'none',
            borderRadius: 999,
            fontFamily: 'var(--font-sans)',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 1.5,
            textTransform: 'uppercase',
            cursor: 'pointer',
            boxShadow: '0 12px 28px -12px rgba(228,36,44,0.7)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Icon name="arrow" size={12} /> Open this step
        </button>
        <a
          href={`mailto:${SUPPORT.email}?subject=Question%20about%20${encodeURIComponent(step.full)}`}
          style={{
            padding: '14px 20px',
            background: 'transparent',
            color: '#f5f1ea',
            border: '1px solid rgba(245,241,234,0.14)',
            borderRadius: 999,
            fontFamily: 'var(--font-sans)',
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: 1.5,
            textTransform: 'uppercase',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            textDecoration: 'none',
          }}
        >
          <Icon name="mail" size={12} /> Email support
        </a>
      </div>
    </div>
  );
}
