const NS = window.DachflChenOSDesignSystem_9ae4b5;
const { Logo, Button, Eyebrow, StatCard, ComplianceNote, ScoreChip, StatusPill, Pill, TagChip, SegmentedControl } = NS;

/* ============================================================
   Shared layout primitives
   ============================================================ */
const MAXW = 1160;

function Container({ children, style }) {
  return (
    <div style={{ maxWidth: MAXW, margin: "0 auto", padding: "0 28px", ...style }}>
      {children}
    </div>
  );
}

function Section({ children, bg = "base", id, style }) {
  const bgMap = {
    base: "var(--base)",
    surface: "var(--surface)",
    sunken: "var(--surface-2)",
    navy: "var(--navy)",
  };
  return (
    <section id={id} style={{ background: bgMap[bg], padding: "104px 0", ...style }}>
      <Container>{children}</Container>
    </section>
  );
}

function SectionHead({ eyebrow, title, intro, dark = false, align = "left", maxTitle = 760, maxIntro = 620 }) {
  return (
    <div style={{ textAlign: align, marginBottom: 52 }}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 style={{
        fontFamily: "var(--font-display)", fontWeight: 500,
        fontSize: "clamp(28px, 3.4vw, 40px)", lineHeight: 1.12, letterSpacing: "-.015em",
        color: dark ? "var(--off)" : "var(--ink)",
        margin: "18px 0 0", maxWidth: maxTitle,
        marginLeft: align === "center" ? "auto" : 0, marginRight: align === "center" ? "auto" : 0,
        textWrap: "balance",
      }}>{title}</h2>
      {intro && (
        <p style={{
          fontSize: 16, lineHeight: 1.6, fontWeight: 300,
          color: dark ? "rgba(232,237,245,.72)" : "var(--ink-dim)",
          margin: "20px 0 0", maxWidth: maxIntro,
          marginLeft: align === "center" ? "auto" : 0, marginRight: align === "center" ? "auto" : 0,
        }}>{intro}</p>
      )}
    </div>
  );
}

function PlaceholderTag({ children, tone = "gold" }) {
  const c = tone === "gold" ? "var(--gold-d)" : "var(--blue)";
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      fontSize: 9.5, fontWeight: 600, letterSpacing: ".14em", textTransform: "uppercase",
      color: c, border: `1px dashed color-mix(in srgb, ${c} 50%, transparent)`,
      background: `color-mix(in srgb, ${c} 8%, transparent)`,
      borderRadius: 999, padding: "4px 10px", lineHeight: 1,
    }}>
      <span style={{ width: 5, height: 5, borderRadius: 999, background: c }} />
      {children}
    </span>
  );
}

/* ============================================================
   Top bar
   ============================================================ */
function TopBar() {
  return (
    <div style={{
      position: "sticky", top: 0, zIndex: 50,
      background: "color-mix(in srgb, var(--navy) 90%, transparent)",
      backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)",
      borderBottom: "1px solid rgba(121,188,217,.14)",
    }}>
      <Container style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 66 }}>
        <Logo tone="dark" size={14} />
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <nav style={{ display: "flex", gap: 26 }}>
            {[["Lösung", "#loesung"], ["Module", "#module"], ["Referenzen", "#referenzen"], ["Fragen", "#faq"]].map(([t, h]) => (
              <a key={t} href={h} style={{
                fontSize: 13, fontWeight: 400, color: "rgba(232,237,245,.72)", textDecoration: "none",
              }}>{t}</a>
            ))}
          </nav>
          <Button as="a" href="#demo" variant="gold" size="sm">Demo-Termin sichern</Button>
        </div>
      </Container>
    </div>
  );
}

/* ============================================================
   1 · HERO
   ============================================================ */
function Hero() {
  return (
    <section style={{
      position: "relative", overflow: "hidden",
      background: "linear-gradient(158deg, #16304f 0%, #10233d 48%, #0d1c33 100%)",
      padding: "96px 0 108px", borderBottom: "1px solid rgba(121,188,217,.14)",
    }}>
      {/* depth glows */}
      <div className="hero-glow" style={{ position: "absolute", top: "-24%", right: "-6%", width: 720, height: 620, borderRadius: "50%", background: "radial-gradient(circle, rgba(87,164,204,.34), transparent 62%)", filter: "blur(6px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-34%", left: "-10%", width: 640, height: 560, borderRadius: "50%", background: "radial-gradient(circle, rgba(200,168,75,.20), transparent 64%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(121,188,217,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(121,188,217,.05) 1px, transparent 1px)", backgroundSize: "34px 34px", animation: "gridDrift 9s linear infinite", pointerEvents: "none", maskImage: "radial-gradient(120% 100% at 50% 0%, #000 35%, transparent 78%)", WebkitMaskImage: "radial-gradient(120% 100% at 50% 0%, #000 35%, transparent 78%)" }} />

      <Container style={{ position: "relative", display: "grid", gridTemplateColumns: "1.05fr .95fr", gap: 60, alignItems: "center" }}>
        <div>
          <Eyebrow>Solar-Akquise für DACH</Eyebrow>
          <h1 style={{
            fontFamily: "var(--font-display)", fontWeight: 500,
            fontSize: "clamp(40px, 4.8vw, 60px)", lineHeight: 1.04, letterSpacing: "-.02em",
            color: "var(--off)", margin: "22px 0 0", textWrap: "balance",
          }}>
            Die Akquise-KI für <span style={{ color: "var(--gold)" }}>Solarteure.</span>
          </h1>
          <p style={{
            fontSize: 17, lineHeight: 1.6, fontWeight: 300, color: "rgba(232,237,245,.8)",
            margin: "24px 0 0", maxWidth: 500,
          }}>
            Die KI, die dir zeigt, welche Dächer in deiner Region sich lohnen — und wie du direkt an den
            Eigentümer herankommst. Ansprechbereit, exklusiv und ohne einen Cent Werbebudget.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center", margin: "34px 0 0" }}>
            <Button as="a" href="#demo" variant="gold" size="lg">Unverbindlichen Demo-Termin sichern</Button>
            <Button as="a" href="#module" variant="ghost" size="lg"
              style={{ background: "transparent", color: "var(--off)", borderColor: "rgba(232,237,245,.28)" }}>
              Module ansehen
            </Button>
          </div>
          <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 12, margin: "28px 0 0" }}>
            <div style={{ display: "flex", gap: 3 }}>{[0, 1, 2, 3, 4].map(i => <Star key={i} />)}</div>
            <span style={{ fontSize: 13.5, color: "rgba(232,237,245,.85)", fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>4,9 / 5</span>
          </div>
        </div>
        <HeroScanCard />
      </Container>
    </section>
  );
}

function Dot() {
  return <span style={{ width: 3, height: 3, borderRadius: 999, background: "var(--gold)", opacity: .8 }} />;
}

function Star() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--gold)" aria-hidden="true">
      <path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.6 5.9 21l1.4-6.8L2.2 9.6l6.9-.7z" />
    </svg>
  );
}

function genDots(seed, count) {
  let s = seed;
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const arr = [];
  for (let i = 0; i < count; i++) {
    const x = 5 + rnd() * 89;
    arr.push({ x, y: 7 + rnd() * 82, s: 13 + rnd() * 24, gold: rnd() > 0.85 });
  }
  return arr;
}

