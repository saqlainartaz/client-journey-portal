/* global React */
// app-howto.jsx — Stub How-to / Guides page. Content placeholders for now —
// real article copy gets dropped in later.

const { useState: useState_HT } = React;
const { Icon: I_HT, SUPPORT: SUP_HT } = window;
const { useApp: useApp_HT, PageHeader: PH_HT, EmailSupportCard: ESC_HT } = window;

const GUIDES = [
  {
    id:'onboarding',
    n:1,
    title:'Onboarding',
    blurb:'Everything you need to do after you sign on — welcome email, onboarding call, form, photos, script call.',
    icon:'spark',
    minutes:5,
    tag:'Getting started',
    topics: ['Welcome packet walkthrough', 'Completing the onboarding form', 'Photo submission do’s and don’ts', 'Your script call'],
  },
  {
    id:'booking',
    n:2,
    title:'Booking your studio session',
    blurb:'When you can book, how the pre-shoot call works, and what gets covered.',
    icon:'calendar',
    minutes:4,
    tag:'Pre-production',
    topics: ['Eligibility to book', 'The pre-shoot prep call', 'Arrival logistics', 'Locking your date'],
  },
  {
    id:'preshoot',
    n:3,
    title:'Pre-shoot prep',
    blurb:'Wardrobe, talking points, and getting your head right before shoot day.',
    icon:'eye',
    minutes:6,
    tag:'Pre-production',
    topics: ['Wardrobe guidelines', 'Talking points & story arc', 'What to expect on the day', 'Bringing personal items'],
  },
  {
    id:'shoot',
    n:4,
    title:'On shoot day',
    blurb:'A walk-through of what happens from arrival to wrap.',
    icon:'film',
    minutes:7,
    tag:'Production',
    topics: ['Arrival & check-in', 'Wardrobe and styling on set', 'Interview structure', 'B-roll capture'],
  },
  {
    id:'review',
    n:5,
    title:'Reviewing your episode',
    blurb:'How to leave great feedback in Frame.io — timestamped, actionable, fast to act on.',
    icon:'play',
    minutes:5,
    tag:'Post-production',
    topics: ['How Frame.io works', 'Writing useful comments', 'Asking for the right revisions', 'What happens next'],
  },
  {
    id:'design',
    n:6,
    title:'Reviewing your design assets',
    blurb:'Poster, Cast Page, Press Release — what to look for and how to give feedback.',
    icon:'image',
    minutes:5,
    tag:'Design',
    topics: ['Poster review', 'Cast Page sign-off', 'Press release approval', 'Why the poster gets the most feedback'],
  },
  {
    id:'approval',
    n:7,
    title:'Approval and signing your release',
    blurb:'The final step before your episode goes live.',
    icon:'check',
    minutes:3,
    tag:'Launch',
    topics: ['The approval & release form', 'What you’re signing', 'Timeline expectations'],
  },
  {
    id:'launch',
    n:8,
    title:'Launch day',
    blurb:'What goes live, where, and what you’ll get from us in the post-launch deliverables.',
    icon:'play',
    minutes:4,
    tag:'Launch',
    topics: ['When your episode drops', 'Trailer & reels delivery', 'Social rollout', 'What is not revisable'],
  },
  {
    id:'support',
    n:9,
    title:'Ongoing support',
    blurb:'After launch — how to reach us, what we can help with, what we can’t.',
    icon:'mail',
    minutes:2,
    tag:'After launch',
    topics: ['Email support hours', 'Common post-launch requests', 'Sharing your episode further'],
  },
];

function HowToPage() {
  const app = useApp_HT();
  // Pick the featured guide based on the client's current step.
  // STEP_TO_GUIDE maps the journey step IDs to guide IDs.
  const STEP_TO_GUIDE = {
    onboarding: 'onboarding',
    booking:    'booking',
    shoot:      'shoot',
    postshoot:  'design',
    review:     'review',
    launch:     'approval',
    support:    'support',
  };
  const featuredId = STEP_TO_GUIDE[app.currentStepId] || 'onboarding';
  const featured = GUIDES.find(g => g.id === featuredId) || GUIDES[0];

  const [openId, setOpenId] = useState_HT(null);

  return (
    <div className="resp-pad" style={{padding:'40px clamp(20px, 5vw, 64px) 80px'}}>
      <PH_HT
        kicker="Guides & resources"
        title="How-to"
        sub="Practical, plain-English guides for every stage of your client journey. We add to this library as you move through the steps."
      />

      {/* Featured */}
      <Featured guide={featured}/>

      {/* Guide grid */}
      <div className="resp-stack" style={{display:'grid', gridTemplateColumns:'1.7fr 1fr', gap:32, alignItems:'flex-start'}}>
        <div>
          <div style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:3, textTransform:'uppercase', color:'#9b9388', marginBottom:6, marginTop:32}}>All guides</div>
          <h2 style={{fontFamily:'var(--font-display)', fontSize:'clamp(26px, 3.4vw, 34px)', margin:'0 0 22px', letterSpacing:0.3}}>Every topic, in order of your journey</h2>

          <div style={{display:'grid', gap:12}}>
            {GUIDES.map(g => (
              <GuideRow key={g.id} guide={g} open={openId === g.id} onToggle={() => setOpenId(openId === g.id ? null : g.id)} highlight={g.id === featuredId}/>
            ))}
          </div>
        </div>

        <aside style={{position:'sticky', top:96, display:'grid', gap:20, marginTop:32}}>
          <FAQTeaser/>
          <ESC_HT variant="full" kicker="Can’t find what you need" title="Just email us"/>
        </aside>
      </div>
    </div>
  );
}

