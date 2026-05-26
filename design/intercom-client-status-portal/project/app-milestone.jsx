/* global React */
// app-milestone.jsx — Detail view for a single journey step.
// Shows the step note, checklist of sub-steps (where applicable), what's covered
// (for booking pre-shoot), deliverables, attachments, and email support.

const { JOURNEY: J_M, CLIENT: C_M, DOCUMENTS: DOCS_M, SUPPORT: SUP_M, Icon: I_M, Pill: P_M } = window;
const { useApp: useApp_M, BackButton: BackBtn_M, EmailSupportCard: ESC_M } = window;

function MilestoneDetail({ id }) {
  const app = useApp_M();
  const step = J_M.find(s => s.id === id) || J_M[0];
  const curIdx = J_M.findIndex(s => s.id === app.currentStepId);
  const stepIdx = J_M.findIndex(s => s.id === step.id);
  const status = stepIdx < curIdx ? 'done' : stepIdx === curIdx ? 'active' : 'queued';

  const next = J_M[stepIdx + 1];
  const prev = J_M[stepIdx - 1];

  // Documents that belong to this step
  const stepDocs = DOCS_M.filter(d => d.stepId === step.id);

  return (
    <div className="resp-pad" style={{padding:'20px clamp(20px, 5vw, 64px) 80px'}}>
      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', gap:16, marginBottom:36, flexWrap:'wrap'}}>
        <BackBtn_M to="dashboard" />
        <div style={{display:'flex', gap:8}}>
          {prev && (
            <button onClick={() => app.openMilestone(prev.id)} style={pillBtn}>
              <span style={{display:'inline-block', transform:'rotate(180deg)'}}><I_M name="arrow" size={11}/></span>
              <span className="resp-hide-mobile">Previous · {prev.short}</span>
            </button>
          )}
          {next && (
            <button onClick={() => app.openMilestone(next.id)} style={pillBtn}>
              <span className="resp-hide-mobile">Next · {next.short}</span>
              <I_M name="arrow" size={11}/>
            </button>
          )}
        </div>
      </div>

      <MilestoneHero step={step} index={stepIdx+1} total={J_M.length} status={status}/>

      <div className="resp-stack" style={{display:'grid', gridTemplateColumns:'1.55fr 1fr', gap:32, marginTop:36, alignItems:'flex-start'}}>
        <div style={{display:'grid', gap:32}}>
          {step.subSteps && <ChecklistCard step={step} status={status}/>}
          {step.covers && <CoversCard step={step}/>}
          {step.deliverables && <DeliverablesCard step={step}/>}
          {stepDocs.length > 0 && <AttachmentsCard docs={stepDocs}/>}
          {!step.subSteps && !step.covers && !step.deliverables && stepDocs.length === 0 && (
            <ExpectationsCard step={step} status={status}/>
          )}
        </div>
        <aside style={{display:'grid', gap:24, position:'sticky', top:96}}>
          <StepInJourney step={step} status={status} index={stepIdx+1} total={J_M.length}/>
          {next && <NextUpCard step={next}/>}
          <ESC_M variant="compact" kicker="Questions on this step?" title="We’re here."/>
        </aside>
      </div>
    </div>
  );
}

const pillBtn = {
  display:'inline-flex', alignItems:'center', gap:8, padding:'8px 14px', borderRadius:999,
  background:'transparent', color:'#f5f1ea', border:'1px solid rgba(245,241,234,0.10)', cursor:'pointer',
  fontFamily:'var(--font-sans)', fontSize:11, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase',
};

function MilestoneHero({ step, index, total, status }) {
  const isActive = status === 'active';
  const isDone   = status === 'done';
  const statusLabel = isDone ? 'Complete' : isActive ? 'In progress · current step' : 'Upcoming';
  const dot = isDone ? '#5fe39a' : isActive ? 'var(--accent)' : '#7a7368';
  return (
    <header>
      <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:14}}>
        <span style={{display:'inline-block', width:8, height:8, borderRadius:'50%', background:dot, boxShadow:isActive?'0 0 12px var(--accent)':'none'}}/>
        <span style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:2.5, textTransform:'uppercase', color:dot, fontWeight:700}}>
          Step {index} of {total} · {statusLabel}
        </span>
      </div>
      <h1 className="resp-hero" style={{fontFamily:'var(--font-display)', fontSize:'clamp(56px, 8vw, 96px)', lineHeight:1, margin:'0 0 22px', letterSpacing:0.4, paddingBottom:4}}>
        {step.full}
      </h1>
      <p style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:20, color:'rgba(245,241,234,0.82)', maxWidth:780, lineHeight:1.45, margin:0}}>
        {step.note}
      </p>
    </header>
  );
}

