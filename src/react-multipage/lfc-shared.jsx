// lfc-shared.jsx — design tokens, nav, footer, shared primitives

const { useState, useEffect, useMemo, useRef, createContext, useContext } = React;

/* ──────────────────────────────────────────────────────────
   PALETTES, TYPE STACKS, TAGLINE OPTIONS
   ────────────────────────────────────────────────────────── */

const LFC_PALETTES = {
  warm: {
    label: "Warm Sanctuary",
    bg: "#F7F3EB", bg2: "#EFE7D6", ink: "#1F1F1F", ink2: "#3a352c", inkMute: "#6b6358",
    gold: "#C8A24D", goldDeep: "#A4823A", olive: "#78866B", terracotta: "#C97B63", beige: "#D8C6A3",
    line: "rgba(31,31,31,.12)", line2: "rgba(31,31,31,.06)",
  },
  goldBlack: {
    label: "Gold + Charcoal",
    bg: "#FAF7F0", bg2: "#F0EBDF", ink: "#0E0E0E", ink2: "#262626", inkMute: "#5a544a",
    gold: "#D4A84A", goldDeep: "#8E6E22", olive: "#5e6a52", terracotta: "#A85B43", beige: "#CFBF99",
    line: "rgba(14,14,14,.14)", line2: "rgba(14,14,14,.06)",
  },
  softOlive: {
    label: "Soft Ivory & Olive",
    bg: "#F4F1E8", bg2: "#E9E2CE", ink: "#2B2A22", ink2: "#403d33", inkMute: "#6f6a5c",
    gold: "#B7964A", goldDeep: "#8b6f31", olive: "#6E7C61", terracotta: "#B57A66", beige: "#D2C4A0",
    line: "rgba(43,42,34,.12)", line2: "rgba(43,42,34,.06)",
  },
};

const LFC_TYPE = {
  newsreader: { label: "Newsreader + Manrope", display: "'Newsreader', Georgia, serif", body: "'Manrope', system-ui, sans-serif" },
  cormorant:  { label: "Cormorant + Manrope",  display: "'Cormorant Garamond', Georgia, serif", body: "'Manrope', system-ui, sans-serif" },
  manrope:    { label: "All Manrope",           display: "'Manrope', system-ui, sans-serif",     body: "'Manrope', system-ui, sans-serif" },
};

const LFC_TAGLINES = [
  "Knowing God. Living Purpose.",
  "Faith for Everyday Life",
  "Building Strong Families in Christ",
  "Hope. Freedom. Purpose.",
];

const LFC_HEROES = {
  editorial: "Editorial split",
  centered:  "Centered with motif",
  fullbleed: "Full-bleed overlay",
};

/* ──────────────────────────────────────────────────────────
   THEME CONTEXT — applies palette + type to :root
   ────────────────────────────────────────────────────────── */

const LfcTheme = createContext(null);

function useLfcTheme(){ return useContext(LfcTheme); }

function applyTheme(palette, type){
  const p = LFC_PALETTES[palette] || LFC_PALETTES.warm;
  const t = LFC_TYPE[type] || LFC_TYPE.newsreader;
  const r = document.documentElement.style;
  r.setProperty('--bg', p.bg);
  r.setProperty('--bg-2', p.bg2);
  r.setProperty('--ink', p.ink);
  r.setProperty('--ink-2', p.ink2);
  r.setProperty('--ink-mute', p.inkMute);
  r.setProperty('--gold', p.gold);
  r.setProperty('--gold-deep', p.goldDeep);
  r.setProperty('--olive', p.olive);
  r.setProperty('--terracotta', p.terracotta);
  r.setProperty('--beige', p.beige);
  r.setProperty('--line', p.line);
  r.setProperty('--line-2', p.line2);
  r.setProperty('--display', t.display);
  r.setProperty('--body', t.body);
  document.body.style.fontFamily = t.body;
}

/* ──────────────────────────────────────────────────────────
   ROUTER (state-based)
   ────────────────────────────────────────────────────────── */

const LfcRouter = createContext(null);
function useRoute(){ return useContext(LfcRouter); }

