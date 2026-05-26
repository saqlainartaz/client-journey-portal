export function StepInJourney({ index, total }: { index: number; total: number }) {
  return (
    <div
      className="resp-card-pad"
      style={{
        padding: '24px 26px',
        borderRadius: 14,
        background: '#1c1916',
        border: '1px solid rgba(245,241,234,0.08)',
      }}
    >
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 2.5, textTransform: 'uppercase', color: '#9b9388', marginBottom: 14 }}>
        Step in your journey
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 8 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 48, lineHeight: 0.85 }}>{index}</div>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: '#9b9388' }}>of {total}</div>
      </div>
      <div style={{ height: 4, background: 'rgba(245,241,234,0.10)', borderRadius: 2, overflow: 'hidden', marginTop: 8 }}>
        <div style={{ width: `${(index / total) * 100}%`, height: '100%', background: 'var(--accent)' }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, fontFamily: 'var(--font-sans)', fontSize: 11, color: '#9b9388' }}>
        <span>Onboarding</span>
        <span>Launch</span>
      </div>
    </div>
  );
}