function ChecklistCard({ step, status }) {
  const total = step.subSteps.length;
  // For demo: if step is done, all complete; if active, first ones complete; if queued, none
  const completed = status === 'done' ? total : status === 'active' ? Math.max(1, Math.floor(total / 2)) : 0;
  return (
    <section className="resp-card-pad" style={{padding:'30px 34px', borderRadius:14, background:'#1c1916', border:'1px solid rgba(245,241,234,0.08)'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:18, flexWrap:'wrap', gap:8}}>
        <div>
          <div style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:3, textTransform:'uppercase', color:'#9b9388', marginBottom:6}}>Checklist</div>
          <h2 style={{fontFamily:'var(--font-display)', fontSize:'clamp(22px, 3vw, 28px)', margin:0, letterSpacing:0.3}}>What to complete</h2>
        </div>
        <div style={{fontFamily:'var(--font-sans)', fontSize:12, color:'#9b9388'}}>{completed} of {total} done</div>
      </div>

      <div style={{height:3, background:'rgba(245,241,234,0.10)', borderRadius:2, overflow:'hidden', marginBottom:22}}>
        <div style={{width:`${(completed/total)*100}%`, height:'100%', background:'var(--accent)'}}/>
      </div>

      <div style={{display:'grid', gap:10}}>
        {step.subSteps.map((s, i) => {
          const isDone   = i < completed;
          const isActive = i === completed && status === 'active';
          return (
            <div key={s.id} style={{
              display:'grid', gridTemplateColumns:'auto 1fr auto', gap:14, alignItems:'center',
              padding:'14px 16px', borderRadius:10,
              background: isActive ? 'rgba(228,36,44,0.08)' : 'rgba(245,241,234,0.03)',
              border: isActive ? '1px solid rgba(228,36,44,0.30)' : '1px solid rgba(245,241,234,0.06)',
            }}>
              <div style={{
                width:26, height:26, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
                background: isDone ? 'var(--accent)' : isActive ? 'rgba(228,36,44,0.18)' : 'transparent',
                border: isDone ? 'none' : isActive ? '2px solid var(--accent)' : '1.5px solid rgba(245,241,234,0.18)',
                color:'#fff', flexShrink:0,
              }}>
                {isDone && <I_M name="check" size={14} stroke={2.5}/>}
                {isActive && <I_M name="dot" size={6}/>}
              </div>
              <div>
                <div style={{fontFamily:'var(--font-sans)', fontSize:14, fontWeight:600, color:isDone?'rgba(245,241,234,0.7)':'#f5f1ea', textDecoration:isDone?'line-through':'none', textDecorationColor:'rgba(245,241,234,0.3)'}}>{s.label}</div>
                {isActive && <div style={{fontFamily:'var(--font-sans)', fontSize:11, color:'var(--accent)', marginTop:3, letterSpacing:1, textTransform:'uppercase', fontWeight:700}}>Up next</div>}
              </div>
              {isActive && (
                <button style={{
                  padding:'8px 14px', background:'var(--accent)', color:'#fff', border:'none', borderRadius:999,
                  fontFamily:'var(--font-sans)', fontSize:10, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase', cursor:'pointer', whiteSpace:'nowrap',
                }}>Start</button>
              )}
              {isDone && (
                <span style={{fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:1.5, textTransform:'uppercase', color:'#5fe39a', fontWeight:700, whiteSpace:'nowrap'}}>Done</span>
              )}
              {!isDone && !isActive && (
                <span style={{fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:1.5, textTransform:'uppercase', color:'#7a7368', whiteSpace:'nowrap'}}>Pending</span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function CoversCard({ step }) {
  return (
    <section className="resp-card-pad" style={{padding:'30px 34px', borderRadius:14, background:'#1c1916', border:'1px solid rgba(245,241,234,0.08)'}}>
      <div style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:3, textTransform:'uppercase', color:'#9b9388', marginBottom:6}}>On your pre-shoot call</div>
      <h2 style={{fontFamily:'var(--font-display)', fontSize:'clamp(22px, 3vw, 28px)', margin:'0 0 18px', letterSpacing:0.3}}>What we'll cover</h2>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:10}}>
        {step.covers.map((c, i) => (
          <div key={i} style={{
            padding:'16px 18px', borderRadius:10,
            background:'rgba(245,241,234,0.03)', border:'1px solid rgba(245,241,234,0.06)',
            display:'flex', alignItems:'center', gap:12,
          }}>
            <div style={{
              width:30, height:30, borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center',
              background:'rgba(228,36,44,0.10)', color:'var(--accent)', flexShrink:0,
              fontFamily:'var(--font-display)', fontSize:14,
            }}>{String(i+1).padStart(2,'0')}</div>
            <div style={{fontFamily:'var(--font-sans)', fontSize:14, fontWeight:500}}>{c}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function DeliverablesCard({ step }) {
  return (
    <section className="resp-card-pad" style={{padding:'30px 34px', borderRadius:14, background:'#1c1916', border:'1px solid rgba(245,241,234,0.08)'}}>
      <div style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:3, textTransform:'uppercase', color:'#9b9388', marginBottom:6}}>You'll receive</div>
      <h2 style={{fontFamily:'var(--font-display)', fontSize:'clamp(22px, 3vw, 28px)', margin:'0 0 18px', letterSpacing:0.3}}>Deliverables at this stage</h2>
      <div style={{display:'grid', gap:10}}>
        {step.deliverables.map((d, i) => (
          <div key={i} style={{
            display:'grid', gridTemplateColumns:'auto 1fr auto', gap:14, alignItems:'center',
            padding:'14px 16px', borderRadius:10, background:'rgba(245,241,234,0.03)', border:'1px solid rgba(245,241,234,0.06)',
          }}>
            <div style={{
              width:30, height:30, borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center',
              background:'rgba(228,36,44,0.10)', color:'var(--accent)', flexShrink:0,
            }}><I_M name="check" size={15} stroke={2.5}/></div>
            <div style={{fontFamily:'var(--font-sans)', fontSize:14, fontWeight:600}}>{d}</div>
            <span style={{fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:1.5, textTransform:'uppercase', color:'#7a7368', whiteSpace:'nowrap'}}>Included</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function AttachmentsCard({ docs }) {
  const app = useApp_M();
  return (
    <section className="resp-card-pad" style={{padding:'30px 34px', borderRadius:14, background:'#1c1916', border:'1px solid rgba(245,241,234,0.08)'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:18, flexWrap:'wrap', gap:8}}>
        <div>
          <div style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:3, textTransform:'uppercase', color:'#9b9388', marginBottom:6}}>Documents</div>
          <h2 style={{fontFamily:'var(--font-display)', fontSize:'clamp(22px, 3vw, 28px)', margin:0, letterSpacing:0.3}}>For this step</h2>
        </div>
        <button onClick={() => app.goto('documents')} style={{
          background:'transparent', border:'none', color:'#f5f1ea', cursor:'pointer',
          fontFamily:'var(--font-sans)', fontSize:10, fontWeight:700, letterSpacing:2, textTransform:'uppercase',
        }}>All documents →</button>
      </div>
      <div style={{display:'grid', gap:10}}>
        {docs.map(d => <DocRow key={d.id} doc={d}/>)}
      </div>
    </section>
  );
}

function DocRow({ doc }) {
  const tone = doc.status==='signed'?'green' : doc.status==='review'?'red' : doc.status==='awaiting'?'red' : 'neutral';
  return (
    <div style={{display:'grid', gridTemplateColumns:'auto 1fr auto auto', gap:14, alignItems:'center', padding:'12px 14px', borderRadius:10, background:'rgba(245,241,234,0.03)', border:'1px solid rgba(245,241,234,0.06)'}}>
      <div style={{
        width:36, height:46, borderRadius:4, display:'flex', alignItems:'center', justifyContent:'center',
        background:'#0e0d0c', border:'1px solid rgba(245,241,234,0.08)',
        fontFamily:'var(--font-sans)', fontSize:9, fontWeight:800, letterSpacing:1,
        color: doc.type==='PDF'?'var(--accent)' : doc.type==='DOCX'?'#56b9c4' : '#e6a040',
      }}>{doc.type}</div>
      <div style={{minWidth:0}}>
        <div style={{fontFamily:'var(--font-sans)', fontSize:14, fontWeight:600}}>{doc.name}</div>
        <div style={{fontFamily:'var(--font-sans)', fontSize:11, color:'#9b9388'}}>{doc.pages} pages · {doc.size} · updated {doc.updated}</div>
      </div>
      <P_M tone={tone}>{doc.status}</P_M>
      <button style={{background:'transparent', border:'none', color:'#f5f1ea', cursor:'pointer'}}><I_M name="download" size={14}/></button>
    </div>
  );
}

function ExpectationsCard({ step, status }) {
  // Used for steps without sub-steps/covers/deliverables (shoot day, review, support)
  const body = {
    shoot:   'On the day, our team is present from arrival through wrap. You\u2019ll have a producer on call, wardrobe support, and a director walking you through every setup. Focus on telling your story — we handle the rest.',
    review:  'You\u2019ll receive a Frame.io link to your episode. Watch at your own pace, drop timestamped comments anywhere in the cut, and our editor will pick them up and turn an updated cut around.',
    support: 'Your episode is live — but we\u2019re not gone. For questions, additional assets, or anything else, email is always the fastest route. We typically reply the same day.',
  }[step.id];
  if (!body) return null;
  return (
    <section className="resp-card-pad" style={{padding:'30px 34px', borderRadius:14, background:'#1c1916', border:'1px solid rgba(245,241,234,0.08)'}}>
      <div style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:3, textTransform:'uppercase', color:'#9b9388', marginBottom:6}}>What to expect</div>
      <h2 style={{fontFamily:'var(--font-display)', fontSize:'clamp(22px, 3vw, 28px)', margin:'0 0 18px', letterSpacing:0.3}}>{step.full}</h2>
      <p style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:17, color:'rgba(245,241,234,0.82)', lineHeight:1.6, margin:0}}>
        {body}
      </p>
    </section>
  );
}

function StepInJourney({ step, status, index, total }) {
  return (
    <div className="resp-card-pad" style={{padding:'24px 26px', borderRadius:14, background:'#1c1916', border:'1px solid rgba(245,241,234,0.08)'}}>
      <div style={{fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:2.5, textTransform:'uppercase', color:'#9b9388', marginBottom:14}}>Step in your journey</div>
      <div style={{display:'flex', alignItems:'baseline', gap:8, marginBottom:8}}>
        <div style={{fontFamily:'var(--font-display)', fontSize:48, lineHeight:0.85}}>{index}</div>
        <div style={{fontFamily:'var(--font-sans)', fontSize:14, color:'#9b9388'}}>of {total}</div>
      </div>
      <div style={{height:4, background:'rgba(245,241,234,0.10)', borderRadius:2, overflow:'hidden', marginTop:8}}>
        <div style={{width:`${(index/total)*100}%`, height:'100%', background:'var(--accent)'}}/>
      </div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:8, fontFamily:'var(--font-sans)', fontSize:11, color:'#9b9388'}}>
        <span>Onboarding</span><span>Launch</span>
      </div>
    </div>
  );
}

function NextUpCard({ step }) {
  const app = useApp_M();
  return (
    <div className="resp-card-pad" onClick={() => app.openMilestone(step.id)} style={{
      padding:'24px 26px', borderRadius:14, background:'#1c1916', border:'1px solid rgba(245,241,234,0.08)',
      cursor:'pointer', transition:'background .2s ease',
    }}
      onMouseEnter={e => e.currentTarget.style.background='#23201c'}
      onMouseLeave={e => e.currentTarget.style.background='#1c1916'}>
      <div style={{fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:2.5, textTransform:'uppercase', color:'#9b9388', marginBottom:10}}>What's next</div>
      <div style={{fontFamily:'var(--font-display)', fontSize:24, lineHeight:1.1, letterSpacing:0.2, marginBottom:6}}>{step.full}</div>
      <div style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:13, color:'rgba(245,241,234,0.7)', marginBottom:12}}>{step.blurb}</div>
      <div style={{display:'flex', justifyContent:'flex-end', alignItems:'center', fontFamily:'var(--font-sans)', fontSize:11, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase', color:'var(--accent)'}}>
        Preview →
      </div>
    </div>
  );
}

window.MilestoneDetail = MilestoneDetail;
