/* global React */
// app-deliverables.jsx — Visual gallery of deliverables.
// Big cinematic Episode card at top, Design assets row with mock previews,
// Post-launch row with video / phone / social mocks. Status overlay per card.

const { JOURNEY: J_DV, DELIVERABLES: DEL, deliverableStatus: dStatus, CLIENT: C_DV, Icon: I_DV } = window;
const { useApp: useApp_DV, EmailSupportCard: ESC_DV } = window;

function DeliverablesPage() {
  const app = useApp_DV();
  const curIdx = J_DV.findIndex(s => s.id === app.currentStepId);
  const pkg = app.packageName || C_DV.package;
  const items = DEL.map(d => ({ ...d, status: dStatus(d, curIdx) }));
  const total = items.length;
  const delivered = items.filter(i => i.status === 'delivered').length;
  const inReview  = items.filter(i => i.status === 'in-review').length;

  const byId = (id) => items.find(d => d.id === id);
  const episode  = byId('episode');
  const poster   = byId('poster');
  const cast     = byId('castpage');
  const press    = byId('press');
  const graphics = byId('graphics');
  const trailer  = byId('trailer');
  const reels    = byId('reels');
  const social   = byId('social');

  return (
    <div className="resp-pad" style={{padding:'40px clamp(20px, 5vw, 64px) 80px'}}>

      {/* Editorial header */}
      <Hero pkg={pkg} delivered={delivered} inReview={inReview} total={total}/>

      {/* Episode — the headline */}
      <EpisodeCard d={episode}/>

      {/* Design row */}
      <PhaseHeader n={1} kicker="Design" title="Built from your onboarding form"
        blurb="Poster, Cast Page, Press Release and brand graphics — reviewed and approved before they go final."/>
      <div className="resp-stack-3" style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:16, marginBottom:60}}>
        <Card d={poster}   mock={<PosterMock/>}  span={1}/>
        <Card d={cast}     mock={<CastPageMock/>} span={1}/>
        <Card d={press}    mock={<PressMock/>}    span={1}/>
        <Card d={graphics} mock={<GraphicsMock/>} span={1}/>
      </div>

      {/* Post-launch row */}
      <PhaseHeader n={3} kicker="Post-launch" title="Cut from your approved episode" noRev
        blurb="Trailer, Reels and Social Clips are produced from the final approved episode. Delivered as final."/>
      <div className="resp-stack-3" style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:16, marginBottom:60}}>
        <Card d={trailer} mock={<TrailerMock/>}/>
        <Card d={reels}   mock={<ReelsMock/>}/>
        <Card d={social}  mock={<SocialMock/>}/>
      </div>

      {/* Worth knowing + support */}
      <div className="resp-stack" style={{display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:32, alignItems:'flex-start'}}>
        <ImportantToKnow/>
        <ESC_DV variant="full" kicker="Question on a deliverable" title="Email us anytime"/>
      </div>
    </div>
  );
}

// ────────────────────────────  Hero  ────────────────────────────

function Hero({ pkg, delivered, inReview, total }) {
  return (
    <header style={{marginBottom:36, display:'grid', gridTemplateColumns:'1fr auto', gap:32, alignItems:'flex-end', flexWrap:'wrap'}} className="resp-stack">
      <div>
        <div style={{display:'flex', alignItems:'center', gap:14, marginBottom:14, flexWrap:'wrap'}}>
          <span style={{
            display:'inline-flex', alignItems:'center', gap:8, padding:'7px 14px', borderRadius:999,
            background:'linear-gradient(135deg, var(--accent), #8b0509)', color:'#fff',
            fontFamily:'var(--font-sans)', fontSize:11, fontWeight:800, letterSpacing:2.5, textTransform:'uppercase',
          }}>
            <span style={{width:6, height:6, borderRadius:'50%', background:'#fff'}}/>
            {pkg} package
          </span>
          <span style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:2.5, textTransform:'uppercase', color:'#9b9388'}}>
            Your deliverables
          </span>
        </div>
        <h1 className="resp-hero" style={{fontFamily:'var(--font-display)', fontSize:'clamp(48px, 7vw, 78px)', lineHeight:1, margin:'0 0 22px', letterSpacing:0.3, paddingBottom:4}}>
          Everything we’re making for you.
        </h1>
        <p style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:18, color:'rgba(245,241,234,0.78)', lineHeight:1.5, margin:0, maxWidth:660}}>
          Eight assets across three phases. Watch them light up as we ship them.
        </p>
      </div>

      <ProgressBlock delivered={delivered} inReview={inReview} total={total}/>
    </header>
  );
}

