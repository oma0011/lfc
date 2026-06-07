// lfc-pages-ministries.jsx — Ministries hub with filter + expand, plus Children & Family

const { useState: mUseState, useMemo: mUseMemo } = React;

const MINISTRIES = [
  { id:"family",     cat:"Family",       lifestage:"All", h:"Family Sundays",
    short:"Worship together, grow together. Children's church alongside.",
    img:"family · sunday morning", v:"olive",
    long:"Sundays are the heartbeat of our family life. Both 10:00 and 18:00 services include full age-appropriate teaching for kids 0–11, while parents worship in the main auditorium. We believe children belong in the family — not parked, not entertained — so we run two short blocks of family worship each month where everyone stays together.",
    when:"Sundays · 10:00 & 18:00", who:"All ages, all welcome",
  },
  { id:"kids", cat:"Family", lifestage:"Kids", h:"Liberty Kids (ages 0–11)",
    short:"Joyful, safe, age-appropriate teaching every Sunday.",
    img:"kids · craft & worship", v:"terracotta",
    long:"Three age-grouped streams: Sprouts (0–3), Adventurers (4–7), and Compass (8–11). Story, craft, song, prayer. All leaders are DBS-checked, ratios meet or exceed CCPAS guidelines, and check-in is digital. Parents are paged within 60 seconds for any need.",
    when:"Sundays · 10:00 & 18:00", who:"Ages 0–11",
  },
  { id:"youth", cat:"Family", lifestage:"Youth", h:"Liberty Youth (ages 11–18)",
    short:"Friday nights, summer camp, real questions.",
    img:"youth · friday night", v:"gold",
    long:"Liberty Youth is a place for 11–18s to ask real questions about faith and life — without sanitised answers. Friday nights mix games, food, teaching, and small-group conversation. Annual summer camp at Hothorpe Hall and a winter weekend in the Peaks. Free to attend.",
    when:"Fridays · 19:00 – 21:30", who:"Ages 11–18",
  },
  { id:"young-adults", cat:"Discipleship", lifestage:"20s–30s", h:"Young Adults",
    short:"For 18–30s navigating work, identity, faith, the big questions.",
    img:"young adults · evening discussion", v:undefined,
    long:"Tuesday evenings, alternating between teaching nights and discussion nights, with seasonal socials. We tackle the questions you're actually asking — vocation, dating, anxiety, money, finding home in a city that moves too fast.",
    when:"Tuesdays · 19:30", who:"Ages 18–30",
  },
  { id:"men", cat:"Discipleship", lifestage:"Men", h:"Men of Liberty",
    short:"Honest conversation, real accountability, monthly breakfast.",
    img:"men · saturday breakfast", v:"olive",
    long:"A space for men to be known. First Saturday of every month, breakfast at the Centre — bacon, sermon notes, and the kind of conversation that doesn't happen on a Sunday. Smaller accountability triads run weekly across the city.",
    when:"First Saturdays · 08:30", who:"All men, all stages",
  },
  { id:"women", cat:"Discipleship", lifestage:"Women", h:"Women of Liberty",
    short:"Bible study, mentoring, monthly gatherings.",
    img:"women · gathering", v:"terracotta",
    long:"A multi-generational sisterhood. Weekly Bible study (Wednesday mornings, with crèche), one-to-one mentoring pairings, and a monthly evening gathering with teaching and worship.",
    when:"Wednesdays · 10:00 + monthly", who:"All women, all stages",
  },
  { id:"groups", cat:"Community", lifestage:"All", h:"Community Groups",
    short:"Faith lived around a kitchen table. The real work of family.",
    img:"home group · evening", v:"gold",
    long:"Community Groups are how we make a big church feel small. Eight to twelve people, meeting weekly in homes across London, sharing food, Scripture and prayer. The single most important step into our family — we'll help you find one near you.",
    when:"Weekly · evenings, various", who:"All adults",
  },
  { id:"prayer", cat:"Worship", lifestage:"All", h:"Prayer & Intercession",
    short:"Sustaining the rest. Tuesday mornings and the first Friday.",
    img:"prayer · candlelight", v:"ink",
    long:"Quiet, sustained prayer for the church and the city. Tuesday mornings 07:00–08:00 (in person and on Zoom). First Friday of each month: 'Liberty Burning' — extended worship and prayer 19:30–22:00. All welcome, no pressure to pray aloud.",
    when:"Tue 07:00 + 1st Fri 19:30", who:"All",
  },
  { id:"worship", cat:"Worship", lifestage:"All", h:"Worship Team",
    short:"Music, sound, lights, song-writing — serving the gathering.",
    img:"worship · band rehearsal", v:"terracotta",
    long:"If music is part of how you love God, we'd love to hear from you. Auditions are warm and pressure-free. Roles for vocalists, musicians, sound engineers, lighting & visuals, and a small song-writing collective working on original Liberty material.",
    when:"Rehearsals · Thursdays", who:"By audition",
  },
  { id:"outreach", cat:"Community", lifestage:"All", h:"Liberty Cares",
    short:"Foodbank, homeless meals, schools work, befriending.",
    img:"outreach · foodbank", v:"olive",
    long:"Loving our city in tangible ways. Our weekly foodbank partners with Trussell; our homeless meals run on Thursday evenings; we serve in three local primary schools; and our befriending scheme pairs older and isolated members of the community with regular visits.",
    when:"Various · weekly", who:"All",
  },
  { id:"global", cat:"Mission", lifestage:"All", h:"Global Partners",
    short:"We support six partners across four continents.",
    img:"global · partner work", v:"gold",
    long:"We're a sending church. We currently support six long-term partners across India, Kenya, Brazil, and Eastern Europe — through prayer, finance and short-term teams. Annual Vision Sunday in November tells those stories and invites new partnership.",
    when:"Year-round", who:"All",
  },
  { id:"alpha", cat:"Discipleship", lifestage:"Curious", h:"Alpha & Curious",
    short:"For anyone wanting to explore faith — no prior knowledge assumed.",
    img:"alpha · dinner & questions", v:undefined,
    long:"Alpha is an eleven-week course over dinner. Each evening: a meal, a short talk, an open-ended discussion. No question is off-limits. We run two cohorts per year — January and September — plus a daytime version with crèche.",
    when:"Tuesdays · twice yearly", who:"Anyone exploring",
  },
];

