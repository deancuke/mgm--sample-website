/* global React, Icon, LeadForm, ProjectsGallery, ProjectCard, TrustPills, ProcessSection, ServiceAreaStrip, Testimonials, StatsStrip, CTABand */

// =========================================================
// HOME
// =========================================================
function HomePage() {
  const D = window.MGM_DATA;
  return (
    <main>
      {/* HERO */}
      <section style={{ padding: 0, background: "var(--navy-900)", color: "white", position: "relative", overflow: "hidden" }}>
        <div className="hero-bg" style={{ position: "absolute", inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=2000&q=80&auto=format&fit=crop')", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.22 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(95deg, var(--navy-900) 30%, rgba(11,27,48,0.75) 60%, rgba(11,27,48,0.35) 100%)" }} />
        <div className="container-wide" style={{ position: "relative", paddingTop: 120, paddingBottom: 120, display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 60, alignItems: "end" }}>
          <Reveal>
            <span className="eyebrow" style={{ color: "rgba(255,255,255,0.7)" }}><span className="pulse-dot" style={{ marginRight: 8 }} />Brevard County · Licensed & Insured</span>
            <h1 className="hero-display" style={{ marginTop: 20, color: "white", maxWidth: 920, lineHeight: 1.02 }}>
              Commercial and residential contracting<br/>
              <span style={{ color: "rgba(255,255,255,0.55)" }}>you can count on.</span>
            </h1>
            <p style={{ fontSize: 19, color: "rgba(255,255,255,0.75)", marginTop: 28, maxWidth: 620, lineHeight: 1.55 }}>
              Licensed and insured contractor serving Brevard County with roofing, HVAC, renovations, and large-scale project experience across Cocoa, Melbourne, and Merritt Island.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 36, flexWrap: "wrap" }}>
              <a href="#/residential" className="btn btn-primary">Explore Residential Services <Icon.Arrow className="arr" /></a>
              <a href="#/commercial" className="btn btn-outline">Explore Commercial Capabilities <Icon.Arrow className="arr" /></a>
            </div>
            <div style={{ marginTop: 44 }}>
              <TrustPills dark />
            </div>
          </Reveal>
          <Reveal as="aside" delay={0.2} style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "var(--radius-lg)", padding: 28 }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>Direct line</div>
            <a href={D.company.phoneHref} style={{ display: "block", fontSize: 32, fontWeight: 700, marginTop: 8, color: "white", letterSpacing: "-0.01em" }}>{D.company.phone}</a>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, marginTop: 6 }}>{D.company.hours}</div>
            <div style={{ height: 1, background: "rgba(255,255,255,0.12)", margin: "24px 0" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 14, fontSize: 14 }}>
              {["Free project estimates", "Same-day response for emergencies", "Commercial & residential"].map(t => (
                <div key={t} style={{ display: "flex", gap: 10, alignItems: "flex-start", color: "rgba(255,255,255,0.85)" }}>
                  <span style={{ width: 18, height: 18, borderRadius: "50%", background: "var(--red-600)", color: "white", display: "grid", placeItems: "center", flexShrink: 0 }}><Icon.Check width={10} height={10} /></span>
                  {t}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <StatsStrip />

      {/* DUAL PATH */}
      <section>
        <div className="container">
          <Reveal className="section-head">
            <div className="lead">
              <span className="eyebrow">One contractor, both sides of the fence</span>
              <h2>Whether it's your home or your business — we've got you.</h2>
              <p className="lede">MGM serves homeowners and property owners across Brevard County. Pick the side that fits your project and we'll take it from there.</p>
            </div>
          </Reveal>
          <Reveal stagger style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {[
              { tag: "Residential", title: "For homeowners.", desc: "Roofing, HVAC, repairs, and renovations with clean jobsites, fair pricing, and real accountability.", items: ["Roofing & re-roofs", "HVAC repair & install", "Renovations & additions", "Post-storm repair"], cta: "Request a Free Estimate", href: "#/residential", color: "var(--bg-2)" },
              { tag: "Commercial", title: "For businesses.", desc: "Project execution, reliability, and professional communication from scope to closeout.", items: ["Tenant build-outs", "Commercial roofing & HVAC", "Facility maintenance", "Ground-up construction"], cta: "Request a Consultation", href: "#/commercial", color: "var(--navy-800)", dark: true },
            ].map(p => (
              <div key={p.tag} className="card" style={{ background: p.color, color: p.dark ? "white" : "var(--ink)", borderRadius: "var(--radius-lg)", padding: 40, display: "flex", flexDirection: "column", gap: 24, minHeight: 420 }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: p.dark ? "rgba(255,255,255,0.6)" : "var(--red-600)" }}>{p.tag}</div>
                <h3 style={{ fontSize: 34, fontWeight: 600, letterSpacing: "-0.01em", color: p.dark ? "white" : "var(--navy-900)", fontFamily: "var(--font-display)" }}>{p.title}</h3>
                <p style={{ fontSize: 16, color: p.dark ? "rgba(255,255,255,0.75)" : "var(--ink-3)", lineHeight: 1.6 }}>{p.desc}</p>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, borderTop: `1px solid ${p.dark ? "rgba(255,255,255,0.12)" : "var(--line)"}`, paddingTop: 20 }}>
                  {p.items.map(i => (
                    <li key={i} style={{ display: "flex", gap: 8, fontSize: 14, color: p.dark ? "rgba(255,255,255,0.85)" : "var(--ink-2)" }}>
                      <Icon.Check style={{ color: p.dark ? "var(--red-500)" : "var(--red-600)", flexShrink: 0, marginTop: 3 }} /> {i}
                    </li>
                  ))}
                </ul>
                <a href={p.href} className={`btn ${p.dark ? "btn-outline" : "btn-dark"}`} style={{ marginTop: "auto", alignSelf: "flex-start" }}>
                  {p.cta} <Icon.Arrow className="arr" />
                </a>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ background: "var(--bg-2)" }}>
        <div className="container">
          <div className="section-head">
            <div className="lead">
              <span className="eyebrow">Services</span>
              <h2>What we build and maintain.</h2>
            </div>
            <a href="#/contact" className="btn btn-ghost">Not sure what you need? Ask us <Icon.Arrow className="arr" /></a>
          </div>
          <Reveal stagger style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {D.services.map(s => (
              <a key={s.id} href={s.track === "Commercial" ? "#/commercial" : "#/residential"} className="card" style={{ display: "flex", flexDirection: "column", textDecoration: "none", color: "inherit" }}>
                <div style={{ aspectRatio: "16/10", overflow: "hidden", background: "var(--bg-3)" }}>
                  <img src={s.image} alt={s.imageAlt} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
                  <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)" }}>{s.track === "Both" ? "Res + Com" : s.track}</div>
                  <h3 style={{ fontSize: 22 }}>{s.title}</h3>
                  <p style={{ fontSize: 14, color: "var(--ink-3)", lineHeight: 1.55 }}>{s.blurb}</p>
                  <div style={{ marginTop: "auto", paddingTop: 16, fontSize: 13, fontWeight: 600, color: "var(--red-600)", display: "flex", alignItems: "center", gap: 6 }}>
                    Learn more <Icon.Arrow className="arr" width={12} height={12} />
                  </div>
                </div>
              </a>
            ))}
          </Reveal>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section>
        <div className="container">
          <div className="section-head">
            <div className="lead">
              <span className="eyebrow">Featured projects</span>
              <h2>Proof of real experience.</h2>
              <p className="lede">A cross-section of recent work across Brevard County — residential roofs to multi-phase commercial renovations.</p>
            </div>
            <a href="#/projects" className="btn btn-outline-dark">See all projects <Icon.Arrow className="arr" /></a>
          </div>
          <ProjectsGallery limit={3} showFilter={false} />
        </div>
      </section>

      <ServiceAreaStrip />
      <Testimonials />
      <ProcessSection bg="bg-2" />

      {/* LEAD CAPTURE */}
      <section style={{ background: "var(--navy-900)", color: "white", backgroundImage: "linear-gradient(var(--navy-900), var(--navy-800))" }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
          <div>
            <span className="eyebrow" style={{ color: "rgba(255,255,255,0.7)" }}>Get started</span>
            <h2 style={{ color: "white", marginTop: 14 }}>Request an estimate or consultation.</h2>
            <p style={{ fontSize: 17, color: "rgba(255,255,255,0.75)", marginTop: 18, maxWidth: 460, lineHeight: 1.6 }}>
              Tell us about your project. We respond within one business day with next steps — no high-pressure sales.
            </p>
            <div style={{ marginTop: 36, borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: 28, display: "flex", flexDirection: "column", gap: 20 }}>
              {[
                { icon: Icon.Phone, label: "Call directly", value: D.company.phone, href: D.company.phoneHref },
                { icon: Icon.Mail, label: "Email", value: D.company.email, href: D.company.emailHref },
                { icon: Icon.Pin, label: "Visit", value: D.company.address, href: D.company.addressMap },
              ].map(r => (
                <a key={r.label} href={r.href} style={{ display: "flex", gap: 16, alignItems: "center", color: "white" }}>
                  <span style={{ width: 44, height: 44, borderRadius: 8, background: "rgba(255,255,255,0.08)", display: "grid", placeItems: "center", color: "var(--red-500)" }}><r.icon width={18} height={18} /></span>
                  <div>
                    <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.12em" }}>{r.label}</div>
                    <div style={{ fontSize: 16, fontWeight: 500 }}>{r.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
          <LeadForm defaultTrack="Residential" />
        </div>
      </section>
    </main>
  );
}

// =========================================================
// COMMERCIAL
// =========================================================
function CommercialPage() {
  const D = window.MGM_DATA;
  const commercialProjects = D.projects.filter(p => p.type === "Commercial");
  return (
    <main>
      <PageHero eyebrow="Commercial Capabilities" title="Built for business." sub="General contracting, roofing, HVAC, and tenant build-outs for property managers, businesses, and government clients across Brevard County." img="https://images.unsplash.com/photo-1590937024002-1d8b3d52c08e?w=2000&q=80&auto=format&fit=crop" />

      <section>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}>
          <div>
            <span className="eyebrow">Overview</span>
            <h2 style={{ marginTop: 14 }}>A single point of accountability, from scope to closeout.</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20, color: "var(--ink-3)", fontSize: 16, lineHeight: 1.65 }}>
            <p>We run commercial work like a project, not a job. That means a dedicated project manager, weekly schedule updates, written change-order discipline, and honest reporting when unexpected conditions surface.</p>
            <p>Our crews are licensed, bonded, and insured, and we work inside operating businesses — phased roofing on active plazas, after-hours HVAC swaps, tenant build-outs next to open suites.</p>
            <div style={{ marginTop: 12 }}><TrustPills /></div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--bg-2)" }}>
        <div className="container">
          <div className="section-head">
            <div className="lead">
              <span className="eyebrow">Industries served</span>
              <h2>Experience across the sectors that matter.</h2>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 0, border: "1px solid var(--line)", borderRadius: "var(--radius-lg)", background: "white", overflow: "hidden" }}>
            {D.industries.map((ind, i) => (
              <div key={ind.title} style={{ padding: 32, borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--muted)", letterSpacing: "0.1em" }}>0{i+1}</div>
                <h3 style={{ fontSize: 22, marginTop: 10, marginBottom: 10 }}>{ind.title}</h3>
                <p style={{ fontSize: 14, color: "var(--ink-3)", lineHeight: 1.55 }}>{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />

      <section>
        <div className="container">
          <div className="section-head">
            <div className="lead">
              <span className="eyebrow">Commercial portfolio</span>
              <h2>Recent commercial projects.</h2>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 24 }}>
            {commercialProjects.map(p => <ProjectCard key={p.id} p={p} />)}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--navy-800)", color: "white" }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
          <div>
            <span className="eyebrow" style={{ color: "rgba(255,255,255,0.7)" }}>What you can expect</span>
            <h2 style={{ color: "white", marginTop: 14 }}>Reliability, scheduling, and communication — documented.</h2>
            <div style={{ marginTop: 36, display: "flex", flexDirection: "column", gap: 24 }}>
              {[
                { t: "Scheduling", d: "Written milestones, weekly updates, and change-order discipline. If the schedule moves, you hear it from us first." },
                { t: "Communication", d: "A single project manager with direct phone and email. Daily logs available on request." },
                { t: "Reliability", d: "Bonded, insured, and experienced on schedule-sensitive work — we plan for Florida's weather and permitting realities." },
              ].map(r => (
                <div key={r.t} style={{ borderLeft: "2px solid var(--red-500)", paddingLeft: 20 }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--red-500)", letterSpacing: "0.15em", textTransform: "uppercase" }}>{r.t}</div>
                  <p style={{ marginTop: 8, color: "rgba(255,255,255,0.85)", fontSize: 16, lineHeight: 1.6 }}>{r.d}</p>
                </div>
              ))}
            </div>
          </div>
          <div id="commercial-form">
            <LeadForm defaultTrack="Commercial" />
          </div>
        </div>
      </section>
    </main>
  );
}

