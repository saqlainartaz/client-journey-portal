import type { JourneyStep } from '@/lib/portal-data';

export type MilestoneStatus = 'done' | 'active' | 'queued';

export function MilestoneHero({
  step,
  index,
  total,
  status,
}: {
  step: JourneyStep;
  index: number;
  total: number;
  status: MilestoneStatus;
}) {
  const isActive = status === 'active';
  const isDone = status === 'done';
  const statusLabel = isDone ? 'Complete' : isActive ? 'In progress · current step' : 'Upcoming';
  const dot = isDone ? '#5fe39a' : isActive ? 'var(--accent)' : '#7a7368';

  return (
    <header>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <span
          style={{
            display: 'inline-block',
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: dot,
            boxShadow: isActive ? '0 0 12px var(--accent)' : 'none',
          }}
        />
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 11,
            letterSpacing: 2.5,
            textTransform: 'uppercase',
            color: dot,
            fontWeight: 700,
          }}
        >
          Step {index} of {total} · {statusLabel}
        </span>
      </div>
      <h1
        className="resp-hero"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(56px, 8vw, 96px)',
          lineHeight: 1,
          margin: '0 0 22px',
          letterSpacing: 0.4,
          paddingBottom: 4,
        }}
      >
        {step.full}
      </h1>
      <p
        style={{
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic',
          fontSize: 20,
          color: 'rgba(245,241,234,0.82)',
          maxWidth: 780,
          lineHeight: 1.45,
          margin: 0,
        }}
      >
        {step.note}
      </p>
    </header>
  );
}
