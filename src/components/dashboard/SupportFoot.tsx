import { EmailSupportCard } from '@/components/portal/EmailSupportCard';

export function SupportFoot() {
  return (
    <section
      className="resp-pad resp-stack"
      style={{
        padding: '60px clamp(20px, 5vw, 64px) 80px',
        display: 'grid',
        gridTemplateColumns: '1.4fr 1fr',
        gap: 36,
        alignItems: 'flex-start',
      }}
    >
      <div>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: '#9b9388', marginBottom: 6 }}>
          Questions, anytime
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 42px)', lineHeight: 1, margin: '0 0 16px', letterSpacing: 0.3 }}>
          We&rsquo;re with you at every stage.
        </h2>
        <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 18, color: 'rgba(245,241,234,0.78)', lineHeight: 1.5, maxWidth: 560, margin: 0 }}>
          From your first onboarding call through ongoing support after launch, our team is reachable by email — and replies the same day.
        </p>
      </div>
      <EmailSupportCard variant="full" kicker="Email support" title="Always reachable" />
    </section>
  );
}
