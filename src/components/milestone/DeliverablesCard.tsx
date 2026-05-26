import { Icon } from '@/components/portal/Icon';
import type { JourneyStep } from '@/lib/portal-data';

export function DeliverablesCard({ step }: { step: JourneyStep }) {
  if (!step.deliverables) return null;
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
        You&rsquo;ll receive
      </div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 3vw, 28px)', margin: '0 0 18px', letterSpacing: 0.3 }}>
        Deliverables at this stage
      </h2>
      <div style={{ display: 'grid', gap: 10 }}>
        {step.deliverables.map((d) => (
          <div
            key={d}
            style={{
              display: 'grid',
              gridTemplateColumns: 'auto 1fr auto',
              gap: 14,
              alignItems: 'center',
              padding: '14px 16px',
              borderRadius: 10,
              background: 'rgba(245,241,234,0.03)',
              border: '1px solid rgba(245,241,234,0.06)',
            }}
          >
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(228,36,44,0.10)',
                color: 'var(--accent)',
                flexShrink: 0,
              }}
            >
              <Icon name="check" size={15} stroke={2.5} />
            </div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600 }}>{d}</div>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: '#7a7368', whiteSpace: 'nowrap' }}>
              Included
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