function ProgressBlock({ delivered, inReview, total }) {
  return (
    <div style={{
      padding:'20px 24px', borderRadius:14, minWidth:300,
      background:'#1c1916', border:'1px solid rgba(245,241,234,0.08)',
    }}>
      <div style={{display:'flex', alignItems:'baseline', gap:8, marginBottom:14}}>
        <span style={{fontFamily:'var(--font-display)', fontSize:48, lineHeight:0.85, color:'#5fe39a'}}>{delivered}</span>
        <span style={{fontFamily:'var(--font-sans)', fontSize:14, color:'#9b9388'}}>of {total} delivered</span>
      </div>
      <div style={{height:6, background:'rgba(245,241,234,0.08)', borderRadius:3, overflow:'hidden', position:'relative', marginBottom:14}}>
        <div style={{width:`${(delivered/total)*100}%`, height:'100%', background:'#5fe39a'}}/>
        <div style={{position:'absolute', left:`${(delivered/total)*100}%`, width:`${(inReview/total)*100}%`, height:'100%', background:'var(--accent)'}}/>
      </div>
      <div style={{display:'flex', justifyContent:'space-between', gap:12, fontFamily:'var(--font-sans)', fontSize:11, color:'#9b9388'}}>
        <span style={{display:'inline-flex', alignItems:'center', gap:6}}>
          <span style={{width:7, height:7, borderRadius:'50%', background:'#5fe39a'}}/> {delivered} delivered
        </span>
        <span style={{display:'inline-flex', alignItems:'center', gap:6}}>
          <span style={{width:7, height:7, borderRadius:'50%', background:'var(--accent)'}}/> {inReview} in review
        </span>
        <span style={{display:'inline-flex', alignItems:'center', gap:6}}>
          <span style={{width:7, height:7, borderRadius:'50%', background:'#3a3530'}}/> {total - delivered - inReview} coming
        </span>
      </div>
    </div>
  );
}

// ────────────────────────  Episode card  ────────────────────────