const HERO_SCENES = [
  {
    key: "gewerbe",
    img: "assets/scan-map-gewerbe.png",
    bgSize: "cover", bgPos: "center", overlay: "linear-gradient(rgba(87,164,204,.04), rgba(20,45,72,.04))",
    pinScore: 81.8, pinLabel: "Spitzen-Dach", pinKind: "Dach-Score",
    counter: "42 Dächer", counterLabel: "Treffer im Scan",
    status: "Umkreis-Scan läuft · 42 Dächer gefunden",
    eyebrow: "Solarpotential mit Eigentümerkontakt", value: "81 Mio €",
    metrics: [["Größtes Dach", "34.614 m²"], ["Ertrag / Jahr (geschätzt)", "6,1 Mio kWh"]],
    dots: genDots(11, 42),
  },
  {
    key: "agrar",
    img: "assets/scan-map-agrar.png",
    bgSize: "cover", bgPos: "center", overlay: "linear-gradient(rgba(96,150,66,.10), rgba(120,158,78,.08))",
    pinScore: 76.3, pinLabel: "Hof-Dach", pinKind: "Dach-Score",
    counter: "23 Höfe", counterLabel: "Treffer im Scan",
    status: "Raster-Scan läuft · 23 Höfe gefunden",
    eyebrow: "Agrar-Potenzial · Eigentümer = Betreiber", value: "54 Mio €",
    metrics: [["Größte Hallenfläche", "41.900 m²"], ["Ertrag / Jahr (geschätzt)", "7,4 Mio kWh"]],
    dots: genDots(29, 23),
  },
];

const T_SCAN = 5200, T_HOLD = 3800, T_EXIT = 1300;

