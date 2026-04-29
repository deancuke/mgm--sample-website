/* global React, Icon, Reveal, CountUp */
const { useState: useStateF, useMemo } = React;

// ---------- Multi-step lead form ----------
function LeadForm({ defaultTrack = "Residential", compact = false, onSubmitted }) {
  const [step, setStep] = useStateF(1);
  const [data, setData] = useStateF({
    track: defaultTrack, service: "", name: "", phone: "", email: "", zip: "", message: "", timeline: "",
  });
  const [errors, setErrors] = useStateF({});
  const [sent, setSent] = useStateF(false);

  const set = (k, v) => setData(d => ({ ...d, [k]: v }));

  const services = {
    Residential: ["Roofing", "HVAC", "Renovation", "Home Repairs"],
    Commercial: ["Commercial Roofing", "Commercial HVAC", "Tenant Build-Out", "Ground-Up Construction", "Facility Maintenance"],
  };

  const validate = (s) => {
    const e = {};
    if (s === 1) {
      if (!data.track) e.track = "Please select";
      if (!data.service) e.service = "Choose a service";
    }
    if (s === 2) {
      if (!data.name || data.name.length < 2) e.name = "Your full name";
      if (!data.phone || data.phone.replace(/\D/g, "").length < 10) e.phone = "Valid phone required";
      if (!data.email || !/.+@.+\..+/.test(data.email)) e.email = "Valid email required";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validate(step)) setStep(s => s + 1); };
  const back = () => setStep(s => Math.max(1, s - 1));
  const submit = () => {
    if (!validate(2)) return;
    setSent(true);
    onSubmitted && onSubmitted(data);
  };

  if (sent) {
    return (
      <div style={{ padding: 40, textAlign: "center", background: "white", borderRadius: "var(--radius-lg)", border: "1px solid var(--line)" }}>
        <div style={{ width: 56, height: 56, borderRadius: "50%", background: "var(--red-50)", color: "var(--red-600)", display: "grid", placeItems: "center", margin: "0 auto 20px" }}>
          <Icon.Check width={24} height={24} />
        </div>
        <h3 style={{ marginBottom: 10 }}>Thanks, {data.name.split(" ")[0]}.</h3>
        <p style={{ color: "var(--ink-3)", maxWidth: 420, margin: "0 auto 20px" }}>
          We received your {data.track.toLowerCase()} request and will be in touch within one business day. For urgent work, call (888) 217-2833.
        </p>
        <button className="btn btn-outline-dark" onClick={() => { setSent(false); setStep(1); setData({ track: defaultTrack, service: "", name: "", phone: "", email: "", zip: "", message: "", timeline: "" }); }}>
          Submit another
        </button>
      </div>
    );
  }

  return (
    <div className="lead-form" style={{ background: "white", borderRadius: "var(--radius-lg)", border: "1px solid var(--line)", overflow: "hidden" }}>
      {/* Progress */}
      <div style={{ display: "flex", borderBottom: "1px solid var(--line)" }}>
        {[1, 2, 3].map(n => (
          <div key={n} style={{ flex: 1, padding: "14px 20px", borderRight: n < 3 ? "1px solid var(--line)" : "none", background: step >= n ? "var(--bg-2)" : "white", opacity: step >= n ? 1 : 0.55 }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.1em", color: "var(--muted)" }}>STEP {n} / 3</div>
            <div style={{ fontSize: 13, fontWeight: 600, marginTop: 2 }}>
              {n === 1 && "Project type"}
              {n === 2 && "Your info"}
              {n === 3 && "Details"}
            </div>
          </div>
        ))}
      </div>

      <div style={{ padding: compact ? 24 : 32 }}>
        {step === 1 && (
          <div style={{ display: "grid", gap: 24 }}>
            <div>
              <div className="field" style={{ gap: 12 }}>
                <label>Is this residential or commercial?</label>
                <div className="radio-group">
                  {["Residential", "Commercial"].map(t => (
                    <label key={t} className={`radio-opt ${data.track === t ? "selected" : ""}`}>
                      <input type="radio" name="track" checked={data.track === t} onChange={() => { set("track", t); set("service", ""); }} />
                      <span className="radio-dot" />
                      <div>
                        <strong>{t}</strong>
                        <span className="desc">{t === "Residential" ? "Homeowners, HOAs, private repairs" : "Property managers, businesses, government"}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className={`field ${errors.service ? "invalid" : ""}`}>
              <label>Which service?</label>
              <select value={data.service} onChange={e => set("service", e.target.value)}>
                <option value="">Select a service…</option>
                {services[data.track].map(s => <option key={s}>{s}</option>)}
                <option>Not sure yet</option>
              </select>
              {errors.service && <div className="error">{errors.service}</div>}
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
              <button className="btn btn-dark" onClick={next}>Continue <Icon.Arrow className="arr" /></button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div style={{ display: "grid", gap: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div className={`field ${errors.name ? "invalid" : ""}`}>
                <label>Full name</label>
                <input value={data.name} onChange={e => set("name", e.target.value)} placeholder="Jane Doe" />
                {errors.name && <div className="error">{errors.name}</div>}
              </div>
              <div className={`field ${errors.phone ? "invalid" : ""}`}>
                <label>Phone</label>
                <input value={data.phone} onChange={e => set("phone", e.target.value)} placeholder="(321) 555-0100" />
                {errors.phone && <div className="error">{errors.phone}</div>}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
              <div className={`field ${errors.email ? "invalid" : ""}`}>
                <label>Email</label>
                <input value={data.email} onChange={e => set("email", e.target.value)} placeholder="you@domain.com" />
                {errors.email && <div className="error">{errors.email}</div>}
              </div>
              <div className="field">
                <label>ZIP</label>
                <input value={data.zip} onChange={e => set("zip", e.target.value)} placeholder="32922" />
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginTop: 8 }}>
              <button className="btn btn-outline-dark" onClick={back}>Back</button>
              <button className="btn btn-dark" onClick={next}>Continue <Icon.Arrow className="arr" /></button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div style={{ display: "grid", gap: 16 }}>
            <div className="field">
              <label>Project timeline</label>
              <select value={data.timeline} onChange={e => set("timeline", e.target.value)}>
                <option value="">Select a timeline…</option>
                <option>ASAP / Emergency</option>
                <option>Within 30 days</option>
                <option>1–3 months</option>
                <option>3–6 months</option>
                <option>Just gathering quotes</option>
              </select>
            </div>
            <div className="field">
              <label>Tell us about the project</label>
              <textarea value={data.message} onChange={e => set("message", e.target.value)} placeholder="Square footage, scope, known issues, access notes, insurance details…" />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginTop: 8 }}>
              <button className="btn btn-outline-dark" onClick={back}>Back</button>
              <button className="btn btn-primary" onClick={submit}>
                {data.track === "Commercial" ? "Schedule Consultation" : "Request Estimate"} <Icon.Arrow className="arr" />
              </button>
            </div>
            <p style={{ fontSize: 12, color: "var(--muted)", textAlign: "center" }}>
              We respond within one business day. No spam, no high-pressure sales.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- Filterable projects gallery ----------
function ProjectsGallery({ limit = null, showFilter = true }) {
  const D = window.MGM_DATA;
  const all = limit ? D.projects.slice(0, limit) : D.projects;
  const [filter, setFilter] = useStateF("All");
  const [cat, setCat] = useStateF("All");

  const filters = ["All", "Commercial", "Residential"];
  const cats = ["All", ...Array.from(new Set(D.projects.map(p => p.category)))];

  const shown = useMemo(() => all.filter(p =>
    (filter === "All" || p.type === filter) &&
    (cat === "All" || p.category === cat)
  ), [all, filter, cat]);

  return (
    <div>
      {showFilter && (
        <div style={{ display: "flex", gap: 40, marginBottom: 36, flexWrap: "wrap", alignItems: "center", padding: "20px 24px", background: "var(--bg-2)", borderRadius: "var(--radius-lg)" }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginRight: 4 }}>Type</span>
            {filters.map(f => (
              <button key={f} onClick={() => setFilter(f)}
                style={{ padding: "8px 14px", fontSize: 13, fontWeight: 600, borderRadius: 100, border: "1px solid", borderColor: filter === f ? "var(--navy-800)" : "var(--line)", background: filter === f ? "var(--navy-800)" : "white", color: filter === f ? "white" : "var(--ink-2)" }}>
                {f}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginRight: 4 }}>Category</span>
            {cats.map(f => (
              <button key={f} onClick={() => setCat(f)}
                style={{ padding: "8px 14px", fontSize: 13, fontWeight: 500, borderRadius: 100, border: "1px solid", borderColor: cat === f ? "var(--red-600)" : "var(--line)", background: cat === f ? "var(--red-600)" : "white", color: cat === f ? "white" : "var(--ink-2)" }}>
                {f}
              </button>
            ))}
          </div>
          <div style={{ marginLeft: "auto", fontSize: 13, color: "var(--muted)", fontFamily: "var(--font-mono)" }}>
            {shown.length} {shown.length === 1 ? "project" : "projects"}
          </div>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 24 }}>
        {shown.map(p => <ProjectCard key={p.id} p={p} />)}
      </div>

      {shown.length === 0 && (
        <div style={{ padding: 60, textAlign: "center", color: "var(--muted)" }}>No projects match these filters.</div>
      )}
    </div>
  );
}

function ProjectCard({ p }) {
  return (
    <article className="card" style={{ display: "flex", flexDirection: "column" }}>
      <div style={{ aspectRatio: "4/3", overflow: "hidden", position: "relative", background: "var(--bg-3)" }}>
        <img src={p.image} alt={p.alt} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", top: 14, left: 14, display: "flex", gap: 6 }}>
          <span style={{ padding: "5px 10px", background: "rgba(15,37,64,0.92)", color: "white", fontSize: 11, fontFamily: "var(--font-mono)", letterSpacing: "0.08em", textTransform: "uppercase", borderRadius: 3 }}>{p.type}</span>
          <span style={{ padding: "5px 10px", background: "rgba(255,255,255,0.92)", color: "var(--ink-2)", fontSize: 11, fontFamily: "var(--font-mono)", letterSpacing: "0.08em", textTransform: "uppercase", borderRadius: 3 }}>{p.category}</span>
        </div>
      </div>
      <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontSize: 12, color: "var(--muted)", fontFamily: "var(--font-mono)", letterSpacing: "0.06em", textTransform: "uppercase" }}>
          <span><Icon.Pin width={11} height={11} style={{ display: "inline", verticalAlign: "middle", marginRight: 4 }} />{p.location}</span>
          <span>{p.year}</span>
        </div>
        <h3 style={{ fontSize: 20, fontWeight: 600 }}>{p.title}</h3>
        <p style={{ fontSize: 14, color: "var(--ink-3)", lineHeight: 1.55 }}>{p.scope}</p>
        <div style={{ borderTop: "1px solid var(--line-2)", paddingTop: 12, marginTop: "auto", fontSize: 13 }}>
          <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
            <span style={{ color: "var(--red-600)", fontWeight: 700, fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.06em", marginTop: 3 }}>OUTCOME</span>
            <span style={{ color: "var(--ink-2)" }}>{p.outcome}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

// ---------- Shared section pieces ----------
function TrustPills({ dark }) {
  const pills = ["Licensed & Insured", "Brevard County Local", "15+ Years Experience", "Same-Day Service"];
  return (
    <div className="trust-pills">
      {pills.map(p => (
        <span key={p} className={`trust-pill ${dark ? "" : "light"}`}>
          <Icon.Check /> {p}
        </span>
      ))}
    </div>
  );
}

function ProcessSection({ bg = "white" }) {
  const D = window.MGM_DATA;
  return (
    <section style={{ background: bg === "white" ? "white" : "var(--bg-2)" }}>
      <div className="container">
        <div className="section-head">
          <div className="lead">
            <span className="eyebrow">How we work</span>
            <h2>A simple, disciplined process.</h2>
          </div>
          <p className="lede" style={{ maxWidth: 420, color: "var(--ink-3)", fontSize: 16 }}>
            Four steps. Clear milestones. No surprises — from first call to final walk.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 0, border: "1px solid var(--line)", borderRadius: "var(--radius-lg)", overflow: "hidden", background: "white" }}>
          {D.process.map((s, i) => (
            <div key={s.step} style={{ padding: 32, borderRight: i < D.process.length - 1 ? "1px solid var(--line)" : "none", position: "relative" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--red-600)", fontWeight: 700, letterSpacing: "0.1em" }}>{s.step}</div>
              <h3 style={{ fontSize: 22, fontWeight: 600, marginTop: 16, marginBottom: 10 }}>{s.title}</h3>
              <p style={{ fontSize: 14, color: "var(--ink-3)", lineHeight: 1.6 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceAreaStrip() {
  const D = window.MGM_DATA;
  const cities = [...D.serviceArea, ...D.serviceArea];
  return (
    <div style={{ background: "var(--navy-900)", color: "rgba(255,255,255,0.7)", padding: "24px 0", overflow: "hidden" }}>
      <div className="container-wide" style={{ display: "flex", alignItems: "center", gap: 32 }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.18em", color: "white", textTransform: "uppercase", display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          <Icon.Pin /> Serving Brevard County
        </div>
        <div className="ticker-wrap" style={{ overflow: "hidden", flex: 1, maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)" }}>
          <div className="ticker-track" style={{ fontSize: 13 }}>
            {cities.map((a, i) => (
              <span key={i} style={{ color: "rgba(255,255,255,0.85)", display: "inline-flex", alignItems: "center", gap: 32 }}>
                {a} <span style={{ width: 3, height: 3, borderRadius: "50%", background: "var(--red-500)" }} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Testimonials() {
  const D = window.MGM_DATA;
  return (
    <section style={{ background: "var(--navy-800)", color: "white", overflow: "hidden", position: "relative" }}>
      <div className="container">
        <div className="section-head" style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: 40 }}>
          <div className="lead">
            <span className="eyebrow" style={{ color: "rgba(255,255,255,0.6)" }}>Trusted locally</span>
            <h2 style={{ color: "white", marginTop: 12 }}>What clients say.</h2>
          </div>
          <div style={{ display: "flex", gap: 2, color: "var(--gold)" }}>
            {[1,2,3,4,5].map(i => <Icon.Star key={i} />)}
            <span style={{ marginLeft: 10, color: "rgba(255,255,255,0.6)", fontSize: 13 }}>Based on local reviews</span>
          </div>
        </div>
        <Reveal stagger style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 40, marginTop: 48 }}>
          {D.testimonials.map((t, i) => (
            <figure key={i} style={{ margin: 0 }}>
              <Icon.Quote width={28} height={28} style={{ color: "var(--red-500)", marginBottom: 12 }} />
              <blockquote style={{ fontSize: 19, lineHeight: 1.5, margin: 0, color: "white", fontWeight: 400, letterSpacing: "-0.005em" }}>
                "{t.quote}"
              </blockquote>
              <figcaption style={{ marginTop: 20, fontSize: 13, color: "rgba(255,255,255,0.7)" }}>
                <div style={{ fontWeight: 600, color: "white" }}>{t.author}</div>
                <div>{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function StatsStrip() {
  const D = window.MGM_DATA;
  const parseStat = (v) => {
    const m = String(v).match(/^([0-9]+(?:\.[0-9]+)?)(.*)$/);
    return m ? { num: parseFloat(m[1]), suffix: m[2] } : null;
  };
  return (
    <div style={{ background: "var(--bg-2)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
      <div className="container-wide" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
        {D.trustStats.map((s, i) => {
          const p = parseStat(s.value);
          return (
            <Reveal key={s.label} delay={i * 0.08} style={{ padding: "40px 28px", borderRight: i < D.trustStats.length - 1 ? "1px solid var(--line)" : "none" }}>
              <div style={{ fontSize: 40, fontWeight: 700, color: "var(--navy-800)", letterSpacing: "-0.02em", fontFamily: "var(--font-display)" }}>
                {p ? <CountUp to={p.num} suffix={p.suffix} /> : s.value}
              </div>
              <div style={{ fontSize: 13, color: "var(--ink-3)", marginTop: 6 }}>{s.label}</div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

function CTABand({ title, sub, buttons }) {
  return (
    <section style={{ background: "var(--navy-900)", color: "white", padding: "80px 0" }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 40, alignItems: "center" }}>
        <div>
          <h2 style={{ color: "white" }}>{title}</h2>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 17, marginTop: 16, maxWidth: 520 }}>{sub}</p>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "flex-end" }}>
          {buttons.map((b, i) => (
            <a key={i} href={b.href} className={`btn ${b.primary ? "btn-primary" : "btn-outline"}`}>
              {b.label} <Icon.Arrow className="arr" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { LeadForm, ProjectsGallery, ProjectCard, TrustPills, ProcessSection, ServiceAreaStrip, Testimonials, StatsStrip, CTABand });
