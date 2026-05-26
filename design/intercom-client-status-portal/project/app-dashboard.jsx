/* global React */
// app-dashboard.jsx — Spotlight in dark mode for the 7-step Inside Success journey.
// - Editorial cover, "You're here" focus card
// - 7-step horizontal stepper (no dates)
// - "Activities ahead" — the next 2-3 upcoming journey steps
// - "What's in your package" — deliverables grid
// - Email support card

const { JOURNEY: J_D, CLIENT: C_D, DELIVERABLES: DEL_D, deliverableStatus, Icon: I_D, Avatar: Av_D } = window;
const { useApp: useApp_D, EmailSupportCard: ESC_D } = window;

function Dashboard() {
  const app = useApp_D();
  const currentIndex = Math.max(0, J_D.findIndex(s => s.id === app.currentStepId));
  const steps = J_D.map((s, i) => ({
    ...s,
    status: i < currentIndex ? 'done' : i === currentIndex ? 'active' : 'queued',
  }));
  const current = steps[currentIndex];
  const doneCount = currentIndex;
  const totalSteps = steps.length;
  const pct = Math.round(((doneCount + 0.4) / totalSteps) * 100);

  return (
    <>
      <DashCover current={current} currentIndex={currentIndex} totalSteps={totalSteps} pct={pct} doneCount={doneCount}/>
      <JourneyStepper steps={steps} />
      <ActivitiesAhead steps={steps} currentIndex={currentIndex} totalSteps={totalSteps}/>
      <DeliverablesSummary currentIndex={currentIndex}/>
      <SupportFoot/>
    </>
  );
}

function DashCover({ current, currentIndex, totalSteps, pct, doneCount }) {
  const app = useApp_D();
  const pkg = app.packageName || C_D.package;
  return (
    <section className="resp-pad" style={{
      padding:'60px clamp(20px, 5vw, 64px) 48px',
      display:'grid', gridTemplateColumns:'1fr 380px', gap:48, alignItems:'flex-start',
    }}>
      <div className="resp-stack-3">
        <div style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:3, textTransform:'uppercase', color:'#9b9388', marginBottom:18}}>
          Welcome back, {C_D.name.split(' ')[0]}
        </div>
        <h1 className="resp-hero" style={{fontFamily:'var(--font-display)', fontSize:'clamp(64px, 9vw, 104px)', lineHeight:0.95, margin:'0 0 24px', letterSpacing:0.4, paddingBottom:4}}>
          {C_D.show}
        </h1>

        <div style={{display:'flex', alignItems:'center', gap:14, marginBottom:38, flexWrap:'wrap'}}>
          <span style={{
            display:'inline-flex', alignItems:'center', gap:8,
            padding:'8px 16px', borderRadius:999,
            background:'linear-gradient(135deg, var(--accent), #8b0509)',
            color:'#fff', boxShadow:'0 8px 20px -8px rgba(228,36,44,0.5)',
            fontFamily:'var(--font-sans)', fontSize:12, fontWeight:800, letterSpacing:2.5, textTransform:'uppercase',
          }}>
            <span style={{display:'inline-block', width:6, height:6, borderRadius:'50%', background:'#fff'}}/>
            {pkg} package
          </span>
          <span style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:18, color:'rgba(245,241,234,0.78)'}}>
            {C_D.packageBlurb}
          </span>
        </div>

        <YouAreHereCard step={current} index={currentIndex+1} total={totalSteps}/>
      </div>

      <YourJourneyCard pct={pct} doneCount={doneCount} total={totalSteps} current={current}/>
    </section>
  );
}