function EpisodeCard({ d }) {
  const isDelivered = d.status === 'delivered';
  const isReview    = d.status === 'in-review';
  const isQueued    = d.status === 'queued';
  const tone        = STATUS_STYLE[d.status];

  return (
    <section className="resp-card-pad" style={{
      marginBottom:60, borderRadius:18, overflow:'hidden',
      background:'#0a0908', border:'1px solid rgba(245,241,234,0.08)',
      boxShadow:'0 40px 80px -30px rgba(0,0,0,0.7)',
      position:'relative',
    }}>
      <div className="resp-2col" style={{display:'grid', gridTemplateColumns:'1.1fr 1fr'}}>
        {/* Visual */}
        <EpisodeVisual status={d.status}/>

        {/* Meta */}
        <div style={{padding:'42px 44px', display:'flex', flexDirection:'column', justifyContent:'center'}}>
          <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:18}}>
            <span style={{display:'inline-block', width:8, height:8, borderRadius:'50%', background:tone.color, boxShadow: isReview ? '0 0 12px var(--accent)' : 'none'}}/>
            <span style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:2.5, textTransform:'uppercase', color:tone.color, fontWeight:700}}>
              Headline deliverable · {tone.label}
            </span>
          </div>
          <h2 style={{fontFamily:'var(--font-display)', fontSize:'clamp(42px, 5.5vw, 64px)', lineHeight:0.95, margin:'0 0 16px', letterSpacing:0.3}}>
            Your episode.
          </h2>
          <p style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:17, color:'rgba(245,241,234,0.78)', lineHeight:1.5, margin:'0 0 28px', maxWidth:480}}>
            {isQueued && 'The full cut. We start production once your design assets are approved.'}
            {isReview  && 'Round 1 is ready. Watch it on Frame.io and leave timestamped comments anywhere in the cut.'}
            {isDelivered && 'Approved and live. Your post-launch deliverables are spinning up.'}
          </p>

          {isReview && (
            <div style={{display:'flex', gap:12, alignItems:'center', flexWrap:'wrap'}}>
              <a href={d.url} target="_blank" rel="noopener" style={{
                display:'inline-flex', alignItems:'center', gap:10, padding:'14px 24px',
                background:'var(--accent)', color:'#fff', borderRadius:999, textDecoration:'none',
                fontFamily:'var(--font-sans)', fontSize:12, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase',
                boxShadow:'0 14px 30px -12px rgba(228,36,44,0.6)',
              }}><I_DV name="play" size={11}/> Open in Frame.io <I_DV name="external" size={12}/></a>
              <span style={{fontFamily:'var(--font-sans)', fontSize:11, color:'#9b9388', letterSpacing:0.5}}>Drop timestamped comments anywhere in the cut.</span>
            </div>
          )}
          {isDelivered && (
            <a href={d.url} target="_blank" rel="noopener" style={{
              display:'inline-flex', alignItems:'center', gap:10, padding:'14px 24px',
              background:'#5fe39a', color:'#0e0d0c', borderRadius:999, textDecoration:'none', alignSelf:'flex-start',
              fontFamily:'var(--font-sans)', fontSize:12, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase',
            }}><I_DV name="play" size={11}/> Watch episode <I_DV name="external" size={12}/></a>
          )}
          {isQueued && (
            <span style={{
              display:'inline-flex', alignItems:'center', gap:8, padding:'12px 18px',
              background:'rgba(245,241,234,0.04)', color:'#9b9388', borderRadius:999, alignSelf:'flex-start',
              border:'1px solid rgba(245,241,234,0.10)',
              fontFamily:'var(--font-sans)', fontSize:11, fontWeight:600, letterSpacing:1.5, textTransform:'uppercase',
            }}>Available after design approval</span>
          )}
        </div>
      </div>
    </section>
  );
}

