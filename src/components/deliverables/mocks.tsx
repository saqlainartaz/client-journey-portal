import { Icon } from '@/components/portal/Icon';

export function PosterMock() {
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(120% 100% at 50% 20%, #3a0306 0%, #0a0908 70%)' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.18,
          mixBlendMode: 'overlay',
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '3px 3px',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '10%',
          top: '-10%',
          width: '80%',
          height: '80%',
          background: 'radial-gradient(closest-side, rgba(228,36,44,0.45), transparent 70%)',
          filter: 'blur(12px)',
        }}
      />
      <svg
        viewBox="0 0 200 80"
        preserveAspectRatio="none"
        style={{ position: 'absolute', left: 0, right: 0, bottom: 0, width: '100%', height: '45%', opacity: 0.7 }}
      >
        <polygon
          fill="#000"
          points="0,80 0,55 16,55 16,40 30,40 30,28 48,28 48,48 64,48 64,32 88,32 88,15 110,15 110,42 134,42 134,28 156,28 156,52 180,52 180,32 200,32 200,80"
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          top: 10,
          left: 12,
          right: 12,
          fontFamily: 'var(--font-sans)',
          fontSize: 7,
          letterSpacing: 1.5,
          color: 'rgba(255,255,255,0.65)',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span>INSIDE SUCCESS · STUDIOS</span>
        <span>EP 01</span>
      </div>
      <div style={{ position: 'absolute', left: 14, right: 14, bottom: 14, color: '#fff' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: 0.88, letterSpacing: 0.3 }}>
          <div>THE</div>
          <div>ARCHITECT</div>
        </div>
        <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 9, color: 'rgba(255,255,255,0.8)', marginTop: 4 }}>
          A founder series.
        </div>
        <div style={{ marginTop: 6, height: 2, width: 30, background: 'var(--accent)', boxShadow: '0 0 8px var(--accent)' }} />
      </div>
    </div>
  );
}

export function CastPageMock() {
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#0e0d0c' }}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 16,
          background: '#1c1916',
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          padding: '0 8px',
          borderBottom: '1px solid rgba(245,241,234,0.06)',
        }}
      >
        <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#3a3530' }} />
        <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#3a3530' }} />
        <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#3a3530' }} />
        <span style={{ marginLeft: 12, fontFamily: 'var(--font-sans)', fontSize: 6, color: '#5a5048', letterSpacing: 1 }}>
          insidesuccess.tv/the-architect
        </span>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 16,
          left: 0,
          right: 0,
          height: '55%',
          background: 'linear-gradient(135deg, #2a0306, #0a0908)',
          padding: '14px 16px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
        }}
      >
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 6, letterSpacing: 1.5, color: 'rgba(255,255,255,0.55)', marginBottom: 6 }}>
          FOUNDER SERIES · EP 01
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, lineHeight: 0.95, color: '#fff', letterSpacing: 0.3 }}>
          THE ARCHITECT
        </div>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 7, color: 'rgba(255,255,255,0.7)', marginTop: 5 }}>
          Marcus Chen · Atlas Ventures
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 8,
          left: 8,
          right: 8,
          top: '72%',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 4,
        }}
      >
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ background: '#1c1916', borderRadius: 2, border: '1px solid rgba(245,241,234,0.06)' }} />
        ))}
      </div>
    </div>
  );
}

export function PressMock() {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 14,
        background: '#f5f1ea',
        borderRadius: 4,
        padding: '14px 16px',
        boxShadow: '0 12px 28px -10px rgba(0,0,0,0.5)',
      }}
    >
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 6, letterSpacing: 2, color: '#9b9388', marginBottom: 8 }}>
        FOR IMMEDIATE RELEASE
      </div>
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 13,
          lineHeight: 1,
          color: '#0e0d0c',
          marginBottom: 8,
          letterSpacing: 0.2,
        }}
      >
        ATLAS VENTURES FOUNDER TO HEADLINE NEW INSIDE SUCCESS SERIES
      </div>
      <div style={{ display: 'grid', gap: 3 }}>
        {[100, 92, 86, 78, 90, 82, 72, 86].map((w, i) => (
          <div key={i} style={{ height: 2, background: 'rgba(20,19,18,0.10)', borderRadius: 1, width: `${w}%` }} />
        ))}
      </div>
      <div style={{ position: 'absolute', bottom: 8, left: 16, right: 16, fontFamily: 'var(--font-sans)', fontSize: 5, color: '#9b9388', letterSpacing: 1 }}>
        Page 1 of 3 · Confidential
      </div>
    </div>
  );
}

