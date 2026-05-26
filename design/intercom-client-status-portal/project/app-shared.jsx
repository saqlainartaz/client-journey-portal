/* global React */
// app-shared.jsx — AppContext, AppShell (top nav + mobile nav), and shared cards.

const { createContext, useContext, useState, useEffect, useRef } = React;
const { CLIENT, SUPPORT, ISLogo, Icon, Avatar } = window;

const AppContext = createContext(null);
const useApp = () => useContext(AppContext);

// ─────────────────────────────  Top nav  ─────────────────────────────

const NAV_ITEMS = [
{ id: 'dashboard', label: 'Overview' },
{ id: 'activities', label: 'Activities' },
{ id: 'deliverables', label: 'Deliverables' },
{ id: 'documents', label: 'Documents' },
{ id: 'howto', label: 'How-to' }];


function TopNav() {
  const app = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    const onEsc = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onEsc);
    };
  }, [menuOpen]);

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 30,
      padding: '18px clamp(20px, 5vw, 56px)',
      display: 'flex', alignItems: 'center', gap: 32,
      background: scrolled ? 'rgba(14,13,12,0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(14px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(245,241,234,0.06)' : '1px solid transparent',
      transition: 'all .25s ease'
    }} data-comment-anchor="8c9a0201c8-header-30-5">
      <div style={{ cursor: 'pointer' }} onClick={() => app.goto('dashboard')}>
        <ISLogo height={18} />
      </div>

      <nav className="topnav-desktop" style={{ display: 'flex', gap: 28, marginLeft: 16 }}>
        {NAV_ITEMS.map((it) => {
          const active = app.view === it.id || it.id === 'activities' && app.view === 'milestone';
          return (
            <a key={it.id} onClick={() => app.goto(it.id)} style={{
              fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: active ? 700 : 500,
              color: active ? '#f5f1ea' : '#9b9388', letterSpacing: 1.5, textTransform: 'uppercase',
              borderBottom: active ? `1.5px solid var(--accent)` : '1.5px solid transparent',
              paddingBottom: 6, cursor: 'pointer', whiteSpace: 'nowrap'
            }}>{it.label}</a>);

        })}
      </nav>

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
        <a href={`mailto:${SUPPORT.email}`} style={{
          display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 999,
          color: '#f5f1ea', textDecoration: 'none', border: '1px solid rgba(245,241,234,0.10)',
          fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 600, letterSpacing: 1.5, textTransform: 'uppercase',
          whiteSpace: 'nowrap'
        }} className="topnav-support">
          <Icon name="mail" size={13} /> <span className="topnav-support-label" style={{ whiteSpace: 'nowrap' }}>Email support</span>
        </a>
        <button onClick={() => app.setSubmitOpen && app.setSubmitOpen(true)} style={{
          display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 999,
          background: 'var(--accent)', color: '#fff', border: 'none', cursor: 'pointer',
          fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase',
          whiteSpace: 'nowrap', boxShadow: '0 6px 16px -6px rgba(228,36,44,0.5)',
        }} className="topnav-submit">
          <Icon name="link" size={13} /> <span className="topnav-submit-label" style={{ whiteSpace: 'nowrap' }}>Submit links</span>
        </button>
        <div className="topnav-user" ref={menuRef} style={{ position:'relative', paddingLeft: 10, borderLeft: '1px solid rgba(245,241,234,0.08)' }}>
          <button onClick={() => setMenuOpen(o => !o)} style={{
            display: 'flex', alignItems: 'center', gap: 10, padding:4, background:'transparent', border:'none', cursor:'pointer', color:'#f5f1ea',
          }} aria-haspopup="menu" aria-expanded={menuOpen}>
            <Avatar initials={CLIENT.initials} size={34} tone="neutral" />
            <div style={{ lineHeight: 1.15, textAlign:'left' }} className="topnav-user-meta">
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 600 }}>{CLIENT.name}</div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, color: '#9b9388', letterSpacing: 0.5 }}>Atlas Ventures</div>
            </div>
            <span style={{display:'inline-flex', transform: menuOpen ? 'rotate(180deg)' : 'none', transition:'transform .15s ease', color:'#9b9388'}} className="topnav-user-meta">
              <Icon name="chevron" size={12}/>
            </span>
          </button>

          {menuOpen && <ProfileMenu onClose={() => setMenuOpen(false)}/>}
        </div>
      </div>
    </header>);

}

// ─────────────────────────  Profile menu  ─────────────────────────

