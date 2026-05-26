/* global React */
// app-documents.jsx — Documents view, filterable, with primary "needs your signature" callout

const { useState: useState_Docs } = React;
const { DOCUMENTS: DOCS, Icon: I_Docs, Pill: P_Docs } = window;
const { useApp: useApp_Docs, PageHeader: PH_Docs } = window;

const TYPE_COLORS = { PDF:'var(--accent)', DOCX:'#56b9c4', XLSX:'#e6a040', LINK:'#5fe39a' };

// Use the docs list from shared.jsx directly
const ALL_DOCS = DOCS;

const CATEGORIES = [
  { id:'all',      label:'All' },
  { id:'review',   label:'Needs review' },
  { id:'awaiting', label:'Needs signature' },
  { id:'links',    label:'Links' },
  { id:'signed',   label:'Signed' },
  { id:'shared',   label:'Reference' },
];

function DocumentsPage() {
  const [cat, setCat] = useState_Docs('all');
  const [q, setQ] = useState_Docs('');
  const filtered = ALL_DOCS.filter(d => {
    if (cat === 'links' && d.type !== 'LINK') return false;
    if (cat !== 'all' && cat !== 'shared' && cat !== 'links' && d.status !== cat) return false;
    if (cat === 'shared' && !['shared','signed'].includes(d.status)) return false;
    if (q && !d.name.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  const needsAction = ALL_DOCS.filter(d => d.status === 'review' || d.status === 'awaiting');

  return (
    <div className="resp-pad" style={{padding:'40px clamp(20px, 5vw, 64px) 80px'}}>
      <PH_Docs
        kicker="Your library"
        title="Documents"
        sub="Contracts, scripts, releases — everything your studio has shared with you."
      />

      {needsAction.length > 0 && (
        <section style={{marginBottom:32}}>
          <div style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:2.5, textTransform:'uppercase', color:'var(--accent)', fontWeight:700, marginBottom:14}}>
            Needs your attention
          </div>
          <div className="resp-stack" style={{display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap:14}}>
            {needsAction.map(d => <ActionDocCard key={d.id} doc={d}/>)}
          </div>
        </section>
      )}

      {/* Filter bar */}
      <div style={{
        display:'flex', alignItems:'center', gap:14, marginBottom:18, flexWrap:'wrap',
        padding:'12px 14px', borderRadius:999, background:'#1c1916', border:'1px solid rgba(245,241,234,0.08)',
      }}>
        <div style={{display:'flex', alignItems:'center', gap:8, padding:'0 8px', borderRight:'1px solid rgba(245,241,234,0.08)', paddingRight:14}}>
          <I_Docs name="search" size={14}/>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search documents…" style={{
            background:'transparent', border:'none', outline:'none', color:'#f5f1ea',
            fontFamily:'var(--font-sans)', fontSize:13, width:200,
          }}/>
        </div>
        <div style={{display:'flex', gap:6, flexWrap:'wrap', flex:1}}>
          {CATEGORIES.map(c => (
            <button key={c.id} onClick={() => setCat(c.id)} style={{
              padding:'8px 14px', borderRadius:999, cursor:'pointer',
              background: cat===c.id ? 'var(--accent)' : 'transparent',
              border: cat===c.id ? '1px solid var(--accent)' : '1px solid rgba(245,241,234,0.10)',
              color: cat===c.id ? '#fff' : '#9b9388',
              fontFamily:'var(--font-sans)', fontSize:11, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase',
            }}>{c.label}</button>
          ))}
        </div>
        <div style={{fontFamily:'var(--font-sans)', fontSize:11, color:'#7a7368'}}>{filtered.length} {filtered.length===1?'file':'files'}</div>
      </div>

      {/* Doc list */}
      <div style={{borderRadius:10, overflow:'hidden', border:'1px solid rgba(245,241,234,0.08)'}}>
        <div className="resp-hide-mobile" style={{
          display:'grid', gridTemplateColumns:'auto 1fr 110px 130px 110px 80px', gap:18, alignItems:'center',
          padding:'14px 22px', background:'#181614', borderBottom:'1px solid rgba(245,241,234,0.08)',
          fontFamily:'var(--font-sans)', fontSize:10, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'#7a7368',
        }}>
          <span></span><span>Name</span><span>Type</span><span>Status</span><span>Updated</span><span>Size</span>
        </div>
        {filtered.map((d, i) => <DocRow key={d.id} doc={d} last={i===filtered.length-1}/>)}
        {filtered.length === 0 && (
          <div style={{padding:'60px 22px', textAlign:'center', color:'#7a7368', fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:16}}>
            No documents match. Try a different filter or search.
          </div>
        )}
      </div>
    </div>
  );
}

