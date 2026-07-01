// Dreivital homepage — bottom sections: Process, Services, Testimonial, Contact, Footer
const DSb = window.DreivitalDesignSystem_1e15d1;
const { Button: BtnB, Pill: PillB, IconBubble: BubbleB, SectionHeading: HeadB, ServiceCard: CardB, ProcessStep, Testimonial } = DSb;
const IconB = window.Icon;
const IMGB = window.IMG;
const Cont = window.DVContainer;

// ───────────────────────── Process ─────────────────────────
function Process() {
  const steps = [
    { index: "01", title: "Erstgespräch & Befund", text: "Wir nehmen dich als Mensch wahr, hören zu und finden gemeinsam die Ursache deiner Beschwerden.", meta: [{label:"Dauer", value:"30–45 Min"},{label:"Ort", value:"Heerbrugg"},{label:"Mit", value:"Therapeut:in"}], image: IMGB.proc1 },
    { index: "02", title: "Individueller Therapieplan", text: "Auf dich abgestimmte Behandlung nach FOI — gezielt an der Ursache, nicht nur am Symptom.", meta: [{label:"Methode", value:"FOI"},{label:"Frequenz", value:"Nach Bedarf"},{label:"Abrechnung", value:"Verordnung / ZV"}], image: IMGB.proc2 },
    { index: "03", title: "Aktiv bleiben & Training", text: "Wir begleiten dich vom Befund bis zum eigenständigen, präventiven Training für nachhaltige Stabilität.", meta: [{label:"Bereich", value:"MTT / Fitness"},{label:"Geräte", value:"SensoPro"},{label:"Ziel", value:"Eigenständigkeit"}], image: IMGB.proc3 },
  ];
  return (
    <section style={{ background: "#fff", padding: "var(--section-y) 0" }}>
      <Cont>
        <SectionHeading align="center" eyebrow="Dein Weg bei uns" lead="Strukturiert, transparent und immer mit dir im Mittelpunkt.">
          Wir gehen der Ursache <em>auf den Grund</em>
        </SectionHeading>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 48 }}>
          {steps.map((s) => <ProcessStep key={s.index} {...s} />)}
        </div>
      </Cont>
    </section>
  );
}

// ───────────────────────── Services grid ─────────────────────────
function Services() {
  const items = [
    { image: IMGB.s1, eyebrow: "Physiotherapie", title: "Physiotherapie nach FOI", text: "Funktionelle Orthonomie & Integration — am Grund der Beschwerde." },
    { image: IMGB.s2, eyebrow: "Training", title: "Medizinische Trainingstherapie", text: "Begleiteter, gezielter Aufbau nach der Therapie." },
    { image: IMGB.s3, eyebrow: "Therapie", title: "Stosswellentherapie", text: "Wirksam bei chronischen Sehnen- und Muskelbeschwerden." },
    { image: IMGB.s4, eyebrow: "Kinder", title: "Kinderphysiotherapie", text: "Einfühlsame Begleitung der Kleinsten." },
    { image: IMGB.s5, eyebrow: "Reha", title: "Ambulante Lungenreha", text: "Atmung und Ausdauer gezielt stärken." },
    { image: IMGB.s6, eyebrow: "Therapie", title: "Triggerpunkttherapie", text: "Verspannungen lösen, Beweglichkeit zurückgewinnen." },
  ];
  return (
    <section style={{ background: "var(--bg-warm)", padding: "var(--section-y) 0" }}>
      <Cont>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 24, flexWrap: "wrap" }}>
          <HeadB eyebrow="Leistungen im Detail" lead="Ein breites Spektrum — abgestimmt auf deine Bedürfnisse.">
            Welche Lösungen wir <em>anbieten</em>
          </HeadB>
          <BtnB variant="secondary" arrow>Alle Leistungen</BtnB>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22, marginTop: 44 }} className="dv-3col">
          {items.map((it) => <CardB key={it.title} {...it} cta="Mehr erfahren" />)}
        </div>
      </Cont>
    </section>
  );
}

// ───────────────────────── Testimonial ─────────────────────────
function TestimonialBlock() {
  return (
    <section style={{ background: "var(--surface-sand)", padding: "var(--section-y) 0" }}>
      <Cont style={{ maxWidth: 880 }}>
        <div style={{ textAlign: "center", marginBottom: 8 }}>
          <BubbleB variant="white" size={54} style={{ margin: "0 auto" }}>{IconB.leaf({ size: 24 })}</BubbleB>
        </div>
        <div style={{ textAlign: "center" }}>
          <Testimonial
            quote="Da wird man als Patient wahrgenommen, im Gespräch auf den Menschen eingegangen und mit viel Kompetenz und Fachwissen behandelt. Sehr sympathisch und absolut empfehlenswert."
            author="Heidi B." role="Patientin · Google Rezension" initials="HB" rating={5} />
        </div>
      </Cont>
    </section>
  );
}