function ProfileMenu({ onClose }) {
  const app = useApp();
  const items = [
    { label:'Your profile',    icon:'user',     soon:true },
    { label:'Account settings',icon:'settings', soon:true },
    { label:'Help & guides',   icon:'help',     onClick: () => { app.goto('howto'); onClose(); } },
  ];
  return (
    <div role="menu" style={{
      position:'absolute', top:'calc(100% + 10px)', right:0, minWidth:260, zIndex:60,
      background:'#1c1916', border:'1px solid rgba(245,241,234,0.10)', borderRadius:14,
      boxShadow:'0 24px 60px -20px rgba(0,0,0,0.6)', overflow:'hidden',
    }}>
      <div style={{padding:'18px 20px 14px', borderBottom:'1px solid rgba(245,241,234,0.08)'}}>
        <div style={{fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:2, textTransform:'uppercase', color:'#7a7368', marginBottom:4}}>Signed in as</div>
        <div style={{fontFamily:'var(--font-display)', fontSize:18, lineHeight:1.1, letterSpacing:0.2}}>{CLIENT.name}</div>
        <div style={{fontFamily:'var(--font-sans)', fontSize:12, color:'#9b9388', marginTop:3}}>Atlas Ventures · {(app.packageName || CLIENT.package)} package</div>
      </div>

      <div style={{padding:'6px'}}>
        {items.map(it => (
          <button key={it.label} onClick={it.onClick} disabled={it.soon}
            style={{
              width:'100%', display:'flex', alignItems:'center', gap:12,
              padding:'10px 12px', borderRadius:8, border:'none',
              background:'transparent', color: it.soon ? '#7a7368' : '#f5f1ea',
              cursor: it.soon ? 'not-allowed' : 'pointer', textAlign:'left',
              fontFamily:'var(--font-sans)', fontSize:13, fontWeight:500,
            }}
            onMouseEnter={e => { if (!it.soon) e.currentTarget.style.background='rgba(245,241,234,0.04)'; }}
            onMouseLeave={e => { e.currentTarget.style.background='transparent'; }}>
            <Icon name={it.icon} size={15}/>
            <span style={{flex:1}}>{it.label}</span>
            {it.soon && <span style={{fontFamily:'var(--font-sans)', fontSize:9, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase', color:'#5a5048'}}>Soon</span>}
          </button>
        ))}
      </div>

      <div style={{padding:'6px', borderTop:'1px solid rgba(245,241,234,0.08)'}}>
        <button onClick={() => { app.signOut && app.signOut(); onClose(); }}
          style={{
            width:'100%', display:'flex', alignItems:'center', gap:12,
            padding:'12px 12px', borderRadius:8, border:'none',
            background:'transparent', color:'var(--accent)', cursor:'pointer', textAlign:'left',
            fontFamily:'var(--font-sans)', fontSize:13, fontWeight:700, letterSpacing:0.5,
          }}
          onMouseEnter={e => { e.currentTarget.style.background='rgba(228,36,44,0.08)'; }}
          onMouseLeave={e => { e.currentTarget.style.background='transparent'; }}>
          <Icon name="arrow" size={15}/>
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );
}

// ──────────────────────────  Mobile bottom nav  ──────────────────────────

function MobileBottomNav() {
  const app = useApp();
  const items = [
  { id: 'dashboard', label: 'Home', icon: 'home' },
  { id: 'activities', label: 'Journey', icon: 'calendar' },
  { id: 'deliverables', label: 'Package', icon: 'spark' },
  { id: 'documents', label: 'Docs', icon: 'doc' },
  { id: 'howto', label: 'How-to', icon: 'help' }];

  return (
    <nav className="mobile-bottom-nav" style={{
      position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 40,
      display: 'none', // shown only via media query below
      padding: '10px 8px calc(10px + env(safe-area-inset-bottom))',
      background: 'rgba(14,13,12,0.92)', backdropFilter: 'blur(16px)',
      borderTop: '1px solid rgba(245,241,234,0.08)'
    }}>
      {items.map((it) => {
        const active = app.view === it.id || it.id === 'activities' && app.view === 'milestone';
        return (
          <button key={it.id} onClick={() => app.goto(it.id)} style={{
            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, padding: '6px 0',
            background: 'transparent', border: 'none', cursor: 'pointer',
            color: active ? '#f5f1ea' : '#7a7368'
          }}>
            <Icon name={it.icon} size={20} />
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: 10, fontWeight: active ? 700 : 500, letterSpacing: 0.5 }}>{it.label}</span>
          </button>);

      })}
    </nav>);

}

// ────────────────────────────  AppShell  ────────────────────────────

function AppShell({ children }) {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-canvas)', color: '#f5f1ea' }}>
      <ResponsiveStyles />
      <TopNav />
      <main style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        {children}
      </main>
      <MobileBottomNav />
    </div>);

}

function ResponsiveStyles() {
  return (
    <style>{`
      @media (max-width: 1200px) {
        .topnav-support-label { display:none !important; }
        .topnav-submit-label { display:none !important; }
        .topnav-user-meta { display:none !important; }
      }
      @media (max-width: 1024px) {
        .topnav-user { display:none !important; }
        .resp-stack { grid-template-columns: 1fr !important; }
      }
      @media (max-width: 820px) {
        .topnav-desktop { display:none !important; }
        .mobile-bottom-nav { display:flex !important; }
        main { padding-bottom: 90px !important; }
        .resp-stack-3 { grid-template-columns: 1fr !important; }
        .resp-pad { padding-left: 20px !important; padding-right: 20px !important; }
        .resp-hero { font-size: clamp(48px, 14vw, 88px) !important; }
        .resp-stepper { grid-template-columns: repeat(2, 1fr) !important; row-gap: 28px !important; }
        .resp-stepper-line { display:none !important; }
        .resp-card-pad { padding: 22px !important; }
        .resp-hide-mobile { display:none !important; }
        .resp-2col { grid-template-columns: 1fr !important; }
      }
    `}</style>);

}

