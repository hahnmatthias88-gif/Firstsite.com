// Dreivital homepage — top sections: Header, Hero, Stats, Offerings, Why
const DS = window.DreivitalDesignSystem_1e15d1;
const { Button, Pill, IconBubble, SectionHeading, ServiceCard, StatCard } = DS;
const Icon = window.Icon;
const IMG = window.IMG;

const MAXW = 1200;
const Container = ({ children, style }) =>
<div style={{ maxWidth: MAXW, margin: "0 auto", padding: "0 var(--gutter)", ...style }}>{children}</div>;


// ───────────────────────── Header ─────────────────────────
function Header() {
  const [open, setOpen] = React.useState(false);
  const links = [
  { label: "Physiotherapie", href: "index.html#angebote" },
  { label: "Fitness & Training", href: "index.html#angebote" },
  { label: "Vitalangebot", href: "index.html#angebote" },
  { label: "Über uns", href: "ueber-uns.html" },
  { label: "Kontakt", href: "kontakt.html" }];

  return (
    <header style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 20, background: "#0B1F3A" }}>
      <Container style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 88 }}>
        <a href="index.html" style={{ display: "inline-flex", alignItems: "center" }}>
          <img src="../../assets/logo-navy-bg.png" alt="Dreivital Schweiz" style={{ height: 30 }} />
        </a>
        <nav style={{ display: "flex", alignItems: "center", gap: 30 }} className="dv-nav">
          {links.map((l) =>
          <a key={l.label} href={l.href} style={{ fontFamily: "var(--font-body)", fontSize: "0.92rem", fontWeight: 500, color: "rgba(255,255,255,0.82)", textDecoration: "none" }}>{l.label}</a>
          )}
        </nav>
        <a href="kontakt.html" className="dv-header-cta" style={{ textDecoration: "none" }}>
          <Button variant="white" size="sm" arrow>Termin vereinbaren</Button>
        </a>
        <button
          type="button"
          className="dv-burger"
          aria-label={open ? "Menü schliessen" : "Menü öffnen"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          style={{ display: "none", alignItems: "center", justifyContent: "center", width: 40, height: 40, background: "transparent", border: "1px solid rgba(255,255,255,0.28)", borderRadius: "var(--radius-md)", color: "#fff", cursor: "pointer", flex: "0 0 auto" }}
        >
          {open ? Icon.x({ size: 20 }) : Icon.menu({ size: 20 })}
        </button>
      </Container>
      {open &&
      <div className="dv-mobile-panel" style={{ background: "#0B1F3A", borderTop: "1px solid rgba(255,255,255,0.12)" }}>
          <Container style={{ display: "flex", flexDirection: "column", padding: "8px 0 24px", gap: 2 }}>
            {links.map((l) =>
          <a key={l.label} href={l.href} onClick={() => setOpen(false)} style={{ fontFamily: "var(--font-body)", fontSize: "1rem", fontWeight: 500, color: "rgba(255,255,255,0.88)", textDecoration: "none", padding: "14px 4px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>{l.label}</a>
          )}
            <a href="kontakt.html" style={{ textDecoration: "none", marginTop: 16 }}>
              <Button variant="white" size="md" arrow style={{ width: "100%", justifyContent: "center" }}>Termin vereinbaren</Button>
            </a>
          </Container>
        </div>
      }
    </header>);

}

// ───────────────────────── Hero ─────────────────────────
function Hero() {
  return (
    <section style={{ background: "#F4F1EC", color: "var(--text-strong)", paddingTop: 88, position: "relative", overflow: "hidden" }}>
      <Container style={{ paddingTop: 56, paddingBottom: 56 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 48, alignItems: "center" }} className="dv-hero-grid">
          <div>
            <Pill variant="sand" icon={Icon.leaf({ size: 15 })}>Dreivital CH · Heerbrugg</Pill>
            <h1 style={{ margin: "22px 0 0", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "var(--fs-h1)", lineHeight: 1.02, letterSpacing: "-0.025em" }}>
              Der Mensch im<br />Vordergrund — <em>schmerzfrei</em> leben
            </h1>
            <p style={{ margin: "24px 0 0", maxWidth: 480, fontFamily: "var(--font-body)", fontSize: "var(--fs-lead)", lineHeight: 1.66, color: "var(--text-body)" }}>
              Physiotherapie, Prävention und Wohlbefinden unter einem Dach. Wir gehen der Ursache auf den Grund — persönlich, ganzheitlich und empathisch.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 32 }}>
              <Button variant="primary" size="lg" arrow>Termin vereinbaren</Button>
              <Button variant="secondary" size="lg">Unsere Angebote</Button>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 36 }}>
              <div style={{ display: "inline-flex", color: "var(--brand-300)" }}>
                {[0, 1, 2, 3, 4].map((i) => <span key={i}>{Icon.star({ size: 18, style: { fill: "currentColor" } })}</span>)}
              </div>
              <span style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "var(--text-body)" }}>
                <strong style={{ color: "var(--text-strong)" }}>5.0</strong> · von Patient:innen empfohlen
              </span>
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{ borderRadius: "var(--radius-2xl)", overflow: "hidden", aspectRatio: "4/5", boxShadow: "var(--shadow-lg)" }}>
              <img src={IMG.hero} alt="Physiotherapie bei Dreivital" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
            <div style={{ position: "absolute", left: -24, bottom: 28, background: "#fff", color: "var(--text-strong)", borderRadius: "var(--radius-lg)", padding: "16px 20px", boxShadow: "var(--shadow-lg)", display: "flex", alignItems: "center", gap: 14, maxWidth: 230 }} className="dv-hero-badge">
              <IconBubble variant="tint" size={44}>{Icon.activity({ size: 20 })}</IconBubble>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "1rem" }}>Behandlung nach FOI</div>
                <div style={{ fontFamily: "var(--font-body)", fontSize: "0.78rem", color: "var(--text-muted)" }}>Funktionelle Orthonomie</div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>);

}