function Featured({ guide: g }) {
  return (
    <section className="resp-card-pad" style={{
      padding:'36px 40px', borderRadius:16, marginTop:8, marginBottom:40,
      background:'linear-gradient(135deg, rgba(228,36,44,0.14), #1c1916 60%)',
      border:'1px solid rgba(228,36,44,0.25)', position:'relative', overflow:'hidden',
    }}>
      <div style={{position:'absolute', right:-100, top:-80, width:340, height:340, background:'radial-gradient(circle, var(--accent), transparent 60%)', opacity:0.25, filter:'blur(10px)', pointerEvents:'none'}}/>

      <div style={{position:'relative', display:'grid', gridTemplateColumns:'1fr auto', gap:32, alignItems:'center'}} className="resp-stack">
        <div>
          <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:14}}>
            <span style={{display:'inline-block', width:8, height:8, borderRadius:'50%', background:'var(--accent)', boxShadow:'0 0 12px var(--accent)'}}/>
            <span style={{fontFamily:'var(--font-sans)', fontSize:11, letterSpacing:2.5, textTransform:'uppercase', color:'var(--accent)', fontWeight:700}}>For where you are now</span>
          </div>
          <h2 style={{fontFamily:'var(--font-display)', fontSize:'clamp(34px, 5vw, 48px)', lineHeight:1.05, margin:'0 0 22px', letterSpacing:0.3, paddingBottom:4}}>{g.title}</h2>
          <p style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:18, color:'rgba(245,241,234,0.85)', lineHeight:1.5, margin:'0 0 22px', maxWidth:560}}>{g.blurb}</p>
          <div style={{display:'flex', gap:14, alignItems:'center', flexWrap:'wrap'}}>
            <span style={{
              display:'inline-flex', alignItems:'center', gap:8,
              padding:'12px 22px', borderRadius:999, background:'var(--accent)', color:'#fff',
              fontFamily:'var(--font-sans)', fontSize:12, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase',
            }}>Read guide <I_HT name="arrow" size={12}/></span>
            <span style={{fontFamily:'var(--font-sans)', fontSize:11, color:'#9b9388', letterSpacing:0.5}}>{g.minutes} min read · {g.topics.length} sections</span>
          </div>
        </div>

        <div style={{position:'relative', width:200, height:240}} className="resp-hide-mobile">
          <BookMock guide={g}/>
        </div>
      </div>
    </section>
  );
}

function BookMock({ guide }) {
  return (
    <div style={{
      position:'absolute', inset:0,
      borderRadius:10, transform:'rotate(-3deg)',
      background:'linear-gradient(135deg, #f5f1ea 0%, #e8e2d6 100%)',
      boxShadow:'0 30px 60px -20px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(255,255,255,0.4)',
      padding:'22px 20px', color:'#0e0d0c', overflow:'hidden',
    }}>
      <div style={{fontFamily:'var(--font-sans)', fontSize:9, letterSpacing:2, color:'#9b9388', marginBottom:10}}>INSIDE SUCCESS</div>
      <div style={{fontFamily:'var(--font-display)', fontSize:30, lineHeight:0.95, marginBottom:8, letterSpacing:0.3}}>{guide.title}</div>
      <div style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:11, color:'#5a5048', lineHeight:1.4, marginBottom:16}}>How-to guide #{String(guide.n).padStart(2,'0')}</div>
      <div style={{display:'grid', gap:5}}>
        {guide.topics.slice(0,3).map((t, i) => (
          <div key={i} style={{height:4, background:'rgba(20,19,18,0.12)', borderRadius:1, width:`${90 - i*10}%`}}/>
        ))}
      </div>
      <div style={{position:'absolute', left:0, top:0, bottom:0, width:4, background:'#c8161d'}}/>
    </div>
  );
}

