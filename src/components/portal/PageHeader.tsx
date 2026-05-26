import type { ReactNode } from 'react';

export function PageHeader({
  kicker,
  title,
  sub,
  right,
}: {
  kicker?: string;
  title: ReactNode;
  sub?: ReactNode;
  right?: ReactNode;
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 24,
        marginBottom: 28,
        flexWrap: 'wrap',
      }}
    >
      <div>
        {kicker && (
          <div
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 11,
              letterSpacing: 3,
              textTransform: 'uppercase',
              color: '#9b9388',
              marginBottom: 10,
            }}
          >
            {kicker}
          </div>
        )}
        <h1
          className="resp-hero"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 64,
            lineHeight: 1,
            margin: '0 0 14px',
            letterSpacing: 0.4,
            paddingBottom: 4,
          }}
        >
          {title}
        </h1>
        {sub && (
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 18,
              color: 'rgba(245,241,234,0.78)',
              maxWidth: 640,
            }}
          >
            {sub}
          </div>
        )}
      </div>
      {right}
    </div>
  );
}
