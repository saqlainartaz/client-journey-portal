export function ISLogo({ height = 20, color = '#fff' }: { height?: number; color?: string }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        height,
        color,
        fontFamily: 'var(--font-display)',
        letterSpacing: 0.5,
        lineHeight: 1,
      }}
    >
      <span style={{ fontSize: height * 0.95, fontWeight: 400 }}>INS</span>
      <span
        aria-hidden
        style={{
          display: 'inline-block',
          width: height * 0.75,
          height: height * 0.85,
          background: color,
          position: 'relative',
          borderRadius: 1,
        }}
      >
        <span style={{ position: 'absolute', inset: '14% 18%', background: 'var(--ink-0)', borderRadius: 1 }} />
        <span style={{ position: 'absolute', left: '10%', right: '10%', top: '8%', height: '8%', background: color, opacity: 0.7 }} />
        <span style={{ position: 'absolute', left: '10%', right: '10%', bottom: '8%', height: '8%', background: color, opacity: 0.7 }} />
      </span>
      <span style={{ fontSize: height * 0.95, fontWeight: 400 }}>DE</span>
      <span style={{ fontSize: height * 0.95, fontWeight: 400, marginLeft: height * 0.35 }}>SUCCESS</span>
    </div>
  );
}