// ───────────────────────── Contact ─────────────────────────
function Contact() {
  const rows = [
    { icon: IconB.phone, label: "Telefon", value: "+41 71 726 77 99" },
    { icon: IconB.mail, label: "E-Mail", value: "info@dreivital.ch" },
    { icon: IconB.mapPin, label: "Adresse", value: "TPT Zentrum Locher GmbH · Heerbrugg" },
  ];
  return (
    <section style={{ background: "var(--brand-950)", color: "#fff", padding: "var(--section-y) 0" }}>
      <Cont style={{ maxWidth: 640 }}>
        <HeadB align="center" tone="light" eyebrow="Kontakt" lead="Vereinbare deinen Termin ganz einfach — wir melden uns persönlich bei dir zurück.">
          Was dürfen wir für dich <em>tun?</em>
        </HeadB>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 32 }}>
          {rows.map((r) => (
            <div key={r.label} style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <BubbleB variant="onDeep" size={46}>{r.icon({ size: 20 })}</BubbleB>
              <div>
                <div style={{ fontFamily: "var(--font-body)", fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-on-deep-dim)" }}>{r.label}</div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "1.02rem", color: "#fff", marginTop: 2 }}>{r.value}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 28, paddingTop: 24, borderTop: "1px solid var(--border-on-deep)", display: "flex", alignItems: "center", gap: 12 }}>
          {IconB.clock({ size: 18, style: { color: "var(--brand-300)" } })}
          <span style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "var(--text-on-deep-dim)" }}>Mo–Do 08:00–18:30 · Fr 08:00–16:30</span>
        </div>
        <div style={{ marginTop: 32 }}>
          <a href="kontakt.html" style={{ textDecoration: "none" }}>
            <BtnB variant="white" size="lg" arrow>Termin anfragen</BtnB>
          </a>
        </div>
      </Cont>
    </section>
  );
}

// ───────────────────────── Footer ─────────────────────────
function Footer() {
  const cols = [
    { h: "Leistungen", items: [
      { label: "Physiotherapie", href: "index.html#angebote" },
      { label: "Fitness & Training", href: "index.html#angebote" },
      { label: "Vitalangebot", href: "index.html#angebote" },
      { label: "Kompetenzzentrum", href: "ueber-uns.html" },
    ] },
    { h: "Praxis", items: [
      { label: "Über uns", href: "ueber-uns.html" },
      { label: "Team", href: "ueber-uns.html" },
      { label: "FOI-Methode", href: "index.html" },
      { label: "Kontakt", href: "kontakt.html" },
    ] },
  ];
  return (
    <footer style={{ background: "#fff", borderTop: "1px solid var(--border)", padding: "56px 0 32px" }}>
      <Cont>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1.2fr", gap: 40 }} className="dv-foot">
          <div>
            <a href="index.html"><img src="../../assets/logo-ink.png" alt="Dreivital Schweiz" style={{ height: 30 }} /></a>
            <p style={{ margin: "18px 0 0", maxWidth: 240, fontFamily: "var(--font-body)", fontSize: "0.9rem", lineHeight: 1.6, color: "var(--text-muted)" }}>
              Zentrum für Physiotherapie & Gesundheit. Der Mensch im Vordergrund.
            </p>
            <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
              <BubbleB variant="tint" size={40}>{IconB.instagram({ size: 18 })}</BubbleB>
              <BubbleB variant="tint" size={40}>{IconB.facebook({ size: 18 })}</BubbleB>
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.95rem", color: "var(--text-strong)", marginBottom: 14 }}>{c.h}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                {c.items.map((i) => <a key={i.label} href={i.href} style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "var(--text-muted)", textDecoration: "none" }}>{i.label}</a>)}
              </div>
            </div>
          ))}
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.95rem", color: "var(--text-strong)", marginBottom: 14 }}>Öffnungszeiten</div>
            <div style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: 1.9 }}>
              Mo – Do · 08:00–18:30<br />Freitag · 08:00–16:30<br />Sekretariat · 08:00–11:30
            </div>
          </div>
        </div>
        <div style={{ marginTop: 40, paddingTop: 22, borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontFamily: "var(--font-body)", fontSize: "0.82rem", color: "var(--text-muted)" }}>
          <span>© 2026 Dreivital CH Heerbrugg · TPT Zentrum Locher GmbH</span>
          <span style={{ display: "flex", gap: 18 }}><a href="#" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Impressum</a><a href="#" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Datenschutz</a></span>
        </div>
      </Cont>
    </footer>
  );
}

Object.assign(window, { DVProcess: Process, DVServices: Services, DVTestimonial: TestimonialBlock, DVContact: Contact, DVFooter: Footer });