function YouAreHereCard({ step, index, total }) {
  const app = useApp_D();
  const subList = step.subSteps || step.covers || step.deliverables || [];

  return (
    <div className="resp-card-pad" style={{
      position:'relative', overflow:'hidden',
      padding:'34px 36px', borderRadius:14,
      background:'linear-gradient(180deg, rgba(228,36,44,0.10), rgba(28,25,23,0.85))',
      border:'1px solid rgba(245,241,234,0.08)',
      boxShadow:'0 30px 60px -28px rgba(0,0,0,0.6)',
      maxWidth:760,
    }}>
      <div style={{position:'absolute', right:-80, top:-80, width:280, height:280, background:'radial-gradient(circle, var(--accent) 0%, transparent 60%)', opacity:0.30, pointerEvents:'none', filter:'blur(8px)'}}/>

      <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:14, position:'relative'}}>
        <span style={{display:'inline-block', width:8, height:8, borderRadius:'50%', background:'var(--accent)', boxShadow:'0 0 12px var(--accent)'}}/>
        <span style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:2.5, textTransform:'uppercase', color:'var(--accent)', fontWeight:700}}>
          You're here · Step {index} of {total}
        </span>
      </div>
      <div style={{fontFamily:'var(--font-display)', fontSize:'clamp(36px, 5vw, 52px)', lineHeight:1, marginBottom:12, letterSpacing:0.3, position:'relative'}}>
        {step.full}
      </div>
      <div style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:18, color:'rgba(245,241,234,0.82)', marginBottom:24, lineHeight:1.5, maxWidth:560, position:'relative'}}>
        {step.note}
      </div>

      {subList.length > 0 && step.subSteps && (
        <div style={{position:'relative', marginBottom:28}}>
          <div style={{fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:2.5, textTransform:'uppercase', color:'#9b9388', marginBottom:10}}>Your checklist</div>
          <div style={{display:'grid', gap:8}}>
            {step.subSteps.map((s, i) => {
              const completed = Math.max(1, Math.floor(step.subSteps.length / 2));
              const isDone   = i < completed;
              const isActive = i === completed;
              return (
                <div key={s.id} style={{display:'flex', alignItems:'center', gap:10, fontFamily:'var(--font-sans)', fontSize:14, color: isDone ? 'rgba(245,241,234,0.62)' : 'rgba(245,241,234,0.92)'}}>
                  <span style={{
                    width:18, height:18, borderRadius:'50%', display:'inline-flex', alignItems:'center', justifyContent:'center',
                    background: isDone ? 'var(--accent)' : isActive ? 'rgba(228,36,44,0.20)' : 'transparent',
                    border: isDone ? 'none' : isActive ? '1.5px solid var(--accent)' : '1.5px solid rgba(245,241,234,0.20)',
                    color:'#fff', flexShrink:0,
                  }}>
                    {isDone && <I_D name="check" size={11} stroke={2.5}/>}
                    {isActive && <span style={{width:5, height:5, borderRadius:'50%', background:'var(--accent)'}}/>}
                  </span>
                  <span style={{textDecoration: isDone ? 'line-through' : 'none', textDecorationColor:'rgba(245,241,234,0.25)'}}>{s.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div style={{display:'flex', gap:12, alignItems:'center', flexWrap:'wrap', position:'relative'}}>
        <button onClick={() => app.openMilestone(step.id)} style={{
          padding:'14px 24px', background:'var(--accent)', color:'#fff', border:'none', borderRadius:999,
          fontFamily:'var(--font-sans)', fontSize:12, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase',
          cursor:'pointer', boxShadow:'0 12px 28px -12px rgba(228,36,44,0.7)',
          display:'inline-flex', alignItems:'center', gap:8,
        }}><I_D name="arrow" size={12}/> Open this step</button>
        <a href={`mailto:${window.SUPPORT.email}?subject=Question%20about%20${encodeURIComponent(step.full)}`} style={{
          padding:'14px 20px', background:'transparent', color:'#f5f1ea',
          border:'1px solid rgba(245,241,234,0.14)', borderRadius:999,
          fontFamily:'var(--font-sans)', fontSize:12, fontWeight:600, letterSpacing:1.5, textTransform:'uppercase',
          cursor:'pointer', display:'inline-flex', alignItems:'center', gap:8, textDecoration:'none',
        }}><I_D name="mail" size={12}/> Email support</a>
      </div>
    </div>
  );
}

function YourJourneyCard({ pct, doneCount, total, current }) {
  return (
    <div style={{
      padding:'28px 30px', borderRadius:14,
      background:'#f5f1ea', color:'#0e0d0c',
      boxShadow:'0 30px 60px -28px rgba(0,0,0,0.5)',
      position:'sticky', top:96,
    }}>
      <div style={{fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:2.5, textTransform:'uppercase', color:'#7a7368', marginBottom:10}}>Your journey</div>
      <div style={{display:'flex', alignItems:'baseline', gap:8, marginBottom:14}}>
        <div style={{fontFamily:'var(--font-display)', fontSize:84, lineHeight:0.85, letterSpacing:0.3}}>{pct}</div>
        <div style={{fontFamily:'var(--font-display)', fontSize:28, color:'#7a7368'}}>%</div>
      </div>
      <div style={{height:3, background:'rgba(20,19,18,0.10)', borderRadius:2, overflow:'hidden', marginBottom:8}}>
        <div style={{width:`${pct}%`, height:'100%', background:'var(--accent)'}}/>
      </div>
      <div style={{fontFamily:'var(--font-sans)', fontSize:12, color:'#7a7368'}}>{doneCount} of {total} steps complete</div>

      <div style={{marginTop:24, paddingTop:20, borderTop:'1px solid rgba(20,19,18,0.10)'}}>
        <div style={{fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:2, textTransform:'uppercase', color:'#7a7368', marginBottom:6}}>Currently on</div>
        <div style={{fontFamily:'var(--font-display)', fontSize:22, lineHeight:1.1, letterSpacing:0.3}}>{current.full}</div>
        <div style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:13, color:'#5a5048', marginTop:6, lineHeight:1.4}}>
          {current.blurb}
        </div>
      </div>
    </div>
  );
}

function JourneyStepper({ steps }) {
  const app = useApp_D();
  const total = steps.length;
  const doneCount = steps.filter(s => s.status==='done').length;
  const trackPct = ((doneCount + 0.5) / total) * 100;

  return (
    <section className="resp-pad" style={{padding:'30px clamp(20px, 5vw, 64px) 10px'}}>
      <div style={{display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:26, flexWrap:'wrap', gap:16}}>
        <div>
          <div style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:3, textTransform:'uppercase', color:'#9b9388', marginBottom:8}}>The path</div>
          <h2 style={{fontFamily:'var(--font-display)', fontSize:'clamp(28px, 4vw, 40px)', lineHeight:1, margin:0, letterSpacing:0.3}}>Onboarding to launch</h2>
        </div>
        <button onClick={() => app.goto('activities')} style={{
          background:'transparent', border:'1px solid rgba(245,241,234,0.10)', color:'#f5f1ea',
          padding:'10px 16px', borderRadius:999, cursor:'pointer',
          fontFamily:'var(--font-sans)', fontSize:10, fontWeight:700, letterSpacing:2, textTransform:'uppercase',
        }}>See full journey →</button>
      </div>

      <div style={{position:'relative', paddingTop:8}}>
        <div className="resp-stepper-line" style={{position:'absolute', left:24, right:24, top:30, height:2, background:'rgba(245,241,234,0.10)'}}/>
        <div className="resp-stepper-line" style={{position:'absolute', left:24, top:30, width:`calc((100% - 48px) * ${trackPct/100})`, height:2, background:'var(--accent)', boxShadow:'0 0 12px var(--accent)'}}/>
        <div className="resp-stepper" style={{display:'grid', gridTemplateColumns:`repeat(${total}, 1fr)`, gap:8}}>
          {steps.map((s, i) => <StepDot key={s.id} step={s} index={i+1} onOpen={() => app.openMilestone(s.id)} />)}
        </div>
      </div>
    </section>
  );
}

function StepDot({ step, index, onOpen }) {
  const isDone = step.status==='done';
  const isActive = step.status==='active';
  const ringColor = isDone || isActive ? 'var(--accent)' : 'rgba(245,241,234,0.10)';
  const fill      = isDone ? 'var(--accent)' : isActive ? 'rgba(228,36,44,0.10)' : 'transparent';
  const numColor  = isDone ? '#fff' : isActive ? 'var(--accent)' : '#7a7368';

  return (
    <button onClick={onOpen} style={{
      background:'transparent', border:'none', padding:'0 4px', cursor:'pointer',
      display:'flex', flexDirection:'column', alignItems:'center', textAlign:'center',
    }}>
      <div style={{
        width:44, height:44, borderRadius:'50%',
        background:fill, border:`2px solid ${ringColor}`,
        display:'flex', alignItems:'center', justifyContent:'center', position:'relative',
        boxShadow:isActive ? `0 0 0 6px rgba(228,36,44,0.10)` : 'none',
        transition:'transform .15s ease',
      }}
        onMouseEnter={e => e.currentTarget.style.transform='translateY(-2px)'}
        onMouseLeave={e => e.currentTarget.style.transform='translateY(0)'}>
        {isDone ? <span style={{color:'#fff'}}><I_D name="check" size={18} stroke={2.5}/></span>
                : <span style={{fontFamily:'var(--font-display)', fontSize:16, color:numColor, letterSpacing:0.5}}>{String(index).padStart(2,'0')}</span>}
        {isActive && (
          <span style={{
            position:'absolute', bottom:-9, fontFamily:'var(--font-sans)', fontSize:8, fontWeight:700,
            letterSpacing:1.5, color:'#fff', background:'var(--accent)', padding:'2px 6px', borderRadius:8,
            boxShadow:'0 4px 10px rgba(228,36,44,0.4)',
          }}>NOW</span>
        )}
      </div>
      <div style={{marginTop:18, fontFamily:'var(--font-sans)', fontSize:12, fontWeight:600, color:isActive?'#f5f1ea':isDone?'rgba(245,241,234,0.85)':'#9b9388', lineHeight:1.25}}>
        {step.short}
      </div>
    </button>
  );
}

function ActivitiesAhead({ steps, currentIndex, totalSteps }) {
  const app = useApp_D();
  const upcoming = steps.slice(currentIndex + 1, currentIndex + 4);
  if (upcoming.length === 0) {
    // Already at the last step — show a celebration card instead
    return (
      <section className="resp-pad" style={{padding:'60px clamp(20px, 5vw, 64px) 10px'}}>
        <div style={{
          padding:'40px 44px', borderRadius:14, textAlign:'center',
          background:'linear-gradient(135deg, rgba(228,36,44,0.18), #1c1916)',
          border:'1px solid rgba(228,36,44,0.30)',
        }}>
          <div style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:3, textTransform:'uppercase', color:'var(--accent)', fontWeight:700, marginBottom:10}}>
            You've reached the end of the journey
          </div>
          <div style={{fontFamily:'var(--font-display)', fontSize:'clamp(28px, 4vw, 42px)', lineHeight:1, letterSpacing:0.3, marginBottom:10}}>
            Your episode is live.
          </div>
          <div style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:16, color:'rgba(245,241,234,0.78)', maxWidth:560, margin:'0 auto'}}>
            Our team remains available for questions and remaining deliverables — just send us a note.
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="resp-pad" style={{padding:'60px clamp(20px, 5vw, 64px) 10px'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:22, flexWrap:'wrap', gap:12}}>
        <div>
          <div style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:3, textTransform:'uppercase', color:'#9b9388', marginBottom:6}}>What's next</div>
          <h2 style={{fontFamily:'var(--font-display)', fontSize:'clamp(26px, 3.4vw, 34px)', margin:0, letterSpacing:0.3}}>Activities ahead</h2>
        </div>
        <button onClick={() => app.goto('activities')} style={{
          background:'transparent', border:'none', color:'#f5f1ea', cursor:'pointer',
          fontFamily:'var(--font-sans)', fontSize:10, fontWeight:700, letterSpacing:2, textTransform:'uppercase',
          display:'inline-flex', alignItems:'center', gap:6,
        }}>See full journey <I_D name="arrow" size={11}/></button>
      </div>

      <div className="resp-stack-3" style={{display:'grid', gridTemplateColumns:`repeat(${upcoming.length}, 1fr)`, gap:16}}>
        {upcoming.map(s => <AheadCard key={s.id} step={s}/>)}
      </div>
    </section>
  );
}

