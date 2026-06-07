// lfc-pages-home.jsx — Home page

const { useEffect: hUseEffect, useState: hUseState } = React;

/* ──── HERO VARIANTS ──── */

function HeroEditorial({ tagline, go }){
  return (
    <Section pad={0} style={{paddingTop:60, paddingBottom:120, position:"relative", overflow:"hidden"}}>
      <Motif size={520} color="var(--terracotta)" opacity={.10}
             style={{top:-160, right:-160}}/>
      <Motif size={280} color="var(--olive)" opacity={.14}
             style={{bottom:-60, left:200}}/>
      <div style={{
        display:"grid", gridTemplateColumns:"1.1fr .9fr", gap:72, alignItems:"center",
      }}>
        <div>
          <Eyebrow>Welcome home</Eyebrow>
          <h1 style={{
            fontFamily:"var(--display)", fontWeight:400,
            fontSize:"clamp(44px, 5.6vw, 84px)", lineHeight:1.02,
            margin:"22px 0 28px", letterSpacing:"-.015em",
            color:"var(--ink)"
          }}>
            {tagline.split(/\.|—/)[0]}.<br/>
            <span style={{fontStyle:"italic", color:"var(--gold-deep)"}}>
              {tagline.split(".")[1]?.trim() || "A family for every season."}
            </span>
          </h1>
          <p style={{fontSize:18, lineHeight:1.65, color:"var(--ink-mute)",
                     maxWidth:520, margin:"0 0 36px"}}>
            We're a discipleship-driven, family-centred church in London, helping
            people experience hope, freedom and purpose through practical
            Christian living. There's a seat saved for you on Sunday.
          </p>
          <div style={{display:"flex",gap:14, flexWrap:"wrap"}}>
            <Btn tone="ink" onClick={()=>go("visit")}>Plan your first visit →</Btn>
            <Btn tone="ghost" onClick={()=>go("sermons")}>Watch a sermon</Btn>
          </div>

          <div style={{display:"flex", gap:36, marginTop:60, flexWrap:"wrap"}}>
            {[
              {h:"Sundays", b:"10:00 & 18:00"},
              {h:"Wednesdays", b:"19:30 · Midweek"},
              {h:"Address", b:"14 Liberty Lane, London"},
            ].map(it => (
              <div key={it.h} style={{display:"flex",flexDirection:"column",gap:4,
                                       borderLeft:"1px solid var(--line)", paddingLeft:18}}>
                <span style={{fontSize:11, letterSpacing:".18em", textTransform:"uppercase",
                              color:"var(--ink-mute)", fontWeight:600}}>{it.h}</span>
                <span style={{fontSize:15, color:"var(--ink)", fontWeight:500}}>{it.b}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{position:"relative"}}>
          <Placeholder
            label="hero — multigenerational family on a Sunday morning"
            hint="warm natural light · candid · multicultural"
            style={{aspectRatio:".82", borderRadius:8}}
          />
          <div style={{
            position:"absolute", left:-30, bottom:-30,
            background:"var(--ink)", color:"var(--bg)",
            padding:"22px 26px", borderRadius:8,
            maxWidth:260, boxShadow:"0 24px 50px -20px rgba(0,0,0,.35)"
          }}>
            <div style={{fontSize:11, letterSpacing:".22em", textTransform:"uppercase",
                         color:"var(--gold)", fontWeight:600, marginBottom:10}}>This Sunday</div>
            <div style={{fontFamily:"var(--display)", fontSize:22, lineHeight:1.25, margin:0}}>
              "When you walk through fire, you will not be burned."
            </div>
            <div style={{fontSize:12, color:"rgba(247,243,235,.6)", marginTop:10, fontFamily:"var(--body)"}}>
              Pastor Daniel · Isaiah 43
            </div>
          </div>
          <div style={{
            position:"absolute", right:-22, top:-22, width:120, height:120,
            border:"1px solid var(--gold)", borderRadius:"50%", pointerEvents:"none"
          }}/>
        </div>
      </div>
    </Section>
  );
}

function HeroCentered({ tagline, go }){
  const [a,b] = useMemo(()=> {
    const parts = tagline.split(".").map(s=>s.trim()).filter(Boolean);
    return [parts[0]||tagline, parts[1]||""];
  },[tagline]);
  return (
    <Section pad={0} style={{paddingTop:90, paddingBottom:90, position:"relative", overflow:"hidden",
                              textAlign:"center"}}>
      <Motif size={560} color="var(--gold)" opacity={.13}
             style={{top:80, left:"50%", transform:"translateX(-50%)"}}/>
      <Motif size={300} color="var(--olive)" opacity={.10}
             style={{bottom:60, right:80}}/>
      <Motif size={200} color="var(--terracotta)" opacity={.12}
             style={{top:200, left:60}}/>
      <div style={{position:"relative", maxWidth:880, margin:"0 auto"}}>
        <div style={{display:"flex", justifyContent:"center", marginBottom:28}}>
          <Eyebrow>A family for every season</Eyebrow>
        </div>
        <h1 style={{
          fontFamily:"var(--display)", fontWeight:400,
          fontSize:"clamp(56px, 8vw, 124px)", lineHeight:1, letterSpacing:"-.02em",
          margin:"0 0 18px", color:"var(--ink)"
        }}>
          {a}.
          <br/>
          <span style={{fontStyle:"italic", color:"var(--gold-deep)"}}>{b || "Together."}</span>
        </h1>
        <p style={{fontSize:19, lineHeight:1.65, color:"var(--ink-mute)",
                   maxWidth:580, margin:"0 auto 36px"}}>
          A discipleship-driven, family-centred church in London. There's a
          seat saved for you on Sunday — coffee on us.
        </p>
        <div style={{display:"flex",gap:14, justifyContent:"center", flexWrap:"wrap"}}>
          <Btn tone="ink" onClick={()=>go("visit")}>Plan your visit →</Btn>
          <Btn tone="ghost" onClick={()=>go("sermons")}>Watch a sermon</Btn>
        </div>
      </div>
      <div style={{
        marginTop:80, display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:18,
        maxWidth:1100, margin:"80px auto 0"
      }}>
        <Placeholder label="worship · candid" variant="olive" style={{aspectRatio:"4/5"}} />
        <Placeholder label="children's ministry" style={{aspectRatio:"4/5"}} />
        <Placeholder label="community group · home" variant="terracotta" style={{aspectRatio:"4/5"}} />
      </div>
    </Section>
  );
}

function HeroFullbleed({ tagline, go }){
  return (
    <section style={{position:"relative", overflow:"hidden"}}>
      <div className="lfc-stripes lfc-stripes-ink" style={{
        position:"absolute", inset:0, borderRadius:0,
        display:"flex", alignItems:"flex-end"
      }}>
        <div style={{position:"absolute", inset:0,
          background:"linear-gradient(180deg, rgba(20,17,13,.55) 0%, rgba(20,17,13,.85) 80%)"}}/>
        <span style={{position:"absolute", top:30, left:30, opacity:.5, fontFamily:"var(--mono)"}}>
          // hero — full-bleed photograph: sunday morning gathering, golden hour through stained glass
        </span>
      </div>
      <div style={{position:"relative", padding:"180px 56px 120px",
                   maxWidth:1240, margin:"0 auto", color:"#F7F3EB"}}>
        <div style={{display:"flex"}}>
          <div style={{maxWidth:720}}>
            <Eyebrow color="var(--gold)">Welcome home</Eyebrow>
            <h1 style={{
              fontFamily:"var(--display)", fontWeight:400,
              fontSize:"clamp(56px, 7vw, 110px)", lineHeight:1.02, letterSpacing:"-.015em",
              margin:"22px 0 22px", color:"#F7F3EB"
            }}>
              {tagline.split(".")[0]}.
              <span style={{fontStyle:"italic", color:"var(--gold)", display:"block"}}>
                {tagline.split(".")[1]?.trim() || "Together."}
              </span>
            </h1>
            <p style={{fontSize:19, lineHeight:1.6, color:"rgba(247,243,235,.85)",
                       maxWidth:520, margin:"0 0 36px"}}>
              We're a discipleship-driven, family-centred church helping people
              experience hope, freedom and purpose through practical faith.
            </p>
            <div style={{display:"flex",gap:14, flexWrap:"wrap"}}>
              <Btn tone="gold" onClick={()=>go("visit")}>Plan your visit →</Btn>
              <Btn tone="ghost" onClick={()=>go("sermons")}
                   /* override for dark hero */
              >
                <span style={{color:"#F7F3EB"}}>Watch a sermon</span>
              </Btn>
            </div>
          </div>
        </div>
        <div style={{display:"flex", gap:48, marginTop:80, flexWrap:"wrap",
                     paddingTop:32, borderTop:"1px solid rgba(247,243,235,.18)"}}>
          {[
            {h:"Sundays", b:"10:00 & 18:00"},
            {h:"Midweek", b:"Wed 19:30"},
            {h:"Children", b:"Ages 0–11 · every service"},
            {h:"Address", b:"14 Liberty Lane, London"},
          ].map(it => (
            <div key={it.h} style={{display:"flex",flexDirection:"column",gap:4}}>
              <span style={{fontSize:11, letterSpacing:".22em", textTransform:"uppercase",
                            color:"var(--gold)", fontWeight:600}}>{it.h}</span>
              <span style={{fontSize:16, color:"#F7F3EB", fontWeight:500}}>{it.b}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──── HOME PAGE ──── */

function HomePage({ tweaks }){
  const { go } = useRoute();
  const tagline = tweaks.tagline || "Knowing God. Living Purpose.";
  const heroVariant = tweaks.hero || "editorial";

  const Hero = heroVariant === "centered" ? HeroCentered :
               heroVariant === "fullbleed" ? HeroFullbleed : HeroEditorial;

  return (
    <PageFrame transparentNav={heroVariant === "fullbleed"}>
      <Hero tagline={tagline} go={go} />

      {/* WELCOME / VALUES */}
      <Section pad={130}>
        <div style={{display:"grid", gridTemplateColumns:"1fr 1.3fr", gap:96, alignItems:"start"}}>
          <div>
            <Eyebrow>Why we exist</Eyebrow>
            <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                        fontSize:"clamp(36px,4vw,56px)", lineHeight:1.08,
                        letterSpacing:"-.01em", margin:"22px 0 0", color:"var(--ink)"}}>
              Faith that works on a <span style={{fontStyle:"italic", color:"var(--gold-deep)"}}>Tuesday afternoon.</span>
            </h2>
          </div>
          <div>
            <p style={{fontSize:19, lineHeight:1.7, color:"var(--ink-2)", margin:"0 0 28px"}}>
              We exist to help people and families encounter God, grow in
              discipleship, discover purpose, and bring transformation into
              their everyday lives — at home, at work, and in the streets we share.
            </p>
            <p style={{fontSize:17, lineHeight:1.7, color:"var(--ink-mute)", margin:0}}>
              Whether you've followed Jesus for forty years or you're just curious
              about who he is, you'll find a warm welcome, honest teaching,
              and people who'll learn your name.
            </p>

            <div style={{display:"grid", gridTemplateColumns:"repeat(2, 1fr)", gap:1,
                         marginTop:48, background:"var(--line)", border:"1px solid var(--line)"}}>
              {[
                {n:"01", h:"Family-Centred Faith", b:"Generations connecting around a single table."},
                {n:"02", h:"Practical Discipleship", b:"Knowing God and making Him known — Monday to Sunday."},
                {n:"03", h:"Hope & Freedom", b:"The Gospel is good news for the everyday."},
                {n:"04", h:"Community Impact", b:"Loving the city we live in, in tangible ways."},
              ].map(v => (
                <div key={v.n} style={{padding:"28px 26px", background:"var(--bg)",
                                        display:"flex", flexDirection:"column", gap:8}}>
                  <span style={{fontFamily:"var(--display)", fontStyle:"italic",
                                color:"var(--gold-deep)", fontSize:14}}>{v.n}</span>
                  <h3 style={{fontFamily:"var(--display)", fontWeight:500, fontSize:22,
                              margin:0, letterSpacing:"-.005em"}}>{v.h}</h3>
                  <p style={{margin:0, color:"var(--ink-mute)", fontSize:14.5, lineHeight:1.6}}>{v.b}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* MINISTRIES STRIP */}
      <Section pad={120} bg="var(--bg-2)">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",
                     marginBottom:48, gap:48, flexWrap:"wrap"}}>
          <div>
            <Eyebrow>Ministries</Eyebrow>
            <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                        fontSize:"clamp(34px,3.6vw,52px)", lineHeight:1.05,
                        letterSpacing:"-.01em", margin:"22px 0 0", maxWidth:600}}>
              A place to belong, in every season of life.
            </h2>
          </div>
          <Btn tone="ghost" onClick={()=>go("ministries")}>See all ministries →</Btn>
        </div>

        <div style={{display:"grid", gridTemplateColumns:"repeat(4, 1fr)", gap:18}}>
          {[
            {h:"Family", b:"Parents, kids, grandparents — together.", img:"family · sunday morning", v:"olive", to:"family"},
            {h:"Youth (11–18)", b:"Friday nights, summer camp, real questions.", img:"youth · friday night", v:"terracotta", to:"ministries"},
            {h:"Men & Women", b:"Honest conversation, real accountability.", img:"men's breakfast", v:"gold", to:"ministries"},
            {h:"Community Groups", b:"Faith lived around a kitchen table.", img:"home group · evening", v:undefined, to:"ministries"},
          ].map(c => (
            <button key={c.h} onClick={()=>go(c.to)}
              style={{display:"flex",flexDirection:"column", textAlign:"left",
                      background:"var(--bg)", border:"1px solid var(--line-2)", borderRadius:10,
                      overflow:"hidden", cursor:"pointer", transition:"transform .25s ease, box-shadow .25s ease",
                      padding:0, font:"inherit", color:"inherit"}}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow="0 18px 40px -22px rgba(0,0,0,.25)"}}
              onMouseLeave={e=>{e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="none"}}
            >
              <Placeholder label={c.img} variant={c.v} style={{aspectRatio:"4/5", borderRadius:0}}/>
              <div style={{padding:"22px 22px 26px"}}>
                <h3 style={{fontFamily:"var(--display)", fontWeight:500, fontSize:22, margin:"0 0 8px"}}>{c.h}</h3>
                <p style={{margin:0, color:"var(--ink-mute)", fontSize:14, lineHeight:1.55}}>{c.b}</p>
              </div>
            </button>
          ))}
        </div>
      </Section>

      {/* THIS SUNDAY (sermon) */}
      <Section pad={120}>
        <div style={{display:"grid", gridTemplateColumns:"1.2fr 1fr", gap:64, alignItems:"center"}}>
          <div style={{position:"relative"}}>
            <Placeholder label="sermon thumbnail · pastor preaching" variant="ink"
                         style={{aspectRatio:"16/10", borderRadius:10}} hint="warm stage lights · cinematic" />
            <button style={{
              position:"absolute", inset:0, margin:"auto", width:84, height:84, borderRadius:"50%",
              background:"var(--gold)", color:"#1F1F1F", border:"none", cursor:"pointer",
              display:"grid", placeItems:"center",
              boxShadow:"0 12px 30px -10px rgba(0,0,0,.4)"
            }} aria-label="Play sermon"
               onClick={()=>go("sermons")}>
              <svg width="22" height="24" viewBox="0 0 22 24" fill="none">
                <path d="M2 1.7v20.6c0 1.3 1.4 2.1 2.5 1.4l16-10.3c1-.7 1-2.2 0-2.8L4.5.3C3.4-.4 2 .4 2 1.7Z" fill="#1F1F1F"/>
              </svg>
            </button>
          </div>
          <div>
            <Eyebrow>Latest sermon</Eyebrow>
            <div style={{display:"flex", gap:14, alignItems:"center", marginTop:18, marginBottom:12,
                         color:"var(--ink-mute)", fontSize:13}}>
              <span>SERIES · The God Who Walks With Us</span>
              <span style={{width:4,height:4,background:"var(--ink-mute)",borderRadius:"50%",opacity:.5}}/>
              <span>Part 03 of 06</span>
            </div>
            <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                        fontSize:"clamp(34px,3.4vw,48px)", lineHeight:1.1, letterSpacing:"-.01em",
                        margin:"0 0 18px"}}>
              When you walk through the fire, <span style={{fontStyle:"italic", color:"var(--gold-deep)"}}>you will not be burned.</span>
            </h2>
            <p style={{fontSize:17, color:"var(--ink-mute)", lineHeight:1.65, margin:"0 0 28px", maxWidth:520}}>
              Pastor Daniel opens Isaiah 43 and shows how God's presence — not the
              absence of trouble — is the deepest promise of the Gospel. 38 minutes.
            </p>
            <div style={{display:"flex",gap:12, flexWrap:"wrap"}}>
              <Btn tone="ink" onClick={()=>go("sermons")}>Watch now →</Btn>
              <Btn tone="ghost" onClick={()=>go("sermons")}>Browse archive</Btn>
            </div>
          </div>
        </div>
      </Section>

      {/* FAMILY CTA */}
      <Section pad={120} bg="var(--ink)" style={{color:"#F7F3EB", position:"relative", overflow:"hidden"}}>
        <Motif size={520} color="var(--gold)" opacity={.10} style={{top:-160, right:-120}}/>
        <Motif size={280} color="var(--terracotta)" opacity={.18} style={{bottom:-80, left:80}}/>
        <div style={{display:"grid", gridTemplateColumns:"1.1fr 1fr", gap:80, alignItems:"center", position:"relative"}}>
          <div>
            <Eyebrow color="var(--gold)">Children & Family</Eyebrow>
            <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                        fontSize:"clamp(36px,4vw,60px)", lineHeight:1.05, letterSpacing:"-.01em",
                        margin:"22px 0 22px", color:"#F7F3EB"}}>
              Bring the whole family.<br/>
              <span style={{fontStyle:"italic", color:"var(--gold)"}}>We've got the kids.</span>
            </h2>
            <p style={{fontSize:18, lineHeight:1.65, color:"rgba(247,243,235,.78)", maxWidth:480, margin:"0 0 30px"}}>
              Safe, joyful, age-appropriate teaching for ages 0–11 every Sunday.
              Youth (11–18) meet Friday evenings. Parents — exhale.
            </p>
            <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
              <Btn tone="gold" onClick={()=>go("family")}>Children & Family →</Btn>
              <Btn tone="ghost" onClick={()=>go("ministries")}>
                <span style={{color:"#F7F3EB"}}>All ministries</span>
              </Btn>
            </div>
          </div>
          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:14}}>
            <Placeholder label="kids · craft table" variant="terracotta" style={{aspectRatio:"3/4", borderRadius:8}}/>
            <div style={{display:"flex",flexDirection:"column", gap:14, paddingTop:42}}>
              <Placeholder label="youth · circle" variant="olive" style={{aspectRatio:"1/1", borderRadius:8}}/>
              <Placeholder label="dad + toddler" variant="gold" style={{aspectRatio:"1/1.1", borderRadius:8}}/>
            </div>
          </div>
        </div>
      </Section>

      {/* EVENTS */}
      <Section pad={120}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",
                     marginBottom:48, gap:48, flexWrap:"wrap"}}>
          <div>
            <Eyebrow>Upcoming</Eyebrow>
            <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                        fontSize:"clamp(34px,3.6vw,52px)", lineHeight:1.05, letterSpacing:"-.01em",
                        margin:"22px 0 0", maxWidth:600}}>
              What's happening at Liberty.
            </h2>
          </div>
          <Btn tone="ghost" onClick={()=>go("events")}>All events →</Btn>
        </div>

        <div style={{display:"flex", flexDirection:"column", gap:0,
                     border:"1px solid var(--line)", borderRadius:10, overflow:"hidden", background:"var(--bg)"}}>
          {[
            {date:["MAY","12"], cat:"Family", h:"Family Picnic in Hyde Park", t:"Sat · 12:30 – 16:00", desc:"Bring a blanket. We'll bring the sandwiches."},
            {date:["MAY","17"], cat:"Sunday", h:"Baptism Sunday — both services", t:"Sun · 10:00 & 18:00", desc:"Eight new stories of grace. Come celebrate with us."},
            {date:["MAY","23"], cat:"Youth", h:"Youth Friday — Pizza & Worship", t:"Fri · 19:00 – 21:30", desc:"Ages 11–18. New friends welcome."},
            {date:["JUN","02"], cat:"Community", h:"Liberty Cares — Foodbank Drive", t:"Mon · drop-off all week", desc:"Helping our neighbours through the cost-of-living squeeze."},
          ].map((e,i) => (
            <button key={i} onClick={()=>go("events")}
              style={{display:"grid", gridTemplateColumns:"110px 130px 1fr auto", gap:24,
                      alignItems:"center", padding:"24px 28px",
                      background:"var(--bg)", border:"none",
                      borderTop: i===0 ? "none" : "1px solid var(--line-2)",
                      cursor:"pointer", textAlign:"left", font:"inherit", color:"inherit",
                      transition:"background .15s ease"}}
              onMouseEnter={e2=>e2.currentTarget.style.background="var(--bg-2)"}
              onMouseLeave={e2=>e2.currentTarget.style.background="var(--bg)"}>
              <div style={{textAlign:"center", borderRight:"1px solid var(--line-2)", paddingRight:24}}>
                <div style={{fontSize:11, letterSpacing:".22em", color:"var(--gold-deep)", fontWeight:600}}>{e.date[0]}</div>
                <div style={{fontFamily:"var(--display)", fontSize:38, lineHeight:1, marginTop:4}}>{e.date[1]}</div>
              </div>
              <div style={{fontSize:11, letterSpacing:".22em", textTransform:"uppercase",
                           color:"var(--ink-mute)", fontWeight:600}}>{e.cat}</div>
              <div>
                <h3 style={{fontFamily:"var(--display)", fontWeight:500, fontSize:22, margin:"0 0 4px"}}>{e.h}</h3>
                <p style={{margin:0, color:"var(--ink-mute)", fontSize:14}}>{e.t} · {e.desc}</p>
              </div>
              <span style={{fontSize:20, color:"var(--ink-mute)"}}>→</span>
            </button>
          ))}
        </div>
      </Section>

      {/* TESTIMONY */}
      <Section pad={120} bg="var(--bg-2)">
        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"center"}}>
          <Placeholder label="portrait · candid testimony" variant="olive"
                       style={{aspectRatio:"4/5", borderRadius:10}} />
          <div>
            <span style={{fontFamily:"var(--accent)", fontSize:54, lineHeight:1, color:"var(--gold-deep)"}}>"</span>
            <p style={{fontFamily:"var(--display)", fontSize:"clamp(28px,3vw,38px)", fontWeight:400,
                       lineHeight:1.25, letterSpacing:"-.005em", margin:"0 0 28px"}}>
              I came in carrying ten years of grief. I'm not the same person.
              The community at Liberty <span style={{fontStyle:"italic", color:"var(--gold-deep)"}}>didn't fix me</span> — they
              walked alongside me until Jesus did.
            </p>
            <div style={{display:"flex",alignItems:"center",gap:14}}>
              <div style={{width:48,height:48,borderRadius:"50%",background:"var(--beige)",
                           display:"grid",placeItems:"center", fontFamily:"var(--display)", fontWeight:500,
                           color:"var(--ink-2)"}}>R</div>
              <div>
                <div style={{fontFamily:"var(--body)", fontSize:14, fontWeight:600}}>Rachel · Member since 2022</div>
                <div style={{fontSize:13, color:"var(--ink-mute)"}}>Mum of three. Community group host.</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* PLAN VISIT CTA */}
      <Section pad={140}>
        <div style={{
          display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"center",
          background:"var(--gold)", color:"var(--ink)", borderRadius:14,
          padding:"68px 64px", position:"relative", overflow:"hidden"
        }}>
          <Motif size={400} color="#fff" opacity={.18} style={{top:-160,right:-160}}/>
          <div style={{position:"relative"}}>
            <Eyebrow color="var(--ink)">First time?</Eyebrow>
            <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                        fontSize:"clamp(34px,3.6vw,52px)", lineHeight:1.05, letterSpacing:"-.01em",
                        margin:"22px 0 18px", color:"var(--ink)"}}>
              We'll save you a seat,<br/>
              <span style={{fontStyle:"italic"}}>and the good coffee.</span>
            </h2>
            <p style={{fontSize:17, color:"rgba(31,31,31,.78)", lineHeight:1.65, margin:"0 0 30px", maxWidth:460}}>
              Tell us a little about you and we'll have someone meet you at the
              door, walk your kids in, and answer any questions.
            </p>
            <Btn tone="ink" onClick={()=>go("visit")}>Plan your visit →</Btn>
          </div>
          <div style={{position:"relative"}}>
            <div style={{display:"grid", gridTemplateColumns:"repeat(2, 1fr)", gap:14}}>
              {[
                ["10:00 & 18:00", "Two services, same teaching"],
                ["~75 min", "Music, teaching, prayer"],
                ["0–11", "Children's church every service"],
                ["Free parking", "On-site, plus tube nearby"],
              ].map(([h,b]) => (
                <div key={h} style={{padding:"22px 22px", background:"rgba(255,255,255,.45)",
                                      borderRadius:10, backdropFilter:"blur(8px)"}}>
                  <div style={{fontFamily:"var(--display)", fontSize:24, fontWeight:500, lineHeight:1.1}}>{h}</div>
                  <div style={{fontSize:13, color:"rgba(31,31,31,.7)", marginTop:6}}>{b}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </PageFrame>
  );
}

window.HomePage = HomePage;
