// lfc-pages-about.jsx — About, Vision & Mission, Contact

/* ──────────── PAGE HEADER (shared) ──────────── */
function PageHero({ eyebrow, title, italic, lede, accent="var(--gold)" }){
  return (
    <Section pad={0} style={{paddingTop:80, paddingBottom:80, position:"relative", overflow:"hidden"}}>
      <Motif size={420} color={accent} opacity={.10} style={{top:-120, right:-120}}/>
      <Motif size={220} color="var(--olive)" opacity={.08} style={{bottom:-40, left:60}}/>
      <div style={{maxWidth:920, position:"relative"}}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 style={{fontFamily:"var(--display)", fontWeight:400,
                    fontSize:"clamp(48px,6vw,92px)", lineHeight:1.02, letterSpacing:"-.015em",
                    margin:"22px 0 28px"}}>
          {title} {italic && <span style={{fontStyle:"italic", color:"var(--gold-deep)"}}>{italic}</span>}
        </h1>
        {lede && (
          <p style={{fontSize:20, lineHeight:1.6, color:"var(--ink-mute)", maxWidth:680, margin:0}}>{lede}</p>
        )}
      </div>
    </Section>
  );
}

/* ──────────── ABOUT ──────────── */

function AboutPage(){
  const { go } = useRoute();
  return (
    <PageFrame>
      <PageHero eyebrow="Our story" title="A church for"
                italic="ordinary, extraordinary lives."
                lede="Liberty Family Church started around a kitchen table in 2011 with twelve people, a kettle, and a stubborn conviction that the Gospel still works on a Tuesday afternoon. Today, we're a multi-generational family of around 600, gathering each Sunday across two services in central London." />

      {/* TWO-COL story */}
      <Section pad={40}>
        <div style={{display:"grid", gridTemplateColumns:"1.1fr 1fr", gap:80, alignItems:"start"}}>
          <Placeholder label="founding · early days, 2011" variant="terracotta"
                       style={{aspectRatio:"4/5", borderRadius:10}}/>
          <div style={{paddingTop:40}}>
            <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                        fontSize:"clamp(30px,3vw,44px)", lineHeight:1.1, letterSpacing:"-.005em",
                        margin:"0 0 22px"}}>
              From a kitchen table to a city-shaped community.
            </h2>
            <p style={{fontSize:17, lineHeight:1.7, color:"var(--ink-2)", margin:"0 0 18px"}}>
              We don't think of ourselves as a "service you attend" — we're a family
              of disciples learning to follow Jesus together, in the everyday.
            </p>
            <p style={{fontSize:17, lineHeight:1.7, color:"var(--ink-mute)", margin:0}}>
              Pentecostal in tradition, practical in expression. We hold tightly to
              the Bible, lightly to ourselves, and warmly to one another. Whether
              you arrive with deep faith or deep doubt, you'll find space to ask
              honest questions and people who'll wrestle them with you.
            </p>
          </div>
        </div>
      </Section>

      {/* TIMELINE */}
      <Section pad={120}>
        <Eyebrow>Twelve people, then.</Eyebrow>
        <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                    fontSize:"clamp(32px,3.4vw,48px)", lineHeight:1.08, letterSpacing:"-.01em",
                    margin:"22px 0 60px", maxWidth:680}}>
          Fifteen years of <span style={{fontStyle:"italic", color:"var(--gold-deep)"}}>quiet, faithful growth.</span>
        </h2>

        <div style={{display:"grid", gridTemplateColumns:"repeat(5, 1fr)", gap:0,
                     borderTop:"1px solid var(--line)"}}>
          {[
            {y:"2011", h:"Beginnings", b:"Twelve people. A kettle. A conviction."},
            {y:"2014", h:"First building", b:"We took a leap on Liberty Lane."},
            {y:"2018", h:"Family ministry", b:"Children's church doubles in a year."},
            {y:"2022", h:"Two services", b:"10:00 and 18:00 — same teaching, two rhythms."},
            {y:"2026", h:"Today", b:"Around 600 in our family. Still learning."},
          ].map((it, i) => (
            <div key={it.y} style={{
              padding:"36px 28px 28px 0", position:"relative",
              borderRight: i < 4 ? "1px solid var(--line-2)" : "none",
            }}>
              <div style={{
                position:"absolute", top:-7, left:0, width:14, height:14,
                background:"var(--gold)", borderRadius:"50%"
              }}/>
              <div style={{fontFamily:"var(--display)", fontSize:32, fontWeight:500,
                           letterSpacing:"-.005em", color:"var(--ink)"}}>{it.y}</div>
              <div style={{fontSize:11, letterSpacing:".22em", textTransform:"uppercase",
                           color:"var(--gold-deep)", fontWeight:600, margin:"6px 0 12px"}}>{it.h}</div>
              <p style={{margin:0, color:"var(--ink-mute)", fontSize:14, lineHeight:1.55}}>{it.b}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* WHAT WE BELIEVE */}
      <Section pad={120} bg="var(--bg-2)">
        <div style={{display:"grid", gridTemplateColumns:"1fr 1.5fr", gap:80}}>
          <div>
            <Eyebrow>What we believe</Eyebrow>
            <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                        fontSize:"clamp(30px,3vw,44px)", lineHeight:1.08, margin:"22px 0 24px"}}>
              The simple, unshakeable centre.
            </h2>
            <p style={{color:"var(--ink-mute)", fontSize:15.5, lineHeight:1.7, margin:0}}>
              Our doctrine in plain English. We're a Pentecostal church in the
              evangelical tradition; the Apostles' Creed is our family heirloom.
            </p>
          </div>
          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:1, background:"var(--line)",
                       border:"1px solid var(--line)"}}>
            {[
              {h:"One God", b:"Father, Son and Holy Spirit. Eternal, holy, deeply good."},
              {h:"Jesus", b:"Fully God, fully human. Crucified, risen, returning."},
              {h:"The Bible", b:"Inspired, trustworthy. Our final authority for life and faith."},
              {h:"The Spirit", b:"Living and active — empowering ordinary people to live changed lives."},
              {h:"The Church", b:"A family across nations, generations and traditions."},
              {h:"Salvation", b:"By grace through faith. A gift, not a wage."},
            ].map(c => (
              <div key={c.h} style={{padding:"26px 28px", background:"var(--bg)"}}>
                <h3 style={{fontFamily:"var(--display)", fontWeight:500, fontSize:22, margin:"0 0 8px"}}>{c.h}</h3>
                <p style={{margin:0, color:"var(--ink-mute)", fontSize:14, lineHeight:1.6}}>{c.b}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* LEADERSHIP */}
      <Section pad={120}>
        <Eyebrow>Leadership</Eyebrow>
        <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                    fontSize:"clamp(32px,3.4vw,48px)", lineHeight:1.08, margin:"22px 0 56px", maxWidth:680}}>
          The people who'll learn your name.
        </h2>

        <div style={{display:"grid", gridTemplateColumns:"repeat(4, 1fr)", gap:24}}>
          {[
            {n:"Pastor Daniel Adeyemi", r:"Senior Pastor", b:"Husband to Esther, dad to three. Loves Isaiah, slow coffee, and Arsenal — in that order."},
            {n:"Pastor Esther Adeyemi", r:"Pastor · Family Ministry", b:"Champions of children's & youth work. Trained counsellor."},
            {n:"James Okonkwo", r:"Elder · Discipleship", b:"Leads our community group network across the city."},
            {n:"Naomi Patel", r:"Elder · Worship", b:"Music, prayer, the long obedience of weekly gathering."},
          ].map(p => (
            <div key={p.n}>
              <Placeholder label={`portrait · ${p.n}`} variant="gold"
                           style={{aspectRatio:"4/5", borderRadius:8, marginBottom:18}}/>
              <h3 style={{fontFamily:"var(--display)", fontWeight:500, fontSize:21, margin:"0 0 4px"}}>{p.n}</h3>
              <div style={{fontSize:11, letterSpacing:".22em", textTransform:"uppercase",
                           color:"var(--gold-deep)", fontWeight:600, marginBottom:10}}>{p.r}</div>
              <p style={{margin:0, color:"var(--ink-mute)", fontSize:14, lineHeight:1.6}}>{p.b}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section pad={120}>
        <div style={{textAlign:"center", maxWidth:720, margin:"0 auto"}}>
          <Eyebrow>Come and see</Eyebrow>
          <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                      fontSize:"clamp(36px,4vw,60px)", lineHeight:1.05, letterSpacing:"-.01em",
                      margin:"22px 0 22px"}}>
            The best way to know us is to <span style={{fontStyle:"italic", color:"var(--gold-deep)"}}>be with us.</span>
          </h2>
          <p style={{fontSize:18, color:"var(--ink-mute)", lineHeight:1.65, margin:"0 0 32px"}}>
            Plan a visit, or come along this Sunday — no advance notice needed.
          </p>
          <div style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap"}}>
            <Btn tone="ink" onClick={()=>go("visit")}>Plan a visit →</Btn>
            <Btn tone="ghost" onClick={()=>go("contact")}>Get in touch</Btn>
          </div>
        </div>
      </Section>
    </PageFrame>
  );
}

