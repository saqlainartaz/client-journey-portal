'use client';

import { useEffect, useRef, useState } from 'react';
import { CLIENT, SUPPORT } from '@/lib/portal-data';
import { useApp, type AppView } from './AppContext';
import { Avatar } from './Avatar';
import { Icon } from './Icon';
import { ISLogo } from './ISLogo';
import { ProfileMenu } from './ProfileMenu';

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'dashboard', label: 'Overview' },
  { id: 'activities', label: 'Activities' },
  { id: 'deliverables', label: 'Deliverables' },
  { id: 'documents', label: 'Documents' },
  { id: 'howto', label: 'How-to' },
];

export function TopNav() {
  const app = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onEsc);
    };
  }, [menuOpen]);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 30,
        padding: '18px clamp(20px, 5vw, 56px)',
        display: 'flex',
        alignItems: 'center',
        gap: 32,
        background: scrolled ? 'rgba(14,13,12,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(245,241,234,0.06)' : '1px solid transparent',
        transition: 'all .25s ease',
      }}
    >
      <div style={{ cursor: 'pointer' }} onClick={() => app.goto('dashboard')}>
        <ISLogo height={18} />
      </div>

      <nav className="topnav-desktop" style={{ display: 'flex', gap: 28, marginLeft: 16 }}>
        {NAV_ITEMS.map((it) => {
          const active = app.view === it.id || (it.id === 'activities' && app.view === 'milestone');
          return (
            <a
              key={it.id}
              onClick={() => app.goto(it.id)}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 12,
                fontWeight: active ? 700 : 500,
                color: active ? '#f5f1ea' : '#9b9388',
                letterSpacing: 1.5,
                textTransform: 'uppercase',
                borderBottom: active ? '1.5px solid var(--accent)' : '1.5px solid transparent',
                paddingBottom: 6,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              {it.label}
            </a>
          );
        })}
      </nav>

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
        <a
          href={`mailto:${SUPPORT.email}`}
          className="topnav-support"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 14px',
            borderRadius: 999,
            color: '#f5f1ea',
            textDecoration: 'none',
            border: '1px solid rgba(245,241,234,0.10)',
            fontFamily: 'var(--font-sans)',
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: 1.5,
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          <Icon name="mail" size={13} />
          <span className="topnav-support-label" style={{ whiteSpace: 'nowrap' }}>Email support</span>
        </a>
        <button
          type="button"
          onClick={() => app.setSubmitOpen(true)}
          className="topnav-submit"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 14px',
            borderRadius: 999,
            background: 'var(--accent)',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
            fontFamily: 'var(--font-sans)',
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 1.5,
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            boxShadow: '0 6px 16px -6px rgba(228,36,44,0.5)',
          }}
        >
          <Icon name="link" size={13} />
          <span className="topnav-submit-label" style={{ whiteSpace: 'nowrap' }}>Submit links</span>
        </button>
        <div
          className="topnav-user"
          ref={menuRef}
          style={{ position: 'relative', paddingLeft: 10, borderLeft: '1px solid rgba(245,241,234,0.08)' }}
        >
          <button
            onClick={() => setMenuOpen((o) => !o)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: 4,
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: '#f5f1ea',
            }}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
          >
            <Avatar initials={CLIENT.initials} size={34} tone="neutral" />
            <div className="topnav-user-meta" style={{ lineHeight: 1.15, textAlign: 'left' }}>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 600 }}>{CLIENT.name}</div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, color: '#9b9388', letterSpacing: 0.5 }}>{CLIENT.company}</div>
            </div>
            <span
              className="topnav-user-meta"
              style={{
                display: 'inline-flex',
                transform: menuOpen ? 'rotate(180deg)' : 'none',
                transition: 'transform .15s ease',
                color: '#9b9388',
              }}
            >
              <Icon name="chevron" size={12} />
            </span>
          </button>

          {menuOpen && <ProfileMenu onClose={() => setMenuOpen(false)} />}
        </div>
      </div>
    </header>
  );
}
