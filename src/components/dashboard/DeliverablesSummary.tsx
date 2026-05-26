'use client';

import { useApp } from '@/components/portal/AppContext';
import { Icon } from '@/components/portal/Icon';
import { DELIVERABLES, deliverableStatus } from '@/lib/portal-data';

export function DeliverablesSummary({ currentIndex }: { currentIndex: number }) {
  const app = useApp();
  const withStatus = DELIVERABLES.map((d) => ({ ...d, status: deliverableStatus(d, currentIndex) }));
  const delivered = withStatus.filter((d) => d.status === 'delivered');
  const inReview = withStatus.filter((d) => d.status === 'in-review');
  const total = withStatus.length;

  return (
    <section className="resp-pad" style={{ padding: '60px clamp(20px, 5vw, 64px) 10px' }}>
      <button
        onClick={() => app.goto('deliverables')}
        className="resp-card-pad"
        style={{
          width: '100%',
          textAlign: 'left',
          cursor: 'pointer',
          color: '#f5f1ea',
          padding: '32px 36px',
          borderRadius: 14,
          background: 'linear-gradient(135deg, rgba(228,36,44,0.06), #1c1916)',
          border: '1px solid rgba(245,241,234,0.08)',
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          gap: 32,
          alignItems: 'center',
          transition: 'transform .15s ease, background .15s ease',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
      >
        <div className="resp-stack" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 24, alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: '#9b9388', marginBottom: 6 }}>
              Your package
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 38px)', lineHeight: 1, letterSpacing: 0.3, marginBottom: 8 }}>
              Deliverables
            </div>
            <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 16, color: 'rgba(245,241,234,0.78)', lineHeight: 1.5 }}>
              {delivered.length} delivered · {inReview.length} in review · {total - delivered.length - inReview.length} coming up
            </div>
          </div>

          <div
            className="resp-hide-mobile"
            style={{
              padding: '16px 20px',
              borderRadius: 12,
              background: 'rgba(14,13,12,0.5)',
              border: '1px solid rgba(245,241,234,0.06)',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 9, letterSpacing: 2, textTransform: 'uppercase', color: '#9b9388', marginBottom: 4 }}>
                Delivered
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, letterSpacing: 0.3, color: '#5fe39a', lineHeight: 1 }}>
                {delivered.length}/{total}
              </div>
            </div>
            <div style={{ width: 110, height: 4, background: 'rgba(245,241,234,0.08)', borderRadius: 2, overflow: 'hidden', position: 'relative' }}>
              <div style={{ width: `${(delivered.length / total) * 100}%`, height: '100%', background: '#5fe39a' }} />
              <div
                style={{
                  position: 'absolute',
                  left: `${(delivered.length / total) * 100}%`,
                  width: `${(inReview.length / total) * 100}%`,
                  height: '100%',
                  background: 'var(--accent)',
                }}
              />
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '14px 22px',
            borderRadius: 999,
            background: 'var(--accent)',
            color: '#fff',
            fontFamily: 'var(--font-sans)',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 1.5,
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          See all deliverables <Icon name="arrow" size={12} />
        </div>
      </button>

      {delivered.length > 0 && (
        <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 10 }}>
          {delivered.slice(0, 4).map((d) => (
            <a
              key={d.id}
              href={d.url || '#'}
              target={d.url ? '_blank' : undefined}
              rel="noopener"
              style={{
                padding: '12px 14px',
                borderRadius: 10,
                textDecoration: 'none',
                color: '#f5f1ea',
                background: 'rgba(14,13,12,0.5)',
                border: '1px solid rgba(95,227,154,0.20)',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                cursor: 'pointer',
                transition: 'transform .15s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateX(2px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateX(0)'; }}
            >
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 6,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(95,227,154,0.16)',
                  color: '#5fe39a',
                  flexShrink: 0,
                }}
              >
                <Icon name="check" size={14} stroke={2.5} />
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {d.name}
                </div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 1, textTransform: 'uppercase', color: '#7a7368' }}>
                  {d.phase}
                </div>
              </div>
              {d.url && <Icon name="arrow" size={12} />}
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