function HeroScanCard() {
  const [idx, setIdx] = React.useState(0);
  const [entered, setEntered] = React.useState(false);
  const [scanning, setScanning] = React.useState(false);
  const [beamOn, setBeamOn] = React.useState(false);
  const [exiting, setExiting] = React.useState(false);
  const reduced = React.useRef(false);

  React.useEffect(() => {
    reduced.current = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  React.useEffect(() => {
    setEntered(false); setScanning(false); setBeamOn(false); setExiting(false);
    if (reduced.current) { setEntered(true); setScanning(true); return; }
    const raf = requestAnimationFrame(() => { setEntered(true); setScanning(true); setBeamOn(true); });
    const t1 = setTimeout(() => setBeamOn(false), T_SCAN);
    const t2 = setTimeout(() => setExiting(true), T_SCAN + T_HOLD);
    const t3 = setTimeout(() => setIdx(i => (i + 1) % HERO_SCENES.length), T_SCAN + T_HOLD + T_EXIT);
    return () => { cancelAnimationFrame(raf); clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [idx]);

  const sc = HERO_SCENES[idx];
  const groupTransform = exiting ? "translateX(-70px)" : entered ? "translateX(0)" : "translateX(46px)";
  const groupOpacity = exiting ? 0 : entered ? 1 : 0;
  const groupTransition = exiting ? "transform 1s ease, opacity 1s ease" : "transform 1.1s cubic-bezier(.4,0,.2,1), opacity 1.1s ease";

  return (
    <div style={{ position: "relative" }}>
      <div style={{ position: "relative", transform: groupTransform, opacity: groupOpacity, transition: groupTransition, willChange: "transform, opacity" }}>
        {/* floating score pin */}
        <div style={{
          position: "absolute", top: -20, right: -14, zIndex: 5,
          background: "var(--surface)", borderRadius: "var(--r-metric)", padding: "12px 15px",
          boxShadow: "var(--shadow)", border: "1px solid var(--line)",
          display: "flex", alignItems: "center", gap: 12,
          opacity: scanning ? 1 : 0, transform: scanning ? "translateY(0) scale(1)" : "translateY(8px) scale(.85)",
          transition: "opacity .9s ease, transform .9s cubic-bezier(.34,1.4,.5,1)", transitionDelay: reduced.current ? "0s" : "4.7s",
        }}>
          <ScoreChip score={sc.pinScore} />
          <div>
            <div style={{ fontSize: 8.5, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--ink-dim)", fontWeight: 600 }}>{sc.pinKind}</div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 15, color: "var(--ink)", lineHeight: 1.1 }}>{sc.pinLabel}</div>
          </div>
        </div>

        {/* floating hit counter */}
        <div style={{
          position: "absolute", left: -22, top: 152, zIndex: 5,
          background: "var(--surface)", borderRadius: "var(--r-metric)", padding: "11px 14px",
          boxShadow: "var(--shadow)", border: "1px solid var(--line)",
          opacity: scanning ? 1 : 0, transform: scanning ? "translateY(0)" : "translateY(8px)",
          transition: "opacity .9s ease, transform .9s ease", transitionDelay: reduced.current ? "0s" : "2.6s",
        }}>
          <div style={{ fontSize: 8.5, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--ink-dim)", fontWeight: 600 }}>{sc.counterLabel}</div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "var(--ink)", lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}>{sc.counter}</div>
        </div>

        <div style={{
          background: "var(--surface)", borderRadius: "var(--r-setcard)", border: "1px solid var(--line)",
          boxShadow: "var(--shadow)", overflow: "hidden",
        }}>
          {/* real software map with live scan */}
          <div style={{
            position: "relative", height: 262, overflow: "hidden",
            backgroundImage: `url('${sc.img}')`, backgroundSize: sc.bgSize, backgroundPosition: sc.bgPos,
          }}>
            <div style={{ position: "absolute", inset: 0, background: sc.overlay, pointerEvents: "none" }} />
            {/* sweeping scan beam — one pass */}
            {beamOn && (
              <div key={sc.key} style={{
                position: "absolute", top: 0, bottom: 0, left: "-12%", width: 54, zIndex: 3,
                background: "linear-gradient(90deg, rgba(87,164,204,0) 0%, rgba(87,164,204,.20) 55%, rgba(200,168,75,.42) 82%, rgba(255,255,255,.72) 100%)",
                borderRight: "2px solid rgba(200,168,75,.9)", boxShadow: "0 0 24px 4px rgba(87,164,204,.4)",
                animation: `heroScanOnce ${T_SCAN}ms linear forwards`,
              }} />
            )}
            {/* detected roofs — revealed as the beam passes, then stay */}
            {sc.dots.map((p, i) => (
              <span key={i} style={{
                position: "absolute", left: p.x + "%", top: p.y + "%",
                width: p.s, height: p.s, borderRadius: 999,
                background: p.gold ? "rgba(200,168,75,.62)" : "rgba(87,140,178,.55)",
                border: p.gold ? "2px solid #9a7f2e" : "2px solid rgba(20,45,72,.7)",
                boxShadow: p.gold ? "0 0 0 5px rgba(200,168,75,.18)" : "none",
                opacity: scanning ? 1 : 0, transform: scanning ? "scale(1)" : "scale(.4)",
                transition: "opacity .8s ease, transform .8s cubic-bezier(.34,1.4,.5,1)",
                transitionDelay: reduced.current ? "0s" : ((T_SCAN / 1000) + (p.x / 100) * 0.4).toFixed(2) + "s",
              }} />
            ))}
            {/* scan status chip */}
            <div style={{
              position: "absolute", left: 14, bottom: 12, zIndex: 4,
              display: "inline-flex", alignItems: "center", gap: 7,
              background: "color-mix(in srgb, var(--navy) 80%, transparent)", backdropFilter: "blur(8px)",
              border: "1px solid rgba(121,188,217,.28)", borderRadius: 999, padding: "6px 11px",
            }}>
              <span className="hero-glow" style={{ width: 6, height: 6, borderRadius: 999, background: "var(--gold)" }} />
              <span style={{ fontSize: 11, color: "var(--off)", fontWeight: 500, letterSpacing: ".02em" }}>{sc.status}</span>
            </div>
          </div>

          {/* card body: solar potential headline */}
          <div style={{ padding: "18px 20px 20px" }}>
            <div style={{ fontSize: 9.5, letterSpacing: ".13em", textTransform: "uppercase", color: "var(--blue)", fontWeight: 600, marginBottom: 8 }}>
              {sc.eyebrow}
            </div>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12 }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 34, color: "var(--ink)", lineHeight: 1, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
                {sc.value}<span style={{ color: "var(--gold-d)", fontSize: 20 }}>*</span>
              </div>
              <div style={{ fontSize: 12, color: "var(--ink-dim)", textAlign: "right", lineHeight: 1.35 }}>Geschätztes Projektvolumen<br />in deiner Region</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MapGrid() {
  return (
    <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: .5 }} aria-hidden="true">
      <defs>
        <pattern id="mg" width="34" height="34" patternUnits="userSpaceOnUse">
          <path d="M34 0H0V34" fill="none" stroke="rgba(121,188,217,.16)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#mg)" />
    </svg>
  );
}

/* ============================================================
   2 · SOCIAL PROOF
   ============================================================ */
function SocialProof() {
  return (
    <section id="referenzen" style={{ background: "var(--surface)", padding: "72px 0", borderBottom: "1px solid var(--line)" }}>
      <Container>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 24 }}>
          <Eyebrow>Referenzen · Stimmen aus dem Betrieb</Eyebrow>
          <PlaceholderTag>Platzhalter · echte O-Töne folgen</PlaceholderTag>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 }}>
          <TestimonialUnit metric1={["Dächer / Scan", "> 40"]} metric2={["Zeit / Region", "Minuten"]} n={1} />
          <TestimonialUnit metric1={["Fläche größtes Dach", "34.614 m²"]} metric2={["Score", "81,8"]} n={2} />
        </div>

        {/* logo strip removed */}
      </Container>
    </section>
  );
}

function TestimonialUnit({ metric1, metric2, n }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ position: "relative" }}>
        {/* video placeholder 16:9 */}
        <div style={{
          position: "relative", aspectRatio: "16 / 10", borderRadius: "var(--r-card)", overflow: "hidden",
          background: "radial-gradient(400px 240px at 40% 30%, rgba(87,164,204,.22), transparent 70%), var(--navy-1)",
          border: "1px solid var(--line)", boxShadow: "var(--shadow-sm)",
        }}>
          <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
            <div style={{
              width: 60, height: 60, borderRadius: 999, background: "color-mix(in srgb, var(--gold) 92%, transparent)",
              display: "grid", placeItems: "center", boxShadow: "0 10px 30px rgba(200,168,75,.35)",
            }}>
              <svg width="20" height="22" viewBox="0 0 20 22" fill="var(--navy)"><path d="M2 2v18l16-9z" /></svg>
            </div>
          </div>
          <div style={{ position: "absolute", left: 14, top: 12 }}>
            <PlaceholderTag>Kundenvideo {n}</PlaceholderTag>
          </div>
        </div>

        {/* 3D floating number box */}
        <div style={{
          position: "absolute", right: -14, bottom: -22, zIndex: 4,
          transform: "perspective(700px) rotateY(-14deg) rotateX(4deg)", transformStyle: "preserve-3d",
        }}>
          <div style={{
            display: "flex", gap: 2, borderRadius: 14, overflow: "hidden",
            boxShadow: "0 22px 44px rgba(11,22,40,.30), 0 2px 0 rgba(255,255,255,.4) inset",
            border: "1px solid var(--line)",
          }}>
            <NumBox label={metric1[0]} value={metric1[1]} tone="navy" />
            <NumBox label={metric2[0]} value={metric2[1]} tone="gold" />
          </div>
        </div>
      </div>

      {/* quote placeholder */}
      <div style={{
        background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--r-card)",
        boxShadow: "var(--shadow-sm)", padding: "20px 22px", marginTop: 8,
      }}>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 34, lineHeight: 0, color: "var(--gold)", height: 18 }}>“</div>
        <p style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 17, lineHeight: 1.45, color: "var(--ink)", margin: "6px 0 16px" }}>
          Hier steht das freigegebene Kundenzitat — ein konkreter Satz darüber, welches Dach oder welchen Auftrag der Betrieb über Dachflächen OS gefunden hat.
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 38, height: 38, borderRadius: 999, background: "var(--surface-2)", border: "1px dashed var(--line)", display: "grid", placeItems: "center", fontSize: 9, color: "var(--ink-dim)" }}>Foto</div>
          <div style={{ fontSize: 13, color: "var(--ink-dim)" }}>
            <b style={{ color: "var(--ink)", fontWeight: 600 }}>[Vorname]</b> · [Betrieb, Ort]
          </div>
        </div>
      </div>
    </div>
  );
}

function NumBox({ label, value, tone }) {
  const navy = tone === "navy";
  return (
    <div style={{
      background: navy ? "var(--navy)" : "var(--gold)",
      color: navy ? "var(--off)" : "var(--navy)",
      padding: "14px 18px", minWidth: 128,
    }}>
      <div style={{ fontSize: 8.5, letterSpacing: ".14em", textTransform: "uppercase", fontWeight: 600, opacity: navy ? .7 : .8 }}>{label}</div>
      <div style={{ fontFamily: "var(--font-display)", fontSize: 24, lineHeight: 1.05, fontVariantNumeric: "tabular-nums", marginTop: 4 }}>{value}</div>
    </div>
  );
}

function DemoVideoPlaceholder() {
  return (
    <div style={{
      position: "relative", aspectRatio: "16 / 9", borderRadius: "var(--r-card)", overflow: "hidden",
      background: "radial-gradient(500px 300px at 42% 32%, rgba(87,164,204,.24), transparent 70%), var(--navy-1)",
      border: "1px solid var(--line)", boxShadow: "var(--shadow)",
    }}>
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
        <div style={{
          width: 74, height: 74, borderRadius: 999, background: "color-mix(in srgb, var(--gold) 92%, transparent)",
          display: "grid", placeItems: "center", boxShadow: "0 12px 34px rgba(200,168,75,.4)",
        }}>
          <svg width="24" height="26" viewBox="0 0 20 22" fill="var(--navy)"><path d="M2 2v18l16-9z" /></svg>
        </div>
      </div>
      <div style={{ position: "absolute", left: 16, top: 14 }}><PlaceholderTag>Demo-Video · Platzhalter</PlaceholderTag></div>
      <div style={{
        position: "absolute", left: 16, bottom: 14, display: "inline-flex", alignItems: "center", gap: 7,
        background: "color-mix(in srgb, var(--navy) 78%, transparent)", backdropFilter: "blur(8px)",
        border: "1px solid rgba(121,188,217,.25)", borderRadius: 999, padding: "6px 12px",
      }}>
        <span className="hero-glow" style={{ width: 6, height: 6, borderRadius: 999, background: "var(--gold)" }} />
        <span style={{ fontSize: 11.5, color: "var(--off)", fontWeight: 500 }}>Scanner in Aktion · 90 Sekunden</span>
      </div>
    </div>
  );
}

