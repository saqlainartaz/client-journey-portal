import { SUPPORT } from '@/lib/portal-data';
import { Icon } from './Icon';

const emailBtn: React.CSSProperties = {
  width: '100%',
  padding: '13px 0',
  background: 'var(--accent)',
  color: '#fff',
  border: 'none',
  borderRadius: 999,
  fontFamily: 'var(--font-sans)',
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: 2,
  textTransform: 'uppercase',
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  textDecoration: 'none',
  boxSizing: 'border-box',
};

export function EmailSupportCard({
  kicker = 'Support',
  title = 'We’re always reachable',
  variant = 'full',
}: {
  kicker?: string;
  title?: string;
  variant?: 'full' | 'compact';
}) {
  if (variant === 'compact') {
    return (
      <div
        className="resp-card-pad"
        style={{
          padding: '22px 24px',
          borderRadius: 14,
          background: '#1c1916',
          border: '1px solid rgba(245,241,234,0.08)',
        }}
      >
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 2.5, textTransform: 'uppercase', color: '#9b9388', marginBottom: 12 }}>
          {kicker}
        </div>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(228,36,44,0.10)',
              color: 'var(--accent)',
              border: '1px solid rgba(228,36,44,0.30)',
            }}
          >
            <Icon name="mail" size={20} />
          </div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, lineHeight: 1.1, letterSpacing: 0.2 }}>{title}</div>
            <a
              href={`mailto:${SUPPORT.email}`}
              style={{
                display: 'block',
                fontFamily: 'var(--font-sans)',
                fontSize: 13,
                color: 'rgba(245,241,234,0.85)',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {SUPPORT.email}
            </a>
          </div>
        </div>
        <a href={`mailto:${SUPPORT.email}`} style={emailBtn}>
          <Icon name="mail" size={12} /> Email support
        </a>
      </div>
    );
  }

  return (
    <div
      className="resp-card-pad"
      style={{
        padding: '30px 32px',
        borderRadius: 14,
        background: 'linear-gradient(180deg, rgba(228,36,44,0.10), #1c1916)',
        border: '1px solid rgba(245,241,234,0.08)',
      }}
    >
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 2.5, textTransform: 'uppercase', color: '#9b9388', marginBottom: 14 }}>
        {kicker}
      </div>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 18 }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(228,36,44,0.14)',
            color: 'var(--accent)',
            border: '1px solid rgba(228,36,44,0.30)',
            boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.04)',
          }}
        >
          <Icon name="mail" size={24} />
        </div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, lineHeight: 1.05, letterSpacing: 0.2 }}>{title}</div>
          <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 14, color: 'rgba(245,241,234,0.7)', marginTop: 6 }}>
            {SUPPORT.hours}
          </div>
        </div>
      </div>
      <a
        href={`mailto:${SUPPORT.email}`}
        style={{
          display: 'block',
          padding: '14px 18px',
          borderRadius: 10,
          background: 'rgba(14,13,12,0.5)',
          border: '1px solid rgba(245,241,234,0.08)',
          color: '#f5f1ea',
          textDecoration: 'none',
          marginBottom: 16,
          minWidth: 0,
        }}
      >
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: '#9b9388', marginBottom: 4 }}>
          Email us
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, lineHeight: 1, letterSpacing: 0.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {SUPPORT.email}
        </div>
      </a>
      <a href={`mailto:${SUPPORT.email}?subject=Question%20about%20my%20episode%20journey`} style={emailBtn}>
        <Icon name="mail" size={12} /> Email support
      </a>
    </div>
  );
}