// ───────────────────────── Intro + Stats ─────────────────────────
function Approach() {
  return (
    <section style={{ background: "#fff", padding: "var(--section-y) 0", color: "rgb(52, 89, 105)" }}>
      <Container>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }} className="dv-2col">
          <SectionHeading eyebrow="Unser Ansatz" lead="Wir verfolgen gemeinsam dein individuelles Behandlungsziel. Bei uns kommt der Mensch immer vor der Diagnose — wir hören zu, bevor wir behandeln.">
            Eine Praxis, die dich <em>ganzheitlich</em> begleitet
          </SectionHeading>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <StatCard variant="tint" value="3" label="Kernbereiche" text="Therapie · Training · Vital." />
            <StatCard variant="white" value="100%" label="Persönlich" text="Mensch vor Diagnose." />
            <StatCard variant="white" value="FOI" label="Methodik" text="Funktionelle Orthonomie & Integration." />
            <StatCard variant="solid" value="Qualität" label="Zertifiziert" text="Geprüfte Trainingsqualität." />
          </div>
        </div>
      </Container>
    </section>);

}

// ───────────────────────── Three core areas ─────────────────────────
function Offerings() {
  const areas = [
  { icon: Icon.stethoscope, image: IMG.physio, eyebrow: "01 · Therapie", title: "Physiotherapie", text: "Massgeschneiderte Therapie direkt an der Schmerzursache — klassisch mit Verordnung, als Selbstzahler oder über die Zusatzversicherung." },
  { icon: Icon.dumbbell, image: IMG.training, eyebrow: "02 · Prävention", title: "Fitness & Training", text: "Gesunderhaltung von Herz-Kreislauf, Beweglichkeit und Gleichgewicht — inklusive Spezialgeräten wie SensoPro. Qualitop-zertifiziert." },
  { icon: Icon.waves, image: IMG.vital, eyebrow: "03 · Wohlbefinden", title: "Vitalangebot", text: "Entspannung, Regeneration und das Lösen körperlicher Verspannungen — geistige Auszeiten für deine innere Balance." }];

  return (
    <section style={{ background: "var(--bg-warm)", padding: "var(--section-y) 0" }}>
      <Container>
        <SectionHeading align="center" eyebrow="Drei Kernbereiche" lead="Von der akuten Beschwerde bis zur nachhaltigen Prävention — alles an einem Ort.">
          Was wir für dich <em>bieten</em>
        </SectionHeading>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginTop: 48 }} className="dv-3col">
          {areas.map((a) =>
          <ServiceCard key={a.title} image={a.image} icon={a.icon({ size: 20 })} eyebrow={a.eyebrow} title={a.title} text={a.text} cta="Mehr erfahren" />
          )}
        </div>
      </Container>
    </section>);

}

// ───────────────────────── Why (deep) ─────────────────────────
function Why() {
  const points = [
  { icon: Icon.users, title: "Persönlich", text: "Der Mensch wird wahrgenommen — nicht die Diagnose." },
  { icon: Icon.heart, title: "Ganzheitlich", text: "Wir betrachten Körper und Lebensalltag als Einheit." },
  { icon: Icon.target, title: "Ursachenorientiert", text: "Wir gehen dem Grund deiner Beschwerden nach." },
  { icon: Icon.shield, title: "Begleitend", text: "Vom ersten Befund bis zum eigenständigen Training." }];

  return (
    <section style={{ background: "var(--brand-950)", color: "#fff", padding: "var(--section-y) 0" }}>
      <Container>
        <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 56, alignItems: "center" }} className="dv-2col">
          <div style={{ borderRadius: "var(--radius-2xl)", overflow: "hidden", aspectRatio: "5/4" }}>
            <img src={IMG.why} alt="Ganzheitlicher Physiotherapieansatz" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
          <div>
            <SectionHeading tone="light" eyebrow="Warum Dreivital" lead="Bei einer ersten klaren Zielsetzung zu mehr Stärke und Stabilität im Alltag — mit einem Team, das zuhört.">
              Der Mensch kommt vor der <em>Diagnose!</em>
            </SectionHeading>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 36 }}>
              {points.map((p) =>
              <div key={p.title} style={{ display: "flex", gap: 14 }}>
                  <IconBubble variant="onDeep" size={46}>{p.icon({ size: 20 })}</IconBubble>
                  <div>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "1.05rem", color: "#fff" }}>{p.title}</div>
                    <div style={{ fontFamily: "var(--font-body)", fontSize: "0.88rem", lineHeight: 1.55, color: "var(--text-on-deep-dim)", marginTop: 4 }}>{p.text}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>);

}

Object.assign(window, { DVHeader: Header, DVHero: Hero, DVApproach: Approach, DVOfferings: Offerings, DVWhy: Why, DVContainer: Container });
