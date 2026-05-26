import type { ReactNode } from 'react';
import { Icon } from '@/components/portal/Icon';
import type { Deliverable, DeliverableStatus } from '@/lib/portal-data';

export type StatusVisual = { label: string; color: string; bg: string; bd: string };

export const STATUS_STYLE: Record<DeliverableStatus, StatusVisual> = {
  delivered: {
    label: 'Delivered',
    color: '#5fe39a',
    bg: 'rgba(95,227,154,0.10)',
    bd: 'rgba(95,227,154,0.30)',
  },
  'in-review': {
    label: 'In review',
    color: 'var(--accent)',
    bg: 'rgba(228,36,44,0.10)',
    bd: 'rgba(228,36,44,0.30)',
  },
  queued: {
    label: 'Coming up',
    color: '#9b9388',
    bg: 'rgba(245,241,234,0.04)',
    bd: 'rgba(245,241,234,0.10)',
  },
};

type DeliverableWithStatus = Deliverable & { status: DeliverableStatus };

export function Card({ d, mock }: { d: DeliverableWithStatus; mock: ReactNode }) {
  const s = STATUS_STYLE[d.status];
  const isClickable = !!d.url && d.status !== 'queued';
  const className = isClickable ? 'deliv-card deliv-card-linkable' : 'deliv-card';

  const sharedStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    borderRadius: 14,
    textDecoration: 'none',
    color: '#f5f1ea',
    background: '#1c1916',
    border: '1px solid rgba(245,241,234,0.08)',
    cursor: isClickable ? 'pointer' : 'default',
    transition: 'transform .2s ease, border-color .2s ease',
  };

  const inner = (
    <>
      <div style={{ aspectRatio: '4 / 3', position: 'relative', overflow: 'hidden', background: '#0a0908' }}>
        {mock}
        {d.status === 'queued' && (
          <>
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(10,9,8,0.72)', backdropFilter: 'blur(3px)' }} />
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                padding: '10px 18px',
                borderRadius: 999,
                background: 'rgba(245,241,234,0.06)',
                border: '1px solid rgba(245,241,234,0.18)',
                backdropFilter: 'blur(10px)',
                fontFamily: 'var(--font-sans)',
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: 2,
                textTransform: 'uppercase',
                color: '#9b9388',
                whiteSpace: 'nowrap',
              }}
            >
              Coming up
            </div>
          </>
        )}
        <div
          style={{
            position: 'absolute',
            top: 12,
            left: 12,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '5px 10px',
            borderRadius: 999,
            background: s.bg,
            color: s.color,
            border: `1px solid ${s.bd}`,
            fontFamily: 'var(--font-sans)',
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: 1.5,
            textTransform: 'uppercase',
            backdropFilter: 'blur(8px)',
          }}
        >
          <span style={{ display: 'inline-block', width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} />
          {s.label}
        </div>
      </div>
      <div style={{ padding: '18px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, lineHeight: 1.05, letterSpacing: 0.2 }}>
            {d.name}
          </div>
          {d.noRevisions && (
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 9, letterSpacing: 1.5, textTransform: 'uppercase', color: '#7a7368', marginTop: 5 }}>
              Final · no revisions
            </div>
          )}
        </div>
        <div style={{ color: isClickable ? '#f5f1ea' : '#3a3530', flexShrink: 0 }} aria-hidden>
          {isClickable ? <Icon name="arrow" size={16} /> : <Icon name="dot" size={5} />}
        </div>
      </div>
    </>
  );

  if (isClickable) {
    return (
      <a
        href={d.url}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        style={sharedStyle}
      >
        {inner}
      </a>
    );
  }
  return (
    <div className={className} style={sharedStyle}>
      {inner}
    </div>
  );
}