// =========================================================
// RESIDENTIAL
// =========================================================
function ResidentialPage() {
  const D = window.MGM_DATA;
  const resServices = [
    { title: "Roofing", id: "roofing", includes: ["Shingle, metal, and tile roofs", "Storm-damage repair & full replacements", "Insurance claim documentation", "25-year material warranties on replacements"], problems: ["Missing or lifted shingles after storms", "Soft decking & interior leaks", "End-of-life roofs (20+ years)"], img: "https://images.unsplash.com/photo-1632759145355-4ae2157f6220?w=1400&q=80&auto=format&fit=crop", alt: "Residential roof shingle replacement in Brevard County" },
    { title: "HVAC", id: "hvac", includes: ["A/C repair, diagnostics, and tune-ups", "High-efficiency system replacements", "Ductwork inspections & repair", "Preventative maintenance plans"], problems: ["No cold air or short cycling", "High electric bills", "Uneven cooling between rooms"], img: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=1400&q=80&auto=format&fit=crop", alt: "Residential HVAC service in Florida" },
    { title: "Renovations", id: "renovations", includes: ["Kitchens, baths, and whole-home remodels", "Additions and conversions", "Hurricane-impact windows & doors", "Exterior refreshes and hardscape"], problems: ["Outdated layouts that don't work for your family", "Storm damage requiring full restoration", "Not enough space for a growing household"], img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=80&auto=format&fit=crop", alt: "Home renovation in Merritt Island, FL" },
    { title: "Home Repairs", id: "repairs", includes: ["Drywall, trim, and paint", "Licensed plumbing & electrical punch-list", "Post-storm and insurance repairs", "Small handyman jobs"], problems: ["Leaks, drywall damage, and soft spots", "Deferred maintenance punch-list", "Post-hurricane fixes"], img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1400&q=80&auto=format&fit=crop", alt: "Home repair work in Cocoa, Florida" },
  ];
  return (
    <main>
      <PageHero eyebrow="Residential Services" title="For the home you live in." sub="Roofing, HVAC, renovations, and repairs for homeowners across Cocoa, Melbourne, Merritt Island, and the rest of Brevard County." img="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=2000&q=80&auto=format&fit=crop" />

      <section>
        <div className="container" style={{ display: "flex", flexDirection: "column", gap: 64 }}>
          {resServices.map((s, i) => (
            <div key={s.id} id={s.id} style={{ display: "grid", gridTemplateColumns: i % 2 === 0 ? "1.1fr 1fr" : "1fr 1.1fr", gap: 48, alignItems: "center" }}>
              <div style={{ order: i % 2 === 0 ? 1 : 2 }}>
                <span className="eyebrow">0{i+1} · Residential</span>
                <h2 style={{ marginTop: 14, marginBottom: 20 }}>{s.title}</h2>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginTop: 24 }}>
                  <div>
                    <div style={{ fontSize: 12, fontFamily: "var(--font-mono)", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--red-600)", marginBottom: 12 }}>What's included</div>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                      {s.includes.map(it => <li key={it} style={{ display: "flex", gap: 8, fontSize: 14, color: "var(--ink-2)" }}><Icon.Check style={{ color: "var(--red-600)", flexShrink: 0, marginTop: 3 }} /> {it}</li>)}
                    </ul>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontFamily: "var(--font-mono)", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 12 }}>Common problems</div>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                      {s.problems.map(it => <li key={it} style={{ display: "flex", gap: 8, fontSize: 14, color: "var(--ink-3)" }}>— {it}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
              <div style={{ order: i % 2 === 0 ? 2 : 1, aspectRatio: "4/3", borderRadius: "var(--radius-lg)", overflow: "hidden", background: "var(--bg-3)" }}>
                <img src={s.img} alt={s.alt} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <Testimonials />

      <CTABand title="Ready for a free residential estimate?" sub="Tell us about your home. We respond within one business day." buttons={[
        { label: "Request Estimate", href: "#/contact", primary: true },
        { label: "Call Us", href: D.company.phoneHref },
      ]} />
    </main>
  );
}

// =========================================================
// PROJECTS
// =========================================================
function ProjectsPage() {
  return (
    <main>
      <PageHero eyebrow="Projects" title="A record of real work." sub="Commercial and residential projects across Brevard County. Filter by type and category to find work that matches yours." img="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=2000&q=80&auto=format&fit=crop" />
      <section>
        <div className="container">
          <ProjectsGallery />
        </div>
      </section>
      <CTABand title="See a project that looks like yours?" sub="We'll walk you through how we scoped it, what it cost, and what we learned." buttons={[
        { label: "Request Consultation", href: "#/contact", primary: true },
      ]} />
    </main>
  );
}

// =========================================================
// INSIGHTS
// =========================================================
function InsightsPage() {
  const D = window.MGM_DATA;
  const [cat, setCat] = React.useState("All");
  const cats = ["All", ...Array.from(new Set(D.insights.map(i => i.category)))];
  const shown = cat === "All" ? D.insights : D.insights.filter(i => i.category === cat);
  return (
    <main>
      <PageHero eyebrow="Insights" title="Practical articles for Brevard homeowners and businesses." sub="Straightforward guides on roofing, HVAC, renovations, and facility maintenance — with local relevance and zero fluff." img="https://images.unsplash.com/photo-1497366216548-37526070297c?w=2000&q=80&auto=format&fit=crop" />
      <section>
        <div className="container">
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 40 }}>
            {cats.map(c => (
              <button key={c} onClick={() => setCat(c)} style={{ padding: "8px 16px", fontSize: 13, fontWeight: 600, borderRadius: 100, border: "1px solid", borderColor: cat === c ? "var(--navy-800)" : "var(--line)", background: cat === c ? "var(--navy-800)" : "white", color: cat === c ? "white" : "var(--ink-2)" }}>{c}</button>
            ))}
          </div>

          {cat === "All" && shown.length > 0 && (
            <article className="card" style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 0, marginBottom: 40, minHeight: 380 }}>
              <div style={{ overflow: "hidden", background: "var(--bg-3)" }}>
                <img src={shown[0].image} alt={shown[0].alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ padding: 44, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
                <div style={{ display: "flex", gap: 12, fontSize: 12, fontFamily: "var(--font-mono)", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)" }}>
                  <span style={{ color: "var(--red-600)", fontWeight: 700 }}>Featured</span>
                  <span>·</span>
                  <span>{shown[0].category}</span>
                  <span>·</span>
                  <span>{shown[0].read}</span>
                </div>
                <h2 style={{ fontSize: 32, lineHeight: 1.15 }}>{shown[0].title}</h2>
                <p style={{ color: "var(--ink-3)", fontSize: 16, lineHeight: 1.6 }}>{shown[0].excerpt}</p>
                <a href={`#/insights/${shown[0].id}`} className="btn btn-dark" style={{ alignSelf: "flex-start", marginTop: 8 }}>Read article <Icon.Arrow className="arr" /></a>
              </div>
            </article>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24 }}>
            {(cat === "All" ? shown.slice(1) : shown).map(a => (
              <article key={a.id} className="card" style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ aspectRatio: "16/10", background: "var(--bg-3)", overflow: "hidden" }}>
                  <img src={a.image} alt={a.alt} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ padding: 24, flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ display: "flex", gap: 8, fontSize: 11, fontFamily: "var(--font-mono)", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)" }}>
                    <span>{a.category}</span><span>·</span><span>{a.read}</span>
                  </div>
                  <h3 style={{ fontSize: 19, lineHeight: 1.25 }}>{a.title}</h3>
                  <p style={{ color: "var(--ink-3)", fontSize: 14, lineHeight: 1.55 }}>{a.excerpt}</p>
                  <a href={`#/insights/${a.id}`} style={{ marginTop: "auto", paddingTop: 12, fontSize: 13, fontWeight: 600, color: "var(--red-600)", display: "flex", alignItems: "center", gap: 6 }}>
                    Read article <Icon.Arrow className="arr" width={12} height={12} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

// =========================================================
// CONTACT
// =========================================================
function ContactPage() {
  const D = window.MGM_DATA;
  return (
    <main>
      <section style={{ paddingTop: 80, paddingBottom: 60, background: "var(--navy-900)", color: "white" }}>
        <div className="container">
          <span className="eyebrow" style={{ color: "rgba(255,255,255,0.7)" }}>Contact</span>
          <h1 style={{ marginTop: 18, color: "white", maxWidth: 860 }}>Let's talk about your project.</h1>
          <p style={{ marginTop: 20, fontSize: 18, color: "rgba(255,255,255,0.75)", maxWidth: 620 }}>
            We respond within one business day. For emergency residential work, call us directly.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 80 }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 60 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {[
              { icon: Icon.Phone, label: "Phone", value: D.company.phone, href: D.company.phoneHref, sub: "Mon–Fri, 8a–5p · Same-day for emergencies" },
              { icon: Icon.Mail, label: "Email", value: D.company.email, href: D.company.emailHref, sub: "Response within one business day" },
              { icon: Icon.Pin, label: "Office", value: D.company.address, href: D.company.addressMap, sub: "Cocoa, FL — drop-ins by appointment" },
              { icon: Icon.Clock, label: "Hours", value: D.company.hours, sub: "Emergency service outside hours by phone" },
            ].map(r => (
              <div key={r.label} style={{ display: "flex", gap: 20, borderBottom: "1px solid var(--line)", paddingBottom: 28 }}>
                <span style={{ width: 48, height: 48, borderRadius: 8, background: "var(--bg-2)", display: "grid", placeItems: "center", color: "var(--red-600)", flexShrink: 0 }}><r.icon width={20} height={20} /></span>
                <div>
                  <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)" }}>{r.label}</div>
                  {r.href ? <a href={r.href} style={{ fontSize: 20, fontWeight: 600, color: "var(--navy-900)", display: "block", marginTop: 4 }}>{r.value}</a> : <div style={{ fontSize: 20, fontWeight: 600, color: "var(--navy-900)", marginTop: 4 }}>{r.value}</div>}
                  <div style={{ fontSize: 13, color: "var(--ink-3)", marginTop: 6 }}>{r.sub}</div>
                </div>
              </div>
            ))}
            <div>
              <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 14 }}>Service Area</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {D.serviceArea.map(a => (
                  <span key={a} style={{ padding: "6px 12px", fontSize: 13, background: "var(--bg-2)", borderRadius: 100, color: "var(--ink-2)" }}>{a}</span>
                ))}
              </div>
            </div>
          </div>
          <div>
            <LeadForm />
          </div>
        </div>
      </section>

      <section style={{ padding: "60px 0 0" }}>
        <div style={{ aspectRatio: "16/6", background: "var(--bg-3)", position: "relative", overflow: "hidden" }}>
          <iframe
            title="MGM Contracting office location"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-80.7583%2C28.3520%2C-80.7083%2C28.3920&layer=mapnik&marker=28.372%2C-80.733"
            style={{ width: "100%", height: "100%", border: "none", filter: "grayscale(0.4) contrast(0.95)" }}
          />
        </div>
      </section>
    </main>
  );
}

// =========================================================
// Reusable PageHero
// =========================================================
function PageHero({ eyebrow, title, sub, img }) {
  return (
    <section style={{ padding: 0, background: "var(--navy-900)", color: "white", position: "relative", overflow: "hidden", minHeight: 420 }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url('${img}')`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.28 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(100deg, var(--navy-900) 35%, rgba(11,27,48,0.8) 70%, rgba(11,27,48,0.5) 100%)" }} />
      <div className="container" style={{ position: "relative", paddingTop: 100, paddingBottom: 100, maxWidth: 1020 }}>
        <span className="eyebrow" style={{ color: "rgba(255,255,255,0.7)" }}>{eyebrow}</span>
        <h1 className="hero-display" style={{ marginTop: 18, color: "white" }}>{title}</h1>
        <p style={{ fontSize: 19, color: "rgba(255,255,255,0.75)", marginTop: 22, maxWidth: 720, lineHeight: 1.55 }}>{sub}</p>
      </div>
    </section>
  );
}

// =========================================================
// ARTICLE (single)
// =========================================================
function ArticlePage({ id }) {
  const D = window.MGM_DATA;
  const A = window.MGM_ARTICLES || {};
  const meta = D.insights.find(i => i.id === id);
  const body = A[id];
  if (!meta || !body) {
    return (
      <main>
        <section style={{ paddingTop: 120, paddingBottom: 80, textAlign: "center" }}>
          <div className="container">
            <span className="eyebrow">Not found</span>
            <h1 style={{ marginTop: 18 }}>Article not available.</h1>
            <p style={{ marginTop: 16, color: "var(--ink-3)" }}>The article you're looking for can't be found.</p>
            <a href="#/insights" className="btn btn-dark" style={{ marginTop: 28 }}>Back to Insights <Icon.Arrow className="arr" /></a>
          </div>
        </section>
      </main>
    );
  }
  const related = D.insights.filter(i => i.id !== id).slice(0, 3);
  return (
    <main>
      <section style={{ paddingTop: 60, paddingBottom: 0 }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <a href="#/insights" style={{ fontSize: 13, color: "var(--muted)", display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "var(--font-mono)", letterSpacing: "0.08em", textTransform: "uppercase" }}>← Insights</a>
          <div style={{ display: "flex", gap: 12, marginTop: 28, fontSize: 12, fontFamily: "var(--font-mono)", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)" }}>
            <span style={{ color: "var(--red-600)", fontWeight: 700 }}>{meta.category}</span>
            <span>·</span><span>{meta.date}</span><span>·</span><span>{meta.read}</span>
          </div>
          <h1 style={{ marginTop: 18, fontSize: "clamp(32px, 4vw, 52px)", lineHeight: 1.1 }}>{meta.title}</h1>
          <p style={{ fontSize: 20, color: "var(--ink-3)", marginTop: 22, lineHeight: 1.5, fontWeight: 400 }}>{meta.excerpt}</p>
        </div>
      </section>
      <section style={{ paddingTop: 40, paddingBottom: 60 }}>
        <div className="container" style={{ maxWidth: 1120 }}>
          <div style={{ aspectRatio: "16/8", background: "var(--bg-3)", borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
            <img src={meta.image} alt={meta.alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>
      </section>
      <section style={{ paddingTop: 20 }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <p style={{ fontSize: 19, lineHeight: 1.7, color: "var(--ink-2)", marginBottom: 40, fontWeight: 400 }}>{body.intro}</p>
          {body.sections.map((s, i) => (
            <div key={i} style={{ marginBottom: 36 }}>
              <h2 style={{ fontSize: 26, lineHeight: 1.25, marginBottom: 14, color: "var(--navy-900)" }}>{s.heading}</h2>
              <p style={{ fontSize: 17, lineHeight: 1.75, color: "var(--ink-2)" }}>{s.body}</p>
            </div>
          ))}
          <div style={{ marginTop: 56, padding: 32, background: "var(--bg-2)", borderRadius: "var(--radius-lg)", borderLeft: "3px solid var(--red-600)" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--red-600)", fontWeight: 700 }}>Next step</div>
            <h3 style={{ fontSize: 22, marginTop: 10, marginBottom: 10 }}>Want us to walk your property?</h3>
            <p style={{ color: "var(--ink-3)", fontSize: 15, lineHeight: 1.6, marginBottom: 18 }}>We do free assessments for Brevard County homeowners and property managers. No sales pitch — just an honest look at what we see.</p>
            <a href="#/contact" className="btn btn-dark">Request a Consultation <Icon.Arrow className="arr" /></a>
          </div>
        </div>
      </section>
      <section style={{ paddingTop: 80, borderTop: "1px solid var(--line)" }}>
        <div className="container">
          <div className="section-head"><div className="lead"><span className="eyebrow">More insights</span><h2>Keep reading.</h2></div></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
            {related.map(a => (
              <a key={a.id} href={`#/insights/${a.id}`} className="card" style={{ display: "flex", flexDirection: "column", textDecoration: "none", color: "inherit" }}>
                <div style={{ aspectRatio: "16/10", background: "var(--bg-3)", overflow: "hidden" }}>
                  <img src={a.image} alt={a.alt} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ padding: 22, display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)" }}>{a.category} · {a.read}</div>
                  <h3 style={{ fontSize: 18, lineHeight: 1.25 }}>{a.title}</h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

Object.assign(window, { HomePage, CommercialPage, ResidentialPage, ProjectsPage, InsightsPage, ArticlePage, ContactPage, PageHero });
