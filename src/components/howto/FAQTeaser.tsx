import { Icon } from '@/components/portal/Icon';

// Placeholder FAQ list. Items are intentionally non-interactive — no destination
// or handler exists yet, so we render them as <li> rows, not buttons or links.
const FAQS: readonly string[] = [
  'What steps do I need to complete before booking my studio session?',
  'What is a pre-shoot call?',
  'What will I receive in my post-shoot email?',
  'What deliverables will I receive?',
  'What happens after my episode is approved?',
  'Can I request changes to my Trailer, Reels, or Social Clips?',
];

export function FAQTeaser() {
  return (
    <div
      className="resp-card-pad"
      style={{
        padding: '24px 26px',
        borderRadius: 14,
        background: '#1c1916',
        border: '1px solid rgba(245,241,234,0.08)',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 10,
          letterSpacing: 2.5,
          textTransform: 'uppercase',
          color: '#9b9388',
          marginBottom: 8,
        }}
      >
        Frequent questions
      </div>
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 24,
          lineHeight: 1.05,
          letterSpacing: 0.3,
          marginBottom: 16,
        }}
      >
        FAQ
      </div>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 6 }}>
        {FAQS.map((q, i) => (
          <li
            key={q}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              padding: '10px 0',
              borderTop: i ? '1px solid rgba(245,241,234,0.06)' : 'none',
              fontFamily: 'var(--font-sans)',
              fontSize: 13,
              color: 'rgba(245,241,234,0.85)',
            }}
          >
            <span style={{ flex: 1, minWidth: 0, paddingRight: 8 }}>{q}</span>
            <span aria-hidden style={{ color: '#7a7368', display: 'inline-flex' }}>
              <Icon name="chevron" size={13} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
