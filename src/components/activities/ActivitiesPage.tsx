'use client';

import { useApp } from '@/components/portal/AppContext';
import { EmailSupportCard } from '@/components/portal/EmailSupportCard';
import { PageHeader } from '@/components/portal/PageHeader';
import { JOURNEY } from '@/lib/portal-data';
import { ActivityRow, type ActivityStatus } from './ActivityRow';

const rowHoverCss = `.activity-row:hover { transform: translateX(2px); }`;

function ProgressBadge({ pct, done, total }: { pct: number; done: number; total: number }) {
  return (
    <div
      style={{
        padding: '14px 18px',
        borderRadius: 12,
        background: '#1c1916',
        border: '1px solid rgba(245,241,234,0.08)',
        display: 'flex',
        alignItems: 'center',
        gap: 18,
      }}
    >
      <div>
        <div
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 10,
            letterSpacing: 2,
            textTransform: 'uppercase',
            color: '#9b9388',
            marginBottom: 4,
          }}
        >
          Progress
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, letterSpacing: 0.3 }}>{pct}%</div>
      </div>
      <div style={{ width: 80, height: 3, background: 'rgba(245,241,234,0.10)', borderRadius: 2, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: 'var(--accent)' }} />
      </div>
      <div>
        <div
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 10,
            letterSpacing: 2,
            textTransform: 'uppercase',
            color: '#9b9388',
            marginBottom: 4,
          }}
        >
          Done
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, letterSpacing: 0.3 }}>
          {done} / {total}
        </div>
      </div>
    </div>
  );
}

export function ActivitiesPage() {
  const app = useApp();
  const curIdx = JOURNEY.findIndex((s) => s.id === app.currentStepId);
  const steps = JOURNEY.map((s, i) => {
    const status: ActivityStatus = i < curIdx ? 'done' : i === curIdx ? 'active' : 'queued';
    return { ...s, status };
  });
  const doneCount = Math.max(0, curIdx);
  const total = steps.length;
  const pct = Math.round(((doneCount + 0.4) / total) * 100);

  return (
    <div className="resp-pad" style={{ padding: '40px clamp(20px, 5vw, 64px) 80px' }}>
      <style>{rowHoverCss}</style>

      <PageHeader
        kicker="Your client journey"
        title="Every step, in order"
        sub="From package purchase through episode launch — here's everything our team will work through with you."
        right={<ProgressBadge pct={pct} done={doneCount} total={total} />}
      />

      <div style={{ position: 'relative', paddingLeft: 34, marginTop: 12 }}>
        <div
          aria-hidden
          style={{
            position: 'absolute',
            left: 13,
            top: 14,
            bottom: 14,
            width: 2,
            background: 'rgba(245,241,234,0.08)',
          }}
        />
        {steps.map((s, i) => (
          <ActivityRow key={s.id} step={s} index={i + 1} last={i === steps.length - 1} />
        ))}
      </div>

      <div
        className="resp-stack"
        style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 32, marginTop: 60, alignItems: 'flex-start' }}
      >
        <div>
          <div
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 11,
              letterSpacing: 3,
              textTransform: 'uppercase',
              color: '#9b9388',
              marginBottom: 6,
            }}
          >
            One thing
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 4vw, 40px)',
              lineHeight: 1,
              margin: '0 0 16px',
              letterSpacing: 0.3,
            }}
          >
            No fixed timelines
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 18,
              color: 'rgba(245,241,234,0.78)',
              lineHeight: 1.5,
              maxWidth: 560,
              margin: 0,
            }}
          >
            We don&rsquo;t publish dates because every show moves at its own pace. Each step is unlocked the moment the one before it is complete — and we email you the second something needs your attention.
          </p>
        </div>

        <EmailSupportCard variant="full" kicker="Have a question" title="Email us anytime" />
      </div>
    </div>
  );
}