const NAV = [
  { id: "home",       label: "Home" },
  { id: "about",      label: "About" },
  { id: "vision",     label: "Vision" },
  { id: "ministries", label: "Ministries" },
  { id: "family",     label: "Family" },
  { id: "sermons",    label: "Sermons" },
  { id: "events",     label: "Events" },
  { id: "visit",      label: "Plan a Visit" },
  { id: "give",       label: "Give" },
  { id: "contact",    label: "Contact" },
];

/* ──────────────────────────────────────────────────────────
   ATOMS
   ────────────────────────────────────────────────────────── */

function Wordmark({ size = 18, mono }){
  // simple typographic mark: gold "L" ligature + name
  const ink = mono ? "#F7F3EB" : "var(--ink)";
  return (
    <a onClick={(e)=>{ e.preventDefault(); useRoute()?.go && useRoute().go("home"); }}
       href="#home"
       style={{display:"inline-flex",alignItems:"center",gap:10,fontFamily:"var(--display)",
               color: ink, lineHeight:1, letterSpacing:".005em"}}>
      <span style={{
        display:"inline-grid",placeItems:"center",
        width: size*1.6, height: size*1.6, borderRadius:"50%",
        background:"var(--gold)", color:"#1F1F1F",
        fontFamily:"var(--display)", fontWeight:600, fontStyle:"italic",
        fontSize: size*.95, paddingBottom:2, paddingRight:1
      }}>L</span>
      <span style={{display:"flex",flexDirection:"column",gap:1}}>
        <span style={{fontSize:size, fontWeight:500, letterSpacing:".005em"}}>Liberty Family</span>
        <span style={{fontFamily:"var(--body)", fontSize: size*.55, letterSpacing:".22em",
                      textTransform:"uppercase", color: mono ? "rgba(247,243,235,.55)" : "var(--ink-mute)",
                      fontWeight:500}}>Church</span>
      </span>
    </a>
  );
}

function Btn({ tone="ink", children, onClick, href, sm }){
  const base = {
    display:"inline-flex",alignItems:"center",gap:8,
    padding: sm ? "8px 14px" : "12px 22px",
    borderRadius: 999,
    border:"1px solid transparent",
    fontFamily:"var(--body)",
    fontWeight: 500,
    fontSize: sm ? 13 : 14,
    letterSpacing:".01em",
    cursor:"pointer",
    transition:"transform .15s ease, background .2s ease, color .2s ease, border-color .2s ease",
    textDecoration:"none",
    whiteSpace:"nowrap",
  };
  const styles = {
    ink:    { background:"var(--ink)", color:"var(--bg)" },
    gold:   { background:"var(--gold)", color:"#1F1F1F" },
    ghost:  { background:"transparent", color:"var(--ink)", borderColor:"var(--line)" },
    ivory:  { background:"var(--bg)", color:"var(--ink)" },
    olive:  { background:"var(--olive)", color:"#F7F3EB" },
  }[tone] || {};
  const onMove = e => e.currentTarget.style.transform = "translateY(-1px)";
  const onLeave = e => e.currentTarget.style.transform = "none";
  const Tag = href ? "a" : "button";
  return (
    <Tag href={href} onClick={onClick} style={{...base, ...styles}}
         onMouseEnter={onMove} onMouseLeave={onLeave}>
      {children}
    </Tag>
  );
}

function Eyebrow({ children, color="var(--gold-deep)" }){
  return (
    <div style={{
      fontFamily:"var(--body)", fontSize:11, fontWeight:600,
      letterSpacing:".22em", textTransform:"uppercase", color, display:"inline-flex",
      alignItems:"center", gap:10
    }}>
      <span style={{width:18,height:1,background:"currentColor",opacity:.6}}></span>
      {children}
    </div>
  );
}

function Section({ children, pad=110, bg, style, ...rest }){
  return (
    <section style={{
      padding: `${pad}px 0`,
      background: bg || "transparent",
      ...style
    }} {...rest}>
      <div style={{maxWidth:1240, margin:"0 auto", padding:"0 56px"}}>
        {children}
      </div>
    </section>
  );
}

