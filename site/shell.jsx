/* global React */
const { useState, useEffect, useRef } = React;

// ---------- Icons ----------
const Icon = {
  Phone: (p) => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>),
  Mail: (p) => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>),
  Pin: (p) => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>),
  Clock: (p) => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>),
  Check: (p) => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="20,6 9,17 4,12"/></svg>),
  Shield: (p) => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>),
  Arrow: (p) => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>),
  ArrowUp: (p) => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>),
  Menu: (p) => (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>),
  X: (p) => (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>),
  Home: (p) => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>),
  Building: (p) => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="2" width="16" height="20" rx="1"/><line x1="9" y1="6" x2="9" y2="6"/><line x1="15" y1="6" x2="15" y2="6"/><line x1="9" y1="10" x2="9" y2="10"/><line x1="15" y1="10" x2="15" y2="10"/><line x1="9" y1="14" x2="9" y2="14"/><line x1="15" y1="14" x2="15" y2="14"/><path d="M10 22v-4h4v4"/></svg>),
  Hammer: (p) => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 12l-8.5 8.5a2.12 2.12 0 1 1-3-3L12 9"/><path d="M17.64 15L22 10.64"/><path d="M20.91 11.7l-1.25-1.25a2.828 2.828 0 0 1 0-4l.3-.3a2.828 2.828 0 0 1 4 0l1.25 1.25"/></svg>),
  Wrench: (p) => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>),
  Snow: (p) => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/><path d="M20 16l-4-4 4-4"/><path d="M4 8l4 4-4 4"/><path d="M16 4l-4 4-4-4"/><path d="M8 20l4-4 4 4"/></svg>),
  Star: (p) => (<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" {...p}><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>),
  Quote: (p) => (<svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/></svg>),
  Book: (p) => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>),
};

// ---------- Brand / Logo ----------
function Brand({ dark }) {
  const D = window.MGM_DATA;
  return (
    <a href="#/" className="brand">
      <div className="brand-mark">MG</div>
      <div>
        <div className="brand-name" style={{ color: dark ? "white" : undefined }}>MGM Contracting</div>
        <div className="brand-sub">Est. Brevard County</div>
      </div>
    </a>
  );
}

// ---------- Header ----------
function Header({ route }) {
  const D = window.MGM_DATA;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [route]);

  const links = [
    { to: "#/", label: "Home" },
    { to: "#/commercial", label: "Commercial" },
    { to: "#/residential", label: "Residential" },
    { to: "#/projects", label: "Projects" },
    { to: "#/insights", label: "Insights" },
    { to: "#/contact", label: "Contact" },
  ];

  return (
    <React.Fragment>
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <div className="container-wide header-inner">
          <Brand />
          <nav className="nav-primary">
            {links.map(l => (
              <a key={l.to} href={l.to} className={("#" + route) === l.to ? "active" : ""}>{l.label}</a>
            ))}
          </nav>
          <div className="header-cta">
            <a href={D.company.phoneHref} className="phone-mini">
              <Icon.Phone /> {D.company.phone}
            </a>
            <a href="#/contact" className="btn btn-dark">Request Estimate <Icon.Arrow className="arr" /></a>
            <button className="menu-toggle" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Icon.Menu /></button>
          </div>
        </div>
      </header>

      <div className={`mobile-nav ${mobileOpen ? "open" : ""}`}>
        <div className="mobile-nav-header">
          <Brand dark />
          <button className="menu-toggle" onClick={() => setMobileOpen(false)} style={{ color: "white" }} aria-label="Close menu"><Icon.X /></button>
        </div>
        <div className="mobile-nav-links">
          {links.map(l => (
            <a key={l.to} href={l.to}>{l.label}<Icon.Arrow /></a>
          ))}
        </div>
        <div className="mobile-nav-footer">
          <a href={D.company.phoneHref} className="btn btn-outline"><Icon.Phone /> {D.company.phone}</a>
          <a href="#/contact" className="btn btn-primary">Request Estimate</a>
        </div>
      </div>
    </React.Fragment>
  );
}

// ---------- Footer ----------
function Footer() {
  const D = window.MGM_DATA;
  return (
    <footer className="site-footer">
      <div className="container-wide">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand dark />
            <p style={{ marginTop: 20 }}>
              Licensed, insured, and locally owned. Commercial and residential contracting across Brevard County, Florida.
            </p>
            <div className="trust-pills" style={{ marginTop: 8 }}>
              <span className="trust-pill"><Icon.Shield /> Licensed & Insured</span>
              <span className="trust-pill"><Icon.Star /> {D.company.yearsServing} Yrs</span>
            </div>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li><a href="#/residential">Roofing</a></li>
              <li><a href="#/residential">HVAC</a></li>
              <li><a href="#/commercial">Commercial Projects</a></li>
              <li><a href="#/residential">Renovations</a></li>
              <li><a href="#/commercial">General Contracting</a></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="#/projects">Projects</a></li>
              <li><a href="#/insights">Insights</a></li>
              <li><a href="#/commercial">Commercial</a></li>
              <li><a href="#/residential">Residential</a></li>
              <li><a href="#/contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <div className="footer-contact">
              <a href={D.company.phoneHref} className="row"><Icon.Phone /> {D.company.phone}</a>
              <a href={D.company.emailHref} className="row"><Icon.Mail /> {D.company.email}</a>
              <a href={D.company.addressMap} target="_blank" rel="noreferrer" className="row"><Icon.Pin /> {D.company.address}</a>
              <div className="row"><Icon.Clock /> {D.company.hours}</div>
            </div>
          </div>
        </div>
        <div className="footer-bar">
          <div>© {new Date().getFullYear()} MGM Contracting Inc. All rights reserved.</div>
          <div>Serving Cocoa · Melbourne · Merritt Island · Rockledge · Viera · Titusville · Palm Bay</div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Icon, Brand, Header, Footer });