function ActionDocCard({ doc }) {
  const isSign   = doc.status === 'awaiting';
  const isLink   = doc.type === 'LINK';
  const Comp     = isLink ? 'a' : 'div';
  const props    = isLink ? { href:doc.url, target:'_blank', rel:'noopener' } : {};
  const label    = isSign ? 'Awaiting signature' : isLink ? 'Open externally' : 'Awaiting your review';
  const ctaLabel = isSign ? 'Sign' : isLink ? 'Open' : 'Review';
  const meta     = isLink
    ? `${doc.desc || 'External link'} · updated ${doc.updated}`
    : `${doc.pages || ''} pages · ${doc.size} · updated ${doc.updated}`;
  return (
    <Comp {...props} className="resp-card-pad" style={{
      padding:'22px 24px', borderRadius:12, position:'relative', overflow:'hidden',
      background:`linear-gradient(180deg, rgba(228,36,44,0.08), #1c1916)`,
      border:'1px solid rgba(228,36,44,0.20)',
      display:'flex', gap:18, alignItems:'center', textDecoration:'none', color:'#f5f1ea',
      cursor: isLink ? 'pointer' : 'default',
      transition:'transform .15s ease, border-color .15s ease',
    }}
      onMouseEnter={e => { if (isLink) { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.borderColor='rgba(228,36,44,0.45)'; } }}
      onMouseLeave={e => { if (isLink) { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.borderColor='rgba(228,36,44,0.20)'; } }}>
      <div style={{
        width:64, height:80, borderRadius:6, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0,
        background:'#0e0d0c', border:'1px solid rgba(245,241,234,0.10)',
        color:'var(--accent)',
      }}>
        {isLink
          ? <I_Docs name="external" size={22}/>
          : <span style={{fontFamily:'var(--font-sans)', fontSize:11, fontWeight:800, letterSpacing:1.5}}>{doc.type}</span>}
      </div>
      <div style={{flex:1, minWidth:0}}>
        <div style={{fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:2.5, textTransform:'uppercase', color:'var(--accent)', fontWeight:700, marginBottom:6}}>
          {label}
        </div>
        <div style={{fontFamily:'var(--font-display)', fontSize:22, lineHeight:1.1, letterSpacing:0.2, marginBottom:4}}>{doc.name}</div>
        <div style={{fontFamily:'var(--font-sans)', fontSize:11, color:'#9b9388'}}>{meta}</div>
      </div>
      <span style={{
        padding:'11px 18px', background:'var(--accent)', color:'#fff', border:'none', borderRadius:999,
        fontFamily:'var(--font-sans)', fontSize:11, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase',
        whiteSpace:'nowrap', display:'inline-flex', alignItems:'center', gap:6,
      }}>{ctaLabel} {isLink && <I_Docs name="arrow" size={11}/>}</span>
    </Comp>
  );
}

function DocRow({ doc, last }) {
  const isLink = doc.type === 'LINK';
  const tone = doc.status==='signed'?'green' : doc.status==='review'?'red' : doc.status==='awaiting'?'red' : isLink ? 'green' : 'neutral';
  const Comp = isLink ? 'a' : 'div';
  const props = isLink ? { href:doc.url, target:'_blank', rel:'noopener' } : {};
  return (
    <Comp {...props} className="docrow" style={{
      display:'grid', gridTemplateColumns:'auto 1fr 110px 130px 110px 80px', gap:18, alignItems:'center',
      padding:'16px 22px', borderBottom: last ? 'none' : '1px solid rgba(245,241,234,0.06)',
      background:'#1c1916', cursor:'pointer', transition:'background .15s ease',
      textDecoration:'none', color:'#f5f1ea',
    }}
      onMouseEnter={e => e.currentTarget.style.background='#23201c'}
      onMouseLeave={e => e.currentTarget.style.background='#1c1916'}>
      <div style={{
        width:36, height:46, borderRadius:4, display:'flex', alignItems:'center', justifyContent:'center',
        background:'#0e0d0c', border:`1px solid ${isLink ? 'rgba(95,227,154,0.30)' : 'rgba(245,241,234,0.08)'}`,
        color: TYPE_COLORS[doc.type] || '#f5f1ea',
      }}>
        {isLink
          ? <I_Docs name="arrow" size={16} stroke={2}/>
          : <span style={{fontFamily:'var(--font-sans)', fontSize:9, fontWeight:800, letterSpacing:1}}>{doc.type}</span>}
      </div>
      <div style={{minWidth:0}}>
        <div style={{fontFamily:'var(--font-sans)', fontSize:14, fontWeight:600, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>
          {doc.name}
          {isLink && <span style={{marginLeft:8, color:'#5fe39a', fontSize:10, letterSpacing:1.5, textTransform:'uppercase', fontWeight:700}}>↗</span>}
        </div>
        <div className="resp-hide-mobile" style={{fontFamily:'var(--font-sans)', fontSize:11, color:'#7a7368', marginTop:3}}>
          {isLink ? (doc.desc || 'Opens in a new tab') : doc.pages ? `${doc.pages} pages` : ''}
        </div>
      </div>
      <div className="resp-hide-mobile" style={{fontFamily:'var(--font-sans)', fontSize:11, color:'#9b9388', letterSpacing:1, textTransform:'uppercase'}}>{isLink ? 'Link' : doc.type}</div>
      <div className="resp-hide-mobile"><P_Docs tone={tone}>{doc.status}</P_Docs></div>
      <div className="resp-hide-mobile" style={{fontFamily:'var(--font-sans)', fontSize:12, color:'#9b9388'}}>{doc.updated}</div>
      <div className="resp-hide-mobile" style={{fontFamily:'var(--font-sans)', fontSize:11, color:'#7a7368', textAlign:'right', display:'flex', alignItems:'center', gap:8, justifyContent:'flex-end'}}>
        <span>{doc.size}</span>
        <span style={{color:'#f5f1ea'}}>
          {isLink ? <I_Docs name="arrow" size={14}/> : <I_Docs name="download" size={14}/>}
        </span>
      </div>
    </Comp>
  );
}

window.DocumentsPage = DocumentsPage;
