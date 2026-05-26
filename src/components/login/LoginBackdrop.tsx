export function LoginBackdrop() {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 1, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(80% 60% at 80% 30%, rgba(228,36,44,0.20), transparent 60%), radial-gradient(60% 50% at 10% 90%, rgba(228,36,44,0.10), transparent 70%), #0c0b0a',
        }}
      />
      <svg
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
        style={{ position: 'absolute', left: 0, right: 0, bottom: 0, width: '100%', height: '42%', opacity: 0.6 }}
      >
        <polygon
          fill="#000"
          points="0,400 0,300 60,300 60,250 110,250 110,200 150,200 150,260 200,260 200,210 260,210 260,160 320,160 320,230 380,230 380,180 440,180 440,120 510,120 510,200 570,200 570,150 640,150 640,90 710,90 710,170 780,170 780,140 850,140 850,90 920,90 920,200 990,200 990,140 1060,140 1060,180 1130,180 1130,110 1200,110 1200,180 1270,180 1270,150 1340,150 1340,210 1440,210 1440,400"
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          mixBlendMode: 'overlay',
          opacity: 0.08,
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '3px 3px',
        }}
      />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 60%, rgba(12,11,10,0.7))' }} />
    </div>
  );
}

export function AvatarInline({ initials }: { initials: string }) {
  return (
    <div
      style={{
        width: 38,
        height: 38,
        borderRadius: '50%',
        background: 'linear-gradient(135deg,#3a3530,#1a1714)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-sans)',
        fontWeight: 700,
        fontSize: 13,
        color: '#f5f1ea',
        boxShadow: 'inset 0 0 0 1px rgba(245,241,234,0.08)',
      }}
    >
      {initials}
    </div>
  );
}
