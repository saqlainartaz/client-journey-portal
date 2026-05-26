/* global React */
// app-activities.jsx — Full client-journey view (replaces the old Schedule page).
// Lists all 7 journey steps in order with their notes, checklists, deliverables,
// and a quick way to jump into any step's detail page.

const { JOURNEY: J_A, CLIENT: C_A, Icon: I_A } = window;
const { useApp: useApp_A, PageHeader: PH_A, EmailSupportCard: ESC_A } = window;

function ActivitiesPage() {
  const app = useApp_A();
  const curIdx = J_A.findIndex(s => s.id === app.currentStepId);
  const steps = J_A.map((s, i) => ({
    ...s,
    status: i < curIdx ? 'done' : i === curIdx ? 'active' : 'queued',
  }));

  const doneCount = curIdx;
  const total = steps.length;
  const pct = Math.round(((doneCount + 0.4) / total) * 100);

  return (
    <div className="resp-pad" style={{padding:'40px clamp(20px, 5vw, 64px) 80px'}}>
      <PH_A
        kicker="Your client journey"
        title="Every step, in order"
        sub="From package purchase through episode launch — here's everything our team will work through with you."
        right={
          <div style={{
            padding:'14px 18px', borderRadius:12,
            background:'#1c1916', border:'1px solid rgba(245,241,234,0.08)',
            display:'flex', alignItems:'center', gap:18,
          }}>
            <div>
              <div style={{fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:2, textTransform:'uppercase', color:'#9b9388', marginBottom:4}}>Progress</div>
              <div style={{fontFamily:'var(--font-display)', fontSize:24, letterSpacing:0.3}}>{pct}%</div>
            </div>
            <div style={{width:80, height:3, background:'rgba(245,241,234,0.10)', borderRadius:2, overflow:'hidden'}}>
              <div style={{width:`${pct}%`, height:'100%', background:'var(--accent)'}}/>
            </div>
            <div>
              <div style={{fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:2, textTransform:'uppercase', color:'#9b9388', marginBottom:4}}>Done</div>
              <div style={{fontFamily:'var(--font-display)', fontSize:18, letterSpacing:0.3}}>{doneCount} / {total}</div>
            </div>
          </div>
        }
      />

      {/* Vertical timeline */}
      <div style={{position:'relative', paddingLeft:34, marginTop:12}}>
        <div style={{position:'absolute', left:13, top:14, bottom:14, width:2, background:'rgba(245,241,234,0.08)'}}/>
        {steps.map((s, i) => <ActivityRow key={s.id} step={s} index={i+1} last={i===steps.length-1}/>)}
      </div>

      <div className="resp-stack" style={{display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:32, marginTop:60, alignItems:'flex-start'}}>
        <div>
          <div style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:3, textTransform:'uppercase', color:'#9b9388', marginBottom:6}}>One thing</div>
          <h2 style={{fontFamily:'var(--font-display)', fontSize:'clamp(28px, 4vw, 40px)', lineHeight:1, margin:'0 0 16px', letterSpacing:0.3}}>No fixed timelines</h2>
          <p style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:18, color:'rgba(245,241,234,0.78)', lineHeight:1.5, maxWidth:560, margin:0}}>
            We don't publish dates because every show moves at its own pace. Each step is unlocked the moment the one before it is complete — and we email you the second something needs your attention.
          </p>
        </div>

        <ESC_A variant="full" kicker="Have a question" title="Email us anytime"/>
      </div>
    </div>
  );
}