function Placeholder({ label="image", h="auto", aspect, variant, style, hint, children }){
  const variantClass = variant ? `lfc-stripes lfc-stripes-${variant}` : "lfc-stripes";
  return (
    <div className={variantClass} style={{
      borderRadius: 8,
      width:"100%",
      height: h,
      aspectRatio: aspect,
      ...style
    }}>
      <div style={{display:"flex",flexDirection:"column",gap:4, position:"relative", zIndex:1}}>
        <span style={{opacity:.65}}>// {label}</span>
        {hint && <span style={{opacity:.5, fontSize:10}}>{hint}</span>}
        {children}
      </div>
    </div>
  );
}

/* circular decorative motif */
function Motif({ size=320, color="var(--gold)", opacity=.18, style }){
  return (
    <div aria-hidden style={{
      position:"absolute", width:size, height:size, borderRadius:"50%",
      background:color, opacity, filter:"blur(0px)", pointerEvents:"none",
      ...style
    }}/>
  );
}

/* ──────────────────────────────────────────────────────────
   NAV
   ────────────────────────────────────────────────────────── */

function Nav({ transparent }){
  const { route, go } = useRoute();
  const [scrolled, setScrolled] = useState(false);
  const [openMobile, setOpenMobile] = useState(false);

  useEffect(()=>{
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, {passive:true});
    return () => window.removeEventListener("scroll", onScroll);
  },[]);

  const solid = scrolled || !transparent;
  const mainLinks = NAV.filter(n => !["visit","give","contact"].includes(n.id));

  return (
    <header style={{
      position:"sticky", top:0, zIndex:50,
      background: solid ? "rgba(247,243,235,.88)" : "transparent",
      backdropFilter: solid ? "blur(14px) saturate(140%)" : "none",
      WebkitBackdropFilter: solid ? "blur(14px) saturate(140%)" : "none",
      borderBottom: solid ? "1px solid var(--line-2)" : "1px solid transparent",
      transition:"background .25s ease, border-color .25s ease",
    }}>
      <div style={{maxWidth:1240, margin:"0 auto", padding:"14px 56px",
                   display:"flex", alignItems:"center", justifyContent:"space-between", gap:24}}>
        <a href="#home" onClick={(e)=>{e.preventDefault(); go("home");}}
           style={{display:"inline-flex",alignItems:"center",gap:10,
                   fontFamily:"var(--display)", color:"var(--ink)", lineHeight:1}}>
          <span style={{
            display:"inline-grid",placeItems:"center", width:32, height:32, borderRadius:"50%",
            background:"var(--gold)", color:"#1F1F1F", fontWeight:600, fontStyle:"italic",
            fontSize:18, paddingBottom:2
          }}>L</span>
          <span style={{display:"flex",flexDirection:"column",gap:1}}>
            <span style={{fontSize:17, fontWeight:500}}>Liberty Family</span>
            <span style={{fontFamily:"var(--body)", fontSize:9.5, letterSpacing:".24em",
                          textTransform:"uppercase", color:"var(--ink-mute)", fontWeight:500}}>Church</span>
          </span>
        </a>

        <nav className="lfc-mainnav" style={{display:"flex",gap:4,alignItems:"center"}}>
          {mainLinks.map(n => {
            const active = route === n.id;
            return (
              <a key={n.id} href={`#${n.id}`}
                 onClick={(e)=>{e.preventDefault(); go(n.id);}}
                 style={{
                   padding:"8px 12px", borderRadius:999,
                   fontFamily:"var(--body)", fontSize:13.5, fontWeight: active ? 600 : 500,
                   color: active ? "var(--ink)" : "var(--ink-mute)",
                   background: active ? "var(--bg-2)" : "transparent",
                   transition:"color .15s ease, background .15s ease",
                 }}>{n.label}</a>
            );
          })}
        </nav>

        <div style={{display:"flex",gap:10,alignItems:"center"}}>
          <a href="#give" onClick={(e)=>{e.preventDefault(); go("give");}}
             style={{fontFamily:"var(--body)", fontSize:13.5, fontWeight:500,
                     color:"var(--ink-mute)"}}>Give</a>
          <Btn tone="ink" sm onClick={()=>go("visit")}>Plan a visit →</Btn>
        </div>
      </div>

      <style>{`
        @media (max-width: 980px){
          .lfc-mainnav{display:none !important}
        }
      `}</style>
    </header>
  );
}

/* ──────────────────────────────────────────────────────────
   FOOTER
   ────────────────────────────────────────────────────────── */

