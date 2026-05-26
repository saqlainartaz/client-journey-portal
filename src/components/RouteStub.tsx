import type { ReactNode } from 'react';

export function RouteStub({
  title,
  prototypeSource,
  children,
}: {
  title: string;
  prototypeSource: string;
  children?: ReactNode;
}) {
  return (
    <main
      style={{
        minHeight: 'calc(100vh - 56px)',
        padding: '64px 32px',
        maxWidth: 960,
        margin: '0 auto',
        color: 'var(--paper-1)',
        fontFamily: 'var(--font-sans)',
      }}
    >
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(40px, 6vw, 72px)',
          lineHeight: 1,
          letterSpacing: -0.5,
          margin: 0,
          textTransform: 'uppercase',
        }}
      >
        {title}
      </h1>
      <p style={{ marginTop: 24, color: 'var(--mute-1)', fontSize: 15 }}>
        Coming next: port{' '}
        <code
          style={{
            fontFamily: 'var(--font-mono)',
            color: 'var(--paper-2)',
            background: 'var(--ink-3)',
            padding: '2px 6px',
            borderRadius: 3,
          }}
        >
          {prototypeSource}
        </code>
        .
      </p>
      {children}
    </main>
  );
}