function Loesung() {
  const points = [
    ["Bewertet jedes Dach", "Die KI berechnet Fläche und Solar-Potenzial und sortiert nach Dach-Score — du siehst sofort, wo es sich lohnt."],
    ["Zeigt den Weg zum Eigentümer", "Bei Gewerbedächern die ansässige Firma als warmen Zugang — statt kalt beim unerreichbaren Eigentümer."],
    ["Liefert die fertige Ansprache", "Zu jedem Treffer eine ansprechbereite Vorlage — bereit für deinen eigenen Versand."],
  ];
  return (
    <Section bg="surface" id="loesung">
      <SectionHead eyebrow="Die Lösung" title="Der Scanner klopft deine Region für dich ab."
        intro="Region eingeben, Scan starten — die KI bewertet jedes Dach und zeigt dir, wo der nächste Auftrag steckt." />
      <div style={{ display: "grid", gridTemplateColumns: "1.12fr .88fr", gap: 44, alignItems: "center" }}>
        <DemoVideoPlaceholder />
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {points.map(([h, b], i) => (
            <div key={i} style={{ display: "flex", gap: 14 }}>
              <div style={{ flex: "none", width: 30, height: 30, borderRadius: 999, background: "var(--surface-2)", border: "1px solid color-mix(in srgb, var(--gold) 45%, var(--line))", display: "grid", placeItems: "center", color: "var(--gold-d)", fontFamily: "var(--font-display)", fontSize: 14 }}>{i + 1}</div>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "var(--ink)", marginBottom: 4 }}>{h}</div>
                <div style={{ fontSize: 13.5, lineHeight: 1.55, color: "var(--ink-dim)" }}>{b}</div>
              </div>
            </div>
          ))}
          <div style={{ marginTop: 6 }}>
            <Button as="a" href="#" variant="gold" size="md">Unverbindlichen Demo-Termin sichern</Button>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ============================================================
   3 · PROBLEM
   ============================================================ */
function TrustBand() {
  return (
    <div style={{ background: "var(--surface)", borderBottom: "1px solid var(--line)", padding: "22px 0" }}>
      <Container style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px 32px" }}>
        <span style={{ fontSize: 11, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--ink-dim)", fontWeight: 600, flex: "none" }}>
          Genutzt von Solarteur-Betrieben in DACH
        </span>
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 14 }}>
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} style={{
              width: 118, height: 40, borderRadius: 9, border: "1px dashed var(--line)", background: "var(--surface-2)",
              display: "grid", placeItems: "center", fontSize: 10, letterSpacing: ".06em", color: "var(--ink-dim)", fontWeight: 500,
            }}>Logo {i}</div>
          ))}
          <PlaceholderTag tone="blue">nach Freigabe</PlaceholderTag>
        </div>
      </Container>
    </div>
  );
}

function NumBadge({ n, gold = false }) {
  return (
    <div style={{
      alignSelf: "flex-start", minWidth: 34, height: 26, padding: "0 12px", borderRadius: 999,
      display: "grid", placeItems: "center", fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 12.5,
      letterSpacing: ".04em", whiteSpace: "nowrap",
      background: gold ? "color-mix(in srgb, var(--gold) 18%, var(--surface))" : "var(--navy)",
      color: gold ? "var(--gold-d)" : "var(--off)",
      border: gold ? "1px solid color-mix(in srgb, var(--gold) 45%, var(--line))" : "1px solid var(--navy-2)",
    }}>{n}</div>
  );
}

/* --- problem card visuals (subtle, on-brand animations) --- */

// Card 1 — one buyer wired out to many providers/companies
function LeadVisual() {
  const angles = [-90, -30, 30, 90, 150, 210];
  const C = 100, R = 66;
  const pt = (a, r) => [C + r * Math.cos(a * Math.PI / 180), C + r * Math.sin(a * Math.PI / 180)];
  return (
    <svg viewBox="0 0 200 208" width="100%" style={{ display: "block" }} aria-hidden="true">
      <defs>
        <marker id="pbArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--ink-dim)" />
        </marker>
        <radialGradient id="pbCore" cx="35%" cy="30%">
          <stop offset="0" stopColor="var(--blue)" />
          <stop offset="1" stopColor="var(--navy)" />
        </radialGradient>
      </defs>
      {angles.map((a, i) => {
        const s = pt(a, 27), e = pt(a, 47), n = pt(a, R);
        const d = (i * 0.55).toFixed(2);
        return (
          <g key={i}>
            <line className="lead-arrow" style={{ animationDelay: d + "s" }} x1={s[0]} y1={s[1]} x2={e[0]} y2={e[1]} stroke="var(--ink-dim)" strokeWidth="1.6" markerEnd="url(#pbArr)" />
            <g className="lead-bubble" style={{ animationDelay: d + "s" }}>
              <circle cx={n[0]} cy={n[1]} r="17" fill="var(--surface-2)" stroke="var(--line)" />
              <g transform={`translate(${n[0]},${n[1]})`} stroke="var(--ink-dim)" strokeWidth="1.3" fill="none">
                <rect x="-7" y="-8" width="14" height="16" rx="1.5" />
                <line x1="-3" y1="-4" x2="-3" y2="-4.2" /><line x1="2" y1="-4" x2="2" y2="-4.2" />
                <path d="M-4 -4 h2 M1 -4 h2 M-4 0 h2 M1 0 h2 M-4 4 h2 M1 4 h2" strokeWidth="1.6" />
              </g>
            </g>
          </g>
        );
      })}
      <circle cx={C} cy={C} r="22" fill="url(#pbCore)" />
      <g transform={`translate(${C},${C})`} stroke="var(--off)" strokeWidth="1.8" fill="none">
        <circle cx="0" cy="-5" r="4.5" />
        <path d="M-8 9 a8 8 0 0 1 16 0" />
      </g>
    </svg>
  );
}

// Card 2 — banknote flies in from left, breaks apart, falls away
function BudgetVisual() {
  return (
    <div style={{ position: "relative", height: 100, overflow: "hidden" }}>
      <div className="burn-c" style={{ left: "50%", top: "42%" }}>
        <div className="burn-note burn-whole">€</div>
      </div>
      <div className="burn-c" style={{ left: "calc(50% - 15px)", top: "42%" }}>
        <div className="burn-piece burn-p1"><span className="burn-half">€</span></div>
      </div>
      <div className="burn-c" style={{ left: "calc(50% + 15px)", top: "42%" }}>
        <div className="burn-piece burn-p2"><span className="burn-half">€</span></div>
      </div>
    </div>
  );
}

