import Link from 'next/link';
import { Icon } from '@/components/portal/Icon';
import type { JourneyStep } from '@/lib/portal-data';

export type ActivityStatus = 'done' | 'active' | 'queued';

type SteppedJourneyStep = JourneyStep & { status: ActivityStatus };

const TAG_STYLE_NEUTRAL: React.CSSProperties = {
  padding: '5px 10px',
  borderRadius: 999,
  background: 'rgba(245,241,234,0.04)',
  border: '1px solid rgba(245,241,234,0.10)',
  fontFamily: 'var(--font-sans)',
  fontSize: 11,
  color: 'rgba(245,241,234,0.82)',
};

const TAG_STYLE_DELIVERABLE: React.CSSProperties = {
  padding: '5px 10px',
  borderRadius: 999,
  background: 'rgba(228,36,44,0.08)',
  border: '1px solid rgba(228,36,44,0.25)',
  fontFamily: 'var(--font-sans)',
  fontSize: 11,
  color: '#f5b8bd',
};

function StatusPill({ status }: { status: ActivityStatus }) {
  if (status === 'done') {
    return (
      <span style={{ fontFamily: 'var(--font-sans)', fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: '#5fe39a' }}>
        Complete
      </span>
    );
  }
  if (status === 'active') {
    return (
      <span style={{ fontFamily: 'var(--font-sans)', fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: 'var(--accent)' }}>
        You&rsquo;re here
      </span>
    );
  }
  return (
    <span style={{ fontFamily: 'var(--font-sans)', fontSize: 10, fontWeight: 600, letterSpacing: 1.5, textTransform: 'uppercase', color: '#7a7368' }}>
      Upcoming
    </span>
  );
}

function ctaLabel(status: ActivityStatus): string {
  if (status === 'done') return 'View record';
  if (status === 'active') return 'Open this step';
  return 'See what to expect';
}

export function ActivityRow({
  step,
  index,
  last,
}: {
  step: SteppedJourneyStep;
  index: number;
  last: boolean;
}) {
  const isDone = step.status === 'done';
  const isActive = step.status === 'active';
  const dotBg = isDone ? 'var(--accent)' : isActive ? 'rgba(228,36,44,0.18)' : '#0e0d0c';
  const ring = isDone || isActive ? 'var(--accent)' : 'rgba(245,241,234,0.18)';
  const ringGlow = isActive ? '0 0 0 6px rgba(228,36,44,0.10)' : 'none';

  return (
    <div style={{ position: 'relative', paddingBottom: last ? 0 : 24 }}>
      {/* timeline dot */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          left: -29,
          top: 6,
          width: 18,
          height: 18,
          borderRadius: '50%',
          background: dotBg,
          border: `2px solid ${ring}`,
          boxShadow: ringGlow,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {isDone && (
          <span style={{ color: '#fff' }}>
            <Icon name="check" size={10} stroke={3} />
          </span>
        )}
      </div>

      <Link
        href={`/milestone/${step.id}`}
        className="activity-row"
        style={{
          display: 'block',
          padding: '24px 28px',
          borderRadius: 14,
          background: isActive ? 'linear-gradient(180deg, rgba(228,36,44,0.10), #1c1916)' : '#1c1916',
          border: isActive ? '1px solid rgba(228,36,44,0.30)' : '1px solid rgba(245,241,234,0.08)',
          color: '#f5f1ea',
          textDecoration: 'none',
          transition: 'background .15s ease, transform .15s ease',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: '#9b9388', letterSpacing: 1.5 }}>
            STEP {String(index).padStart(2, '0')}
          </span>
          <StatusPill status={step.status} />
        </div>

        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(24px, 3.2vw, 32px)',
            lineHeight: 1.05,
            letterSpacing: 0.2,
            marginBottom: 10,
          }}
        >
          {step.full}
        </div>

        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: 16,
            color: 'rgba(245,241,234,0.78)',
            lineHeight: 1.5,
            margin: '0 0 16px',
            maxWidth: 760,
          }}
        >
          {step.note}
        </p>

        {step.subSteps && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
            {step.subSteps.map((s) => (
              <span key={s.id} style={TAG_STYLE_NEUTRAL}>
                {s.label}
              </span>
            ))}
          </div>
        )}
        {step.covers && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
            {step.covers.map((c) => (
              <span key={c} style={TAG_STYLE_NEUTRAL}>
                {c}
              </span>
            ))}
          </div>
        )}
        {step.deliverables && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
            {step.deliverables.map((d) => (
              <span key={d} style={TAG_STYLE_DELIVERABLE}>
                {d}
              </span>
            ))}
          </div>
        )}

        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            fontFamily: 'var(--font-sans)',
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 1.5,
            textTransform: 'uppercase',
            color: isActive ? 'var(--accent)' : '#9b9388',
          }}
        >
          {ctaLabel(step.status)} <Icon name="arrow" size={11} />
        </span>
      </Link>
    </div>
  );
}
