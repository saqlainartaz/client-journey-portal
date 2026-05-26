import { Icon } from '@/components/portal/Icon';
import type { DocumentEntry } from '@/lib/portal-data';

export function ActionDocCard({ doc }: { doc: DocumentEntry }) {
  const isSign = doc.status === 'awaiting';
  const isLink = doc.type === 'LINK';
  const label = isSign ? 'Awaiting signature' : isLink ? 'Open externally' : 'Awaiting your review';
  const ctaLabel = isSign ? 'Sign' : isLink ? 'Open' : 'Review';
  const meta = isLink
    ? `${doc.desc ?? 'External link'} · updated ${doc.updated}`
    : `${doc.pages ?? ''} pages · ${doc.size} · updated ${doc.updated}`;

  const sharedStyle: React.CSSProperties = {
    padding: '22px 24px',
    borderRadius: 12,
    position: 'relative',
    overflow: 'hidden',
    background: 'linear-gradient(180deg, rgba(228,36,44,0.08), #1c1916)',
    border: '1px solid rgba(228,36,44,0.20)',
    display: 'flex',
    gap: 18,
    alignItems: 'center',
    textDecoration: 'none',
    color: '#f5f1ea',
    transition: 'transform .15s ease, border-color .15s ease',
  };

  const inner = (
    <>
      <div
        style={{
          width: 64,
          height: 80,
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          background: '#0e0d0c',
          border: '1px solid rgba(245,241,234,0.10)',
          color: 'var(--accent)',
        }}
      >
        {isLink ? (
          <Icon name="external" size={22} />
        ) : (
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 800, letterSpacing: 1.5 }}>
            {doc.type}
          </span>
        )}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 10,
            letterSpacing: 2.5,
            textTransform: 'uppercase',
            color: 'var(--accent)',
            fontWeight: 700,
            marginBottom: 6,
          }}
        >
          {label}
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, lineHeight: 1.1, letterSpacing: 0.2, marginBottom: 4 }}>
          {doc.name}
        </div>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, color: '#9b9388' }}>{meta}</div>
      </div>
      <span
        style={{
          padding: '11px 18px',
          background: 'var(--accent)',
          color: '#fff',
          borderRadius: 999,
          fontFamily: 'var(--font-sans)',
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 1.5,
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        {ctaLabel} {isLink && <Icon name="arrow" size={11} />}
      </span>
    </>
  );

  if (isLink) {
    return (
      <a
        href={doc.url}
        target="_blank"
        rel="noopener noreferrer"
        className="resp-card-pad"
        style={{ ...sharedStyle, cursor: 'pointer' }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.borderColor = 'rgba(228,36,44,0.45)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.borderColor = 'rgba(228,36,44,0.20)';
        }}
      >
        {inner}
      </a>
    );
  }
  return (
    <div className="resp-card-pad" style={{ ...sharedStyle, cursor: 'default' }}>
      {inner}
    </div>
  );
}
