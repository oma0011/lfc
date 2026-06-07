// lfc-pages-content.jsx — Sermons archive + Events

const { useState: cUseState, useMemo: cUseMemo } = React;

const SERMONS = [
  { id:1, series:"The God Who Walks With Us", part:"03 / 06",
    title:"When You Walk Through The Fire", speaker:"Pastor Daniel Adeyemi",
    ref:"Isaiah 43", date:"5 May 2026", duration:"38 min", v:"ink", featured:true,
    blurb:"God's presence — not the absence of trouble — is the deepest promise of the Gospel."},
  { id:2, series:"The God Who Walks With Us", part:"02 / 06",
    title:"In The Wilderness, A Voice", speaker:"Pastor Esther Adeyemi",
    ref:"Hosea 2", date:"28 Apr 2026", duration:"35 min", v:"olive",
    blurb:"What the desert teaches the soul, that the city never could."},
  { id:3, series:"The God Who Walks With Us", part:"01 / 06",
    title:"Surely God Is In This Place", speaker:"Pastor Daniel Adeyemi",
    ref:"Genesis 28", date:"21 Apr 2026", duration:"41 min", v:"gold",
    blurb:"Jacob's stone, our ladder, and the God who keeps showing up."},
  { id:4, series:"Easter 2026",
    title:"He Is Not Here", speaker:"Pastor Daniel Adeyemi",
    ref:"Mark 16", date:"5 Apr 2026", duration:"36 min", v:"terracotta",
    blurb:"Resurrection Sunday — the news that changes every news."},
  { id:5, series:"Easter 2026",
    title:"It Is Finished", speaker:"James Okonkwo",
    ref:"John 19", date:"3 Apr 2026", duration:"32 min", v:"ink",
    blurb:"Good Friday meditation. The completed work."},
  { id:6, series:"Family Matters",
    title:"Honour Your Father And Mother", speaker:"Pastor Esther Adeyemi",
    ref:"Exodus 20", date:"24 Mar 2026", duration:"39 min", v:"olive",
    blurb:"What honour looks like when our parents are imperfect — or absent."},
  { id:7, series:"Family Matters",
    title:"The House That God Builds", speaker:"Pastor Daniel Adeyemi",
    ref:"Psalm 127", date:"17 Mar 2026", duration:"42 min", v:"gold",
    blurb:"Why we don't have to hold our families together by force of will."},
  { id:8, series:"Family Matters",
    title:"A Friend Loves At All Times", speaker:"Naomi Patel",
    ref:"Proverbs 17", date:"10 Mar 2026", duration:"34 min", v:"terracotta",
    blurb:"Friendship as the unsung discipleship."},
];

const SERIES = ["All", "The God Who Walks With Us", "Easter 2026", "Family Matters"];