function AheadCard({ step }) {
  const app = useApp_D();
  return (
    <button onClick={() => app.openMilestone(step.id)} className="resp-card-pad" style={{
      textAlign:'left', padding:'24px 26px', borderRadius:14, cursor:'pointer',
      background:'#1c1916', border:'1px solid rgba(245,241,234,0.08)', color:'#f5f1ea',
      display:'flex', flexDirection:'column', gap:14, minHeight:200,
      transition:'background .2s ease, transform .2s ease',
    }}
      onMouseEnter={e => { e.currentTarget.style.background='#23201c'; e.currentTarget.style.transform='translateY(-2px)'; }}
      onMouseLeave={e => { e.currentTarget.style.background='#1c1916'; e.currentTarget.style.transform='translateY(0)'; }}>
      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
        <span style={{fontFamily:'var(--font-display)', fontSize:14, color:'#9b9388', letterSpacing:1.5}}>{String(step.n).padStart(2,'0')}</span>
        <span style={{fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:2, textTransform:'uppercase', color:'#7a7368'}}>Upcoming</span>
      </div>
      <div>
        <div style={{fontFamily:'var(--font-display)', fontSize:24, lineHeight:1.1, letterSpacing:0.2, marginBottom:8}}>{step.full}</div>
        <div style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:14, color:'rgba(245,241,234,0.78)', lineHeight:1.5}}>{step.blurb}</div>
      </div>
      <div style={{marginTop:'auto', display:'flex', alignItems:'center', gap:8, fontFamily:'var(--font-sans)', fontSize:11, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase', color:'var(--accent)'}}>
        Preview <I_D name="arrow" size={11}/>
      </div>
    </button>
  );
}