// Card 3 — a tight funnel; leads slip past it and are lost
function PipelineVisual() {
  const bars = [92, 68, 48, 30, 16];
  return (
    <div style={{ position: "relative", minHeight: 96, padding: "2px 2px" }}>
      <div style={{ maxWidth: 150, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
        {bars.map((w, i) => (
          <div key={i} style={{
            width: w + "%", height: 9, borderRadius: 999,
            background: "linear-gradient(90deg, color-mix(in srgb, var(--navy) 32%, var(--surface-2)), color-mix(in srgb, var(--navy) 58%, var(--surface-2)))",
            border: "1px solid var(--line)", opacity: 0.6 + i * 0.08,
          }} />
        ))}
      </div>
      {/* leads slipping past the funnel on both sides */}
      <span className="pb-bypass" style={{ position: "absolute", left: "9%", top: 0, width: 9, height: 9, borderRadius: 999, background: "var(--blue)" }} />
      <span className="pb-bypass" style={{ position: "absolute", left: "88%", top: 0, width: 9, height: 9, borderRadius: 999, background: "var(--blue)", animationDelay: "0.8s" }} />
      <span className="pb-bypass" style={{ position: "absolute", left: "5%", top: 0, width: 9, height: 9, borderRadius: 999, background: "var(--blue)", animationDelay: "1.5s" }} />
    </div>
  );
}

function ProblemCard({ n, title, sub, visual, tall }) {
  return (
    <div className="pcard" style={{
      background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--r-setcard)",
      boxShadow: "var(--shadow-sm)", padding: "22px 22px 24px",
      display: "flex", flexDirection: "column", gap: 16,
      gridRow: tall ? "span 2" : "auto",
    }}>
      <NumBadge n={n} />
      <div style={{ flex: tall ? 1 : "none", display: "flex", flexDirection: "column", justifyContent: tall ? "center" : "flex-start" }}>
        {visual}
      </div>
      <div style={{ marginTop: "auto" }}>
        <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: tall ? 22 : 19, color: "var(--ink)", margin: "0 0 8px", lineHeight: 1.2 }}>{title}</h3>
        <p style={{ fontSize: 13.5, lineHeight: 1.55, color: "var(--ink-dim)", margin: 0 }}>{sub}</p>
      </div>
    </div>
  );
}

function Problem() {
  return (
    <Section bg="base" id="problem">
      <SectionHead eyebrow="Das Problem" title="Drei Wege, wie Solarteure heute Geld verbrennen."
        intro="Und was sie alle gemeinsam haben: keiner baut dir eine eigene, planbare Pipeline auf." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridAutoRows: "auto", gap: 18 }}>
        <ProblemCard n="1" tall title="Deine Leads werden an 6+ weiterverkauft"
          sub="Dieselbe Liste liegt bei jedem anderen Solarteur der Region — beim Anruf ist der Eigentümer längst genervt."
          visual={<LeadVisual />} />
        <ProblemCard n="2" title="Teure Agenturen & Werbebudget"
          sub="Monat für Monat Geld an mittelmäßige Marketingagenturen und hohe Ad-Budgets — ohne planbaren Rücklauf."
          visual={<BudgetVisual />} />
        <ProblemCard n="3" title="Leads konvertieren nicht"
          sub="Selbst wenn Anfragen reinkommen: ohne die richtigen Ziele und eine passende Ansprache wird kaum einer davon zum Kunden. Oben viel rein, unten fast nichts raus."
          visual={<PipelineVisual />} />
        <SolutionTeaser />
      </div>
    </Section>
  );
}

function SolutionTeaser() {
  return (
    <a href="#loesung" style={{
      gridColumn: "2 / span 2", textDecoration: "none",
      background: "radial-gradient(600px 300px at 82% 0%, rgba(200,168,75,.16), transparent 60%), linear-gradient(150deg, #16304f, #0f1e36)",
      border: "1px solid rgba(200,168,75,.35)", borderRadius: "var(--r-setcard)",
      boxShadow: "var(--shadow)", padding: "26px 28px", position: "relative", overflow: "hidden",
      display: "block", alignItems: "center",
    }}>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <NumBadge n="Die Lösung" gold />
        <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 26, color: "var(--off)", margin: "16px 0 8px", lineHeight: 1.15 }}>
          Die Solar-KI dreht das um.
        </h3>
        <p style={{ fontSize: 14, lineHeight: 1.55, color: "rgba(232,237,245,.78)", margin: "0 0 14px", maxWidth: 520 }}>
          Deine eigene, exklusive Dach-Pipeline — auf deinem Rechner, ohne Werbebudget, ohne fremde Lead-Anbieter.
        </p>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 600, color: "var(--gold)" }}>
          So funktioniert's <span aria-hidden="true">→</span>
        </span>
      </div>
    </a>
  );
}

/* ============================================================
   4 · MODULE
   ============================================================ */
