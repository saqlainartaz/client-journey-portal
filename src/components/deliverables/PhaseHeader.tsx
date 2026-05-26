export function PhaseHeader({
  n,
  kicker,
  title,
  blurb,
  noRev,
}: {
  n: number;
  kicker: string;
  title: string;
  blurb: string;
  noRev?: boolean;
}) {
  return (
    <div
      style={{
        marginBottom: 18,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        gap: 16,
        flexWrap: 'wrap',
      }}
    >
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: '#9b9388', letterSpacing: 1.5 }}>
            0{n}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 11,
              letterSpacing: 2.5,
              textTransform: 'uppercase',
              color: 'var(--accent)',
              fontWeight: 700,
            }}
          >
            {kicker}
          </span>
          {noRev && (
            <span
              style={{
                padding: '3px 9px',
                borderRadius: 999,
                background: 'rgba(245,241,234,0.06)',
                border: '1px solid rgba(245,241,234,0.10)',
                fontFamily: 'var(--font-sans)',
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: 1.5,
                textTransform: 'uppercase',
                color: '#9b9388',
              }}
            >
              No revisions
            </span>
          )}
        </div>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 3.6vw, 36px)',
            margin: 0,
            letterSpacing: 0.3,
            lineHeight: 1.05,
          }}
        >
          {title}
        </h2>
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: 15,
            color: 'rgba(245,241,234,0.72)',
            marginTop: 6,
            maxWidth: 640,
          }}
        >
          {blurb}
        </div>
      </div>
    </div>
  );
}