function DeliverablesSummary({ currentIndex }) {
  const app = useApp_D();
  const withStatus = DEL_D.map(d => ({ ...d, status: deliverableStatus(d, currentIndex) }));
  const delivered  = withStatus.filter(d => d.status === 'delivered');
  const inReview   = withStatus.filter(d => d.status === 'in-review');
  const total      = withStatus.length;

  return (
    <section className="resp-pad" style={{padding:'60px clamp(20px, 5vw, 64px) 10px'}}>
      <button onClick={() => app.goto('deliverables')} className="resp-card-pad" style={{
        width:'100%', textAlign:'left', cursor:'pointer', color:'#f5f1ea',
        padding:'32px 36px', borderRadius:14,
        background:'linear-gradient(135deg, rgba(228,36,44,0.06), #1c1916)',
        border:'1px solid rgba(245,241,234,0.08)',
        display:'grid', gridTemplateColumns:'1fr auto', gap:32, alignItems:'center',
        transition:'transform .15s ease, background .15s ease',
      }}
        onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; }}>
        <div className="resp-stack" style={{display:'grid', gridTemplateColumns:'1fr auto', gap:24, alignItems:'center'}}>
          <div>
            <div style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:3, textTransform:'uppercase', color:'#9b9388', marginBottom:6}}>Your package</div>
            <div style={{fontFamily:'var(--font-display)', fontSize:'clamp(28px, 4vw, 38px)', lineHeight:1, letterSpacing:0.3, marginBottom:8}}>Deliverables</div>
            <div style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:16, color:'rgba(245,241,234,0.78)', lineHeight:1.5}}>
              {delivered.length} delivered · {inReview.length} in review · {total - delivered.length - inReview.length} coming up
            </div>
          </div>

          <div style={{
            padding:'16px 20px', borderRadius:12,
            background:'rgba(14,13,12,0.5)', border:'1px solid rgba(245,241,234,0.06)',
            display:'flex', alignItems:'center', gap:16,
          }} className="resp-hide-mobile">
            <div>
              <div style={{fontFamily:'var(--font-sans)', fontSize:9, letterSpacing:2, textTransform:'uppercase', color:'#9b9388', marginBottom:4}}>Delivered</div>
              <div style={{fontFamily:'var(--font-display)', fontSize:30, letterSpacing:0.3, color:'#5fe39a', lineHeight:1}}>{delivered.length}/{total}</div>
            </div>
            <div style={{width:110, height:4, background:'rgba(245,241,234,0.08)', borderRadius:2, overflow:'hidden', position:'relative'}}>
              <div style={{width:`${(delivered.length/total)*100}%`, height:'100%', background:'#5fe39a'}}/>
              <div style={{position:'absolute', left:`${(delivered.length/total)*100}%`, width:`${(inReview.length/total)*100}%`, height:'100%', background:'var(--accent)'}}/>
            </div>
          </div>
        </div>

        <div style={{
          display:'inline-flex', alignItems:'center', gap:10, padding:'14px 22px', borderRadius:999,
          background:'var(--accent)', color:'#fff',
          fontFamily:'var(--font-sans)', fontSize:12, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase',
          whiteSpace:'nowrap',
        }}>
          See all deliverables <I_D name="arrow" size={12}/>
        </div>
      </button>

      {/* Delivered preview strip */}
      {delivered.length > 0 && (
        <div style={{marginTop:14, display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(190px, 1fr))', gap:10}}>
          {delivered.slice(0, 4).map(d => (
            <a key={d.id} href={d.url || '#'} target={d.url?'_blank':undefined} rel="noopener"
              style={{
                padding:'12px 14px', borderRadius:10, textDecoration:'none', color:'#f5f1ea',
                background:'rgba(14,13,12,0.5)', border:'1px solid rgba(95,227,154,0.20)',
                display:'flex', alignItems:'center', gap:10, cursor:'pointer',
                transition:'transform .15s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform='translateX(2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform='translateX(0)'; }}>
              <div style={{
                width:26, height:26, borderRadius:6, display:'flex', alignItems:'center', justifyContent:'center',
                background:'rgba(95,227,154,0.16)', color:'#5fe39a', flexShrink:0,
              }}><I_D name="check" size={14} stroke={2.5}/></div>
              <div style={{minWidth:0, flex:1}}>
                <div style={{fontFamily:'var(--font-sans)', fontSize:13, fontWeight:600, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>{d.name}</div>
                <div style={{fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:1, textTransform:'uppercase', color:'#7a7368'}}>{d.phase}</div>
              </div>
              {d.url && <I_D name="arrow" size={12}/>}
            </a>
          ))}
        </div>
      )}
    </section>
  );
}

function SupportFoot() {
  return (
    <section className="resp-pad resp-stack" style={{
      padding:'60px clamp(20px, 5vw, 64px) 80px',
      display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:36, alignItems:'flex-start',
    }}>
      <div>
        <div style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:3, textTransform:'uppercase', color:'#9b9388', marginBottom:6}}>Questions, anytime</div>
        <h2 style={{fontFamily:'var(--font-display)', fontSize:'clamp(28px, 4vw, 42px)', lineHeight:1, margin:'0 0 16px', letterSpacing:0.3}}>We’re with you at every stage.</h2>
        <p style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:18, color:'rgba(245,241,234,0.78)', lineHeight:1.5, maxWidth:560, margin:0}}>
          From your first onboarding call through ongoing support after launch, our team is reachable by email — and replies the same day.
        </p>
      </div>
      <ESC_D variant="full" kicker="Email support" title="Always reachable"/>
    </section>
  );
}

window.Dashboard = Dashboard;