function Module() {
  const mods = [
    {
      tag: "Gewerbe · B2B", title: "Gewerbedächer als Zielgruppe",
      points: ["Gewerbedächer ab 300 m² in deiner Region", "Firma automatisch recherchiert: Web, Telefon, Rechtsform", "Warmer Zugang statt Kaltakquise", "Verkaufsargument: geringere Stromkosten oder Pachteinnahmen fürs Dach"],
      gold: false,
    },
    {
      tag: "Wohngebiete · B2C", title: "Aufträge im eigenen Einzugsgebiet",
      points: ["Dächer nach Solar-Potenzial bewertet", "Fertige Postwurf-Vorlage + Routenplanung", "Keine Personendaten gespeichert"],
      gold: false,
    },
    {
      tag: "Landwirtschaft · Agrar", title: "Das lukrativste, kaum bearbeitete Segment",
      points: ["Höfe mit großen Dachflächen", "Eigentümer = Betreiber: direkte Ansprache", "Verkaufsargument: Stromkosten für den Hof senken oder Dachfläche verpachten", "Exklusiv nur im Kombi-Paket"],
      gold: true,
    },
  ];
  return (
    <Section bg="sunken" id="module">
      <SectionHead eyebrow="Die Lösung" title="Eine Software, drei Wege zu neuen Aufträgen."
        intro="Dieselbe Engine, drei Zielgruppen — du entscheidest, welchen Weg dein Vertrieb geht." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22 }}>
        {mods.map((m, i) => (
          <div key={i} style={{
            background: "var(--surface)", borderRadius: "var(--r-setcard)",
            border: m.gold ? "1px solid color-mix(in srgb, var(--gold) 55%, var(--line))" : "1px solid var(--line)",
            borderTop: m.gold ? "2px solid var(--gold)" : "1px solid var(--line)",
            boxShadow: "var(--shadow-sm)", padding: "28px 26px", display: "flex", flexDirection: "column",
          }}>
            <div style={{
              alignSelf: "flex-start", fontSize: 10, fontWeight: 600, letterSpacing: ".12em", textTransform: "uppercase",
              color: m.gold ? "var(--gold-d)" : "var(--blue)",
              background: m.gold ? "color-mix(in srgb, var(--gold) 14%, transparent)" : "color-mix(in srgb, var(--blue) 12%, transparent)",
              borderRadius: 999, padding: "5px 11px", marginBottom: 16,
            }}>{m.tag}</div>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 21, color: "var(--ink)", margin: "0 0 14px", lineHeight: 1.2 }}>{m.title}</h3>
            <ul style={{ listStyle: "none", margin: "0 0 22px", padding: 0, display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
              {m.points.map(p => (
                <li key={p} style={{ display: "flex", gap: 10, fontSize: 13.5, lineHeight: 1.45, color: "var(--ink-dim)" }}>
                  <span style={{ flex: "none", marginTop: 6, width: 5, height: 5, borderRadius: 999, background: m.gold ? "var(--gold)" : "var(--blue)" }} />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <Button as="a" href="#demo" variant={m.gold ? "gold" : "ghost"} size="sm" style={{ alignSelf: "flex-start" }}>Demo-Termin anfragen</Button>
          </div>
        ))}
      </div>
      <ComplianceNote icon="◲" style={{ marginTop: 26 }}>
        Alle drei Module laufen in derselben Software. Im Kombi-Paket zusammen — inklusive Landwirtschaft, das exklusiv nur dort enthalten ist.
      </ComplianceNote>
    </Section>
  );
}

/* ============================================================
   5 · SO FUNKTIONIERT'S
   ============================================================ */
function Ablauf() {
  const steps = [
    ["Region festlegen", "Du gibst deine Zielregion ein — ein Landkreis, eine Stadt, ein Umkreis."],
    ["Software durchsucht & bewertet", "Dachflächen OS findet Dächer, berechnet Fläche und Solar-Ertragspotenzial und filtert nach Mindestgröße."],
    ["Fertige Ansprache in der Hand", "Du bekommst eine sortierte Liste plus Vorlage — bereit für deinen eigenen Versand oder Außendienst."],
  ];
  return (
    <Section bg="base" id="ablauf">
      <SectionHead eyebrow="So funktioniert's" title="In drei Schritten von der Region zur fertigen Ansprache." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22, position: "relative" }}>
        {steps.map(([h, b], i) => (
          <div key={i} style={{ position: "relative" }}>
            <div style={{
              width: 46, height: 46, borderRadius: 999,
              background: i === 2 ? "var(--gold)" : "var(--navy)",
              color: i === 2 ? "var(--navy)" : "var(--off)",
              display: "grid", placeItems: "center", fontFamily: "var(--font-display)", fontSize: 20, marginBottom: 18,
            }}>{i + 1}</div>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 19, color: "var(--ink)", margin: "0 0 9px" }}>{h}</h3>
            <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--ink-dim)", margin: 0 }}>{b}</p>
          </div>
        ))}
      </div>
      <ComplianceNote icon="ℹ" style={{ marginTop: 34 }}>
        Die Software liefert dir Fläche, Ertragsschätzung, Adresse und eine ansprechbereite Vorlage.
        Ansprechpartner-Recherche auf Personenebene und Versand übernimmst du selbst — mit deinen eigenen Kanälen, deinen eigenen Regeln.
      </ComplianceNote>
    </Section>
  );
}

/* ============================================================
   6 · BEWEIS (Hamburg)
   ============================================================ */
function Beweis() {
  return (
    <section style={{ background: "var(--navy)", padding: "104px 0" }}>
      <Container>
        <SectionHead dark eyebrow="Der Beweis" title="Kein Konzept — geprüft an echten Dächern."
          intro="Wir haben Dachflächen OS an echten Adressen in Hamburg getestet, bevor eine einzige Zeile Marketing geschrieben wurde." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {[
            ["Dachfläche", "34.614 m²", "Gewerbedach im Großhandel"],
            ["Ertrag / Jahr (geschätzt)", "6,1 Mio kWh", "automatisch berechnet"],
            ["Dach-Score", "81,8 / 100", "Spitzen-Dach, nicht manuell gesucht"],
          ].map(([l, v, s], i) => (
            <div key={i} style={{
              background: "var(--navy-1)", border: "1px solid rgba(121,188,217,.16)",
              borderTop: "2px solid var(--gold)", borderRadius: "var(--r-card)", padding: "24px 24px",
            }}>
              <div style={{ fontSize: 9.5, letterSpacing: ".12em", textTransform: "uppercase", color: "rgba(232,237,245,.6)", fontWeight: 600, marginBottom: 12 }}>{l}</div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 40, color: i === 2 ? "var(--gold)" : "var(--off)", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{v}</div>
              <div style={{ fontSize: 12.5, color: "rgba(232,237,245,.6)", marginTop: 12 }}>{s}</div>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 13.5, lineHeight: 1.6, color: "rgba(232,237,245,.62)", margin: "28px 0 0", maxWidth: 720 }}>
          Die Demo-Region ist Hamburg / Norddeutschland — dieselbe Logik funktioniert in jeder Region in
          Deutschland, Österreich und der Schweiz, sobald du deine eigene Region einträgst.
        </p>
      </Container>
    </section>
  );
}

/* ============================================================
   7 · DSGVO USP
   ============================================================ */
function Dsgvo() {
  const pts = [
    ["Deine Daten bleiben bei dir", "Keine dritte Firma verwaltet oder verkauft sie weiter. Was gefunden wird, entsteht bei dir und bleibt bei dir."],
    ["Kein Abhängigkeits-Risiko", "Kein Cloud-Anbieter, der die Preise erhöht oder dir jederzeit den Zugang abschalten kann."],
    ["Einmal gekauft, dauerhaft nutzbar", "Kein Zwangs-Abo für die Kernfunktion. Du zahlst einmal und arbeitest weiter."],
  ];
  return (
    <Section bg="surface" id="dsgvo">
      <div style={{ display: "grid", gridTemplateColumns: ".95fr 1.05fr", gap: 60, alignItems: "start" }}>
        <div>
          <SectionHead eyebrow="Der DSGVO-Unterschied" title="Der Unterschied, den kein anderer Lead-Anbieter hat." />
          <p style={{ fontSize: 15, lineHeight: 1.68, color: "var(--ink-dim)", margin: 0, maxWidth: 460 }}>
            Die meisten Lead-Dienste verkaufen dir Adressen, die auch bei zehn anderen Solarteuren in deiner
            Region liegen — gesammelt und verwaltet von einer fremden Firma, die weiterhin Zugriff auf diese
            Daten hat. Dachflächen OS macht es anders: Die Software läuft auf deinem eigenen Rechner, mit
            deinen eigenen Zugängen. Die gefundenen Adressen entstehen bei dir und bleiben bei dir. Du bist
            derjenige, der über diese Daten entscheidet — nicht wir, nicht ein Cloud-Anbieter.
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {pts.map(([h, b], i) => (
            <div key={i} style={{
              display: "flex", gap: 16, background: "var(--surface-2)", border: "1px solid var(--line)",
              borderRadius: "var(--r-card)", padding: "20px 22px",
            }}>
              <div style={{
                flex: "none", width: 34, height: 34, borderRadius: 999, background: "var(--surface)",
                border: "1px solid color-mix(in srgb, var(--gold) 45%, var(--line))",
                display: "grid", placeItems: "center", color: "var(--gold-d)", fontSize: 15,
              }}>✓</div>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 17, color: "var(--ink)", marginBottom: 5 }}>{h}</div>
                <div style={{ fontSize: 13.5, lineHeight: 1.55, color: "var(--ink-dim)" }}>{b}</div>
              </div>
            </div>
          ))}
          <ComplianceNote icon="ℹ">
            Du nutzt deine eigenen Google-API-Keys — deshalb bist du datenschutzrechtlich Verantwortlicher, nicht der Software-Anbieter.
          </ComplianceNote>
        </div>
      </div>
    </Section>
  );
}

