// lfc-app.jsx — root + router + tweaks panel

const { useState: rUseState, useEffect: rUseEffect, useMemo: rUseMemo } = React;

const TWEAK_DEFAULTS = (() => {
  try {
    const node = document.getElementById("lfc-tweaks");
    if (node) return JSON.parse(node.textContent);
  } catch(e){}
  return { tagline: "Knowing God. Living Purpose.", palette:"warm", type:"newsreader", hero:"editorial" };
})();

function getInitialRoute(){
  const h = (window.location.hash || "").replace("#","");
  if (NAV.find(n => n.id === h)) return h;
  return "home";
}

function App(){
  const [route, setRoute] = rUseState(getInitialRoute());
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // apply theme any time palette/type changes
  rUseEffect(() => {
    applyTheme(t.palette, t.type);
  }, [t.palette, t.type]);

  // update hash when route changes
  rUseEffect(()=>{
    if (window.location.hash.replace("#","") !== route) {
      window.history.replaceState(null, "", `#${route}`);
    }
    window.scrollTo({top:0, behavior:"instant"});
  }, [route]);

  rUseEffect(()=>{
    const onHash = () => {
      const h = (window.location.hash || "").replace("#","");
      if (NAV.find(n => n.id === h)) setRoute(h);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  },[]);

  const router = rUseMemo(() => ({
    route,
    go: (id) => setRoute(id),
  }), [route]);

  let Page = HomePage;
  switch(route){
    case "home":       Page = HomePage; break;
    case "about":      Page = AboutPage; break;
    case "vision":     Page = VisionPage; break;
    case "ministries": Page = MinistriesPage; break;
    case "family":     Page = FamilyPage; break;
    case "sermons":    Page = SermonsPage; break;
    case "events":     Page = EventsPage; break;
    case "visit":      Page = VisitPage; break;
    case "give":       Page = GivePage; break;
    case "contact":    Page = ContactPage; break;
    default:           Page = HomePage;
  }

  return (
    <LfcRouter.Provider value={router}>
      <LfcTheme.Provider value={t}>
        <div key={route}>
          <Page tweaks={t} />
        </div>
        <TweaksPanel>
          <TweakSection label="Hero & copy" />
          <TweakSelect label="Tagline" value={t.tagline}
            options={LFC_TAGLINES}
            onChange={v => setTweak("tagline", v)} />
          <TweakRadio label="Hero layout" value={t.hero}
            options={[
              {label:"Editorial", value:"editorial"},
              {label:"Centered",  value:"centered"},
              {label:"Full-bleed",value:"fullbleed"},
            ]}
            onChange={v => setTweak("hero", v)} />

          <TweakSection label="Palette" />
          <TweakRadio label="Theme" value={t.palette}
            options={[
              {label:"Warm",   value:"warm"},
              {label:"Gold/Black", value:"goldBlack"},
              {label:"Soft",   value:"softOlive"},
            ]}
            onChange={v => setTweak("palette", v)} />

          <TweakSection label="Typography" />
          <TweakRadio label="Type pair" value={t.type}
            options={[
              {label:"Newsreader", value:"newsreader"},
              {label:"Cormorant",  value:"cormorant"},
              {label:"Manrope",    value:"manrope"},
            ]}
            onChange={v => setTweak("type", v)} />

          <TweakSection label="Navigate" />
          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:6}}>
            {NAV.map(n => (
              <button key={n.id} onClick={()=>router.go(n.id)}
                style={{
                  padding:"7px 10px", borderRadius:8, fontSize:11.5, cursor:"pointer",
                  border:"1px solid rgba(31,31,31,.12)",
                  background: route===n.id ? "rgba(31,31,31,.85)" : "transparent",
                  color: route===n.id ? "#F7F3EB" : "rgba(31,31,31,.78)",
                  fontFamily:"inherit", textAlign:"left",
                }}>{n.label}</button>
            ))}
          </div>
        </TweaksPanel>
      </LfcTheme.Provider>
    </LfcRouter.Provider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