function Footer(){
  const { go } = useRoute();
  const cols = [
    { h: "Visit", links: [["Plan a visit","visit"],["Service times","visit"],["Children & Family","family"],["Contact","contact"]] },
    { h: "Discover", links: [["About us","about"],["Vision & Mission","vision"],["Ministries","ministries"],["Sermons","sermons"]] },
    { h: "Engage", links: [["Events","events"],["Give","give"],["Prayer","contact"],["Newsletter","contact"]] },
  ];
  return (
    <footer style={{
      background:"var(--ink)", color:"#F7F3EB", marginTop:0,
      padding:"96px 56px 40px"
    }}>
      <div style={{maxWidth:1240, margin:"0 auto"}}>
        <div style={{display:"grid", gridTemplateColumns:"1.4fr repeat(3, 1fr)", gap:48, alignItems:"start"}}>
          <div>
            <div style={{display:"inline-flex",alignItems:"center",gap:10, color:"#F7F3EB", marginBottom:24}}>
              <span style={{display:"inline-grid",placeItems:"center", width:36, height:36, borderRadius:"50%",
                background:"var(--gold)", color:"#1F1F1F", fontFamily:"var(--display)", fontWeight:600, fontStyle:"italic",
                fontSize:20, paddingBottom:2}}>L</span>
              <span style={{display:"flex",flexDirection:"column",gap:2}}>
                <span style={{fontFamily:"var(--display)", fontSize:19, fontWeight:500}}>Liberty Family</span>
                <span style={{fontSize:10, letterSpacing:".24em", textTransform:"uppercase",
                              color:"rgba(247,243,235,.55)", fontWeight:500}}>Church</span>
              </span>
            </div>
            <p style={{fontFamily:"var(--display)", fontSize:22, lineHeight:1.4, margin:"0 0 18px",
                       color:"rgba(247,243,235,.92)", maxWidth:380, fontStyle:"italic"}}>
              "Knowing God and making Him known."
            </p>
            <p style={{color:"rgba(247,243,235,.6)", fontSize:13.5, lineHeight:1.7, maxWidth:340}}>
              A discipleship-driven, family-centred church helping people experience hope, freedom and purpose through practical Christian living.
            </p>
          </div>

          {cols.map(col => (
            <div key={col.h}>
              <div style={{fontSize:11, letterSpacing:".22em", textTransform:"uppercase",
                           color:"var(--gold)", fontWeight:600, marginBottom:18}}>{col.h}</div>
              <ul style={{listStyle:"none", padding:0, margin:0, display:"flex", flexDirection:"column", gap:10}}>
                {col.links.map(([label, id]) => (
                  <li key={label}>
                    <a href={`#${id}`} onClick={(e)=>{e.preventDefault(); go(id);}}
                       style={{color:"rgba(247,243,235,.78)", fontSize:14, fontFamily:"var(--body)"}}
                       onMouseEnter={e=>e.currentTarget.style.color="#fff"}
                       onMouseLeave={e=>e.currentTarget.style.color="rgba(247,243,235,.78)"}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{
          marginTop:80, paddingTop:28, borderTop:"1px solid rgba(247,243,235,.12)",
          display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16,
          color:"rgba(247,243,235,.5)", fontSize:12.5, fontFamily:"var(--body)"
        }}>
          <div>© 2026 Liberty Family Church · Charity No. 0000000</div>
          <div style={{display:"flex",gap:24}}>
            <span>Sundays · 10:00 & 18:00</span>
            <span>Wednesdays · 19:30</span>
            <span>14 Liberty Lane, London</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ──────────────────────────────────────────────────────────
   PAGE FRAME
   ────────────────────────────────────────────────────────── */

function PageFrame({ children, transparentNav, key }){
  return (
    <div className="lfc-page-enter" key={key}>
      <Nav transparent={transparentNav} />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

Object.assign(window, {
  LFC_PALETTES, LFC_TYPE, LFC_TAGLINES, LFC_HEROES, NAV,
  LfcTheme, useLfcTheme, applyTheme,
  LfcRouter, useRoute,
  Wordmark, Btn, Eyebrow, Section, Placeholder, Motif,
  Nav, Footer, PageFrame,
});
