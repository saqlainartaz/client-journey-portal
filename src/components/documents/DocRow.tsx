import { Icon } from '@/components/portal/Icon';
import { Pill, type PillTone } from '@/components/portal/Pill';
import type { DocType, DocumentEntry } from '@/lib/portal-data';

const TYPE_COLORS: Record<DocType, string> = {
  PDF: 'var(--accent)',
  DOCX: '#56b9c4',
  LINK: '#5fe39a',
};

function toneFor(doc: DocumentEntry): PillTone {
  if (doc.status === 'signed') return 'green';
  if (doc.status === 'review' || doc.status === 'awaiting') return 'red';
  if (doc.type === 'LINK') return 'green';
  return 'neutral';
}

export function DocRow({ doc, last }: { doc: DocumentEntry; last: boolean }) {
  const isLink = doc.type === 'LINK';
  const tone = toneFor(doc);

  const sharedStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'auto 1fr 110px 130px 110px 80px',
    gap: 18,
    alignItems: 'center',
    padding: '16px 22px',
    borderBottom: last ? 'none' : '1px solid rgba(245,241,234,0.06)',
    background: '#1c1916',
    cursor: isLink ? 'pointer' : 'default',
    transition: 'background .15s ease',
    textDecoration: 'none',
    color: '#f5f1ea',
  };

  const inner = (
    <>
      <div
        style={{
          width: 36,
          height: 46,
          borderRadius: 4,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0e0d0c',
          border: `1px solid ${isLink ? 'rgba(95,227,154,0.30)' : 'rgba(245,241,234,0.08)'}`,
          color: TYPE_COLORS[doc.type] ?? '#f5f1ea',
        }}
      >
        {isLink ? (
          <Icon name="arrow" size={16} stroke={2} />
        ) : (
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: 9, fontWeight: 800, letterSpacing: 1 }}>
            {doc.type}
          </span>
        )}
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {doc.name}
          {isLink && (
            <span style={{ marginLeft: 8, color: '#5fe39a', fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', fontWeight: 700 }}>
              ↗
            </span>
          )}
        </div>
        <div className="resp-hide-mobile" style={{ fontFamily: 'var(--font-sans)', fontSize: 11, color: '#7a7368', marginTop: 3 }}>
          {isLink ? (doc.desc ?? 'Opens in a new tab') : doc.pages ? `${doc.pages} pages` : ''}
        </div>
      </div>
      <div className="resp-hide-mobile" style={{ fontFamily: 'var(--font-sans)', fontSize: 11, color: '#9b9388', letterSpacing: 1, textTransform: 'uppercase' }}>
        {isLink ? 'Link' : doc.type}
      </div>
      <div className="resp-hide-mobile">
        <Pill tone={tone}>{doc.status}</Pill>
      </div>
      <div className="resp-hide-mobile" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: '#9b9388' }}>
        {doc.updated}
      </div>
      <div
        className="resp-hide-mobile"
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 11,
          color: '#7a7368',
          textAlign: 'right',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          justifyContent: 'flex-end',
        }}
      >
        <span>{doc.size}</span>
        <span style={{ color: '#f5f1ea' }} aria-hidden>
          {isLink ? <Icon name="arrow" size={14} /> : <Icon name="download" size={14} />}
        </span>
      </div>
    </>
  );

  if (isLink) {
    return (
      <a
        href={doc.url}
        target="_blank"
        rel="noopener noreferrer"
        style={sharedStyle}
        onMouseEnter={(e) => (e.currentTarget.style.background = '#23201c')}
        onMouseLeave={(e) => (e.currentTarget.style.background = '#1c1916')}
      >
        {inner}
      </a>
    );
  }
  return <div style={sharedStyle}>{inner}</div>;
}