export function GraphicsMock() {
  const swatches = [
    { bg: 'linear-gradient(135deg, var(--accent), #8b0509)', label: 'PRIMARY', dark: false },
    { bg: '#0e0d0c', label: 'INK', dark: false },
    { bg: '#f5f1ea', label: 'PAPER', dark: true },
    { bg: 'linear-gradient(135deg, #2a2520, #1c1916)', label: 'CHROME', dark: false },
  ];
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        padding: 14,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 6,
        background: '#13110f',
      }}
    >
      {swatches.map((s, i) => (
        <div
          key={i}
          style={{
            borderRadius: 6,
            background: s.bg,
            position: 'relative',
            boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.04)',
          }}
        >
          <span
            style={{
              position: 'absolute',
              bottom: 6,
              left: 8,
              fontFamily: 'var(--font-sans)',
              fontSize: 7,
              fontWeight: 700,
              letterSpacing: 1.5,
              color: s.dark ? '#0e0d0c' : '#fff',
              opacity: 0.85,
            }}
          >
            {s.label}
          </span>
          {i === 0 && (
            <span style={{ position: 'absolute', top: 8, right: 8, fontFamily: 'var(--font-display)', fontSize: 11, color: '#fff', letterSpacing: 0.5 }}>
              AV
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export function TrailerMock() {
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(80% 60% at 50% 50%, #2a0306, #0a0908 70%)' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.18,
          mixBlendMode: 'overlay',
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '3px 3px',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: 46,
          height: 46,
          borderRadius: '50%',
          background: 'rgba(245,241,234,0.10)',
          border: '1.5px solid rgba(245,241,234,0.40)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(8px)',
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: '50%',
            background: 'var(--accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="play" size={11} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 14, right: 14, bottom: 14 }}>
        <div style={{ height: 2, background: 'rgba(255,255,255,0.15)', borderRadius: 1, overflow: 'hidden', marginBottom: 6 }}>
          <div style={{ width: '30%', height: '100%', background: 'var(--accent)' }} />
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: 7,
            color: 'rgba(255,255,255,0.65)',
            letterSpacing: 1,
          }}
        >
          <span>0:32</span>
          <span>1:48</span>
        </div>
      </div>
      <div style={{ position: 'absolute', top: 12, left: 14, fontFamily: 'var(--font-sans)', fontSize: 7, letterSpacing: 1.5, color: 'rgba(255,255,255,0.65)' }}>
        TRAILER · 1:48
      </div>
    </div>
  );
}

export function ReelsMock() {
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#0a0908', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div
        style={{
          position: 'relative',
          height: '92%',
          aspectRatio: '9 / 16',
          background: 'linear-gradient(180deg, #2a0306, #0a0908)',
          borderRadius: 14,
          border: '1.5px solid #2a2520',
          overflow: 'hidden',
          boxShadow: '0 20px 40px -12px rgba(0,0,0,0.6)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.15,
            mixBlendMode: 'overlay',
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '3px 3px',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 8px',
            fontFamily: 'var(--font-sans)',
            fontSize: 6,
            color: '#fff',
          }}
        >
          <span>9:41</span>
          <span style={{ display: 'flex', gap: 3 }}>
            <span>•••</span>
          </span>
        </div>
        <div style={{ position: 'absolute', right: 6, bottom: 34, display: 'flex', flexDirection: 'column', gap: 8, color: '#fff' }}>
          <span style={{ fontSize: 10 }}>♥</span>
          <span style={{ fontSize: 10 }}>💬</span>
          <span style={{ fontSize: 10 }}>↗</span>
        </div>
        <div style={{ position: 'absolute', left: 8, right: 30, bottom: 8, color: '#fff' }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 7, fontWeight: 700, marginBottom: 3 }}>
            @insidesuccess.tv
          </div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 6, opacity: 0.85, lineHeight: 1.3 }}>
            &ldquo;How I rebuilt from zero.&rdquo; — coming Aug 14
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '45%',
            transform: 'translate(-50%, -50%)',
            width: 24,
            height: 24,
            borderRadius: '50%',
            background: 'rgba(228,36,44,0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="play" size={8} />
        </div>
      </div>
    </div>
  );
}

export function SocialMock() {
  const bgs = [
    'linear-gradient(135deg, #2a0306, #0a0908)',
    'linear-gradient(135deg, #1c1916, #0e0d0c)',
    'linear-gradient(135deg, rgba(228,36,44,0.8), #2a0306)',
  ];
  const captions = ['THE', 'ARCHI', 'TECT'];
  return (
    <div style={{ position: 'absolute', inset: 14, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
      {bgs.map((bg, i) => (
        <div
          key={i}
          style={{
            aspectRatio: '1 / 1',
            background: bg,
            borderRadius: 4,
            position: 'relative',
            overflow: 'hidden',
            boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.06)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              opacity: 0.15,
              mixBlendMode: 'overlay',
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)',
              backgroundSize: '3px 3px',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 6,
              bottom: 6,
              right: 6,
              fontFamily: 'var(--font-display)',
              fontSize: 9,
              color: '#fff',
              lineHeight: 0.95,
            }}
          >
            {captions[i]}
          </div>
          <div
            style={{
              position: 'absolute',
              top: 6,
              right: 6,
              width: 8,
              height: 2,
              background: 'var(--accent)',
              boxShadow: '0 0 4px var(--accent)',
            }}
          />
        </div>
      ))}
    </div>
  );
}
