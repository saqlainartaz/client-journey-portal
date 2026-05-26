import type { JourneyStep } from '@/lib/portal-data';

export function CoversCard({ step }: { step: JourneyStep }) {
  if (!step.covers) return null;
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
        On your pre-shoot call
      </div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 3vw, 28px)', margin: '0 0 18px', letterSpacing: 0.3 }}>
        What we&rsquo;ll cover
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
        {step.covers.map((c, i) => (
          <div
            key={c}
            style={{
              padding: '16px 18px',
              borderRadius: 10,
              background: 'rgba(245,241,234,0.03)',
              border: '1px solid rgba(245,241,234,0.06)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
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
                fontFamily: 'var(--font-display)',
                fontSize: 14,
              }}
            >
              {String(i + 1).padStart(2, '0')}
            </div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 500 }}>{c}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
