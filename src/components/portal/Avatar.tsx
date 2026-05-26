export function Avatar({
  initials,
  size = 32,
  tone = 'red',
}: {
  initials: string;
  size?: number;
  tone?: 'red' | 'neutral';
}) {
  const bg =
    tone === 'red'
      ? 'linear-gradient(135deg,#ff2d2d,#8b0509)'
      : 'linear-gradient(135deg,#3a3a42,#18181b)';
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: bg,
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-sans)',
        fontWeight: 700,
        fontSize: size * 0.38,
        letterSpacing: 0.5,
        boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
      }}
    >
      {initials}
    </div>
  );
}