const CATS = ["All", "Family", "Discipleship", "Community", "Worship", "Mission"];
const LIFESTAGES = ["All", "Kids", "Youth", "20s–30s", "Men", "Women", "Curious"];

function MinistriesPage(){
  const { go } = useRoute();
  const [cat, setCat] = mUseState("All");
  const [stage, setStage] = mUseState("All");
  const [openId, setOpenId] = mUseState(null);

  const filtered = mUseMemo(() => MINISTRIES.filter(m => {
    if (cat !== "All" && m.cat !== cat) return false;
    if (stage !== "All" && m.lifestage !== stage) return false;
    return true;
  }), [cat, stage]);

  return (
    <PageFrame>
      <PageHero eyebrow="Ministries"
                title="A place to belong," italic="in every season of life."
                lede="Ministries are how our family does life together — Sunday and beyond. Filter by category or season, then tap any card to learn more, or jump in this week." />

      {/* FILTERS */}
      <Section pad={20}>
        <div style={{display:"flex", flexDirection:"column", gap:18, paddingBottom:24,
                     borderBottom:"1px solid var(--line)"}}>
          <FilterRow label="Category" options={CATS} value={cat} onChange={setCat}/>
          <FilterRow label="Season" options={LIFESTAGES} value={stage} onChange={setStage}/>
          <div style={{fontSize:13, color:"var(--ink-mute)", fontFamily:"var(--body)"}}>
            Showing <strong style={{color:"var(--ink)"}}>{filtered.length}</strong>{" "}
            {filtered.length === 1 ? "ministry" : "ministries"}
            {(cat !== "All" || stage !== "All") && (
              <button onClick={()=>{setCat("All"); setStage("All")}}
                style={{marginLeft:12, padding:"4px 10px", borderRadius:999,
                        border:"1px solid var(--line)", background:"transparent",
                        fontFamily:"var(--body)", fontSize:12, color:"var(--ink-mute)",
                        cursor:"pointer"}}>
                Reset filters ×
              </button>
            )}
          </div>
        </div>
      </Section>

      {/* GRID */}
      <Section pad={40}>
        <div style={{display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:24}}>
          {filtered.map(m => (
            <MinistryCard key={m.id} m={m}
                          open={openId === m.id}
                          onToggle={()=>setOpenId(openId === m.id ? null : m.id)}
                          go={go}/>
          ))}
        </div>
        {filtered.length === 0 && (
          <div style={{padding:"80px 0", textAlign:"center", color:"var(--ink-mute)"}}>
            <p style={{fontFamily:"var(--display)", fontSize:24, margin:"0 0 12px"}}>
              No ministries match those filters yet.
            </p>
            <p style={{margin:"0 0 18px"}}>Try resetting, or get in touch — we'd love to talk about what you're looking for.</p>
            <Btn tone="ghost" onClick={()=>go("contact")}>Get in touch →</Btn>
          </div>
        )}
      </Section>

      {/* HOW TO START CTA */}
      <Section pad={120} bg="var(--bg-2)">
        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"center"}}>
          <div>
            <Eyebrow>Not sure where to start?</Eyebrow>
            <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                        fontSize:"clamp(34px,3.6vw,48px)", lineHeight:1.08, letterSpacing:"-.01em",
                        margin:"22px 0 22px"}}>
              Two steps for everyone, in this order:
            </h2>
            <p style={{fontSize:17, color:"var(--ink-mute)", lineHeight:1.65, margin:"0 0 32px"}}>
              We don't think faith was meant to be a solo project. Almost everyone
              who finds a home with us walks the same path.
            </p>
            <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
              <Btn tone="ink" onClick={()=>go("visit")}>Plan a visit →</Btn>
              <Btn tone="ghost" onClick={()=>go("contact")}>Talk to someone</Btn>
            </div>
          </div>
          <ol style={{listStyle:"none", padding:0, margin:0,
                      display:"flex", flexDirection:"column", gap:18}}>
            {[
              {n:"01", h:"Come on a Sunday", b:"Just turn up. We'll meet you at the door."},
              {n:"02", h:"Join a Community Group", b:"This is where the friendships grow. Eight to twelve people, weekly, in a home near you."},
            ].map(s => (
              <li key={s.n} style={{display:"grid", gridTemplateColumns:"80px 1fr", gap:24,
                                     padding:"28px 32px", background:"var(--bg)",
                                     borderRadius:12, alignItems:"center"}}>
                <div style={{fontFamily:"var(--display)", fontSize:48, fontWeight:400,
                             color:"var(--gold-deep)", letterSpacing:"-.02em", lineHeight:1}}>{s.n}</div>
                <div>
                  <h3 style={{fontFamily:"var(--display)", fontWeight:500, fontSize:24, margin:"0 0 4px"}}>{s.h}</h3>
                  <p style={{margin:0, color:"var(--ink-mute)", fontSize:15, lineHeight:1.6}}>{s.b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>
    </PageFrame>
  );
}

function FilterRow({ label, options, value, onChange }){
  return (
    <div style={{display:"flex", alignItems:"center", gap:18, flexWrap:"wrap"}}>
      <span style={{fontSize:11, letterSpacing:".22em", textTransform:"uppercase",
                    color:"var(--ink-mute)", fontWeight:600, minWidth:90}}>{label}</span>
      <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
        {options.map(o => {
          const on = o === value;
          return (
            <button key={o} onClick={()=>onChange(o)}
              style={{
                padding:"7px 14px", borderRadius:999,
                border: on ? "1px solid var(--ink)" : "1px solid var(--line)",
                background: on ? "var(--ink)" : "transparent",
                color: on ? "var(--bg)" : "var(--ink-2)",
                fontFamily:"var(--body)", fontSize:13, fontWeight:500, cursor:"pointer",
                transition:"all .15s ease",
              }}>{o}</button>
          );
        })}
      </div>
    </div>
  );
}

function MinistryCard({ m, open, onToggle, go }){
  return (
    <article style={{
      background:"var(--bg)",
      border:"1px solid var(--line-2)",
      borderRadius:12, overflow:"hidden",
      gridColumn: open ? "1 / -1" : "auto",
      transition:"grid-column .35s ease, box-shadow .25s ease, transform .25s ease",
      display:"flex", flexDirection: open ? "row" : "column",
    }}>
      <Placeholder
        label={m.img}
        variant={m.v}
        style={{
          aspectRatio: open ? undefined : "4/3",
          width: open ? "44%" : "100%",
          minHeight: open ? 380 : undefined,
          borderRadius:0,
          flexShrink:0,
        }}
      />
      <div style={{padding: open ? "44px 48px" : "24px 26px 26px",
                   display:"flex", flexDirection:"column",
                   justifyContent: open ? "center" : "flex-start",
                   width: open ? "56%" : "100%"}}>
        <div style={{fontSize:11, letterSpacing:".22em", textTransform:"uppercase",
                     color:"var(--gold-deep)", fontWeight:600, marginBottom:open?14:8}}>
          {m.cat} · {m.lifestage}
        </div>
        <h3 style={{fontFamily:"var(--display)", fontWeight:500,
                    fontSize: open ? 38 : 24, margin:"0 0 10px",
                    lineHeight:1.1, letterSpacing:"-.005em"}}>{m.h}</h3>
        <p style={{margin: open ? "0 0 22px" : 0,
                   color:"var(--ink-mute)", fontSize: open ? 17 : 14.5, lineHeight:1.6,
                   maxWidth: open ? 540 : "auto"}}>
          {open ? m.long : m.short}
        </p>
        {open && (
          <div style={{display:"flex", gap:24, marginBottom:24, flexWrap:"wrap"}}>
            <DetailPill label="When" value={m.when}/>
            <DetailPill label="Who" value={m.who}/>
          </div>
        )}
        <div style={{display:"flex", gap:10, marginTop: open ? 0 : 18, alignItems:"center"}}>
          <button onClick={onToggle}
            style={{
              padding:"8px 14px", borderRadius:999,
              border:"1px solid var(--line)", background:"transparent",
              fontFamily:"var(--body)", fontSize:13, fontWeight:500, color:"var(--ink-2)",
              cursor:"pointer", transition:"all .15s ease",
              display:"inline-flex", alignItems:"center", gap:8
            }}
            onMouseEnter={e=>{e.currentTarget.style.background="var(--bg-2)"}}
            onMouseLeave={e=>{e.currentTarget.style.background="transparent"}}>
            {open ? "Close ×" : "Learn more →"}
          </button>
          {open && <Btn sm tone="ink" onClick={()=>go("contact")}>Get connected →</Btn>}
        </div>
      </div>
    </article>
  );
}

function DetailPill({ label, value }){
  return (
    <div style={{padding:"10px 16px", background:"var(--bg-2)", borderRadius:10}}>
      <div style={{fontSize:10, letterSpacing:".22em", textTransform:"uppercase",
                   color:"var(--ink-mute)", fontWeight:600}}>{label}</div>
      <div style={{fontFamily:"var(--display)", fontSize:17, fontWeight:500, marginTop:2}}>{value}</div>
    </div>
  );
}

/* ──────────── CHILDREN & FAMILY ──────────── */

function FamilyPage(){
  const { go } = useRoute();
  return (
    <PageFrame>
      <Section pad={0} style={{paddingTop:80, paddingBottom:60, position:"relative", overflow:"hidden"}}>
        <Motif size={520} color="var(--terracotta)" opacity={.10} style={{top:-160, right:-160}}/>
        <Motif size={300} color="var(--olive)" opacity={.10} style={{bottom:-80, left:120}}/>
        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"center", position:"relative"}}>
          <div>
            <Eyebrow>Children & Family</Eyebrow>
            <h1 style={{fontFamily:"var(--display)", fontWeight:400,
                        fontSize:"clamp(48px,6vw,88px)", lineHeight:1.02, letterSpacing:"-.015em",
                        margin:"22px 0 28px"}}>
              Bring the kids.<br/>
              <span style={{fontStyle:"italic", color:"var(--gold-deep)"}}>We've thought of everything.</span>
            </h1>
            <p style={{fontSize:19, color:"var(--ink-mute)", lineHeight:1.65, maxWidth:520, margin:"0 0 32px"}}>
              Sundays should feel restful for parents and joyful for kids. We've
              put real thought into safety, age-appropriate teaching, and the
              small details that make a difference at 9:58 on a Sunday morning.
            </p>
            <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
              <Btn tone="ink" onClick={()=>go("visit")}>Plan your family's visit →</Btn>
              <Btn tone="ghost" onClick={()=>go("contact")}>Email family team</Btn>
            </div>
          </div>
          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:14}}>
            <Placeholder label="kids · craft table" variant="terracotta" style={{aspectRatio:"3/4", borderRadius:8}}/>
            <div style={{display:"flex",flexDirection:"column", gap:14, paddingTop:42}}>
              <Placeholder label="kids · circle time" variant="olive" style={{aspectRatio:"1/1", borderRadius:8}}/>
              <Placeholder label="dad + toddler · check-in" variant="gold" style={{aspectRatio:"1/1.1", borderRadius:8}}/>
            </div>
          </div>
        </div>
      </Section>

      {/* AGE STREAMS */}
      <Section pad={120}>
        <Eyebrow>Three age streams</Eyebrow>
        <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                    fontSize:"clamp(32px,3.4vw,48px)", lineHeight:1.08, margin:"22px 0 56px", maxWidth:680}}>
          Right-sized for every stage.
        </h2>

        <div style={{display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:24}}>
          {[
            {h:"Sprouts", age:"0–3 yrs", v:"olive",
             d:"Crèche-style care with gentle Bible story moments. Free of pressure, full of cuddles.",
             ratios:"1 leader to 4 children"},
            {h:"Adventurers", age:"4–7 yrs", v:"terracotta",
             d:"Story, song, craft, prayer. Big themes told simply — through play and imagination.",
             ratios:"1 leader to 6 children"},
            {h:"Compass", age:"8–11 yrs", v:"gold",
             d:"Bible engagement at depth. Asking real questions, getting real answers.",
             ratios:"1 leader to 8 children"},
          ].map(s => (
            <div key={s.h} style={{
              background:"var(--bg-2)", borderRadius:12, overflow:"hidden",
              display:"flex", flexDirection:"column"
            }}>
              <Placeholder label={`${s.h.toLowerCase()} · in session`} variant={s.v}
                           style={{aspectRatio:"4/3", borderRadius:0}}/>
              <div style={{padding:"28px 30px"}}>
                <div style={{fontSize:11, letterSpacing:".22em", textTransform:"uppercase",
                             color:"var(--gold-deep)", fontWeight:600, marginBottom:10}}>{s.age}</div>
                <h3 style={{fontFamily:"var(--display)", fontWeight:500, fontSize:30, margin:"0 0 10px"}}>{s.h}</h3>
                <p style={{margin:"0 0 18px", color:"var(--ink-mute)", fontSize:15, lineHeight:1.6}}>{s.d}</p>
                <div style={{fontSize:12, color:"var(--ink-mute)", padding:"10px 14px",
                             background:"var(--bg)", borderRadius:8, fontFamily:"var(--mono)"}}>{s.ratios}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* SAFEGUARDING */}
      <Section pad={120} bg="var(--ink)" style={{color:"#F7F3EB"}}>
        <div style={{display:"grid", gridTemplateColumns:"1fr 1.6fr", gap:80}}>
          <div>
            <Eyebrow color="var(--gold)">Safeguarding</Eyebrow>
            <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                        fontSize:"clamp(32px,3.4vw,48px)", lineHeight:1.05, margin:"22px 0 22px",
                        color:"#F7F3EB"}}>
              The single most <span style={{fontStyle:"italic", color:"var(--gold)"}}>non-negotiable</span> thing we do.
            </h2>
            <p style={{color:"rgba(247,243,235,.78)", fontSize:16, lineHeight:1.7, margin:0}}>
              Children's safety isn't a feature; it's the foundation. Our policies
              exceed CCPAS guidelines and are reviewed annually with our trustees.
            </p>
          </div>
          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:1, background:"rgba(247,243,235,.12)",
                       border:"1px solid rgba(247,243,235,.12)"}}>
            {[
              {h:"DBS-checked", b:"Every leader, every assistant. No exceptions."},
              {h:"Digital check-in", b:"Numbered tags, paged within 60s for any need."},
              {h:"Two-leader rule", b:"No child is ever alone with a single adult."},
              {h:"Annual training", b:"Safeguarding, first-aid, paediatric care."},
              {h:"Open-door policy", b:"Parents may join their child's stream at any time."},
              {h:"Designated lead", b:"Esther Adeyemi · safeguarding@libertyfamilychurch.org.uk"},
            ].map(c => (
              <div key={c.h} style={{padding:"24px 26px", background:"var(--ink)"}}>
                <h3 style={{fontFamily:"var(--display)", fontWeight:500, fontSize:20, margin:"0 0 6px",
                            color:"#F7F3EB"}}>{c.h}</h3>
                <p style={{margin:0, color:"rgba(247,243,235,.6)", fontSize:14, lineHeight:1.6}}>{c.b}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section pad={120}>
        <div style={{display:"grid", gridTemplateColumns:"1fr 1.4fr", gap:80}}>
          <div>
            <Eyebrow>Parent FAQ</Eyebrow>
            <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                        fontSize:"clamp(30px,3vw,42px)", lineHeight:1.1, margin:"22px 0 0"}}>
              Real questions, from real parents.
            </h2>
          </div>
          <div>
            {[
              ["What if my child cries during the service?",
               "We'll page you immediately. There's also a quiet 'family room' off the main auditorium — a glassed-in space with the service piped through, perfect for nursing or a calm-down."],
              ["Can my child stay with me in the service?",
               "Absolutely. Children of any age are warmly welcome in the main auditorium. We have a soft-play corner at the back."],
              ["What if my child has additional needs?",
               "Email Esther in advance — family@libertyfamilychurch.org.uk — and we'll arrange a one-to-one buddy and any sensory adjustments needed."],
              ["Do I have to register?",
               "First time, yes — a quick form at check-in. After that you have a digital pass that works across both services."],
              ["What about teenagers?",
               "11-year-olds can choose between Compass on Sundays and Liberty Youth on Fridays. From 12, most graduate to Friday-night Youth."],
            ].map(([q,a], i) => (
              <details key={i} style={{
                borderTop:"1px solid var(--line-2)",
                borderBottom: i===4 ? "1px solid var(--line-2)" : "none",
                padding:"22px 0", cursor:"pointer"
              }}>
                <summary style={{
                  display:"flex", justifyContent:"space-between", alignItems:"flex-start",
                  fontFamily:"var(--display)", fontSize:21, fontWeight:500, listStyle:"none",
                  cursor:"pointer", gap:24
                }}>
                  <span>{q}</span>
                  <span style={{fontFamily:"var(--body)", fontSize:24, color:"var(--gold-deep)",
                                 fontWeight:300, lineHeight:1, paddingTop:2}}>+</span>
                </summary>
                <p style={{margin:"14px 0 0", color:"var(--ink-mute)", fontSize:15.5, lineHeight:1.7,
                           maxWidth:640}}>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>
    </PageFrame>
  );
}

Object.assign(window, { MinistriesPage, FamilyPage });