/* ============================================================
   8 · PREISE
   ============================================================ */
function Preise() {
  const [sel, setSel] = React.useState("kombi");
  const plans = [
    { id: "wohn", name: "Wohngebiete", price: "497 €", old: "747 €", contains: "B2C-Modul: Potenzial-Karte, Postwurf-Vorlage, Routenplanung", ideal: "Betriebe, die im eigenen Einzugsgebiet Aufträge finden wollen" },
    { id: "gewerbe", name: "Gewerbe", price: "597 €", old: "897 €", contains: "B2B-Modul: Gewerbedach-Suche, Firmenrecherche, Ansprache-Vorlage mit warmem Zugang", ideal: "Betriebe, die Gewerbedächer als Zielgruppe wollen" },
    { id: "kombi", name: "Kombi", price: "1.197 €", old: "1.497 €", contains: "Wohngebiete + Gewerbe + Landwirtschaft (nur hier enthalten)", ideal: "Betriebe, die alle drei Zielgruppen bedienen wollen", star: true },
  ];
  return (
    <Section bg="sunken" id="preise">
      <SectionHead eyebrow="Preise & Pakete" title="Einmalzahlung. Keine versteckten Kosten."
        intro="Du entscheidest, wie groß du startest. Alle Preise netto, zzgl. USt." align="center" maxTitle={640} />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, alignItems: "stretch" }}>
        {plans.map(p => {
          const active = sel === p.id;
          return (
            <div key={p.id} onClick={() => setSel(p.id)} style={{
              cursor: "pointer", background: "var(--surface)", borderRadius: "var(--r-setcard)",
              border: active ? "1.5px solid var(--gold)" : "1px solid var(--line)",
              boxShadow: active ? "var(--shadow)" : "var(--shadow-sm)",
              padding: "28px 26px", display: "flex", flexDirection: "column", position: "relative",
              transition: "border-color .15s, box-shadow .15s, transform .15s",
              transform: active ? "translateY(-4px)" : "none",
            }}>
              {p.star && (
                <div style={{
                  position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
                  background: "var(--gold)", color: "var(--navy)", fontSize: 10, fontWeight: 600,
                  letterSpacing: ".12em", textTransform: "uppercase", borderRadius: 999, padding: "5px 14px", whiteSpace: "nowrap",
                }}>★ Empfohlen</div>
              )}
              <div style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "var(--ink)", marginBottom: 14, marginTop: p.star ? 6 : 0 }}>{p.name}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 4 }}>
                <span style={{ fontFamily: "var(--font-display)", fontSize: 38, color: "var(--ink)", lineHeight: 1, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{p.price}</span>
                <span style={{ fontSize: 15, color: "var(--ink-dim)", textDecoration: "line-through" }}>{p.old}</span>
              </div>
              <div style={{ fontSize: 11.5, color: "var(--ink-dim)", marginBottom: 18 }}>einmalig · netto, zzgl. USt.</div>
              <div style={{ height: 1, background: "var(--line)", margin: "0 0 18px" }} />
              <div style={{ fontSize: 10, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--ink-dim)", fontWeight: 600, marginBottom: 8 }}>Enthält</div>
              <p style={{ fontSize: 13.5, lineHeight: 1.55, color: "var(--ink)", margin: "0 0 18px", flex: 1 }}>{p.contains}</p>
              <div style={{ fontSize: 10, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--ink-dim)", fontWeight: 600, marginBottom: 6 }}>Ideal für</div>
              <p style={{ fontSize: 12.5, lineHeight: 1.5, color: "var(--ink-dim)", margin: "0 0 20px" }}>{p.ideal}</p>
              <Button as="a" href="#" variant={p.star ? "gold" : "primary"} size="md" style={{ justifyContent: "center" }}
                onClick={(e) => e.stopPropagation()}>
                {p.name} wählen
              </Button>
            </div>
          );
        })}
      </div>

      <p style={{ fontSize: 12.5, color: "var(--ink-dim)", textAlign: "center", margin: "22px 0 0" }}>
        Der 15-Tage-Einstiegspreis gilt ab jetzt. Danach gelten die regulären Preise oben (durchgestrichen).
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 26 }}>
        <ComplianceNote icon="↑">
          Schon Wohngebiete oder Gewerbe gekauft und willst später auf Kombi aufstocken? Die Differenz zum Kombi-Preis reicht — kein Neukauf nötig.
        </ComplianceNote>
        <ComplianceNote icon="◲">
          Landwirtschaft ist ausschließlich im Kombi-Paket enthalten. Reine Agrar-Betriebe ohne Bedarf an Wohngebiete/Gewerbe: bitte ein Beratungsgespräch buchen.
        </ComplianceNote>
      </div>

      {/* Einrichten lassen box */}
      <div id="einrichten" style={{
        marginTop: 26, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--r-setcard)",
        boxShadow: "var(--shadow-sm)", padding: "28px 30px", display: "grid", gridTemplateColumns: "1fr auto",
        gap: 28, alignItems: "center",
      }}>
        <div>
          <Eyebrow>Alles einrichten lassen</Eyebrow>
          <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 22, color: "var(--ink)", margin: "14px 0 10px" }}>
            Für Betriebe ohne Zeit fürs Selbst-Einrichten
          </h3>
          <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--ink-dim)", margin: 0, maxWidth: 620 }}>
            Wir übernehmen die komplette Einrichtung auf deinem eigenen Zugang, inklusive laufender Pflege.
            Buche ein unverbindliches Gespräch, wir klären in 20 Minuten, ob das zu dir passt.
          </p>
        </div>
        <div style={{ textAlign: "right", flex: "none" }}>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 26, color: "var(--ink)", lineHeight: 1.15 }}>2.997 €</div>
          <div style={{ fontSize: 12.5, color: "var(--ink-dim)", marginBottom: 14 }}>Einrichtung + 99 €/Monat · netto</div>
          <Button as="a" href="#" variant="primary" size="md">Beratungsgespräch buchen</Button>
        </div>
      </div>
    </Section>
  );
}

/* ============================================================
   9 · FAQ
   ============================================================ */