/* ──────────── VISION & MISSION ──────────── */

function VisionPage(){
  const { go } = useRoute();
  return (
    <PageFrame>
      <PageHero eyebrow="Vision & Mission"
                title="Knowing God." italic="Making Him known."
                lede="Our vision in five words. Everything we do — every Sunday, every Tuesday, every conversation across a kitchen table — sits underneath this single sentence." />

      {/* MISSION CARDS */}
      <Section pad={20}>
        <div style={{display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:18}}>
          {[
            {n:"01", h:"Know God", c:"var(--gold)", b:"Worship, Word, prayer, sacrament. The deep work of becoming people whose first instinct is God."},
            {n:"02", h:"Grow Together", c:"var(--olive)", b:"Discipleship in real community — not consumed, but formed. Friendships that hold under pressure."},
            {n:"03", h:"Go Out", c:"var(--terracotta)", b:"Living the life of Christ outside Sunday — at work, in our streets, with our neighbours."},
          ].map(p => (
            <div key={p.n} style={{
              padding:"40px 36px", borderRadius:12, background:"var(--bg-2)",
              borderTop:`4px solid ${p.c}`,
              display:"flex", flexDirection:"column", gap:14
            }}>
              <div style={{fontFamily:"var(--display)", fontStyle:"italic",
                           fontSize:20, color:"var(--ink-mute)"}}>{p.n}</div>
              <h3 style={{fontFamily:"var(--display)", fontWeight:500,
                          fontSize:36, margin:0, lineHeight:1.05, letterSpacing:"-.01em"}}>{p.h}</h3>
              <p style={{margin:0, color:"var(--ink-mute)", fontSize:15, lineHeight:1.65}}>{p.b}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* MANIFESTO */}
      <Section pad={120}>
        <div style={{display:"grid", gridTemplateColumns:"1fr 1.6fr", gap:80}}>
          <div>
            <Eyebrow>The way we work</Eyebrow>
            <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                        fontSize:"clamp(34px,3.6vw,52px)", lineHeight:1.05, margin:"22px 0 0",
                        letterSpacing:"-.01em"}}>
              Our way of being a family.
            </h2>
          </div>
          <div style={{display:"flex", flexDirection:"column", gap:0}}>
            {[
              ["Family-first", "Generations together. Children are not an interruption to ministry — they are the ministry."],
              ["Practical", "We don't trade in religious abstraction. If it doesn't work on a Tuesday, it doesn't work."],
              ["Honest", "We tell the truth — about ourselves, about Scripture, about what we don't yet know."],
              ["Hopeful", "The Resurrection is not a metaphor. We expect God to act."],
              ["Local", "We are a London church for London. We love this city, and the people in it."],
              ["Generous", "Money, time, kitchens, lives. The Gospel makes us less tight-fisted, not more."],
            ].map(([h,b], i) => (
              <div key={h} style={{
                display:"grid", gridTemplateColumns:"180px 1fr", gap:32, padding:"26px 0",
                borderTop:"1px solid var(--line-2)", borderBottom: i===5 ? "1px solid var(--line-2)" : "none",
                alignItems:"baseline"
              }}>
                <h3 style={{fontFamily:"var(--display)", fontWeight:500, fontSize:24, margin:0}}>{h}</h3>
                <p style={{margin:0, color:"var(--ink-mute)", fontSize:16, lineHeight:1.65}}>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* SCRIPTURE BANNER */}
      <Section pad={120} bg="var(--ink)" style={{color:"#F7F3EB", position:"relative", overflow:"hidden"}}>
        <Motif size={500} color="var(--gold)" opacity={.10} style={{top:-180,left:-100}}/>
        <Motif size={300} color="var(--terracotta)" opacity={.18} style={{bottom:-100,right:80}}/>
        <div style={{maxWidth:880, margin:"0 auto", textAlign:"center", position:"relative"}}>
          <span style={{fontFamily:"var(--accent)", fontSize:60, color:"var(--gold)", lineHeight:1}}>"</span>
          <p style={{fontFamily:"var(--display)", fontWeight:400,
                     fontSize:"clamp(30px,3.6vw,52px)", lineHeight:1.2, letterSpacing:"-.005em",
                     margin:"0 0 28px", color:"#F7F3EB"}}>
            Therefore, go and make disciples of all nations… teaching them
            to obey everything I have commanded you. <span style={{fontStyle:"italic", color:"var(--gold)"}}>And surely
            I am with you always.</span>
          </p>
          <div style={{fontSize:13, letterSpacing:".22em", textTransform:"uppercase",
                       color:"rgba(247,243,235,.55)", fontWeight:600}}>Matthew 28 · 19–20</div>
        </div>
      </Section>

      {/* GOALS */}
      <Section pad={120}>
        <Eyebrow>The next five years</Eyebrow>
        <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                    fontSize:"clamp(32px,3.4vw,48px)", lineHeight:1.08, margin:"22px 0 56px", maxWidth:680}}>
          What we're praying toward, by 2031.
        </h2>
        <div style={{display:"grid", gridTemplateColumns:"repeat(4, 1fr)", gap:28}}>
          {[
            {n:"40", u:"community groups", b:"A group within walking distance of every member."},
            {n:"500", u:"children & youth", b:"Across Sundays, midweek and summer."},
            {n:"3", u:"church plants", b:"In London and beyond — sending, not hoarding."},
            {n:"1m", u:"meals shared", b:"Open tables, foodbank, hospitality."},
          ].map(g => (
            <div key={g.u} style={{borderTop:"1px solid var(--line)", paddingTop:24}}>
              <div style={{fontFamily:"var(--display)", fontSize:72, fontWeight:400,
                           letterSpacing:"-.02em", lineHeight:1, color:"var(--gold-deep)"}}>{g.n}</div>
              <div style={{fontSize:11, letterSpacing:".22em", textTransform:"uppercase",
                           color:"var(--ink-mute)", fontWeight:600, margin:"10px 0 14px"}}>{g.u}</div>
              <p style={{margin:0, color:"var(--ink-2)", fontSize:14, lineHeight:1.6}}>{g.b}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section pad={120} bg="var(--bg-2)">
        <div style={{textAlign:"center", maxWidth:720, margin:"0 auto"}}>
          <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                      fontSize:"clamp(36px,4vw,56px)", lineHeight:1.05, letterSpacing:"-.01em",
                      margin:"0 0 18px"}}>
            Pray with us. Build with us.
          </h2>
          <p style={{fontSize:18, color:"var(--ink-mute)", lineHeight:1.65, margin:"0 0 32px"}}>
            None of this happens without ordinary, faithful people. There's a
            place for you in the story.
          </p>
          <div style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap"}}>
            <Btn tone="ink" onClick={()=>go("ministries")}>Find your place →</Btn>
            <Btn tone="ghost" onClick={()=>go("give")}>Partner financially</Btn>
          </div>
        </div>
      </Section>
    </PageFrame>
  );
}

/* ──────────── CONTACT ──────────── */

function ContactPage(){
  const { go } = useRoute();
  const [sent, setSent] = hUseState(false);
  const [form, setForm] = hUseState({ name:"", email:"", topic:"general", msg:"" });
  const onSubmit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <PageFrame>
      <PageHero eyebrow="Contact"
                title="Say hello." italic="Or pass on a prayer."
                lede="A real person reads every message — usually within a working day. For urgent pastoral care, please ring the office or one of the pastoral team directly." />

      <Section pad={20}>
        <div style={{display:"grid", gridTemplateColumns:"1.2fr 1fr", gap:72, alignItems:"start"}}>
          {/* Form */}
          <div style={{background:"var(--bg-2)", borderRadius:14, padding:"40px 44px"}}>
            {!sent ? (
              <form onSubmit={onSubmit} style={{display:"flex", flexDirection:"column", gap:22}}>
                <h2 style={{fontFamily:"var(--display)", fontWeight:500, fontSize:30, margin:0}}>
                  Send us a note
                </h2>
                <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:18}}>
                  <Input label="Your name" value={form.name}
                         onChange={v=>setForm({...form, name:v})}/>
                  <Input label="Email" type="email" value={form.email}
                         onChange={v=>setForm({...form, email:v})}/>
                </div>
                <div>
                  <Lbl>What's it about?</Lbl>
                  <div style={{display:"flex", gap:8, flexWrap:"wrap", marginTop:10}}>
                    {[
                      ["general","General"],["prayer","Prayer request"],
                      ["pastoral","Pastoral"],["visit","Planning a visit"],
                      ["serve","Serving / volunteering"]
                    ].map(([v,l])=> (
                      <button type="button" key={v} onClick={()=>setForm({...form, topic:v})}
                        style={{padding:"8px 14px", borderRadius:999, fontFamily:"var(--body)",
                                fontSize:13, fontWeight:500, cursor:"pointer", border:"1px solid var(--line)",
                                background: form.topic===v ? "var(--ink)" : "transparent",
                                color: form.topic===v ? "var(--bg)" : "var(--ink-2)",
                                transition:"all .15s ease"}}>
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
                <Textarea label="Your message" value={form.msg}
                          onChange={v=>setForm({...form, msg:v})} rows={6}/>
                <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", gap:12}}>
                  <span style={{fontSize:12, color:"var(--ink-mute)"}}>
                    Prayer requests are kept fully confidential.
                  </span>
                  <Btn tone="ink">Send →</Btn>
                </div>
              </form>
            ) : (
              <div style={{padding:"40px 0", textAlign:"center"}}>
                <div style={{
                  width:64, height:64, borderRadius:"50%", background:"var(--gold)",
                  margin:"0 auto 22px", display:"grid", placeItems:"center"
                }}>
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path d="M5 14.5l5.5 5.5L23 7.5" stroke="#1F1F1F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h2 style={{fontFamily:"var(--display)", fontWeight:500, fontSize:32, margin:"0 0 12px"}}>
                  Thank you, {form.name || "friend"}.
                </h2>
                <p style={{fontSize:16, color:"var(--ink-mute)", lineHeight:1.6, margin:"0 0 24px", maxWidth:380, marginLeft:"auto", marginRight:"auto"}}>
                  We've received your message and someone from the team will be in
                  touch within one working day.
                </p>
                <Btn tone="ghost" onClick={()=>{setSent(false); setForm({name:"",email:"",topic:"general",msg:""})}}>
                  Send another
                </Btn>
              </div>
            )}
          </div>

          {/* Contact details */}
          <div style={{display:"flex", flexDirection:"column", gap:32}}>
            {[
              {h:"Office", a:["The Liberty Centre","14 Liberty Lane","London EC2A 4AB"], l:["+44 20 7946 0123","hello@libertyfamilychurch.org.uk"]},
              {h:"Pastoral care", a:["Confidential. Always."], l:["pastoral@libertyfamilychurch.org.uk","WhatsApp: +44 7700 900123"]},
              {h:"Children & Family", a:["For visits, safeguarding, or questions"], l:["family@libertyfamilychurch.org.uk"]},
            ].map(c => (
              <div key={c.h} style={{paddingBottom:32, borderBottom:"1px solid var(--line-2)"}}>
                <Eyebrow>{c.h}</Eyebrow>
                <div style={{marginTop:12}}>
                  {c.a.map(line => (
                    <div key={line} style={{fontFamily:"var(--display)", fontSize:20, fontWeight:500, lineHeight:1.4}}>{line}</div>
                  ))}
                </div>
                <div style={{marginTop:14, display:"flex", flexDirection:"column", gap:6}}>
                  {c.l.map(line => (
                    <a key={line} href="#" onClick={e=>e.preventDefault()}
                       style={{fontFamily:"var(--body)", fontSize:14.5, color:"var(--ink-2)",
                               textDecoration:"underline", textUnderlineOffset:4,
                               textDecorationColor:"var(--gold)"}}>{line}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* MAP / DIRECTIONS */}
      <Section pad={120}>
        <div style={{
          position:"relative", borderRadius:14, overflow:"hidden",
          aspectRatio:"21/8",
          background:`
            radial-gradient(800px 400px at 30% 60%, rgba(120,134,107,.18), transparent 70%),
            radial-gradient(600px 300px at 70% 40%, rgba(201,123,99,.18), transparent 70%),
            repeating-linear-gradient(0deg, rgba(31,31,31,.05) 0 1px, transparent 1px 50px),
            repeating-linear-gradient(90deg, rgba(31,31,31,.05) 0 1px, transparent 1px 50px),
            var(--bg-2)`
        }}>
          {/* fake roads */}
          <svg width="100%" height="100%" style={{position:"absolute",inset:0}} viewBox="0 0 1200 400" preserveAspectRatio="none">
            <path d="M-20 220 Q 300 160 600 220 T 1220 240" stroke="rgba(31,31,31,.18)" strokeWidth="6" fill="none"/>
            <path d="M180 -20 Q 220 200 200 420" stroke="rgba(31,31,31,.13)" strokeWidth="4" fill="none"/>
            <path d="M820 -20 Q 760 200 880 420" stroke="rgba(31,31,31,.13)" strokeWidth="4" fill="none"/>
            <circle cx="600" cy="220" r="14" fill="var(--gold)" stroke="#1F1F1F" strokeWidth="2"/>
            <circle cx="600" cy="220" r="36" fill="none" stroke="var(--gold)" strokeWidth="1" opacity=".5"/>
          </svg>
          <div style={{
            position:"absolute", left:"50%", top:"calc(50% + 60px)", transform:"translateX(-50%)",
            background:"var(--ink)", color:"var(--bg)", padding:"14px 20px", borderRadius:8,
            fontFamily:"var(--body)", fontSize:13.5, fontWeight:500, whiteSpace:"nowrap",
            boxShadow:"0 12px 30px -12px rgba(0,0,0,.35)"
          }}>
            14 Liberty Lane · 5 min walk from Liverpool St
          </div>
        </div>

        <div style={{display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:48, marginTop:48}}>
          {[
            {h:"By tube",  b:"Liverpool Street (5 min) · Moorgate (8 min). Lifts at both stations."},
            {h:"By car",   b:"Free on-site parking for first-time visitors. Mention it when you plan your visit."},
            {h:"By bus",   b:"Routes 8, 26, 35, 47, 78. Stop directly outside the building."},
          ].map(d => (
            <div key={d.h}>
              <h3 style={{fontFamily:"var(--display)", fontWeight:500, fontSize:22, margin:"0 0 8px"}}>{d.h}</h3>
              <p style={{margin:0, color:"var(--ink-mute)", fontSize:14.5, lineHeight:1.65}}>{d.b}</p>
            </div>
          ))}
        </div>
      </Section>
    </PageFrame>
  );
}

/* form atoms */
function Lbl({ children }){
  return (
    <label style={{fontFamily:"var(--body)", fontSize:11.5, fontWeight:600,
                   letterSpacing:".18em", textTransform:"uppercase",
                   color:"var(--ink-mute)"}}>{children}</label>
  );
}
function Input({ label, type="text", value, onChange, placeholder }){
  return (
    <div style={{display:"flex",flexDirection:"column",gap:8}}>
      <Lbl>{label}</Lbl>
      <input type={type} value={value} placeholder={placeholder}
             onChange={e=>onChange(e.target.value)}
             style={{
               padding:"12px 14px", borderRadius:8,
               border:"1px solid var(--line)", background:"var(--bg)",
               fontFamily:"var(--body)", fontSize:15, color:"var(--ink)",
               outline:"none", transition:"border-color .15s ease, box-shadow .15s ease"
             }}
             onFocus={e=>{e.target.style.borderColor="var(--gold)";
                          e.target.style.boxShadow="0 0 0 3px rgba(200,162,77,.18)"}}
             onBlur={e=>{e.target.style.borderColor="var(--line)";
                          e.target.style.boxShadow="none"}}/>
    </div>
  );
}
function Textarea({ label, value, onChange, rows=4, placeholder }){
  return (
    <div style={{display:"flex",flexDirection:"column",gap:8}}>
      <Lbl>{label}</Lbl>
      <textarea value={value} rows={rows} placeholder={placeholder}
        onChange={e=>onChange(e.target.value)}
        style={{
          padding:"12px 14px", borderRadius:8,
          border:"1px solid var(--line)", background:"var(--bg)",
          fontFamily:"var(--body)", fontSize:15, color:"var(--ink)",
          outline:"none", resize:"vertical",
          transition:"border-color .15s ease, box-shadow .15s ease"
        }}
        onFocus={e=>{e.target.style.borderColor="var(--gold)";
                     e.target.style.boxShadow="0 0 0 3px rgba(200,162,77,.18)"}}
        onBlur={e=>{e.target.style.borderColor="var(--line)";
                     e.target.style.boxShadow="none"}}/>
    </div>
  );
}

Object.assign(window, { AboutPage, VisionPage, ContactPage, PageHero, Lbl, Input, Textarea });