function ActivityRow({ step, index, last }) {
  const app = useApp_A();
  const isDone   = step.status==='done';
  const isActive = step.status==='active';
  const dot      = isDone ? 'var(--accent)' : isActive ? 'rgba(228,36,44,0.18)' : '#0e0d0c';
  const ring     = isDone || isActive ? 'var(--accent)' : 'rgba(245,241,234,0.18)';
  const ringGlow = isActive ? '0 0 0 6px rgba(228,36,44,0.10)' : 'none';

  return (
    <div style={{position:'relative', paddingBottom: last ? 0 : 24}}>
      {/* dot */}
      <div style={{
        position:'absolute', left:-34+5, top:6, width:18, height:18, borderRadius:'50%',
        background:dot, border:`2px solid ${ring}`, boxShadow:ringGlow,
        display:'flex', alignItems:'center', justifyContent:'center',
      }}>
        {isDone && <span style={{color:'#fff'}}><I_A name="check" size={10} stroke={3}/></span>}
      </div>

      <button onClick={() => app.openMilestone(step.id)} className="resp-card-pad" style={{
        width:'100%', textAlign:'left', cursor:'pointer',
        padding:'24px 28px', borderRadius:14,
        background: isActive ? 'linear-gradient(180deg, rgba(228,36,44,0.10), #1c1916)' : '#1c1916',
        border: isActive ? '1px solid rgba(228,36,44,0.30)' : '1px solid rgba(245,241,234,0.08)',
        color:'#f5f1ea',
        transition:'background .15s ease, transform .15s ease',
      }}
        onMouseEnter={e => e.currentTarget.style.transform='translateX(2px)'}
        onMouseLeave={e => e.currentTarget.style.transform='translateX(0)'}>
        <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:10, flexWrap:'wrap'}}>
          <span style={{fontFamily:'var(--font-display)', fontSize:14, color:'#9b9388', letterSpacing:1.5}}>STEP {String(index).padStart(2,'0')}</span>
          {isDone && <span style={{fontFamily:'var(--font-sans)', fontSize:10, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase', color:'#5fe39a'}}>Complete</span>}
          {isActive && <span style={{fontFamily:'var(--font-sans)', fontSize:10, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase', color:'var(--accent)'}}>You're here</span>}
          {step.status==='queued' && <span style={{fontFamily:'var(--font-sans)', fontSize:10, fontWeight:600, letterSpacing:1.5, textTransform:'uppercase', color:'#7a7368'}}>Upcoming</span>}
        </div>
        <div style={{fontFamily:'var(--font-display)', fontSize:'clamp(24px, 3.2vw, 32px)', lineHeight:1.05, letterSpacing:0.2, marginBottom:10}}>{step.full}</div>
        <p style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:16, color:'rgba(245,241,234,0.78)', lineHeight:1.5, margin:'0 0 16px', maxWidth:760}}>{step.note}</p>

        {step.subSteps && (
          <div style={{display:'flex', flexWrap:'wrap', gap:6, marginBottom:14}}>
            {step.subSteps.map(s => (
              <span key={s.id} style={{
                padding:'5px 10px', borderRadius:999,
                background:'rgba(245,241,234,0.04)', border:'1px solid rgba(245,241,234,0.10)',
                fontFamily:'var(--font-sans)', fontSize:11, color:'rgba(245,241,234,0.82)',
              }}>{s.label}</span>
            ))}
          </div>
        )}
        {step.covers && (
          <div style={{display:'flex', flexWrap:'wrap', gap:6, marginBottom:14}}>
            {step.covers.map((c, i) => (
              <span key={i} style={{
                padding:'5px 10px', borderRadius:999,
                background:'rgba(245,241,234,0.04)', border:'1px solid rgba(245,241,234,0.10)',
                fontFamily:'var(--font-sans)', fontSize:11, color:'rgba(245,241,234,0.82)',
              }}>{c}</span>
            ))}
          </div>
        )}
        {step.deliverables && (
          <div style={{display:'flex', flexWrap:'wrap', gap:6, marginBottom:14}}>
            {step.deliverables.map((d, i) => (
              <span key={i} style={{
                padding:'5px 10px', borderRadius:999,
                background:'rgba(228,36,44,0.08)', border:'1px solid rgba(228,36,44,0.25)',
                fontFamily:'var(--font-sans)', fontSize:11, color:'#f5b8bd',
              }}>{d}</span>
            ))}
          </div>
        )}

        <div style={{display:'flex', alignItems:'center', gap:8, fontFamily:'var(--font-sans)', fontSize:11, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase', color: isActive ? 'var(--accent)' : '#9b9388'}}>
          {isDone ? 'View record' : isActive ? 'Open this step' : 'See what to expect'} <I_A name="arrow" size={11}/>
        </div>
      </button>
    </div>
  );
}

window.ActivitiesPage = ActivitiesPage;
