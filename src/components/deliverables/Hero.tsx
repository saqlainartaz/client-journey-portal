import type { PackageTier } from '@/lib/portal-data';

function ProgressBlock({ delivered, inReview, total }: { delivered: number; inReview: number; total: number }) {
  const deliveredPct = (delivered / total) * 100;
  const inReviewPct = (inReview / total) * 100;
  const coming = total - delivered - inReview;
  return (
    <div
      style={{
        padding: '20px 24px',
        borderRadius: 14,
        minWidth: 300,
        background: '#1c1916',
        border: '1px solid rgba(245,241,234,0.08)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 14 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 48, lineHeight: 0.85, color: '#5fe39a' }}>
          {delivered}
        </span>
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: '#9b9388' }}>of {total} delivered</span>
      </div>
      <div
        style={{
          height: 6,
          background: 'rgba(245,241,234,0.08)',
          borderRadius: 3,
          overflow: 'hidden',
          position: 'relative',
          marginBottom: 14,
        }}
      >
        <div style={{ width: `${deliveredPct}%`, height: '100%', background: '#5fe39a' }} />
        <div
          style={{
            position: 'absolute',
            left: `${deliveredPct}%`,
            width: `${inReviewPct}%`,
            height: '100%',
            background: 'var(--accent)',
          }}
        />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontFamily: 'var(--font-sans)', fontSize: 11, color: '#9b9388' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#5fe39a' }} /> {delivered} delivered
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)' }} /> {inReview} in review
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#3a3530' }} /> {coming} coming
        </span>
      </div>
    </div>
  );
}

export function Hero({
  pkg,
  delivered,
  inReview,
  total,
}: {
  pkg: PackageTier;
  delivered: number;
  inReview: number;
  total: number;
}) {
  return (
    <header
      className="resp-stack"
      style={{
        marginBottom: 36,
        display: 'grid',
        gridTemplateColumns: '1fr auto',
        gap: 32,
        alignItems: 'flex-end',
        flexWrap: 'wrap',
      }}
    >
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14, flexWrap: 'wrap' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '7px 14px',
              borderRadius: 999,
              background: 'linear-gradient(135deg, var(--accent), #8b0509)',
              color: '#fff',
              fontFamily: 'var(--font-sans)',
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: 2.5,
              textTransform: 'uppercase',
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff' }} />
            {pkg} package
          </span>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: 2.5, textTransform: 'uppercase', color: '#9b9388' }}>
            Your deliverables
          </span>
        </div>
        <h1
          className="resp-hero"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(48px, 7vw, 78px)',
            lineHeight: 1,
            margin: '0 0 22px',
            letterSpacing: 0.3,
            paddingBottom: 4,
          }}
        >
          Everything we&rsquo;re making for you.
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: 18,
            color: 'rgba(245,241,234,0.78)',
            lineHeight: 1.5,
            margin: 0,
            maxWidth: 660,
          }}
        >
          Eight assets across three phases. Watch them light up as we ship them.
        </p>
      </div>

      <ProgressBlock delivered={delivered} inReview={inReview} total={total} />
    </header>
  );
}