function EpisodeVisual({ status }) {
  const isReview = status === 'in-review';
  return (
    <div style={{
      position:'relative', minHeight:380, overflow:'hidden',
      background:'radial-gradient(120% 80% at 30% 20%, #2a0306 0%, #0a0a0b 70%)',
    }}>
      <div style={{position:'absolute', inset:0, opacity:0.18, mixBlendMode:'overlay',
        backgroundImage:'radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize:'3px 3px'}}/>
      {/* glow */}
      <div style={{position:'absolute', left:'30%', top:'20%', width:'60%', height:'60%',
        background:'radial-gradient(closest-side, rgba(228,36,44,0.4), transparent 70%)', filter:'blur(20px)'}}/>
      {/* skyline silhouette */}
      <svg viewBox="0 0 600 220" style={{position:'absolute', left:0, right:0, bottom:0, width:'100%', height:'45%', opacity:0.7}} preserveAspectRatio="none">
        <polygon fill="#000" points="0,220 0,160 40,160 40,120 80,120 80,80 110,80 110,140 150,140 150,100 190,100 190,60 230,60 230,130 270,130 270,90 310,90 310,40 350,40 350,110 400,110 400,70 440,70 440,140 480,140 480,90 520,90 520,150 560,150 560,110 600,110 600,220"/>
      </svg>
      {/* play badge */}
      <div style={{
        position:'absolute', left:'50%', top:'50%', transform:'translate(-50%, -50%)',
        width:96, height:96, borderRadius:'50%',
        background:'rgba(245,241,234,0.06)', border:'1.5px solid rgba(245,241,234,0.30)',
        display:'flex', alignItems:'center', justifyContent:'center', backdropFilter:'blur(10px)',
        boxShadow:'0 20px 50px rgba(0,0,0,0.5)',
      }}>
        <div style={{width:60, height:60, borderRadius:'50%', background:'var(--accent)', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 0 30px rgba(228,36,44,0.6)'}}>
          <I_DV name="play" size={22}/>
        </div>
      </div>
      {/* episode meta */}
      <div style={{position:'absolute', left:24, bottom:20, right:24, color:'#fff'}}>
        <div style={{fontFamily:'var(--font-sans)', fontSize:9, letterSpacing:2.5, color:'rgba(255,255,255,0.65)', marginBottom:6}}>
          INSIDE SUCCESS STUDIOS · EPISODE 01
        </div>
        <div style={{fontFamily:'var(--font-display)', fontSize:34, lineHeight:0.95, letterSpacing:0.3, marginBottom:6}}>
          {C_DV.show.toUpperCase()}
        </div>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', fontFamily:'var(--font-sans)', fontSize:11, color:'rgba(255,255,255,0.7)', letterSpacing:0.5}}>
          <span>{C_DV.name}</span>
          {isReview && <span style={{color:'var(--accent)', fontWeight:700, letterSpacing:1.5, textTransform:'uppercase'}}>Round 1 · review</span>}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────  Phase header  ─────────────────────

function PhaseHeader({ n, kicker, title, blurb, noRev }) {
  return (
    <div style={{marginBottom:18, display:'flex', justifyContent:'space-between', alignItems:'flex-end', gap:16, flexWrap:'wrap'}}>
      <div>
        <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:8}}>
          <span style={{fontFamily:'var(--font-display)', fontSize:14, color:'#9b9388', letterSpacing:1.5}}>0{n}</span>
          <span style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:2.5, textTransform:'uppercase', color:'var(--accent)', fontWeight:700}}>{kicker}</span>
          {noRev && (
            <span style={{
              padding:'3px 9px', borderRadius:999, background:'rgba(245,241,234,0.06)', border:'1px solid rgba(245,241,234,0.10)',
              fontFamily:'var(--font-sans)', fontSize:9, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase', color:'#9b9388',
            }}>No revisions</span>
          )}
        </div>
        <h2 style={{fontFamily:'var(--font-display)', fontSize:'clamp(28px, 3.6vw, 36px)', margin:0, letterSpacing:0.3, lineHeight:1.05}}>{title}</h2>
        <div style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:15, color:'rgba(245,241,234,0.72)', marginTop:6, maxWidth:640}}>{blurb}</div>
      </div>
    </div>
  );
}

// ─────────────────────  Generic deliverable card  ─────────────────────

const STATUS_STYLE = {
  delivered:  { label:'Delivered', color:'#5fe39a',       bg:'rgba(95,227,154,0.10)', bd:'rgba(95,227,154,0.30)' },
  'in-review':{ label:'In review', color:'var(--accent)', bg:'rgba(228,36,44,0.10)',  bd:'rgba(228,36,44,0.30)'  },
  queued:     { label:'Coming up', color:'#9b9388',       bg:'rgba(245,241,234,0.04)',bd:'rgba(245,241,234,0.10)' },
};

