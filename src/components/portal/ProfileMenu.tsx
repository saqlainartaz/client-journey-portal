'use client';

import { CLIENT } from '@/lib/portal-data';
import { useApp } from './AppContext';
import { Icon, type IconName } from './Icon';

type Item =
  | { label: string; icon: IconName; soon: true }
  | { label: string; icon: IconName; soon?: false; onClick: () => void };

export function ProfileMenu({ onClose }: { onClose: () => void }) {
  const app = useApp();

  const items: Item[] = [
    { label: 'Your profile', icon: 'user', soon: true },
    { label: 'Account settings', icon: 'settings', soon: true },
    { label: 'Help & guides', icon: 'help', onClick: () => { app.goto('howto'); onClose(); } },
  ];

  return (
    <div
      role="menu"
      style={{
        position: 'absolute',
        top: 'calc(100% + 10px)',
        right: 0,
        minWidth: 260,
        zIndex: 60,
        background: '#1c1916',
        border: '1px solid rgba(245,241,234,0.10)',
        borderRadius: 14,
        boxShadow: '0 24px 60px -20px rgba(0,0,0,0.6)',
        overflow: 'hidden',
      }}
    >
      <div style={{ padding: '18px 20px 14px', borderBottom: '1px solid rgba(245,241,234,0.08)' }}>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: '#7a7368', marginBottom: 4 }}>
          Signed in as
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, lineHeight: 1.1, letterSpacing: 0.2 }}>
          {CLIENT.name}
        </div>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: '#9b9388', marginTop: 3 }}>
          {CLIENT.company} · {app.packageName} package
        </div>
      </div>

      <div style={{ padding: 6 }}>
        {items.map((it) => (
          <button
            key={it.label}
            onClick={it.soon ? undefined : it.onClick}
            disabled={!!it.soon}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '10px 12px',
              borderRadius: 8,
              border: 'none',
              background: 'transparent',
              color: it.soon ? '#7a7368' : '#f5f1ea',
              cursor: it.soon ? 'not-allowed' : 'pointer',
              textAlign: 'left',
              fontFamily: 'var(--font-sans)',
              fontSize: 13,
              fontWeight: 500,
            }}
            onMouseEnter={(e) => {
              if (!it.soon) e.currentTarget.style.background = 'rgba(245,241,234,0.04)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
            }}
          >
            <Icon name={it.icon} size={15} />
            <span style={{ flex: 1 }}>{it.label}</span>
            {it.soon && (
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: 9, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: '#5a5048' }}>
                Soon
              </span>
            )}
          </button>
        ))}
      </div>

      <div style={{ padding: 6, borderTop: '1px solid rgba(245,241,234,0.08)' }}>
        <button
          onClick={() => { app.signOut(); onClose(); }}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '12px 12px',
            borderRadius: 8,
            border: 'none',
            background: 'transparent',
            color: 'var(--accent)',
            cursor: 'pointer',
            textAlign: 'left',
            fontFamily: 'var(--font-sans)',
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: 0.5,
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(228,36,44,0.08)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
        >
          <Icon name="arrow" size={15} />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );
}
