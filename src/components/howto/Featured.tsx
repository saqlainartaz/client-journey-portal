import { Icon } from '@/components/portal/Icon';
import type { GuideEntry } from './guides-data';

function BookMock({ guide }: { guide: GuideEntry }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        borderRadius: 10,
        transform: 'rotate(-3deg)',
        background: 'linear-gradient(135deg, #f5f1ea 0%, #e8e2d6 100%)',
        boxShadow: '0 30px 60px -20px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(255,255,255,0.4)',
        padding: '22px 20px',
        color: '#0e0d0c',
        overflow: 'hidden',
      }}
    >
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 9, letterSpacing: 2, color: '#9b9388', marginBottom: 10 }}>
        INSIDE SUCCESS
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: 0.95, marginBottom: 8, letterSpacing: 0.3 }}>
        {guide.title}
      </div>
      <div
        style={{
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic',
          fontSize: 11,
          color: '#5a5048',
          lineHeight: 1.4,
          marginBottom: 16,
        }}
      >
        How-to guide #{String(guide.n).padStart(2, '0')}
      </div>
      <div style={{ display: 'grid', gap: 5 }}>
        {guide.topics.slice(0, 3).map((t, i) => (
          <div
            key={t}
            style={{ height: 4, background: 'rgba(20,19,18,0.12)', borderRadius: 1, width: `${90 - i * 10}%` }}
          />
        ))}
      </div>
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: '#c8161d' }} />
    </div>
  );
}

export function Featured({ guide }: { guide: GuideEntry }) {
  return (
    <section
      className="resp-card-pad"
      style={{
        padding: '36px 40px',
        borderRadius: 16,
        marginTop: 8,
        marginBottom: 40,
        background: 'linear-gradient(135deg, rgba(228,36,44,0.14), #1c1916 60%)',
        border: '1px solid rgba(228,36,44,0.25)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden
        style={{
          position: 'absolute',
          right: -100,
          top: -80,
          width: 340,
          height: 340,
          background: 'radial-gradient(circle, var(--accent), transparent 60%)',
          opacity: 0.25,
          filter: 'blur(10px)',
          pointerEvents: 'none',
        }}
      />

      <div
        className="resp-stack"
        style={{
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          gap: 32,
          alignItems: 'center',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <span
              style={{
                display: 'inline-block',
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: 'var(--accent)',
                boxShadow: '0 0 12px var(--accent)',
              }}
            />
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
              For where you are now
            </span>
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(34px, 5vw, 48px)',
              lineHeight: 1.05,
              margin: '0 0 22px',
              letterSpacing: 0.3,
              paddingBottom: 4,
            }}
          >
            {guide.title}
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 18,
              color: 'rgba(245,241,234,0.85)',
              lineHeight: 1.5,
              margin: '0 0 22px',
              maxWidth: 560,
            }}
          >
            {guide.blurb}
          </p>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
            {/* Decorative pill — no destination yet. Highlighted row below is the real entry point. */}
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '12px 22px',
                borderRadius: 999,
                background: 'var(--accent)',
                color: '#fff',
                fontFamily: 'var(--font-sans)',
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: 1.5,
                textTransform: 'uppercase',
              }}
            >
              Read guide <Icon name="arrow" size={12} />
            </span>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: 11, color: '#9b9388', letterSpacing: 0.5 }}>
              {guide.minutes} min read · {guide.topics.length} sections
            </span>
          </div>
        </div>

        <div className="resp-hide-mobile" style={{ position: 'relative', width: 200, height: 240 }}>
          <BookMock guide={guide} />
        </div>
      </div>
    </section>
  );
}
