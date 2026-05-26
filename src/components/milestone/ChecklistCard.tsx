import { Icon } from '@/components/portal/Icon';
import type { JourneyStep } from '@/lib/portal-data';
import type { MilestoneStatus } from './MilestoneHero';

export function ChecklistCard({
  step,
  status,
}: {
  step: JourneyStep;
  status: MilestoneStatus;
}) {
  if (!step.subSteps) return null;
  const subSteps = step.subSteps;
  const total = subSteps.length;
  const completed =
    status === 'done' ? total : status === 'active' ? Math.max(1, Math.floor(total / 2)) : 0;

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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 18, flexWrap: 'wrap', gap: 8 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: '#9b9388', marginBottom: 6 }}>
            Checklist
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 3vw, 28px)', margin: 0, letterSpacing: 0.3 }}>
            What to complete
          </h2>
        </div>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: '#9b9388' }}>
          {completed} of {total} done
        </div>
      </div>

      <div style={{ height: 3, background: 'rgba(245,241,234,0.10)', borderRadius: 2, overflow: 'hidden', marginBottom: 22 }}>
        <div style={{ width: `${(completed / total) * 100}%`, height: '100%', background: 'var(--accent)' }} />
      </div>

      <div style={{ display: 'grid', gap: 10 }}>
        {subSteps.map((s, i) => {
          const isDone = i < completed;
          const isActive = i === completed && status === 'active';
          return (
            <div
              key={s.id}
              style={{
                display: 'grid',
                gridTemplateColumns: 'auto 1fr auto',
                gap: 14,
                alignItems: 'center',
                padding: '14px 16px',
                borderRadius: 10,
                background: isActive ? 'rgba(228,36,44,0.08)' : 'rgba(245,241,234,0.03)',
                border: isActive ? '1px solid rgba(228,36,44,0.30)' : '1px solid rgba(245,241,234,0.06)',
              }}
            >
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: isDone ? 'var(--accent)' : isActive ? 'rgba(228,36,44,0.18)' : 'transparent',
                  border: isDone ? 'none' : isActive ? '2px solid var(--accent)' : '1.5px solid rgba(245,241,234,0.18)',
                  color: '#fff',
                  flexShrink: 0,
                }}
              >
                {isDone && <Icon name="check" size={14} stroke={2.5} />}
                {isActive && <Icon name="dot" size={6} />}
              </div>
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: 14,
                    fontWeight: 600,
                    color: isDone ? 'rgba(245,241,234,0.7)' : '#f5f1ea',
                    textDecoration: isDone ? 'line-through' : 'none',
                    textDecorationColor: 'rgba(245,241,234,0.3)',
                  }}
                >
                  {s.label}
                </div>
                {isActive && (
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, color: 'var(--accent)', marginTop: 3, letterSpacing: 1, textTransform: 'uppercase', fontWeight: 700 }}>
                    Up next
                  </div>
                )}
              </div>
              {isActive && (
                <button
                  type="button"
                  style={{
                    padding: '8px 14px',
                    background: 'var(--accent)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 999,
                    fontFamily: 'var(--font-sans)',
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: 1.5,
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Start
                </button>
              )}
              {isDone && (
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: '#5fe39a', fontWeight: 700, whiteSpace: 'nowrap' }}>
                  Done
                </span>
              )}
              {!isDone && !isActive && (
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: '#7a7368', whiteSpace: 'nowrap' }}>
                  Pending
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
