'use client';

import { useApp, type AppView } from './AppContext';
import { Icon } from './Icon';

export function BackButton({
  to = 'dashboard',
  label = 'Back to overview',
}: {
  to?: AppView;
  label?: string;
}) {
  const app = useApp();
  return (
    <button
      onClick={() => app.goto(to)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '8px 14px',
        borderRadius: 999,
        background: 'transparent',
        color: '#f5f1ea',
        border: '1px solid rgba(245,241,234,0.10)',
        cursor: 'pointer',
        fontFamily: 'var(--font-sans)',
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: 1.5,
        textTransform: 'uppercase',
      }}
    >
      <span style={{ display: 'inline-block', transform: 'rotate(180deg)' }}>
        <Icon name="arrow" size={12} />
      </span>{' '}
      {label}
    </button>
  );
}
