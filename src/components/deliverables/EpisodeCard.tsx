import { Icon } from '@/components/portal/Icon';
import { CLIENT, type Deliverable, type DeliverableStatus } from '@/lib/portal-data';
import { STATUS_STYLE } from './Card';

type EpisodeWithStatus = Deliverable & { status: DeliverableStatus };

function EpisodeVisual({ status }: { status: DeliverableStatus }) {
  const isReview = status === 'in-review';
  return (
    <div
      style={{
        position: 'relative',
        minHeight: 380,
        overflow: 'hidden',
        background: 'radial-gradient(120% 80% at 30% 20%, #2a0306 0%, #0a0a0b 70%)',
      }}
    >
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
          left: '30%',
          top: '20%',
          width: '60%',
          height: '60%',
          background: 'radial-gradient(closest-side, rgba(228,36,44,0.4), transparent 70%)',
          filter: 'blur(20px)',
        }}
      />
      <svg
        viewBox="0 0 600 220"
        preserveAspectRatio="none"
        style={{ position: 'absolute', left: 0, right: 0, bottom: 0, width: '100%', height: '45%', opacity: 0.7 }}
      >
        <polygon
          fill="#000"
          points="0,220 0,160 40,160 40,120 80,120 80,80 110,80 110,140 150,140 150,100 190,100 190,60 230,60 230,130 270,130 270,90 310,90 310,40 350,40 350,110 400,110 400,70 440,70 440,140 480,140 480,90 520,90 520,150 560,150 560,110 600,110 600,220"
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: 96,
          height: 96,
          borderRadius: '50%',
          background: 'rgba(245,241,234,0.06)',
          border: '1.5px solid rgba(245,241,234,0.30)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
        }}
      >
        <div
          style={{
            width: 60,
            height: 60,
            borderRadius: '50%',
            background: 'var(--accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 30px rgba(228,36,44,0.6)',
          }}
        >
          <Icon name="play" size={22} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 24, bottom: 20, right: 24, color: '#fff' }}>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 9, letterSpacing: 2.5, color: 'rgba(255,255,255,0.65)', marginBottom: 6 }}>
          INSIDE SUCCESS STUDIOS · EPISODE 01
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 34, lineHeight: 0.95, letterSpacing: 0.3, marginBottom: 6 }}>
          {CLIENT.show.toUpperCase()}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: 'var(--font-sans)',
            fontSize: 11,
            color: 'rgba(255,255,255,0.7)',
            letterSpacing: 0.5,
          }}
        >
          <span>{CLIENT.name}</span>
          {isReview && (
            <span style={{ color: 'var(--accent)', fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase' }}>
              Round 1 · review
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function EpisodeCard({ d }: { d: EpisodeWithStatus }) {
  const isDelivered = d.status === 'delivered';
  const isReview = d.status === 'in-review';
  const isQueued = d.status === 'queued';
  const tone = STATUS_STYLE[d.status];

  return (
    <section
      className="resp-card-pad"
      style={{
        marginBottom: 60,
        borderRadius: 18,
        overflow: 'hidden',
        background: '#0a0908',
        border: '1px solid rgba(245,241,234,0.08)',
        boxShadow: '0 40px 80px -30px rgba(0,0,0,0.7)',
        position: 'relative',
      }}
    >
      <div className="resp-2col" style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr' }}>
        <EpisodeVisual status={d.status} />

        <div style={{ padding: '42px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
            <span
              style={{
                display: 'inline-block',
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: tone.color,
                boxShadow: isReview ? '0 0 12px var(--accent)' : 'none',
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 11,
                letterSpacing: 2.5,
                textTransform: 'uppercase',
                color: tone.color,
                fontWeight: 700,
              }}
            >
              Headline deliverable · {tone.label}
            </span>
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(42px, 5.5vw, 64px)',
              lineHeight: 0.95,
              margin: '0 0 16px',
              letterSpacing: 0.3,
            }}
          >
            Your episode.
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 17,
              color: 'rgba(245,241,234,0.78)',
              lineHeight: 1.5,
              margin: '0 0 28px',
              maxWidth: 480,
            }}
          >
            {isQueued && 'The full cut. We start production once your design assets are approved.'}
            {isReview && 'Round 1 is ready. Watch it on Frame.io and leave timestamped comments anywhere in the cut.'}
            {isDelivered && 'Approved and live. Your post-launch deliverables are spinning up.'}
          </p>

          {isReview && d.url && (
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <a
                href={d.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '14px 24px',
                  background: 'var(--accent)',
                  color: '#fff',
                  borderRadius: 999,
                  textDecoration: 'none',
                  fontFamily: 'var(--font-sans)',
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  textTransform: 'uppercase',
                  boxShadow: '0 14px 30px -12px rgba(228,36,44,0.6)',
                }}
              >
                <Icon name="play" size={11} /> Open in Frame.io <Icon name="external" size={12} />
              </a>
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: 11, color: '#9b9388', letterSpacing: 0.5 }}>
                Drop timestamped comments anywhere in the cut.
              </span>
            </div>
          )}
          {isDelivered && d.url && (
            <a
              href={d.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '14px 24px',
                background: '#5fe39a',
                color: '#0e0d0c',
                borderRadius: 999,
                textDecoration: 'none',
                alignSelf: 'flex-start',
                fontFamily: 'var(--font-sans)',
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: 1.5,
                textTransform: 'uppercase',
              }}
            >
              <Icon name="play" size={11} /> Watch episode <Icon name="external" size={12} />
            </a>
          )}
          {isQueued && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '12px 18px',
                background: 'rgba(245,241,234,0.04)',
                color: '#9b9388',
                borderRadius: 999,
                alignSelf: 'flex-start',
                border: '1px solid rgba(245,241,234,0.10)',
                fontFamily: 'var(--font-sans)',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: 1.5,
                textTransform: 'uppercase',
              }}
            >
              Available after design approval
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
