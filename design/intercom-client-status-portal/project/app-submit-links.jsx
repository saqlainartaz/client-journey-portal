/* global React */
// app-submit-links.jsx — Slide-out modal where clients can submit links to the studio
// (social handles, references, additional photos, B-roll URLs, etc.)

const { useState: useState_SL } = React;
const { Icon: I_SL, SUPPORT: SUP_SL } = window;

const LINK_TYPES = [
  { id:'photo',    label:'Photo gallery',   help:'Google Drive, Dropbox, or any shareable link.' },
  { id:'social',   label:'Social handle',   help:'Instagram, TikTok, LinkedIn — any platform.' },
  { id:'reference',label:'Visual reference',help:'A look, a feel, a vibe you want us to match.' },
  { id:'broll',    label:'B-roll footage',  help:'Existing video we can pull from.' },
  { id:'website',  label:'Your website',    help:'Or a press page, portfolio, etc.' },
  { id:'other',    label:'Other',           help:'Anything else you want us to see.' },
];

function SubmitLinksModal({ open, onClose }) {
  const [type, setType] = useState_SL('photo');
  const [url, setUrl] = useState_SL('');
  const [note, setNote] = useState_SL('');
  const [submitted, setSubmitted] = useState_SL([]);
  const [confirmation, setConfirmation] = useState_SL(false);

  function add() {
    const u = url.trim();
    if (!u) return;
    setSubmitted(prev => [{ id:'l-'+Date.now(), type, url:u, note:note.trim() }, ...prev]);
    setUrl('');
    setNote('');
  }

  function send() {
    if (submitted.length === 0 && !url.trim()) return;
    // Stash anything pending in the textarea too
    const all = url.trim() ? [{ id:'l-'+Date.now(), type, url:url.trim(), note:note.trim() }, ...submitted] : submitted;
    setSubmitted(all);
    setConfirmation(true);
    setTimeout(() => {
      setConfirmation(false);
      setSubmitted([]);
      onClose();
    }, 1800);
  }

  return (
    <>
      <div onClick={onClose} style={{
        position:'fixed', inset:0, zIndex:50,
        background:'rgba(0,0,0,0.55)', backdropFilter:'blur(4px)',
        opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none',
        transition:'opacity .25s ease',
      }}/>

      <aside style={{
        position:'fixed', top:0, right:0, bottom:0, width:'min(520px, 100vw)', zIndex:51,
        background:'#13110f', borderLeft:'1px solid rgba(245,241,234,0.08)',
        display:'flex', flexDirection:'column',
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition:'transform .3s cubic-bezier(.4,.0,.2,1)',
        boxShadow:'-40px 0 80px -20px rgba(0,0,0,0.5)',
      }}>
        <Header onClose={onClose}/>

        {confirmation ? (
          <Confirmation count={submitted.length}/>
        ) : (
          <div style={{flex:1, padding:'8px 28px 14px', overflowY:'auto'}}>
            <Intro/>

            <Field label="What kind of link?">
              <div style={{display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap:8}}>
                {LINK_TYPES.map(t => (
                  <button key={t.id} onClick={() => setType(t.id)} style={{
                    textAlign:'left', cursor:'pointer',
                    padding:'10px 12px', borderRadius:8,
                    background: type === t.id ? 'rgba(228,36,44,0.10)' : 'rgba(245,241,234,0.03)',
                    border: type === t.id ? '1px solid rgba(228,36,44,0.40)' : '1px solid rgba(245,241,234,0.08)',
                    color: type === t.id ? '#f5f1ea' : 'rgba(245,241,234,0.78)',
                    fontFamily:'var(--font-sans)', fontSize:12, fontWeight: type===t.id ? 700 : 500,
                  }}>{t.label}</button>
                ))}
              </div>
              <div style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:12, color:'rgba(245,241,234,0.6)', marginTop:8}}>
                {LINK_TYPES.find(t => t.id === type)?.help}
              </div>
            </Field>

            <Field label="URL">
              <div style={{display:'flex', alignItems:'center', gap:10, padding:'10px 14px', background:'rgba(14,13,12,0.6)', border:'1px solid rgba(245,241,234,0.12)', borderRadius:10}}>
                <I_SL name="link" size={15}/>
                <input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://…" style={{
                  flex:1, background:'transparent', border:'none', outline:'none', color:'#f5f1ea',
                  fontFamily:'var(--font-sans)', fontSize:14,
                }}/>
              </div>
            </Field>

            <Field label="Note (optional)">
              <textarea value={note} onChange={e => setNote(e.target.value)} rows={3} placeholder="Anything we should know about this link…" style={{
                width:'100%', padding:'12px 14px', background:'rgba(14,13,12,0.6)',
                border:'1px solid rgba(245,241,234,0.12)', borderRadius:10, color:'#f5f1ea',
                fontFamily:'var(--font-sans)', fontSize:13, lineHeight:1.5, outline:'none', resize:'vertical',
              }}/>
            </Field>

            <div style={{display:'flex', gap:10, marginTop:6}}>
              <button onClick={add} disabled={!url.trim()} style={{
                padding:'11px 18px', borderRadius:999, cursor: url.trim() ? 'pointer' : 'not-allowed',
                background: url.trim() ? 'transparent' : 'rgba(245,241,234,0.04)',
                color: url.trim() ? '#f5f1ea' : '#7a7368',
                border:`1px solid ${url.trim() ? 'rgba(245,241,234,0.20)' : 'rgba(245,241,234,0.08)'}`,
                fontFamily:'var(--font-sans)', fontSize:11, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase',
                display:'inline-flex', alignItems:'center', gap:8,
              }}><I_SL name="plus" size={12}/> Add another link</button>
            </div>

            {submitted.length > 0 && (
              <div style={{marginTop:26}}>
                <div style={{fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:2.5, textTransform:'uppercase', color:'#9b9388', marginBottom:10}}>Pending — {submitted.length}</div>
                <div style={{display:'grid', gap:8}}>
                  {submitted.map(s => (
                    <div key={s.id} style={{
                      padding:'12px 14px', borderRadius:10, background:'rgba(245,241,234,0.03)', border:'1px solid rgba(245,241,234,0.08)',
                      display:'grid', gridTemplateColumns:'auto 1fr auto', gap:12, alignItems:'center',
                    }}>
                      <div style={{
                        width:30, height:30, borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center',
                        background:'rgba(228,36,44,0.10)', color:'var(--accent)', flexShrink:0,
                      }}><I_SL name="link" size={14}/></div>
                      <div style={{minWidth:0}}>
                        <div style={{fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:1.5, textTransform:'uppercase', color:'#9b9388', marginBottom:2}}>
                          {LINK_TYPES.find(t => t.id === s.type)?.label}
                        </div>
                        <div style={{fontFamily:'var(--font-sans)', fontSize:12, color:'#f5f1ea', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>{s.url}</div>
                        {s.note && <div style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:11, color:'rgba(245,241,234,0.7)', marginTop:3}}>{s.note}</div>}
                      </div>
                      <button onClick={() => setSubmitted(prev => prev.filter(p => p.id !== s.id))} style={{
                        background:'transparent', border:'none', color:'#7a7368', cursor:'pointer', padding:6,
                      }} aria-label="Remove"><I_SL name="close" size={14}/></button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {!confirmation && (
          <div style={{padding:'18px 28px calc(18px + env(safe-area-inset-bottom))', borderTop:'1px solid rgba(245,241,234,0.08)', background:'#0e0d0c'}}>
            <button onClick={send} disabled={submitted.length === 0 && !url.trim()} style={{
              width:'100%', padding:'14px 0', borderRadius:999, border:'none',
              background: (submitted.length || url.trim()) ? 'var(--accent)' : 'rgba(245,241,234,0.06)',
              color: (submitted.length || url.trim()) ? '#fff' : '#7a7368',
              cursor: (submitted.length || url.trim()) ? 'pointer' : 'not-allowed',
              fontFamily:'var(--font-sans)', fontSize:12, fontWeight:700, letterSpacing:2, textTransform:'uppercase',
              display:'inline-flex', alignItems:'center', justifyContent:'center', gap:10,
            }}>
              <I_SL name="upload" size={13}/> Send to our team
            </button>
            <div style={{textAlign:'center', marginTop:10, fontFamily:'var(--font-sans)', fontSize:11, color:'#7a7368'}}>
              We'll confirm receipt at <a href={`mailto:${SUP_SL.email}`} style={{color:'#9b9388'}}>{SUP_SL.email}</a>.
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

function Header({ onClose }) {
  return (
    <div style={{
      padding:'20px 28px 16px', borderBottom:'1px solid rgba(245,241,234,0.08)',
      display:'flex', alignItems:'center', justifyContent:'space-between',
    }}>
      <div>
        <div style={{fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:3, textTransform:'uppercase', color:'var(--accent)', fontWeight:700, marginBottom:6}}>Send us</div>
        <div style={{fontFamily:'var(--font-display)', fontSize:30, lineHeight:1, letterSpacing:0.3}}>Submit links</div>
      </div>
      <button onClick={onClose} style={{background:'transparent', border:'none', color:'#9b9388', cursor:'pointer', padding:6}} aria-label="Close">
        <I_SL name="close" size={18}/>
      </button>
    </div>
  );
}

function Intro() {
  return (
    <div style={{paddingTop:18, paddingBottom:6}}>
      <div style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:15, color:'rgba(245,241,234,0.78)', lineHeight:1.5, maxWidth:440}}>
        Got photo galleries, B-roll, social handles, or visual references for us to pull from? Drop the links here and our team will pick them up.
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div style={{marginTop:18}}>
      <label style={{display:'block', fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:2.5, textTransform:'uppercase', color:'#9b9388', marginBottom:10, fontWeight:700}}>{label}</label>
      {children}
    </div>
  );
}

function Confirmation({ count }) {
  return (
    <div style={{flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center', padding:'40px 32px'}}>
      <div style={{
        width:72, height:72, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
        background:'rgba(95,227,154,0.14)', color:'#5fe39a', border:'1px solid rgba(95,227,154,0.30)',
        marginBottom:20,
      }}><I_SL name="check" size={32} stroke={2.5}/></div>
      <div style={{fontFamily:'var(--font-display)', fontSize:36, letterSpacing:0.3, lineHeight:1, marginBottom:10}}>Sent.</div>
      <div style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:15, color:'rgba(245,241,234,0.7)', lineHeight:1.5, maxWidth:340}}>
        {count} {count === 1 ? 'link is' : 'links are'} with our team. We'll reply by email if we need anything else.
      </div>
    </div>
  );
}

window.SubmitLinksModal = SubmitLinksModal;