// ─────────────────────  Small shared building blocks  ─────────────────────

function PageHeader({ kicker, title, sub, right }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, marginBottom: 28, flexWrap: 'wrap' }}>
      <div>
        {kicker && <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: '#9b9388', marginBottom: 10 }}>{kicker}</div>}
        <h1 className="resp-hero" style={{ fontFamily: 'var(--font-display)', fontSize: 64, lineHeight: 1, margin: '0 0 14px', letterSpacing: 0.4, paddingBottom: 4 }}>{title}</h1>
        {sub && <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 18, color: 'rgba(245,241,234,0.78)', maxWidth: 640 }}>{sub}</div>}
      </div>
      {right}
    </div>);

}

function BackButton({ to = 'dashboard', label = 'Back to overview' }) {
  const app = useApp();
  return (
    <button onClick={() => app.goto(to)} style={{
      display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 999,
      background: 'transparent', color: '#f5f1ea', border: '1px solid rgba(245,241,234,0.10)', cursor: 'pointer',
      fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase'
    }}>
      <span style={{ display: 'inline-block', transform: 'rotate(180deg)' }}><Icon name="arrow" size={12} /></span> {label}
    </button>);

}

// ─────────────────  Email Support card (replaces producer/lead)  ─────────────────

function EmailSupportCard({ kicker = 'Support', title = 'We’re always reachable', variant = 'full' }) {
  if (variant === 'compact') {
    return (
      <div className="resp-card-pad" style={{ padding: '22px 24px', borderRadius: 14, background: '#1c1916', border: '1px solid rgba(245,241,234,0.08)' }}>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 2.5, textTransform: 'uppercase', color: '#9b9388', marginBottom: 12 }}>{kicker}</div>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 16 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(228,36,44,0.10)', color: 'var(--accent)', border: '1px solid rgba(228,36,44,0.30)'
          }}><Icon name="mail" size={20} /></div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, lineHeight: 1.1, letterSpacing: 0.2 }}>{title}</div>
            <a href={`mailto:${SUPPORT.email}`} style={{ display:'block', fontFamily: 'var(--font-sans)', fontSize: 13, color: 'rgba(245,241,234,0.85)', textDecoration: 'none', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{SUPPORT.email}</a>
          </div>
        </div>
        <a href={`mailto:${SUPPORT.email}`} style={emailBtn}>
          <Icon name="mail" size={12} /> Email support
        </a>
      </div>);

  }

  // Full variant — for sidebars / dashboard
  return (
    <div className="resp-card-pad" style={{
      padding: '30px 32px', borderRadius: 14,
      background: 'linear-gradient(180deg, rgba(228,36,44,0.10), #1c1916)',
      border: '1px solid rgba(245,241,234,0.08)'
    }}>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 2.5, textTransform: 'uppercase', color: '#9b9388', marginBottom: 14 }}>{kicker}</div>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 18 }}>
        <div style={{
          width: 56, height: 56, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(228,36,44,0.14)', color: 'var(--accent)', border: '1px solid rgba(228,36,44,0.30)',
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.04)'
        }}><Icon name="mail" size={24} /></div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, lineHeight: 1.05, letterSpacing: 0.2 }}>{title}</div>
          <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 14, color: 'rgba(245,241,234,0.7)', marginTop: 6 }}>{SUPPORT.hours}</div>
        </div>
      </div>
      <a href={`mailto:${SUPPORT.email}`} style={{
        display: 'block', padding: '14px 18px', borderRadius: 10,
        background: 'rgba(14,13,12,0.5)', border: '1px solid rgba(245,241,234,0.08)',
        color: '#f5f1ea', textDecoration: 'none', marginBottom: 16, minWidth: 0,
      }}>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: '#9b9388', marginBottom: 4 }}>Email us</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, lineHeight: 1, letterSpacing: 0.2, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{SUPPORT.email}</div>
      </a>
      <a href={`mailto:${SUPPORT.email}?subject=Question%20about%20my%20episode%20journey`} style={emailBtn}>
        <Icon name="mail" size={12} /> Email support
      </a>
    </div>);

}

const emailBtn = {
  width: '100%', padding: '13px 0', background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 999,
  fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', cursor: 'pointer',
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
  textDecoration: 'none', boxSizing: 'border-box'
};

Object.assign(window, { AppContext, useApp, AppShell, PageHeader, BackButton, EmailSupportCard });