function SermonsPage(){
  const { go } = useRoute();
  const [series, setSeries] = cUseState("All");
  const [playing, setPlaying] = cUseState(null);

  const filtered = cUseMemo(() => SERMONS.filter(s => series === "All" || s.series === series), [series]);
  const featured = SERMONS.find(s => s.featured);

  return (
    <PageFrame>
      <PageHero eyebrow="Sermons"
                title="Honest teaching."
                italic="Faith for the everyday."
                lede="Every sermon, ever. Searchable by series and speaker. New teaching posts each Monday morning, with full transcripts and family-discussion notes." />

      {/* FEATURED PLAYER */}
      <Section pad={20}>
        <div style={{display:"grid", gridTemplateColumns:"1.3fr 1fr", gap:48, alignItems:"center",
                     background:"var(--bg-2)", borderRadius:14, padding:36, position:"relative", overflow:"hidden"}}>
          <Motif size={400} color="var(--gold)" opacity={.10} style={{top:-200, right:-100}}/>
          <div style={{position:"relative"}}>
            <Placeholder label="featured · pastor preaching" variant="ink"
                         style={{aspectRatio:"16/10", borderRadius:10}}/>
            <button onClick={()=>setPlaying(playing===featured.id ? null : featured.id)}
              style={{
                position:"absolute", inset:0, margin:"auto", width:78, height:78, borderRadius:"50%",
                background:"var(--gold)", color:"#1F1F1F", border:"none", cursor:"pointer",
                display:"grid", placeItems:"center",
                boxShadow:"0 12px 30px -10px rgba(0,0,0,.4)"
              }}>
              {playing === featured.id ? (
                <div style={{display:"flex", gap:6}}>
                  <span style={{width:6, height:24, background:"#1F1F1F"}}/>
                  <span style={{width:6, height:24, background:"#1F1F1F"}}/>
                </div>
              ) : (
                <svg width="22" height="24" viewBox="0 0 22 24" fill="none">
                  <path d="M2 1.7v20.6c0 1.3 1.4 2.1 2.5 1.4l16-10.3c1-.7 1-2.2 0-2.8L4.5.3C3.4-.4 2 .4 2 1.7Z" fill="#1F1F1F"/>
                </svg>
              )}
            </button>
          </div>
          <div style={{position:"relative"}}>
            <Eyebrow>This week</Eyebrow>
            <div style={{display:"flex", gap:14, alignItems:"center", marginTop:16, marginBottom:10,
                         color:"var(--ink-mute)", fontSize:12.5, fontFamily:"var(--mono)",
                         letterSpacing:".04em"}}>
              <span>{featured.series.toUpperCase()}</span>
              <span style={{opacity:.5}}>·</span>
              <span>{featured.part}</span>
            </div>
            <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                        fontSize:"clamp(28px,2.8vw,40px)", lineHeight:1.1, letterSpacing:"-.005em",
                        margin:"0 0 14px"}}>
              {featured.title}
            </h2>
            <p style={{color:"var(--ink-mute)", fontSize:16, lineHeight:1.65, margin:"0 0 22px"}}>{featured.blurb}</p>
            <div style={{display:"flex", flexDirection:"column", gap:8, fontSize:14,
                         color:"var(--ink-2)", marginBottom:24}}>
              <div><strong style={{color:"var(--ink)"}}>Speaker:</strong> {featured.speaker}</div>
              <div><strong style={{color:"var(--ink)"}}>Passage:</strong> {featured.ref}</div>
              <div><strong style={{color:"var(--ink)"}}>{featured.date}</strong> · {featured.duration}</div>
            </div>
            {playing === featured.id && (
              <PlayerBar duration={featured.duration}/>
            )}
            <div style={{display:"flex", gap:10, flexWrap:"wrap", marginTop: playing===featured.id ? 18 : 0}}>
              <Btn sm tone="ghost">Transcript</Btn>
              <Btn sm tone="ghost">Discussion notes</Btn>
              <Btn sm tone="ghost">Share →</Btn>
            </div>
          </div>
        </div>
      </Section>

      {/* SERIES FILTER */}
      <Section pad={80}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-end",
                     marginBottom:32, gap:48, flexWrap:"wrap"}}>
          <div>
            <Eyebrow>Archive</Eyebrow>
            <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                        fontSize:"clamp(32px,3.4vw,48px)", lineHeight:1.05, letterSpacing:"-.01em",
                        margin:"22px 0 0"}}>
              Browse by series.
            </h2>
          </div>
          <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
            {SERIES.map(s => {
              const on = s === series;
              return (
                <button key={s} onClick={()=>setSeries(s)}
                  style={{
                    padding:"8px 14px", borderRadius:999,
                    border: on ? "1px solid var(--ink)" : "1px solid var(--line)",
                    background: on ? "var(--ink)" : "transparent",
                    color: on ? "var(--bg)" : "var(--ink-2)",
                    fontFamily:"var(--body)", fontSize:13, fontWeight:500, cursor:"pointer",
                  }}>{s}</button>
              );
            })}
          </div>
        </div>

        <div style={{display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:24}}>
          {filtered.map(s => (
            <article key={s.id} style={{
              background:"var(--bg)", border:"1px solid var(--line-2)", borderRadius:12, overflow:"hidden",
              transition:"transform .25s ease, box-shadow .25s ease",
              cursor:"pointer"
            }}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";
                                e.currentTarget.style.boxShadow="0 18px 40px -22px rgba(0,0,0,.25)"}}
              onMouseLeave={e=>{e.currentTarget.style.transform="none";
                                e.currentTarget.style.boxShadow="none"}}>
              <div style={{position:"relative"}}>
                <Placeholder label={`${s.title.toLowerCase()}`} variant={s.v}
                             style={{aspectRatio:"16/10", borderRadius:0}}/>
                <div style={{
                  position:"absolute", bottom:12, right:12, padding:"5px 10px",
                  background:"rgba(0,0,0,.65)", color:"#fff", borderRadius:6,
                  fontFamily:"var(--mono)", fontSize:11
                }}>{s.duration}</div>
                <button onClick={()=>setPlaying(s.id)}
                  style={{position:"absolute", left:14, bottom:14, width:42, height:42,
                          borderRadius:"50%", background:"var(--gold)", border:"none", cursor:"pointer",
                          display:"grid", placeItems:"center"}}>
                  <svg width="12" height="14" viewBox="0 0 12 14" fill="none">
                    <path d="M1 1v12l10-6L1 1Z" fill="#1F1F1F"/>
                  </svg>
                </button>
              </div>
              <div style={{padding:"22px 24px"}}>
                <div style={{fontFamily:"var(--mono)", fontSize:11, color:"var(--ink-mute)",
                             letterSpacing:".06em", marginBottom:8}}>
                  {s.series.toUpperCase()} {s.part ? `· ${s.part}` : ""}
                </div>
                <h3 style={{fontFamily:"var(--display)", fontWeight:500, fontSize:22,
                            margin:"0 0 8px", lineHeight:1.2}}>{s.title}</h3>
                <p style={{margin:"0 0 14px", color:"var(--ink-mute)", fontSize:13.5, lineHeight:1.5}}>{s.blurb}</p>
                <div style={{fontSize:12, color:"var(--ink-mute)", display:"flex", gap:10, alignItems:"center"}}>
                  <span>{s.speaker}</span>
                  <span style={{opacity:.5}}>·</span>
                  <span>{s.ref}</span>
                  <span style={{opacity:.5}}>·</span>
                  <span>{s.date}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* SUBSCRIBE */}
      <Section pad={120} bg="var(--bg-2)">
        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"center"}}>
          <div>
            <Eyebrow>Subscribe</Eyebrow>
            <h2 style={{fontFamily:"var(--display)", fontWeight:400,
                        fontSize:"clamp(30px,3.2vw,44px)", lineHeight:1.08, margin:"22px 0 18px"}}>
              Get the Monday sermon, in your pocket.
            </h2>
            <p style={{fontSize:16, color:"var(--ink-mute)", lineHeight:1.65, margin:"0 0 22px"}}>
              Available wherever you find your podcasts. Or subscribe to the
              email digest — Monday morning, with discussion notes.
            </p>
          </div>
          <div style={{display:"flex", flexDirection:"column", gap:10}}>
            {["Apple Podcasts", "Spotify", "YouTube", "RSS Feed", "Email digest"].map(p => (
              <button key={p} style={{
                padding:"16px 22px", borderRadius:10, background:"var(--bg)",
                border:"1px solid var(--line-2)", textAlign:"left", cursor:"pointer",
                display:"flex", justifyContent:"space-between", alignItems:"center",
                font:"inherit", color:"inherit",
                transition:"border-color .15s ease",
              }}
                onMouseEnter={e=>e.currentTarget.style.borderColor="var(--gold)"}
                onMouseLeave={e=>e.currentTarget.style.borderColor="var(--line-2)"}>
                <span style={{fontFamily:"var(--display)", fontSize:18, fontWeight:500}}>{p}</span>
                <span style={{color:"var(--ink-mute)", fontSize:14}}>→</span>
              </button>
            ))}
          </div>
        </div>
      </Section>
    </PageFrame>
  );
}

