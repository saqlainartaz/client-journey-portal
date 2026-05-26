'use client';

import { useApp, type AppView } from './AppContext';
import { Icon, type IconName } from './Icon';

const ITEMS: { id: AppView; label: string; icon: IconName }[] = [
  { id: 'dashboard', label: 'Home', icon: 'home' },
  { id: 'activities', label: 'Journey', icon: 'calendar' },
  { id: 'deliverables', label: 'Package', icon: 'spark' },
  { id: 'documents', label: 'Docs', icon: 'doc' },
  { id: 'howto', label: 'How-to', icon: 'help' },
];

export function MobileBottomNav() {
  const app = useApp();
  return (
    <nav
      className="mobile-bottom-nav"
      style={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 40,
        display: 'none',
        padding: '10px 8px calc(10px + env(safe-area-inset-bottom))',
        background: 'rgba(14,13,12,0.92)',
        backdropFilter: 'blur(16px)',
        borderTop: '1px solid rgba(245,241,234,0.08)',
      }}
    >
      {ITEMS.map((it) => {
        const active = app.view === it.id || (it.id === 'activities' && app.view === 'milestone');
        return (
          <button
            key={it.id}
            onClick={() => app.goto(it.id)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              padding: '6px 0',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: active ? '#f5f1ea' : '#7a7368',
            }}
          >
            <Icon name={it.icon} size={20} />
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 10,
                fontWeight: active ? 700 : 500,
                letterSpacing: 0.5,
              }}
            >
              {it.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