function Faq() {
  const qs = [
    ["Ist das nicht einfach wieder eine Leadliste?", "Nein — und das ist der ganze Unterschied. Leadlisten kaufst du fertig, sie liegen bei zehn anderen Solarteuren in deiner Region gleichzeitig. Dachflächen OS findet die Dächer selbst, auf deinem Rechner, mit deinen Zugängen. Die Ergebnisse entstehen bei dir und gehören nur dir."],
    ["Muss ich programmieren können?", "Nein. Herunterladen, der Anleitung folgen, deine Zugänge eintragen — in der Regel unter 15 Minuten, ohne eine Zeile Code. Dass du deine eigenen Zugänge nutzt, ist übrigens genau der Grund, warum die gefundenen Daten dir gehören und nicht bei uns liegen."],
    ["Gibt es ein Abo?", "Bei Wohngebiete, Gewerbe und Kombi: nein. Einmal gekauft, dauerhaft nutzbar. Nur wenn du dich fürs komplette Einrichten-Lassen entscheidest, gibt es eine monatliche Position für die laufende Betreuung."],
    ["Lohnt sich das auch in meiner Region?", "Ja — nur die Art der Dächer ändert sich. Auf dem Land sind es vor allem Höfe und landwirtschaftliche Betriebe mit riesigen Scheunendächern, in Städten Lager- und Gewerbehallen, Wohnblocks und Betriebsgebäude. Ungenutzte Dachflächen gibt es praktisch überall in Deutschland — die meisten werden schlicht nie gezielt angesprochen. Genau die findet dir die Software, statt dass du rätst, wo sich der Aufwand lohnt."],
  ];
  const [open, setOpen] = React.useState(0);
  return (
    <Section bg="base" id="faq">
      <SectionHead eyebrow="Einwände & Fragen" title="Ehrliche Antworten, kein Marketing-Sprech." />
      <div style={{ maxWidth: 820 }}>
        {qs.map(([q, a], i) => {
          const isOpen = open === i;
          return (
            <div key={i} style={{
              borderBottom: "1px solid var(--line)",
              background: isOpen ? "var(--surface)" : "transparent",
              borderRadius: isOpen ? "var(--r-card)" : 0,
              border: isOpen ? "1px solid var(--line)" : "none",
              borderBottom: "1px solid var(--line)",
              marginBottom: isOpen ? 8 : 0, boxShadow: isOpen ? "var(--shadow-sm)" : "none",
              overflow: "hidden", transition: "background .15s",
            }}>
              <button onClick={() => setOpen(isOpen ? -1 : i)} style={{
                width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 18,
                background: "transparent", border: "none", cursor: "pointer", textAlign: "left",
                padding: isOpen ? "20px 22px" : "20px 4px", fontFamily: "var(--font-body)",
              }}>
                <span style={{ fontSize: 16, fontWeight: 500, color: "var(--ink)", lineHeight: 1.4 }}>{q}</span>
                <span style={{
                  flex: "none", width: 26, height: 26, borderRadius: 999, display: "grid", placeItems: "center",
                  background: isOpen ? "var(--gold)" : "var(--surface-2)", color: isOpen ? "var(--navy)" : "var(--ink-dim)",
                  fontSize: 16, transition: "transform .15s", transform: isOpen ? "rotate(45deg)" : "none",
                }}>+</span>
              </button>
              {isOpen && (
                <div style={{ padding: "0 22px 22px" }}>
                  <p style={{ fontSize: 14, lineHeight: 1.65, color: "var(--ink-dim)", margin: 0, maxWidth: 680 }}>{a}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}

/* ============================================================
   10 · GARANTIE (placeholder) + 11 · FINAL CTA
   ============================================================ */
function GarantieCta() {
  return (
    <>
      <section id="demo" style={{
        background: "radial-gradient(1000px 500px at 80% 0%, rgba(200,168,75,.14), transparent 60%), var(--navy)",
        padding: "104px 0",
      }}>
        <Container style={{ textAlign: "center" }}>
          <Eyebrow>Loslegen</Eyebrow>
          <h2 style={{
            fontFamily: "var(--font-display)", fontWeight: 500, fontSize: "clamp(28px, 3.6vw, 42px)",
            lineHeight: 1.12, letterSpacing: "-.015em", color: "var(--off)",
            margin: "18px auto 0", maxWidth: 780, textWrap: "balance",
          }}>
            Deine nächsten Aufträge liegen wahrscheinlich schon in deiner Region — du weißt es nur noch nicht.
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: "rgba(232,237,245,.72)", margin: "20px auto 0", maxWidth: 580 }}>
            Lass dir in einem kurzen Termin zeigen, wie Dachflächen OS in deiner konkreten Region aussieht
            — unverbindlich und auf deinen Vertrieb bezogen.
          </p>
          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 14, marginTop: 32 }}>
            <Button as="a" href="#" variant="gold" size="lg">Demo-Termin sichern</Button>
          </div>
        </Container>
      </section>
    </>
  );
}

/* ============================================================
   12 · FOOTER
   ============================================================ */
function Footer() {
  return (
    <footer style={{ background: "var(--navy-1)", padding: "56px 0 40px", borderTop: "1px solid rgba(121,188,217,.14)" }}>
      <Container>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gap: 40, alignItems: "start" }}>
          <div>
            <Logo tone="dark" size={14} />
            <p style={{ fontSize: 13.5, lineHeight: 1.6, color: "rgba(232,237,245,.6)", margin: "18px 0 0", maxWidth: 320 }}>
              Dachflächen OS — deine eigene Solar-Lead-Software, für DACH.
            </p>
          </div>
          <div>
            <div style={{ fontSize: 10, letterSpacing: ".16em", textTransform: "uppercase", color: "rgba(232,237,245,.5)", fontWeight: 600, marginBottom: 14 }}>Rechtliches</div>
            <FooterLinks links={["Impressum", "Datenschutzerklärung", "AGB"]} />
          </div>
          <div>
            <div style={{ fontSize: 10, letterSpacing: ".16em", textTransform: "uppercase", color: "rgba(232,237,245,.5)", fontWeight: 600, marginBottom: 14 }}>Kontakt</div>
            <div style={{ fontSize: 13.5, lineHeight: 1.7, color: "rgba(232,237,245,.62)" }}>
              <a href="#" style={{ color: "rgba(232,237,245,.62)", textDecoration: "none" }}>Beratungsgespräch buchen</a>
            </div>
          </div>
        </div>
        <p style={{ marginTop: 34, fontSize: 11.5, lineHeight: 1.55, color: "rgba(232,237,245,.4)", maxWidth: 760 }}>
          * Alle im Scanner gezeigten Kennzahlen (Anzahl Dächer, Projektvolumen, Score) sind Beispieldaten zur
          Veranschaulichung — die tatsächlichen Werte unterscheiden sich von Region zu Region.
        </p>
        <div style={{
          marginTop: 22, paddingTop: 22, borderTop: "1px solid rgba(121,188,217,.12)",
          display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12,
          fontSize: 12, color: "rgba(232,237,245,.45)",
        }}>
          <span>© {new Date().getFullYear()} Dachflächen OS. Alle Preise netto, zzgl. USt.</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }} />
        </div>
      </Container>
    </footer>
  );
}

function FooterLinks({ links }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
      {links.map(l => (
        <a key={l} href="#" style={{ fontSize: 13.5, color: "rgba(232,237,245,.62)", textDecoration: "none" }}>{l}</a>
      ))}
    </div>
  );
}

/* ============================================================
   App
   ============================================================ */
function App() {
  return (
    <div>
      <TopBar />
      <Hero />
      <Problem />
      <Loesung />
      <SocialProof />
      <Module />
      <Dsgvo />
      <Faq />
      <GarantieCta />
      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