function PlayerBar({ duration }){
  const [pos, setPos] = cUseState(28);
  return (
    <div style={{padding:"16px 18px", background:"var(--bg)", borderRadius:10,
                 border:"1px solid var(--line-2)"}}>
      <div style={{height:4, background:"var(--line)", borderRadius:999, position:"relative",
                   marginBottom:10, cursor:"pointer"}}
           onClick={(e)=>{
             const r = e.currentTarget.getBoundingClientRect();
             setPos(Math.max(0, Math.min(100, ((e.clientX - r.left)/r.width)*100)));
           }}>
        <div style={{position:"absolute", left:0, top:0, height:"100%",
                     width:`${pos}%`, background:"var(--gold)", borderRadius:999}}/>
        <div style={{position:"absolute", left:`${pos}%`, top:"50%", transform:"translate(-50%,-50%)",
                     width:14, height:14, borderRadius:"50%", background:"var(--gold)",
                     border:"2px solid var(--bg)", boxShadow:"0 2px 6px rgba(0,0,0,.2)"}}/>
      </div>
      <div style={{display:"flex", justifyContent:"space-between",
                   fontFamily:"var(--mono)", fontSize:11, color:"var(--ink-mute)"}}>
        <span>{Math.floor(pos*0.38)}:{String(Math.floor((pos*0.38*60)%60)).padStart(2,"0")}</span>
        <span>{duration}</span>
      </div>
    </div>
  );
}

