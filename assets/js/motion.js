// All GSAP effects. render.js calls initMotion() after content is on the page.
// Effects bind to data-anim attributes and skip quietly when a target or plugin is missing.
// Content is fully visible by default; start states are set here, in JS only.
window.initMotion = () => {
  const g = window.gsap;
  if (!g || !window.ScrollTrigger || window.__motion) return;
  window.__motion = true;

  const have = n => !!window[n];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => g.utils.toArray(s, r);
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const once = t => ({ trigger: t, start: "top 90%", once: true });

  g.registerPlugin(...["ScrollTrigger", "ScrollToPlugin", "SplitText", "CustomEase"].filter(have).map(n => window[n]));

  // One brand ease for everything: slow, no bounce.
  g.defaults({ ease: have("CustomEase") ? CustomEase.create("calm", "0.22,1,0.36,1") : "power3.out", duration: 1.4 });

  /* ---------- always on: navigation state, not decoration ---------- */

  // Anchor links (sidebar outline etc.): smooth jump with ScrollTo, instant in reduced motion.
  function jumps() {
    if (!have("ScrollToPlugin")) return;
    $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
      const t = a.hash && document.getElementById(a.hash.slice(1));
      if (!t) return;
      e.preventDefault();
      g.to(window, { duration: reduced() ? 0 : 1.2, scrollTo: { y: t, offsetY: 24 } });
      history.replaceState(null, "", a.hash);
    }));
  }

  // Sidebar outline: the section in view is highlighted (ScrollTrigger).
  function outline() {
    const links = $$(".outline a");
    if (!links.length) return;
    const set = a => links.forEach(l => { const on = l === a; l.classList.toggle("on", on); on ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current"); });
    // active = last section whose top is above 35% of the viewport; at the very bottom, the last one
    const update = () => {
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      let cur = null;
      links.forEach(a => { const s = document.getElementById(a.dataset.sec); if (s && s.getBoundingClientRect().top < innerHeight * .35) cur = a; });
      set(atEnd ? links[links.length - 1] : cur);
    };
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    ScrollTrigger.addEventListener("refresh", update);
    update();
  }

  /* ---------- motion effects (skipped for reduced motion) ---------- */

  function intro() {
    const st = $$("[data-anim=statement] p");
    if (st.length && have("SplitText")) {
      const s = SplitText.create(st, { type: "lines", mask: "lines" });
      g.from(s.lines, { yPercent: 105, duration: 1.6, stagger: .12, delay: .2 });
    }
    g.from(".side > *", { opacity: 0, y: 12, duration: 1.2, stagger: .1 });
  }

  function reveals() {
    $$("[data-anim=reveal], .sh").forEach(el => g.from(el, { y: 20, opacity: 0, scrollTrigger: once(el) }));
  }

  // <details> keeps working natively (keyboard, no JS). With motion on, open and close animate the height.
  function toggles() {
    const undo = [];
    $$("details").forEach(d => {
      const s = d.querySelector(":scope > summary");
      if (!s) return;
      const on = e => {
        e.preventDefault();
        const cur = d.offsetHeight, opening = !d.open || d._closing;
        if (d._tw) { d._tw.kill(); d.style.height = ""; }
        let to;
        if (opening) {
          d._closing = false;
          const closed = d.open ? (d.open = false, d.offsetHeight) : cur;
          d.open = true;
          to = d.offsetHeight;
          d._tw = g.fromTo(d, { height: d.open && cur > closed ? cur : closed }, { height: to, onComplete: end });
        } else {
          d._closing = true;
          d.open = false; to = d.offsetHeight; d.open = true;
          d._tw = g.fromTo(d, { height: cur }, { height: to, onComplete: () => { d.open = false; end(); } });
        }
        d.style.overflow = "hidden";
      };
      const end = () => { d._closing = false; d.style.height = d.style.overflow = ""; ScrollTrigger.refresh(); };
      s.addEventListener("click", on);
      undo.push(() => { s.removeEventListener("click", on); d.style.height = d.style.overflow = ""; });
    });
    return () => undo.forEach(f => f());
  }

  jumps();
  outline();

  document.fonts.ready.then(() => {
    g.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      intro();
      reveals();
      const undo = toggles();
      return undo;
    });
    // Landing on /#section: put the page on that section once fonts and masks have settled.
    const t = location.hash && document.getElementById(location.hash.slice(1));
    if (t) { ScrollTrigger.refresh(); t.scrollIntoView(); }
  });
};
