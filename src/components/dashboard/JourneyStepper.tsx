'use client';

import { useApp } from '@/components/portal/AppContext';
import { Icon } from '@/components/portal/Icon';
import type { MilestoneId } from '@/lib/mock-data';
import type { JourneyStep } from '@/lib/portal-data';

export type SteppedJourneyStep = JourneyStep & { status: 'done' | 'active' | 'queued' };

function StepDot({
  step,
  index,
  onOpen,
}: {
  step: SteppedJourneyStep;
  index: number;
  onOpen: () => void;
}) {
  const isDone = step.status === 'done';
  const isActive = step.status === 'active';
  const ringColor = isDone || isActive ? 'var(--accent)' : 'rgba(245,241,234,0.10)';
  const fill = isDone ? 'var(--accent)' : isActive ? 'rgba(228,36,44,0.10)' : 'transparent';
  const numColor = isDone ? '#fff' : isActive ? 'var(--accent)' : '#7a7368';

  return (
    <button
      onClick={onOpen}
      style={{
        background: 'transparent',
        border: 'none',
        padding: '0 4px',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: '50%',
          background: fill,
          border: `2px solid ${ringColor}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          boxShadow: isActive ? '0 0 0 6px rgba(228,36,44,0.10)' : 'none',
          transition: 'transform .15s ease',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
      >
        {isDone ? (
          <span style={{ color: '#fff' }}>
            <Icon name="check" size={18} stroke={2.5} />
          </span>
        ) : (
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: numColor, letterSpacing: 0.5 }}>
            {String(index).padStart(2, '0')}
          </span>
        )}
        {isActive && (
          <span
            style={{
              position: 'absolute',
              bottom: -9,
              fontFamily: 'var(--font-sans)',
              fontSize: 8,
              fontWeight: 700,
              letterSpacing: 1.5,
              color: '#fff',
              background: 'var(--accent)',
              padding: '2px 6px',
              borderRadius: 8,
              boxShadow: '0 4px 10px rgba(228,36,44,0.4)',
            }}
          >
            NOW
          </span>
        )}
      </div>
      <div
        style={{
          marginTop: 18,
          fontFamily: 'var(--font-sans)',
          fontSize: 12,
          fontWeight: 600,
          color: isActive ? '#f5f1ea' : isDone ? 'rgba(245,241,234,0.85)' : '#9b9388',
          lineHeight: 1.25,
        }}
      >
        {step.short}
      </div>
    </button>
  );
}

export function JourneyStepper({ steps }: { steps: SteppedJourneyStep[] }) {
  const app = useApp();
  const total = steps.length;
  const doneCount = steps.filter((s) => s.status === 'done').length;
  const trackPct = ((doneCount + 0.5) / total) * 100;

  const open = (id: MilestoneId) => app.openMilestone(id);

  return (
    <section className="resp-pad" style={{ padding: '30px clamp(20px, 5vw, 64px) 10px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 26, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: '#9b9388', marginBottom: 8 }}>
            The path
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 40px)', lineHeight: 1, margin: 0, letterSpacing: 0.3 }}>
            Onboarding to launch
          </h2>
        </div>
        <button
          onClick={() => app.goto('activities')}
          style={{
            background: 'transparent',
            border: '1px solid rgba(245,241,234,0.10)',
            color: '#f5f1ea',
            padding: '10px 16px',
            borderRadius: 999,
            cursor: 'pointer',
            fontFamily: 'var(--font-sans)',
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: 'uppercase',
          }}
        >
          See full journey →
        </button>
      </div>

      <div style={{ position: 'relative', paddingTop: 8 }}>
        <div
          className="resp-stepper-line"
          style={{ position: 'absolute', left: 24, right: 24, top: 30, height: 2, background: 'rgba(245,241,234,0.10)' }}
        />
        <div
          className="resp-stepper-line"
          style={{
            position: 'absolute',
            left: 24,
            top: 30,
            width: `calc((100% - 48px) * ${trackPct / 100})`,
            height: 2,
            background: 'var(--accent)',
            boxShadow: '0 0 12px var(--accent)',
          }}
        />
        <div
          className="resp-stepper"
          style={{ display: 'grid', gridTemplateColumns: `repeat(${total}, 1fr)`, gap: 8 }}
        >
          {steps.map((s, i) => (
            <StepDot key={s.id} step={s} index={i + 1} onOpen={() => open(s.id)} />
          ))}
        </div>
      </div>
    </section>
  );
}