/* ──────────── EVENTS ──────────── */

const EVENTS = [
  {date:["MAY","12"], cat:"Family", h:"Family Picnic in Hyde Park", t:"Sat · 12:30 – 16:00", v:"olive",
   desc:"Bring a blanket. We'll bring the sandwiches, the rounders set, and absurdly large quantities of watermelon."},
  {date:["MAY","17"], cat:"Sunday", h:"Baptism Sunday — both services", t:"Sun · 10:00 & 18:00", v:"gold",
   desc:"Eight new stories of grace. Come celebrate with us — followed by tea, cake, and the loudest hugging in EC2."},
  {date:["MAY","23"], cat:"Youth", h:"Youth Friday — Pizza & Worship", t:"Fri · 19:00 – 21:30", v:"terracotta",
   desc:"Ages 11–18. New friends warmly welcome. Pizza is non-negotiable."},
  {date:["JUN","02"], cat:"Community", h:"Liberty Cares — Foodbank Drive", t:"Drop-off all week", v:undefined,
   desc:"Helping our neighbours through the cost-of-living squeeze. List of needed items at the Welcome Desk."},
  {date:["JUN","07"], cat:"Sunday", h:"Vision Sunday", t:"Sun · 10:00 & 18:00", v:"ink",
   desc:"What we're praying toward by 2031. Both services. Stay for lunch."},
  {date:["JUN","14"], cat:"Women", h:"Women of Liberty — Garden Brunch", t:"Sat · 10:00 – 12:30", v:"gold",
   desc:"At Naomi's. RSVP via the women's WhatsApp."},
  {date:["JUN","20"], cat:"Men", h:"Men of Liberty — Saturday Breakfast", t:"Sat · 08:30", v:"olive",
   desc:"Bacon. Sermon notes. Honest conversation."},
  {date:["JUL","04"], cat:"Worship", h:"Liberty Burning — First Friday", t:"Fri · 19:30 – 22:00", v:"terracotta",
   desc:"Extended worship and prayer. Quiet space available throughout."},
];

const EVENT_CATS = ["All", "Sunday", "Family", "Youth", "Women", "Men", "Community", "Worship"];

