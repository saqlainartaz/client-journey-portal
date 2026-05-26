import type { JourneyStep } from '@/lib/portal-data';

export function YourJourneyCard({
  pct,
  doneCount,
  total,
  current,
}: {
  pct: number;
  doneCount: number;
  total: number;
  current: JourneyStep;
}) {
  return (
    <div
      style={{
        padding: '28px 30px',
        borderRadius: 14,
        background: '#f5f1ea',
        color: '#0e0d0c',
        boxShadow: '0 30px 60px -28px rgba(0,0,0,0.5)',
        position: 'sticky',
        top: 96,
      }}
    >
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 2.5, textTransform: 'uppercase', color: '#7a7368', marginBottom: 10 }}>
        Your journey
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 14 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 84, lineHeight: 0.85, letterSpacing: 0.3 }}>{pct}</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: '#7a7368' }}>%</div>
      </div>
      <div style={{ height: 3, background: 'rgba(20,19,18,0.10)', borderRadius: 2, overflow: 'hidden', marginBottom: 8 }}>
        <div style={{ width: `${pct}%`, height: '100%', background: 'var(--accent)' }} />
      </div>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: '#7a7368' }}>
        {doneCount} of {total} steps complete
      </div>

      <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid rgba(20,19,18,0.10)' }}>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: '#7a7368', marginBottom: 6 }}>
          Currently on
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, lineHeight: 1.1, letterSpacing: 0.3 }}>{current.full}</div>
        <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 13, color: '#5a5048', marginTop: 6, lineHeight: 1.4 }}>
          {current.blurb}
        </div>
      </div>
    </div>
  );
}