function GuideRow({ guide, open, onToggle, highlight }) {
  return (
    <div style={{
      borderRadius:14, overflow:'hidden',
      background: open ? '#23201c' : '#1c1916',
      border: open ? '1px solid rgba(228,36,44,0.30)' : highlight ? '1px solid rgba(228,36,44,0.30)' : '1px solid rgba(245,241,234,0.08)',
      transition:'background .15s ease, border-color .15s ease',
    }}>
      <button onClick={onToggle} style={{
        width:'100%', textAlign:'left', cursor:'pointer',
        padding:'22px 26px', background:'transparent', border:'none', color:'#f5f1ea',
        display:'grid', gridTemplateColumns:'auto 1fr auto', gap:18, alignItems:'center',
      }}>
        <div style={{
          width:46, height:46, borderRadius:11, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0,
          background: open || highlight ? 'rgba(228,36,44,0.14)' : 'rgba(245,241,234,0.04)',
          color: open || highlight ? 'var(--accent)' : '#9b9388',
          border: `1px solid ${open || highlight ? 'rgba(228,36,44,0.28)' : 'rgba(245,241,234,0.08)'}`,
        }}><I_HT name={guide.icon} size={20}/></div>
        <div style={{minWidth:0}}>
          <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:5, flexWrap:'wrap'}}>
            <span style={{fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:1.5, color:'#9b9388'}}>{String(guide.n).padStart(2,'0')} · {guide.tag}</span>
            <span style={{fontFamily:'var(--font-sans)', fontSize:10, color:'#7a7368', letterSpacing:0.5}}>· {guide.minutes} min read</span>
            {highlight && (
              <span style={{
                padding:'2px 8px', borderRadius:999, background:'var(--accent)', color:'#fff',
                fontFamily:'var(--font-sans)', fontSize:9, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase',
              }}>For you now</span>
            )}
          </div>
          <div style={{fontFamily:'var(--font-display)', fontSize:'clamp(22px, 2.6vw, 26px)', lineHeight:1.1, letterSpacing:0.2, marginBottom:6}}>{guide.title}</div>
          <div style={{fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:14, color:'rgba(245,241,234,0.7)', lineHeight:1.45}}>{guide.blurb}</div>
        </div>
        <div style={{color: open ? 'var(--accent)' : '#7a7368', transform: open ? 'rotate(90deg)' : 'none', transition:'transform .2s ease, color .15s ease'}}>
          <I_HT name="chevron" size={16}/>
        </div>
      </button>

      {open && (
        <div style={{padding:'4px 26px 24px'}}>
          <div style={{height:1, background:'rgba(245,241,234,0.08)', margin:'6px 0 18px'}}/>
          <div style={{fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:2.5, textTransform:'uppercase', color:'#9b9388', marginBottom:12}}>In this guide</div>
          <div style={{display:'grid', gap:8}}>
            {guide.topics.map((t, i) => (
              <div key={i} style={{
                display:'flex', alignItems:'center', gap:12,
                padding:'10px 14px', borderRadius:8,
                background:'rgba(14,13,12,0.5)', border:'1px solid rgba(245,241,234,0.06)',
              }}>
                <span style={{
                  width:22, height:22, borderRadius:'50%', display:'inline-flex', alignItems:'center', justifyContent:'center',
                  background:'rgba(228,36,44,0.10)', color:'var(--accent)',
                  fontFamily:'var(--font-display)', fontSize:11, flexShrink:0,
                }}>{String(i+1).padStart(2,'0')}</span>
                <span style={{fontFamily:'var(--font-sans)', fontSize:13, color:'rgba(245,241,234,0.9)'}}>{t}</span>
              </div>
            ))}
          </div>
          <div style={{
            marginTop:18, padding:'14px 16px', borderRadius:10,
            background:'rgba(228,36,44,0.06)', border:'1px dashed rgba(228,36,44,0.30)',
            fontFamily:'var(--font-serif)', fontStyle:'italic', fontSize:13, color:'rgba(245,241,234,0.78)', lineHeight:1.5,
          }}>
            Full article coming soon — we’re finalising the copy for this guide.
            In the meantime, <a href={`mailto:${SUP_HT.email}?subject=Question%20about%20${encodeURIComponent(guide.title)}`} style={{color:'#f5f1ea'}}>email support</a> for anything urgent.
          </div>
        </div>
      )}
    </div>
  );
}

function FAQTeaser() {
  const faqs = [
    'What steps do I need to complete before booking my studio session?',
    'What is a pre-shoot call?',
    'What will I receive in my post-shoot email?',
    'What deliverables will I receive?',
    'What happens after my episode is approved?',
    'Can I request changes to my Trailer, Reels, or Social Clips?',
  ];
  return (
    <div className="resp-card-pad" style={{
      padding:'24px 26px', borderRadius:14,
      background:'#1c1916', border:'1px solid rgba(245,241,234,0.08)',
    }}>
      <div style={{fontFamily:'var(--font-sans)', fontSize:10, letterSpacing:2.5, textTransform:'uppercase', color:'#9b9388', marginBottom:8}}>Frequent questions</div>
      <div style={{fontFamily:'var(--font-display)', fontSize:24, lineHeight:1.05, letterSpacing:0.3, marginBottom:16}}>FAQ</div>
      <div style={{display:'grid', gap:6}}>
        {faqs.map((q, i) => (
          <a key={i} style={{
            display:'flex', alignItems:'center', justifyContent:'space-between', gap:10,
            padding:'10px 0', borderTop: i ? '1px solid rgba(245,241,234,0.06)' : 'none',
            fontFamily:'var(--font-sans)', fontSize:13, color:'rgba(245,241,234,0.85)', cursor:'pointer',
          }}>
            <span style={{flex:1, minWidth:0, paddingRight:8}}>{q}</span>
            <I_HT name="chevron" size={13}/>
          </a>
        ))}
      </div>
    </div>
  );
}

window.HowToPage = HowToPage;