function Card({ d, mock }) {
  const s = STATUS_STYLE[d.status];
  const isClickable = d.url && d.status !== 'queued';
  const Comp = isClickable ? 'a' : 'div';
  const props = isClickable ? { href:d.url, target:'_blank', rel:'noopener' } : {};

  return (
    <Comp {...props} className="resp-card-pad" style={{
      display:'flex', flexDirection:'column', overflow:'hidden',
      borderRadius:14, textDecoration:'none', color:'#f5f1ea',
      background:'#1c1916', border:'1px solid rgba(245,241,234,0.08)',
      cursor: isClickable ? 'pointer' : 'default',
      transition:'transform .2s ease, border-color .2s ease',
    }}
      onMouseEnter={e => { if (isClickable) { e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.borderColor='rgba(228,36,44,0.40)'; } }}
      onMouseLeave={e => { if (isClickable) { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.borderColor='rgba(245,241,234,0.08)'; } }}>
      {/* mock visual */}
      <div style={{aspectRatio:'4 / 3', position:'relative', overflow:'hidden', background:'#0a0908'}}>
        {mock}
        {d.status === 'queued' && (
          <>
            <div style={{position:'absolute', inset:0, background:'rgba(10,9,8,0.72)', backdropFilter:'blur(3px)'}}/>
            <div style={{
              position:'absolute', left:'50%', top:'50%', transform:'translate(-50%, -50%)',
              padding:'10px 18px', borderRadius:999,
              background:'rgba(245,241,234,0.06)', border:'1px solid rgba(245,241,234,0.18)', backdropFilter:'blur(10px)',
              fontFamily:'var(--font-sans)', fontSize:10, fontWeight:700, letterSpacing:2, textTransform:'uppercase',
              color:'#9b9388', whiteSpace:'nowrap',
            }}>Coming up</div>
          </>
        )}
        {/* status pill */}
        <div style={{position:'absolute', top:12, left:12,
          display:'inline-flex', alignItems:'center', gap:6,
          padding:'5px 10px', borderRadius:999,
          background:s.bg, color:s.color, border:`1px solid ${s.bd}`,
          fontFamily:'var(--font-sans)', fontSize:10, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase',
          backdropFilter:'blur(8px)',
        }}>
          <span style={{display:'inline-block', width:5, height:5, borderRadius:'50%', background:'currentColor'}}/>
          {s.label}
        </div>
      </div>
      {/* meta */}
      <div style={{padding:'18px 20px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:12}}>
        <div style={{minWidth:0}}>
          <div style={{fontFamily:'var(--font-display)', fontSize:22, lineHeight:1.05, letterSpacing:0.2}}>{d.name}</div>
          {d.noRevisions && <div style={{fontFamily:'var(--font-sans)', fontSize:9, letterSpacing:1.5, textTransform:'uppercase', color:'#7a7368', marginTop:5}}>Final · no revisions</div>}
        </div>
        <div style={{color: isClickable ? '#f5f1ea' : '#3a3530', flexShrink:0}}>
          {isClickable ? <I_DV name="arrow" size={16}/> : <I_DV name="dot" size={5}/>}
        </div>
      </div>
    </Comp>
  );
}

// ─────────────────────  Mock previews (CSS/SVG)  ─────────────────────

function PosterMock() {
  return (
    <div style={{
      position:'absolute', inset:0,
      background:'radial-gradient(120% 100% at 50% 20%, #3a0306 0%, #0a0908 70%)',
    }}>
      <div style={{position:'absolute', inset:0, opacity:0.18, mixBlendMode:'overlay',
        backgroundImage:'radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize:'3px 3px'}}/>
      <div style={{position:'absolute', left:'10%', top:'-10%', width:'80%', height:'80%',
        background:'radial-gradient(closest-side, rgba(228,36,44,0.45), transparent 70%)', filter:'blur(12px)'}}/>
      <svg viewBox="0 0 200 80" style={{position:'absolute', left:0, right:0, bottom:0, width:'100%', height:'45%', opacity:0.7}} preserveAspectRatio="none">
        <polygon fill="#000" points="0,80 0,55 16,55 16,40 30,40 30,28 48,28 48,48 64,48 64,32 88,32 88,15 110,15 110,42 134,42 134,28 156,28 156,52 180,52 180,32 200,32 200,80"/>
      </svg>
      <div style={{position:'absolute', top:10, left:12, right:12, fontFamily:'var(--font-sans)', fontSize:7, letterSpacing:1.5, color:'rgba(255,255,255,0.65)', display:'flex', justifyContent:'space-between'}}>
        <span>INSIDE SUCCESS · STUDIOS</span><span>EP 01</span>
      </div>
      <div style={{position:'absolute', left:14, right:14, bottom:14, color:'#fff'}}>
        <div style={{fontFamily:'var(--font-display)', fontSize:30, lineHeight:0.88, letterSpacing:0.3}}>
          <div>THE</div><div>ARCHITECT</div>
        </div>
        <div style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:9, color:'rgba(255,255,255,0.8)', marginTop:4}}>A founder series.</div>
        <div style={{marginTop:6, height:2, width:30, background:'var(--accent)', boxShadow:'0 0 8px var(--accent)'}}/>
      </div>
    </div>
  );
}

function CastPageMock() {
  return (
    <div style={{position:'absolute', inset:0, background:'#0e0d0c'}}>
      {/* browser chrome */}
      <div style={{position:'absolute', top:0, left:0, right:0, height:16, background:'#1c1916', display:'flex', alignItems:'center', gap:4, padding:'0 8px', borderBottom:'1px solid rgba(245,241,234,0.06)'}}>
        <span style={{width:5, height:5, borderRadius:'50%', background:'#3a3530'}}/>
        <span style={{width:5, height:5, borderRadius:'50%', background:'#3a3530'}}/>
        <span style={{width:5, height:5, borderRadius:'50%', background:'#3a3530'}}/>
        <span style={{marginLeft:12, fontFamily:'var(--font-sans)', fontSize:6, color:'#5a5048', letterSpacing:1}}>insidesuccess.tv/the-architect</span>
      </div>
      {/* hero */}
      <div style={{position:'absolute', top:16, left:0, right:0, height:'55%', background:'linear-gradient(135deg, #2a0306, #0a0908)', padding:'14px 16px', display:'flex', flexDirection:'column', justifyContent:'flex-end'}}>
        <div style={{fontFamily:'var(--font-sans)', fontSize:6, letterSpacing:1.5, color:'rgba(255,255,255,0.55)', marginBottom:6}}>FOUNDER SERIES · EP 01</div>
        <div style={{fontFamily:'var(--font-display)', fontSize:22, lineHeight:0.95, color:'#fff', letterSpacing:0.3}}>THE ARCHITECT</div>
        <div style={{fontFamily:'var(--font-sans)', fontSize:7, color:'rgba(255,255,255,0.7)', marginTop:5}}>Marcus Chen · Atlas Ventures</div>
      </div>
      {/* tiles */}
      <div style={{position:'absolute', bottom:8, left:8, right:8, top:'72%', display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:4}}>
        {[0,1,2].map(i => <div key={i} style={{background:'#1c1916', borderRadius:2, border:'1px solid rgba(245,241,234,0.06)'}}/>)}
      </div>
    </div>
  );
}

function PressMock() {
  return (
    <div style={{position:'absolute', inset:14, background:'#f5f1ea', borderRadius:4, padding:'14px 16px', boxShadow:'0 12px 28px -10px rgba(0,0,0,0.5)'}}>
      <div style={{fontFamily:'var(--font-sans)', fontSize:6, letterSpacing:2, color:'#9b9388', marginBottom:8}}>FOR IMMEDIATE RELEASE</div>
      <div style={{fontFamily:'var(--font-display)', fontSize:13, lineHeight:1, color:'#0e0d0c', marginBottom:8, letterSpacing:0.2}}>
        ATLAS VENTURES FOUNDER TO HEADLINE NEW INSIDE SUCCESS SERIES
      </div>
      <div style={{display:'grid', gap:3}}>
        {[100,92,86,78,90,82,72,86].map((w, i) => (
          <div key={i} style={{height:2, background:'rgba(20,19,18,0.10)', borderRadius:1, width:`${w}%`}}/>
        ))}
      </div>
      <div style={{position:'absolute', bottom:8, left:16, right:16, fontFamily:'var(--font-sans)', fontSize:5, color:'#9b9388', letterSpacing:1}}>Page 1 of 3 · Confidential</div>
    </div>
  );
}

function GraphicsMock() {
  const swatches = [
    { bg:'linear-gradient(135deg, var(--accent), #8b0509)', label:'PRIMARY' },
    { bg:'#0e0d0c', label:'INK' },
    { bg:'#f5f1ea', label:'PAPER', dark:true },
    { bg:'linear-gradient(135deg, #2a2520, #1c1916)', label:'CHROME' },
  ];
  return (
    <div style={{position:'absolute', inset:0, padding:14, display:'grid', gridTemplateColumns:'1fr 1fr', gap:6, background:'#13110f'}}>
      {swatches.map((s, i) => (
        <div key={i} style={{
          borderRadius:6, background:s.bg, position:'relative',
          boxShadow:'inset 0 0 0 1px rgba(255,255,255,0.04)',
        }}>
          <span style={{
            position:'absolute', bottom:6, left:8, fontFamily:'var(--font-sans)', fontSize:7, fontWeight:700, letterSpacing:1.5,
            color: s.dark ? '#0e0d0c' : '#fff', opacity:0.85,
          }}>{s.label}</span>
          {i===0 && <span style={{position:'absolute', top:8, right:8, fontFamily:'var(--font-display)', fontSize:11, color:'#fff', letterSpacing:0.5}}>AV</span>}
        </div>
      ))}
    </div>
  );
}

function TrailerMock() {
  return (
    <div style={{position:'absolute', inset:0, background:'radial-gradient(80% 60% at 50% 50%, #2a0306, #0a0908 70%)'}}>
      <div style={{position:'absolute', inset:0, opacity:0.18, mixBlendMode:'overlay',
        backgroundImage:'radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize:'3px 3px'}}/>
      <div style={{position:'absolute', left:'50%', top:'50%', transform:'translate(-50%, -50%)', width:46, height:46, borderRadius:'50%', background:'rgba(245,241,234,0.10)', border:'1.5px solid rgba(245,241,234,0.40)', display:'flex', alignItems:'center', justifyContent:'center', backdropFilter:'blur(8px)'}}>
        <div style={{width:28, height:28, borderRadius:'50%', background:'var(--accent)', display:'flex', alignItems:'center', justifyContent:'center'}}>
          <I_DV name="play" size={11}/>
        </div>
      </div>
      {/* progress bar */}
      <div style={{position:'absolute', left:14, right:14, bottom:14}}>
        <div style={{height:2, background:'rgba(255,255,255,0.15)', borderRadius:1, overflow:'hidden', marginBottom:6}}>
          <div style={{width:'30%', height:'100%', background:'var(--accent)'}}/>
        </div>
        <div style={{display:'flex', justifyContent:'space-between', fontFamily:'var(--font-mono, var(--font-sans))', fontSize:7, color:'rgba(255,255,255,0.65)', letterSpacing:1}}>
          <span>0:32</span><span>1:48</span>
        </div>
      </div>
      <div style={{position:'absolute', top:12, left:14, fontFamily:'var(--font-sans)', fontSize:7, letterSpacing:1.5, color:'rgba(255,255,255,0.65)'}}>TRAILER · 1:48</div>
    </div>
  );
}

function ReelsMock() {
  return (
    <div style={{position:'absolute', inset:0, background:'#0a0908', display:'flex', justifyContent:'center', alignItems:'center'}}>
      {/* phone frame */}
      <div style={{
        position:'relative', height:'92%', aspectRatio:'9 / 16',
        background:'linear-gradient(180deg, #2a0306, #0a0908)',
        borderRadius:14, border:'1.5px solid #2a2520',
        overflow:'hidden', boxShadow:'0 20px 40px -12px rgba(0,0,0,0.6)',
      }}>
        <div style={{position:'absolute', inset:0, opacity:0.15, mixBlendMode:'overlay',
          backgroundImage:'radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)', backgroundSize:'3px 3px'}}/>
        {/* status bar */}
        <div style={{position:'absolute', top:0, left:0, right:0, height:14, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 8px', fontFamily:'var(--font-sans)', fontSize:6, color:'#fff'}}>
          <span>9:41</span>
          <span style={{display:'flex', gap:3}}>
            <span>•••</span>
          </span>
        </div>
        {/* heart/icons right side */}
        <div style={{position:'absolute', right:6, bottom:34, display:'flex', flexDirection:'column', gap:8, color:'#fff'}}>
          <span style={{fontSize:10}}>♥</span>
          <span style={{fontSize:10}}>💬</span>
          <span style={{fontSize:10}}>↗</span>
        </div>
        {/* caption */}
        <div style={{position:'absolute', left:8, right:30, bottom:8, color:'#fff'}}>
          <div style={{fontFamily:'var(--font-sans)', fontSize:7, fontWeight:700, marginBottom:3}}>@insidesuccess.tv</div>
          <div style={{fontFamily:'var(--font-sans)', fontSize:6, opacity:0.85, lineHeight:1.3}}>"How I rebuilt from zero." — coming Aug 14</div>
        </div>
        {/* tiny play marker */}
        <div style={{position:'absolute', left:'50%', top:'45%', transform:'translate(-50%, -50%)', width:24, height:24, borderRadius:'50%', background:'rgba(228,36,44,0.6)', display:'flex', alignItems:'center', justifyContent:'center'}}>
          <I_DV name="play" size={8}/>
        </div>
      </div>
    </div>
  );
}

function SocialMock() {
  return (
    <div style={{position:'absolute', inset:14, display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:6}}>
      {[
        'linear-gradient(135deg, #2a0306, #0a0908)',
        'linear-gradient(135deg, #1c1916, #0e0d0c)',
        'linear-gradient(135deg, rgba(228,36,44,0.8), #2a0306)',
      ].map((bg, i) => (
        <div key={i} style={{
          aspectRatio:'1 / 1', background:bg, borderRadius:4, position:'relative', overflow:'hidden',
          boxShadow:'inset 0 0 0 1px rgba(255,255,255,0.06)',
        }}>
          <div style={{position:'absolute', inset:0, opacity:0.15, mixBlendMode:'overlay',
            backgroundImage:'radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)', backgroundSize:'3px 3px'}}/>
          <div style={{position:'absolute', left:6, bottom:6, right:6, fontFamily:'var(--font-display)', fontSize:9, color:'#fff', lineHeight:0.95}}>
            {['THE', 'ARCHI', 'TECT'][i]}
          </div>
          <div style={{position:'absolute', top:6, right:6, width:8, height:2, background:'var(--accent)', boxShadow:'0 0 4px var(--accent)'}}/>
        </div>
      ))}
    </div>
  );
}

// ─────────────────────  Worth knowing  ─────────────────────

function ImportantToKnow() {
  return (
    <div className="resp-card-pad" style={{
      padding:'30px 32px', borderRadius:14,
      background:'linear-gradient(180deg, rgba(228,36,44,0.06), #1c1916)',
      border:'1px solid rgba(245,241,234,0.08)',
    }}>
      <div style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:3, textTransform:'uppercase', color:'var(--accent)', fontWeight:700, marginBottom:6}}>Worth knowing</div>
      <h2 style={{fontFamily:'var(--font-display)', fontSize:'clamp(24px, 3vw, 30px)', margin:'0 0 22px', letterSpacing:0.3}}>Three things about your package</h2>
      <div style={{display:'grid', gap:18}}>
        <Tip title="Design comes first" body="Your Poster, Cast Page, and Press Release are built from your onboarding form. The Poster typically receives the most feedback — keep edit requests clear."/>
        <Tip title="Episode edits live in Frame.io" body="Use timestamped comments. Once submitted, your editor picks them up and sends an updated cut."/>
        <Tip title="Post-launch is final" body="Trailer, Reels, and Social Clips are cut from your final approved episode and have no revision rounds. Approve the episode carefully."/>
      </div>
    </div>
  );
}

function Tip({ title, body }) {
  return (
    <div style={{paddingLeft:16, borderLeft:'2px solid var(--accent)'}}>
      <div style={{fontFamily:'var(--font-display)', fontSize:20, lineHeight:1.1, letterSpacing:0.2, marginBottom:6}}>{title}</div>
      <div style={{fontFamily:'var(--font-sans)', fontSize:14, color:'rgba(245,241,234,0.78)', lineHeight:1.5}}>{body}</div>
    </div>
  );
}

window.DeliverablesPage = DeliverablesPage;
