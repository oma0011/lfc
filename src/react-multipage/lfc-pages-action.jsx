// lfc-pages-action.jsx — Plan Your Visit (multi-step) + Give

const { useState: aUseState } = React;

/* ──────────── PLAN YOUR VISIT — MULTI-STEP ──────────── */

const VISIT_STEPS = [
  { id:"service",  label:"Pick a service" },
  { id:"who",      label:"Who's coming" },
  { id:"family",   label:"Family details" },
  { id:"about",    label:"A little about you" },
  { id:"contact",  label:"How to find you" },
  { id:"done",     label:"All set" },
];

function VisitPage(){
  const { go } = useRoute();
  const [step, setStep] = aUseState(0);
  const [data, setData] = aUseState({
    service: "",
    party: { adults: 2, kids: 0, teens: 0 },
    kidsAges: [],
    accessibility: [],
    background: "",
    name: "",
    email: "",
    phone: "",
    referrer: "",
    notes: "",
  });
  const set = (k, v) => setData(d => ({...d, [k]: v}));

  const next = () => setStep(s => Math.min(VISIT_STEPS.length-1, s+1));
  const prev = () => setStep(s => Math.max(0, s-1));

  const canNext = () => {
    if (step === 0) return !!data.service;
    if (step === 4) return data.name && data.email;
    return true;
  };

  return (
    <PageFrame>
      <Section pad={0} style={{paddingTop:60, paddingBottom:40, position:"relative", overflow:"hidden"}}>
        <Motif size={460} color="var(--gold)" opacity={.10} style={{top:-160, right:-160}}/>
        <div style={{maxWidth:760, position:"relative"}}>
          <Eyebrow>Plan a visit</Eyebrow>
          <h1 style={{fontFamily:"var(--display)", fontWeight:400,
                      fontSize:"clamp(44px,5vw,72px)", lineHeight:1.05, letterSpacing:"-.015em",
                      margin:"22px 0 22px"}}>
            We'll save you a seat,<br/>
            <span style={{fontStyle:"italic", color:"var(--gold-deep)"}}>and the good coffee.</span>
          </h1>
          <p style={{fontSize:18, color:"var(--ink-mute)", lineHeight:1.65, margin:0, maxWidth:580}}>
            A two-minute form. Someone from the welcome team will be looking
            out for you, walk your kids to their stream, and answer any
            questions you have.
          </p>
        </div>
      </Section>

      {/* PROGRESS RAIL */}
      <Section pad={20}>
        <div style={{
          display:"grid", gridTemplateColumns:`repeat(${VISIT_STEPS.length}, 1fr)`,
          gap:8, marginBottom:48
        }}>
          {VISIT_STEPS.map((s, i) => {
            const done = i < step, active = i === step;
            return (
              <div key={s.id} style={{display:"flex", flexDirection:"column", gap:10}}>
                <div style={{
                  height:4, borderRadius:999,
                  background: done || active ? "var(--gold)" : "var(--line)"
                }}/>
                <div style={{display:"flex", gap:10, alignItems:"center"}}>
                  <span style={{
                    width:22, height:22, borderRadius:"50%",
                    background: done ? "var(--ink)" : (active ? "var(--gold)" : "var(--bg-2)"),
                    color: done ? "var(--bg)" : (active ? "var(--ink)" : "var(--ink-mute)"),
                    display:"grid", placeItems:"center",
                    fontFamily:"var(--mono)", fontSize:11, fontWeight:600
                  }}>
                    {done ? "✓" : i+1}
                  </span>
                  <span style={{
                    fontSize:12.5, fontFamily:"var(--body)",
                    color: active ? "var(--ink)" : "var(--ink-mute)",
                    fontWeight: active ? 600 : 500
                  }}>{s.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* CONTENT */}
      <Section pad={0} style={{paddingBottom:140}}>
        <div style={{
          background:"var(--bg-2)", borderRadius:14, padding:"56px 64px", minHeight:480,
          display:"flex", flexDirection:"column"
        }} key={step}>
          <div className="lfc-page-enter" style={{flex:1}}>
            {step === 0 && <StepService data={data} set={set} />}
            {step === 1 && <StepWho data={data} set={set} />}
            {step === 2 && <StepFamily data={data} set={set} />}
            {step === 3 && <StepAbout data={data} set={set} />}
            {step === 4 && <StepContact data={data} set={set} />}
            {step === 5 && <StepDone data={data} go={go}/>}
          </div>

          {step < 5 && (
            <div style={{
              display:"flex", justifyContent:"space-between", alignItems:"center",
              marginTop:48, paddingTop:28, borderTop:"1px solid var(--line)"
            }}>
              <button onClick={prev} disabled={step===0}
                style={{
                  padding:"10px 18px", borderRadius:999, border:"1px solid var(--line)",
                  background:"transparent", fontFamily:"var(--body)", fontSize:13.5, fontWeight:500,
                  color: step===0 ? "var(--line)" : "var(--ink-mute)", cursor: step===0?"default":"pointer"
                }}>← Back</button>
              <span style={{fontSize:12.5, color:"var(--ink-mute)", fontFamily:"var(--mono)"}}>
                Step {step+1} of {VISIT_STEPS.length-1}
              </span>
              <Btn tone="ink" onClick={canNext() ? (step===4 ? next : next) : null}>
                {step === 4 ? "Submit →" : "Continue →"}
              </Btn>
            </div>
          )}
        </div>
      </Section>
    </PageFrame>
  );
}

/* STEP COMPONENTS */

function StepHeader({ kicker, title, sub }){
  return (
    <div style={{marginBottom:36}}>
      {kicker && <Eyebrow>{kicker}</Eyebrow>}
      <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                  fontSize:"clamp(28px,3vw,40px)", lineHeight:1.1, letterSpacing:"-.005em",
                  margin: kicker ? "16px 0 10px" : "0 0 10px"}}>{title}</h2>
      {sub && <p style={{margin:0, color:"var(--ink-mute)", fontSize:16.5, lineHeight:1.6, maxWidth:580}}>{sub}</p>}
    </div>
  );
}

function StepService({ data, set }){
  const services = [
    { id:"sun-10", h:"Sunday · 10:00", b:"75 min · full kids' programme", v:"olive", popular:true },
    { id:"sun-18", h:"Sunday · 18:00", b:"60 min · younger crowd, simpler kids' programme", v:"terracotta" },
    { id:"wed-1930", h:"Wednesday · 19:30", b:"Midweek prayer & teaching · no kids' programme", v:"gold" },
    { id:"alpha", h:"Alpha night", b:"Tuesday evening · for anyone exploring faith", v:undefined },
  ];
  return (
    <div>
      <StepHeader kicker="Step 01" title="When would you like to visit?"
                  sub="No commitment yet — pick what suits, you can change closer to the time."/>
      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:14}}>
        {services.map(s => {
          const on = data.service === s.id;
          return (
            <button key={s.id} onClick={()=>set("service", s.id)}
              style={{
                display:"flex", alignItems:"stretch", gap:0, padding:0,
                background: on ? "var(--ink)" : "var(--bg)",
                color: on ? "var(--bg)" : "var(--ink)",
                border: on ? "1px solid var(--ink)" : "1px solid var(--line-2)",
                borderRadius:12, cursor:"pointer", overflow:"hidden",
                textAlign:"left", font:"inherit",
                transition:"transform .15s ease, box-shadow .15s ease"
              }}
              onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
              onMouseLeave={e=>e.currentTarget.style.transform="none"}>
              <Placeholder label={s.id} variant={s.v}
                           style={{width:120, borderRadius:0, flexShrink:0}}/>
              <div style={{padding:"22px 24px", display:"flex", flexDirection:"column",
                            justifyContent:"center", flex:1, gap:6, position:"relative"}}>
                {s.popular && (
                  <div style={{position:"absolute", top:14, right:14,
                                fontSize:10, letterSpacing:".22em", textTransform:"uppercase",
                                color: on ? "var(--gold)" : "var(--gold-deep)", fontWeight:600}}>
                    Most popular
                  </div>
                )}
                <h3 style={{fontFamily:"var(--display)", fontSize:24, fontWeight:500, margin:0}}>{s.h}</h3>
                <p style={{margin:0, color: on ? "rgba(247,243,235,.7)" : "var(--ink-mute)",
                           fontSize:14, lineHeight:1.5}}>{s.b}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StepWho({ data, set }){
  const update = (key, delta) => {
    set("party", {...data.party, [key]: Math.max(0, data.party[key] + delta)});
  };
  return (
    <div>
      <StepHeader kicker="Step 02" title="Who's coming with you?"
                  sub="So we can prepare the right kids' rooms and warmth of welcome."/>
      <div style={{display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:14, maxWidth:640}}>
        {[
          {key:"adults", h:"Adults", b:"Including yourself"},
          {key:"teens", h:"Teens", b:"Ages 12–17"},
          {key:"kids", h:"Children", b:"Ages 0–11"},
        ].map(g => (
          <div key={g.key} style={{padding:"24px 26px", background:"var(--bg)", borderRadius:12,
                                    border:"1px solid var(--line-2)"}}>
            <h3 style={{fontFamily:"var(--display)", fontSize:22, fontWeight:500, margin:"0 0 4px"}}>{g.h}</h3>
            <p style={{margin:"0 0 16px", color:"var(--ink-mute)", fontSize:13}}>{g.b}</p>
            <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", gap:14}}>
              <button onClick={()=>update(g.key, -1)} disabled={data.party[g.key]===0}
                style={{width:36, height:36, borderRadius:"50%",
                        border:"1px solid var(--line)",
                        background:"transparent", cursor: data.party[g.key]===0 ? "default":"pointer",
                        color: data.party[g.key]===0 ? "var(--line)":"var(--ink)",
                        fontSize:18, lineHeight:1, fontFamily:"var(--body)"}}>−</button>
              <span style={{fontFamily:"var(--display)", fontSize:34, fontWeight:500,
                            minWidth:40, textAlign:"center"}}>{data.party[g.key]}</span>
              <button onClick={()=>update(g.key, 1)}
                style={{width:36, height:36, borderRadius:"50%",
                        border:"1px solid var(--ink)",
                        background:"var(--ink)", color:"var(--bg)", cursor:"pointer",
                        fontSize:18, lineHeight:1, fontFamily:"var(--body)"}}>+</button>
            </div>
          </div>
        ))}
      </div>
      <p style={{marginTop:32, color:"var(--ink-mute)", fontSize:14}}>
        Total in your party: <strong style={{color:"var(--ink)"}}>
          {data.party.adults + data.party.teens + data.party.kids}
        </strong>
      </p>
    </div>
  );
}

function StepFamily({ data, set }){
  const hasKids = data.party.kids > 0;
  const access = ["Step-free access","BSL interpreter","Quiet space","Hearing loop","Food allergies"];
  return (
    <div>
      <StepHeader kicker="Step 03" title="A few practical details."
                  sub={hasKids
                    ? "We want every visit to feel restful — for parents and kids alike."
                    : "No kids in your party? Just a couple of optional questions."}/>
      {hasKids && (
        <div style={{marginBottom:36}}>
          <Lbl>Approximate ages of children</Lbl>
          <div style={{display:"flex", flexWrap:"wrap", gap:8, marginTop:12}}>
            {["0–2","3–5","6–8","9–11"].map(a => {
              const on = data.kidsAges.includes(a);
              return (
                <button key={a}
                  onClick={()=>set("kidsAges",
                    on ? data.kidsAges.filter(x=>x!==a) : [...data.kidsAges, a])}
                  style={{
                    padding:"10px 18px", borderRadius:999,
                    border: on ? "1px solid var(--ink)" : "1px solid var(--line)",
                    background: on ? "var(--ink)" : "var(--bg)",
                    color: on ? "var(--bg)" : "var(--ink-2)",
                    fontFamily:"var(--body)", fontSize:14, fontWeight:500, cursor:"pointer"
                  }}>{a}</button>
              );
            })}
          </div>
        </div>
      )}
      <div>
        <Lbl>Anything we should know to help you feel at home?</Lbl>
        <div style={{display:"flex", flexWrap:"wrap", gap:8, marginTop:12, marginBottom:24}}>
          {access.map(a => {
            const on = data.accessibility.includes(a);
            return (
              <button key={a}
                onClick={()=>set("accessibility",
                  on ? data.accessibility.filter(x=>x!==a) : [...data.accessibility, a])}
                style={{
                  padding:"10px 16px", borderRadius:999,
                  border: on ? "1px solid var(--gold)" : "1px solid var(--line)",
                  background: on ? "var(--gold)" : "var(--bg)",
                  color: on ? "#1F1F1F" : "var(--ink-2)",
                  fontFamily:"var(--body)", fontSize:13.5, fontWeight:500, cursor:"pointer"
                }}>{a}</button>
            );
          })}
        </div>
        <Textarea label="Anything else?" value={data.notes}
          onChange={v=>set("notes", v)} rows={3}
          placeholder="e.g. 'first time at a church, ever — please don't make a fuss of us'" />
      </div>
    </div>
  );
}

function StepAbout({ data, set }){
  const opts = [
    {v:"new", h:"I'm new to all this", b:"Faith is unfamiliar — I'm just curious."},
    {v:"returning", h:"I'm coming back to faith", b:"It's been a while. I'm finding my way again."},
    {v:"moving", h:"I'm a Christian, new to the area", b:"Looking for a church to call home."},
    {v:"visiting", h:"Just visiting", b:"I'm in town and want to drop in for a Sunday."},
  ];
  return (
    <div>
      <StepHeader kicker="Step 04" title="Where are you on the journey?"
                  sub="Optional — but it helps us think about who to introduce you to. There are no wrong answers."/>
      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12}}>
        {opts.map(o => {
          const on = data.background === o.v;
          return (
            <button key={o.v} onClick={()=>set("background", o.v)}
              style={{
                padding:"22px 26px", borderRadius:12, textAlign:"left", cursor:"pointer",
                border: on ? "1px solid var(--ink)" : "1px solid var(--line-2)",
                background: on ? "var(--ink)" : "var(--bg)",
                color: on ? "var(--bg)" : "var(--ink)",
                font:"inherit",
                display:"flex", alignItems:"flex-start", gap:18,
              }}>
              <span style={{
                width:18, height:18, borderRadius:"50%", marginTop:5,
                border:`2px solid ${on ? "var(--gold)" : "var(--line)"}`,
                background: on ? "var(--gold)" : "transparent",
                flexShrink:0
              }}/>
              <div>
                <h3 style={{fontFamily:"var(--display)", fontSize:22, fontWeight:500, margin:"0 0 4px"}}>{o.h}</h3>
                <p style={{margin:0, color: on ? "rgba(247,243,235,.7)" : "var(--ink-mute)", fontSize:13.5}}>{o.b}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StepContact({ data, set }){
  return (
    <div>
      <StepHeader kicker="Step 05" title="How should we look out for you?"
                  sub="Just enough so a real person can reach out and welcome you."/>
      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, maxWidth:640}}>
        <Input label="Your name" value={data.name} onChange={v=>set("name", v)}
               placeholder="What you'd like to be called"/>
        <Input label="Email" type="email" value={data.email} onChange={v=>set("email", v)}
               placeholder="So we can confirm"/>
        <Input label="Phone (optional)" value={data.phone} onChange={v=>set("phone", v)}
               placeholder="For day-of changes"/>
        <Input label="How did you hear about us?" value={data.referrer}
               onChange={v=>set("referrer", v)}
               placeholder="A friend, Google, walking past..."/>
      </div>
      <p style={{marginTop:36, fontSize:13, color:"var(--ink-mute)", maxWidth:640}}>
        We'll never share your details. We use them only to welcome you and follow
        up after your visit. You can ask us to delete your information at any time.
      </p>
    </div>
  );
}

function StepDone({ data, go }){
  const services = {
    "sun-10":"Sunday · 10:00",
    "sun-18":"Sunday · 18:00",
    "wed-1930":"Wednesday · 19:30",
    "alpha":"Alpha night · Tuesday",
  };
  return (
    <div style={{textAlign:"center", padding:"40px 20px", maxWidth:640, margin:"0 auto"}}>
      <div style={{
        width:84, height:84, borderRadius:"50%", background:"var(--gold)",
        margin:"0 auto 26px", display:"grid", placeItems:"center",
        boxShadow:"0 12px 30px -10px rgba(200,162,77,.45)"
      }}>
        <svg width="34" height="34" viewBox="0 0 28 28" fill="none">
          <path d="M5 14.5l5.5 5.5L23 7.5" stroke="#1F1F1F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <Eyebrow>You're booked in.</Eyebrow>
      <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                  fontSize:"clamp(36px,4vw,56px)", lineHeight:1.05, letterSpacing:"-.01em",
                  margin:"22px 0 18px"}}>
        Thank you, {data.name?.split(" ")[0] || "friend"}.<br/>
        <span style={{fontStyle:"italic", color:"var(--gold-deep)"}}>We can't wait to meet you.</span>
      </h2>
      <p style={{fontSize:17, color:"var(--ink-mute)", lineHeight:1.65, margin:"0 0 32px"}}>
        We've sent a confirmation to <strong style={{color:"var(--ink)"}}>{data.email || "your email"}</strong>{" "}
        with all the practical details for{" "}
        <strong style={{color:"var(--ink)"}}>{services[data.service] || "your visit"}</strong>.
        A member of the welcome team will be looking out for you at the door.
      </p>
      <div style={{display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap"}}>
        <Btn tone="ink" onClick={()=>go("home")}>Back to home</Btn>
        <Btn tone="ghost" onClick={()=>go("sermons")}>Listen to a sermon first</Btn>
      </div>
    </div>
  );
}

/* ──────────── GIVE ──────────── */

function GivePage(){
  const { go } = useRoute();
  const [freq, setFreq] = aUseState("once");
  const [amount, setAmount] = aUseState(50);
  const [custom, setCustom] = aUseState(false);
  const [fund, setFund] = aUseState("general");
  const [giftaid, setGiftaid] = aUseState(true);

  const presets = freq === "monthly" ? [10, 25, 50, 100] : [25, 50, 100, 250];

  return (
    <PageFrame>
      <PageHero eyebrow="Give"
                title="Generosity, the" italic="quiet engine of grace."
                lede="Every gift goes toward the day-to-day work of being a church — Sunday gathering, children's ministry, foodbank, schools work, and our six global partners. We publish full accounts annually." />

      {/* GIVING WIDGET */}
      <Section pad={20}>
        <div style={{display:"grid", gridTemplateColumns:"1.1fr 1fr", gap:48, alignItems:"start"}}>
          <div style={{background:"var(--bg-2)", borderRadius:14, padding:"40px 44px"}}>
            <h2 style={{fontFamily:"var(--display)", fontWeight:500, fontSize:30, margin:"0 0 28px"}}>
              Make a gift
            </h2>

            {/* freq */}
            <Lbl>Frequency</Lbl>
            <div style={{display:"flex", gap:0, marginTop:10, marginBottom:24,
                          background:"var(--bg)", borderRadius:999, padding:4,
                          border:"1px solid var(--line-2)"}}>
              {[["once","One-off"],["monthly","Monthly"],["annual","Annual"]].map(([v,l])=>(
                <button key={v} onClick={()=>setFreq(v)}
                  style={{
                    flex:1, padding:"10px 12px", borderRadius:999,
                    background: freq===v ? "var(--ink)" : "transparent",
                    color: freq===v ? "var(--bg)" : "var(--ink-mute)",
                    border:"none", fontFamily:"var(--body)", fontSize:14, fontWeight:500, cursor:"pointer",
                  }}>{l}</button>
              ))}
            </div>

            {/* amount */}
            <Lbl>Amount</Lbl>
            <div style={{display:"grid", gridTemplateColumns:"repeat(4, 1fr)", gap:10, marginTop:10, marginBottom:14}}>
              {presets.map(p => (
                <button key={p} onClick={()=>{setAmount(p); setCustom(false);}}
                  style={{
                    padding:"14px 0", borderRadius:10,
                    border: (!custom && amount===p) ? "1px solid var(--ink)" : "1px solid var(--line)",
                    background: (!custom && amount===p) ? "var(--ink)" : "var(--bg)",
                    color: (!custom && amount===p) ? "var(--bg)" : "var(--ink)",
                    fontFamily:"var(--display)", fontSize:22, fontWeight:500, cursor:"pointer"
                  }}>£{p}</button>
              ))}
            </div>
            <div style={{display:"flex", gap:10, alignItems:"center", marginBottom:24}}>
              <button onClick={()=>setCustom(true)}
                style={{
                  flex:"0 0 auto", padding:"10px 18px", borderRadius:10,
                  border: custom ? "1px solid var(--ink)" : "1px solid var(--line)",
                  background: custom ? "var(--ink)" : "var(--bg)",
                  color: custom ? "var(--bg)" : "var(--ink-mute)",
                  fontFamily:"var(--body)", fontSize:13, fontWeight:500, cursor:"pointer",
                }}>Other</button>
              {custom && (
                <div style={{flex:1, display:"flex", alignItems:"center", gap:8,
                              padding:"10px 14px", borderRadius:10, background:"var(--bg)",
                              border:"1px solid var(--gold)"}}>
                  <span style={{fontFamily:"var(--display)", fontSize:22, color:"var(--ink-mute)"}}>£</span>
                  <input type="number" value={amount} onChange={e=>setAmount(parseInt(e.target.value||0))}
                    style={{flex:1, border:"none", background:"transparent", outline:"none",
                            fontFamily:"var(--display)", fontSize:22, fontWeight:500, color:"var(--ink)"}}/>
                </div>
              )}
            </div>

            {/* fund */}
            <Lbl>Fund</Lbl>
            <div style={{display:"flex", flexDirection:"column", gap:8, marginTop:10, marginBottom:24}}>
              {[
                ["general", "General fund", "Keeps the lights on, the kids fed, the welcome warm."],
                ["building", "Building & growth", "Towards a second site by 2028."],
                ["global", "Global partners", "Our six partners across India, Kenya, Brazil & Eastern Europe."],
                ["cares", "Liberty Cares", "Foodbank, homeless meals, befriending."],
              ].map(([v,l,b]) => (
                <button key={v} onClick={()=>setFund(v)}
                  style={{
                    padding:"14px 18px", borderRadius:10, textAlign:"left",
                    border: fund===v ? "1px solid var(--ink)" : "1px solid var(--line-2)",
                    background: fund===v ? "var(--ink)" : "var(--bg)",
                    color: fund===v ? "var(--bg)" : "var(--ink)",
                    cursor:"pointer", font:"inherit",
                    display:"flex", justifyContent:"space-between", alignItems:"center", gap:14
                  }}>
                  <div>
                    <div style={{fontFamily:"var(--display)", fontSize:18, fontWeight:500, marginBottom:2}}>{l}</div>
                    <div style={{fontSize:13, color: fund===v ? "rgba(247,243,235,.65)" : "var(--ink-mute)"}}>{b}</div>
                  </div>
                  <span style={{
                    width:18, height:18, borderRadius:"50%", flexShrink:0,
                    border:`2px solid ${fund===v ? "var(--gold)" : "var(--line)"}`,
                    background: fund===v ? "var(--gold)" : "transparent",
                  }}/>
                </button>
              ))}
            </div>

            {/* gift aid */}
            <label style={{
              display:"flex", alignItems:"flex-start", gap:14, padding:"16px 18px",
              borderRadius:10, background:"var(--bg)", border:"1px solid var(--line-2)",
              cursor:"pointer"
            }}>
              <input type="checkbox" checked={giftaid} onChange={e=>setGiftaid(e.target.checked)}
                     style={{marginTop:3, width:18, height:18, accentColor:"var(--gold)"}}/>
              <div>
                <div style={{fontFamily:"var(--body)", fontSize:14, fontWeight:600, marginBottom:4}}>
                  Add Gift Aid (+25%)
                </div>
                <p style={{margin:0, fontSize:12.5, color:"var(--ink-mute)", lineHeight:1.5}}>
                  I am a UK taxpayer and want Liberty Family Church to claim Gift Aid on this and all
                  future donations. We'll add 25p to every £1 you give, at no cost to you.
                </p>
              </div>
            </label>

            <div style={{marginTop:28, padding:"22px 24px", background:"var(--ink)",
                          borderRadius:10, color:"var(--bg)",
                          display:"flex", justifyContent:"space-between", alignItems:"center"}}>
              <div>
                <div style={{fontSize:11, letterSpacing:".22em", textTransform:"uppercase",
                              color:"var(--gold)", fontWeight:600, marginBottom:4}}>You'll give</div>
                <div style={{fontFamily:"var(--display)", fontSize:32, fontWeight:500, lineHeight:1}}>
                  £{amount}{freq === "monthly" ? "/mo" : freq === "annual" ? "/yr" : ""}
                  {giftaid && (
                    <span style={{fontSize:14, color:"var(--gold)", marginLeft:10, fontWeight:400}}>
                      → £{Math.round(amount*1.25)} with Gift Aid
                    </span>
                  )}
                </div>
              </div>
              <Btn tone="gold">Give now →</Btn>
            </div>
          </div>

          <div style={{display:"flex", flexDirection:"column", gap:32}}>
            <div>
              <Eyebrow>Other ways to give</Eyebrow>
              <div style={{marginTop:18, display:"flex", flexDirection:"column", gap:10}}>
                {[
                  ["Standing order", "For monthly giving — most tax-efficient. Bank details on request."],
                  ["Bank transfer", "Liberty Family Church · Lloyds · 30-12-34 · 12345678"],
                  ["Text to give", "Text LIBERTY 10 to 70085 to give £10."],
                  ["Cheque", "Payable to 'Liberty Family Church', sent to the office address."],
                  ["Gifts in wills", "Speak to our trustees — legacy@libertyfamilychurch.org.uk"],
                ].map(([h,b]) => (
                  <div key={h} style={{padding:"18px 22px", background:"var(--bg)",
                                        border:"1px solid var(--line-2)", borderRadius:10}}>
                    <h3 style={{fontFamily:"var(--display)", fontSize:18, fontWeight:500, margin:"0 0 4px"}}>{h}</h3>
                    <p style={{margin:0, color:"var(--ink-mute)", fontSize:13.5, lineHeight:1.5}}>{b}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* WHERE IT GOES */}
      <Section pad={120} bg="var(--bg-2)">
        <Eyebrow>Where it goes</Eyebrow>
        <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                    fontSize:"clamp(32px,3.4vw,48px)", lineHeight:1.08, margin:"22px 0 56px", maxWidth:680}}>
          Every pound, accounted for.
        </h2>

        <div style={{display:"grid", gridTemplateColumns:"repeat(5, 1fr)", gap:0,
                      borderRadius:10, overflow:"hidden", marginBottom:32}}>
          {[
            {l:"Sunday gathering & teaching", p:38, c:"var(--gold)"},
            {l:"Children & youth", p:22, c:"var(--olive)"},
            {l:"Liberty Cares (outreach)", p:18, c:"var(--terracotta)"},
            {l:"Global partners", p:12, c:"var(--ink-2)"},
            {l:"Building & operations", p:10, c:"var(--beige)"},
          ].map(s => (
            <div key={s.l} style={{
              gridColumn:`span ${s.p}`, height:64,
              background: s.c, position:"relative",
              display:"grid", placeItems:"center",
              color: s.c === "var(--beige)" ? "var(--ink-2)" : (s.c === "var(--ink-2)" ? "var(--bg)" : "var(--ink)"),
            }}>
              <span style={{fontFamily:"var(--display)", fontSize:18, fontWeight:500}}>{s.p}%</span>
            </div>
          ))}
        </div>

        <div style={{display:"grid", gridTemplateColumns:"repeat(5, 1fr)", gap:14}}>
          {[
            "Sunday gathering & teaching",
            "Children & youth",
            "Liberty Cares (outreach)",
            "Global partners",
            "Building & operations",
          ].map((l,i) => (
            <div key={l} style={{fontSize:13, color:"var(--ink-mute)", lineHeight:1.5}}>
              <span style={{
                display:"inline-block", width:10, height:10, borderRadius:"50%",
                background: ["var(--gold)","var(--olive)","var(--terracotta)","var(--ink-2)","var(--beige)"][i],
                marginRight:8
              }}/>
              {l}
            </div>
          ))}
        </div>

        <p style={{marginTop:48, color:"var(--ink-mute)", fontSize:14, maxWidth:680}}>
          Indicative annual breakdown. We publish full audited accounts every June —
          available from the office or by request.
        </p>
      </Section>

      {/* TRUST */}
      <Section pad={120}>
        <div style={{display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:32}}>
          {[
            {h:"Registered charity", b:"Liberty Family Church · Charity number 0000000. Independently audited."},
            {h:"Trustee oversight", b:"Five trustees, including two external. Quarterly review of all expenditure."},
            {h:"Confidential giving", b:"Your gifts are private. Even pastoral staff don't see individual giving records."},
          ].map(c => (
            <div key={c.h}>
              <h3 style={{fontFamily:"var(--display)", fontSize:24, fontWeight:500, margin:"0 0 10px"}}>{c.h}</h3>
              <p style={{margin:0, color:"var(--ink-mute)", fontSize:15, lineHeight:1.65}}>{c.b}</p>
            </div>
          ))}
        </div>
      </Section>
    </PageFrame>
  );
}

Object.assign(window, { VisitPage, GivePage });
