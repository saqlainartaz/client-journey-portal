function Tip({ title, body }: { title: string; body: string }) {
  return (
    <div style={{ paddingLeft: 16, borderLeft: '2px solid var(--accent)' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: 1.1, letterSpacing: 0.2, marginBottom: 6 }}>
        {title}
      </div>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'rgba(245,241,234,0.78)', lineHeight: 1.5 }}>
        {body}
      </div>
    </div>
  );
}

export function ImportantToKnow() {
  return (
    <div
      className="resp-card-pad"
      style={{
        padding: '30px 32px',
        borderRadius: 14,
        background: 'linear-gradient(180deg, rgba(228,36,44,0.06), #1c1916)',
        border: '1px solid rgba(245,241,234,0.08)',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 11,
          letterSpacing: 3,
          textTransform: 'uppercase',
          color: 'var(--accent)',
          fontWeight: 700,
          marginBottom: 6,
        }}
      >
        Worth knowing
      </div>
      <h2
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(24px, 3vw, 30px)',
          margin: '0 0 22px',
          letterSpacing: 0.3,
        }}
      >
        Three things about your package
      </h2>
      <div style={{ display: 'grid', gap: 18 }}>
        <Tip
          title="Design comes first"
          body="Your Poster, Cast Page, and Press Release are built from your onboarding form. The Poster typically receives the most feedback — keep edit requests clear."
        />
        <Tip
          title="Episode edits live in Frame.io"
          body="Use timestamped comments. Once submitted, your editor picks them up and sends an updated cut."
        />
        <Tip
          title="Post-launch is final"
          body="Trailer, Reels, and Social Clips are cut from your final approved episode and have no revision rounds. Approve the episode carefully."
        />
      </div>
    </div>
  );
}
