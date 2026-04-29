/* global React */
const { useEffect: useEffectM, useRef: useRefM, useState: useStateM, useCallback: useCallbackM } = React;

// Global scroll-triggered reveal system. One listener walks the DOM on scroll,
// adds `.in` to any .reveal / .reveal-stagger / .in-view-probe whose top crosses 92% of viewport height.
(function setupGlobalReveal() {
  if (typeof window === "undefined" || window.__mgmReveal) return;
  window.__mgmReveal = true;
  const check = () => {
    const vh = window.innerHeight;
    document.querySelectorAll(".reveal:not(.in), .reveal-stagger:not(.in), .in-view-probe:not(.in)").forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) el.classList.add("in");
    });
  };
  const raf = () => requestAnimationFrame(check);
  window.addEventListener("scroll", raf, { passive: true });
  window.addEventListener("resize", raf);
  // Also run on any DOM mutation inside #root so freshly-rendered pages get checked
  const mo = new MutationObserver(() => { raf(); });
  const boot = () => {
    const root = document.getElementById("root") || document.body;
    mo.observe(root, { childList: true, subtree: true });
    check();
    // Re-check a few times to catch late-mounting React trees
    setTimeout(check, 50);
    setTimeout(check, 200);
    setTimeout(check, 600);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

function useInView() {
  // Track whether .in was added to our element via the global system.
  const ref = useRefM(null);
  const [seen, setSeen] = useStateM(false);
  useEffectM(() => {
    if (!ref.current) return;
    if (ref.current.classList.contains("in")) { setSeen(true); return; }
    const el = ref.current;
    const mo = new MutationObserver(() => {
      if (el.classList.contains("in")) { setSeen(true); mo.disconnect(); }
    });
    mo.observe(el, { attributes: true, attributeFilter: ["class"] });
    // Safety ping
    const t = setInterval(() => {
      if (el.classList.contains("in")) { setSeen(true); clearInterval(t); mo.disconnect(); }
    }, 120);
    return () => { mo.disconnect(); clearInterval(t); };
  }, []);
  return [ref, seen];
}

function Reveal({ as = "div", children, delay = 0, stagger = false, className = "", style, ...rest }) {
  const Tag = as;
  return (
    <Tag {...rest}
      className={`${stagger ? "reveal-stagger" : "reveal"} ${className}`}
      style={{ ...(style || {}), ...(delay ? { "--reveal-delay": `${delay}s` } : {}) }}>
      {children}
    </Tag>
  );
}

function CountUp({ to, suffix = "", duration = 1600 }) {
  const [ref, inView] = useInView();
  const [val, setVal] = useStateM(0);
  useEffectM(() => {
    if (!inView) return;
    const numeric = typeof to === "number" ? to : parseFloat(String(to).replace(/[^0-9.]/g, ""));
    if (isNaN(numeric)) { setVal(to); return; }
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(eased * numeric));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setVal(numeric);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  // For CountUp, we need a span that participates in the .reveal->.in flow so we know when in view.
  // Easiest: mark this span itself as .reveal so the global system toggles .in on it.
  return <span ref={ref} className="in-view-probe" style={{ display: "inline-block" }}>{typeof to === "string" && isNaN(parseFloat(to)) ? to : `${val}${suffix}`}</span>;
}

Object.assign(window, { Reveal, CountUp, useInView });