function EventsPage(){
  const { go } = useRoute();
  const [cat, setCat] = cUseState("All");
  const [view, setView] = cUseState("list"); // list | calendar
  const filtered = cUseMemo(() => EVENTS.filter(e => cat === "All" || e.cat === cat), [cat]);

  return (
    <PageFrame>
      <PageHero eyebrow="Events"
                title="What's happening" italic="at Liberty."
                lede="From Sunday baptisms to midweek prayer to summer picnics — the rhythm of our family life. Click any event to add to your calendar." />

      {/* CONTROLS */}
      <Section pad={20}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", gap:24,
                     flexWrap:"wrap", paddingBottom:24, borderBottom:"1px solid var(--line)"}}>
          <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
            {EVENT_CATS.map(c => {
              const on = c === cat;
              return (
                <button key={c} onClick={()=>setCat(c)}
                  style={{
                    padding:"7px 14px", borderRadius:999,
                    border: on ? "1px solid var(--ink)" : "1px solid var(--line)",
                    background: on ? "var(--ink)" : "transparent",
                    color: on ? "var(--bg)" : "var(--ink-2)",
                    fontFamily:"var(--body)", fontSize:13, fontWeight:500, cursor:"pointer",
                  }}>{c}</button>
              );
            })}
          </div>
          <div style={{display:"flex", gap:0, border:"1px solid var(--line)", borderRadius:999, padding:3}}>
            {[["list","List"],["calendar","Month"]].map(([v,l])=>(
              <button key={v} onClick={()=>setView(v)}
                style={{
                  padding:"6px 14px", borderRadius:999,
                  background: view===v ? "var(--ink)" : "transparent",
                  color: view===v ? "var(--bg)" : "var(--ink-mute)",
                  border:"none", fontFamily:"var(--body)", fontSize:13, fontWeight:500, cursor:"pointer",
                }}>{l}</button>
            ))}
          </div>
        </div>
      </Section>

      {/* CONTENT */}
      <Section pad={40}>
        {view === "list" ? (
          <div style={{display:"flex", flexDirection:"column", gap:14}}>
            {filtered.map((e, i) => (
              <article key={i} style={{
                display:"grid", gridTemplateColumns:"160px 1fr 280px", gap:32,
                background:"var(--bg)", border:"1px solid var(--line-2)", borderRadius:12,
                padding:"24px 28px", alignItems:"center"
              }}>
                <div style={{textAlign:"center", borderRight:"1px solid var(--line-2)", paddingRight:24}}>
                  <div style={{fontSize:11, letterSpacing:".22em", color:"var(--gold-deep)", fontWeight:600}}>{e.date[0]}</div>
                  <div style={{fontFamily:"var(--display)", fontSize:48, lineHeight:1, marginTop:4}}>{e.date[1]}</div>
                  <div style={{fontSize:12, color:"var(--ink-mute)", marginTop:6}}>{e.t.split("·")[0]}</div>
                </div>
                <div>
                  <div style={{fontSize:11, letterSpacing:".22em", textTransform:"uppercase",
                               color:"var(--ink-mute)", fontWeight:600, marginBottom:8}}>{e.cat}</div>
                  <h3 style={{fontFamily:"var(--display)", fontWeight:500, fontSize:26, margin:"0 0 6px"}}>{e.h}</h3>
                  <p style={{margin:0, color:"var(--ink-mute)", fontSize:14.5, lineHeight:1.6}}>{e.desc}</p>
                </div>
                <div style={{display:"flex", flexDirection:"column", gap:10, alignItems:"flex-end"}}>
                  <div style={{fontFamily:"var(--mono)", fontSize:12, color:"var(--ink-mute)"}}>{e.t}</div>
                  <div style={{display:"flex", gap:8}}>
                    <Btn sm tone="ghost">Add to calendar</Btn>
                    <Btn sm tone="ink">RSVP →</Btn>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <CalendarView events={filtered}/>
        )}
      </Section>
    </PageFrame>
  );
}

function CalendarView({ events }){
  // very simple May 2026 mock-up
  const days = Array.from({length:35}, (_,i) => i - 3); // May 1 starts day index 4
  const eventByDay = Object.fromEntries(events
    .filter(e=>e.date[0]==="MAY")
    .map(e=>[parseInt(e.date[1]), e]));
  return (
    <div style={{border:"1px solid var(--line)", borderRadius:14, overflow:"hidden", background:"var(--bg)"}}>
      <div style={{padding:"22px 28px", borderBottom:"1px solid var(--line-2)",
                   display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <h3 style={{fontFamily:"var(--display)", fontSize:24, fontWeight:500, margin:0}}>May 2026</h3>
        <div style={{display:"flex",gap:8}}>
          <Btn sm tone="ghost">← Apr</Btn>
          <Btn sm tone="ghost">Jun →</Btn>
        </div>
      </div>
      <div style={{display:"grid", gridTemplateColumns:"repeat(7, 1fr)",
                   borderBottom:"1px solid var(--line-2)", padding:"10px 0",
                   background:"var(--bg-2)"}}>
        {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d=>(
          <div key={d} style={{textAlign:"center", fontSize:11, letterSpacing:".18em",
                                color:"var(--ink-mute)", fontWeight:600}}>{d}</div>
        ))}
      </div>
      <div style={{display:"grid", gridTemplateColumns:"repeat(7, 1fr)"}}>
        {days.map(d => {
          const valid = d >= 1 && d <= 31;
          const ev = valid ? eventByDay[d] : null;
          return (
            <div key={d} style={{
              minHeight:120, padding:"10px 12px",
              borderRight:"1px solid var(--line-2)",
              borderBottom:"1px solid var(--line-2)",
              background: valid ? "var(--bg)" : "var(--bg-2)"
            }}>
              {valid && (
                <>
                  <div style={{fontSize:13, color: ev ? "var(--ink)" : "var(--ink-mute)",
                                fontWeight: ev ? 600 : 400, marginBottom:6}}>{d}</div>
                  {ev && (
                    <div style={{
                      padding:"6px 8px", borderRadius:6, fontSize:11.5, lineHeight:1.3,
                      background:"var(--gold)", color:"#1F1F1F", fontWeight:500,
                      cursor:"pointer"
                    }}>{ev.h}</div>
                  )}
                  {d === 6 || d === 13 || d === 20 || d === 27 ? (
                    <div style={{fontSize:10.5, color:"var(--ink-mute)", marginTop:4,
                                 fontFamily:"var(--mono)"}}>· Wed prayer</div>
                  ): null}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

Object.assign(window, { SermonsPage, EventsPage });
