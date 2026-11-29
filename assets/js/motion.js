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
  const once = t => ({ trigger: t, start: "top 85%", once: true });

  g.registerPlugin(...["ScrollTrigger", "ScrollSmoother", "ScrollToPlugin", "Observer", "SplitText", "CustomEase"].filter(have).map(n => window[n]));

  // One brand ease for everything: slow, no bounce.
  const calm = have("CustomEase") ? CustomEase.create("calm", "0.22,1,0.36,1") : "power3.out";
  g.defaults({ ease: calm, duration: 1.6 });

  // Nav links: smooth jump (ScrollTo). Works in reduced motion too, with duration 0.
  function navLinks() {
    if (!have("ScrollToPlugin")) return;
    $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
      const t = a.hash && document.getElementById(a.hash.slice(1));
      if (!t) return;
      e.preventDefault();
      g.to(window, { duration: reduced() ? 0 : 1.6, scrollTo: { y: t, offsetY: a.hash === "#top" ? 0 : 56 } });
    }));
  }

  function hero() {
    if ($("[data-anim=name]") && have("SplitText")) {
      const s = SplitText.create("[data-anim=name] span", { type: "chars" });
      g.from(s.chars, { opacity: 0, y: 40, duration: 2, stagger: .07 });
    }
    g.from(".hero-in > *, #nav", { opacity: 0, y: 14, duration: 1.4, stagger: .15, delay: 1 });
  }

  function reveals() {
    $$("[data-anim=title]").forEach(el => {
      if (!have("SplitText")) return g.from(el, { y: 24, opacity: 0, scrollTrigger: once(el) });
      const s = SplitText.create(el, { type: "lines", mask: "lines" });
      g.from(s.lines, { yPercent: 110, duration: 1.8, stagger: .12, scrollTrigger: once(el) });
    });
    $$("[data-anim=reveal]").forEach(el => {
      const i = [...el.parentNode.children].indexOf(el);
      g.from(el, { y: 24, opacity: 0, delay: Math.min(i, 4) * .1, scrollTrigger: once(el) });
    });
  }

  // Stat counters: core tween with snap, each counts up once when it scrolls into view.
  function counters() {
    const fmt = window.fmt, els = $$("[data-count]");
    const final = els.map(el => el.textContent);
    els.forEach(el => {
      const v = +el.dataset.v, d = +el.dataset.d, o = { n: 0 };
      el.textContent = fmt(0, d, el.dataset.p, el.dataset.s);
      ScrollTrigger.create({
        trigger: el, start: "top 90%", once: true,
        onEnter: () => g.to(o, { n: v, duration: 2.4, snap: { n: 1 / 10 ** d }, onUpdate: () => (el.textContent = fmt(o.n, d, el.dataset.p, el.dataset.s)) })
      });
    });
    return () => els.forEach((el, i) => (el.textContent = final[i]));
  }

  // Nav: solid after the hero, hides on scroll down and returns on scroll up (Observer); progress bar.
  function nav() {
    ScrollTrigger.create({ start: 60, end: "max", toggleClass: { targets: "#nav", className: "solid" } });
    g.to("#progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: .3 } });
    if (!have("Observer")) return;
    const nv = $("#nav"), vis = on => g.to(nv, { yPercent: on ? 0 : -100, duration: .8, overwrite: "auto" });
    Observer.create({
      type: "wheel,touch,scroll", tolerance: 12,
      onDown: () => scrollY > 200 && vis(false), // Observer's "down" = page scrolling down (checked in browser)
      onUp: () => vis(true)
    });
    nv.addEventListener("focusin", () => vis(true));
  }

  navLinks();

  document.fonts.ready.then(() => {
    g.matchMedia().add({
      motion: "(prefers-reduced-motion: no-preference)",
      smooth: "(min-width: 768px) and (hover: hover) and (prefers-reduced-motion: no-preference)"
    }, ctx => {
      const { motion, smooth } = ctx.conditions;
      if (!motion) return; // reduced motion: no smoother, everything stays at its final state
      const sm = smooth && have("ScrollSmoother") ? ScrollSmoother.create({ wrapper: "#smooth-wrapper", content: "#smooth-content", smooth: 1.2 }) : null;
      hero();
      reveals();
      nav();
      const undo = counters();
      // Landing on /#section: after layout settles, put the smoother (or the page) on that section.
      const t = location.hash && document.getElementById(location.hash.slice(1));
      if (t) { ScrollTrigger.refresh(); sm ? sm.scrollTo(t, false, "top top") : t.scrollIntoView(); }
      return undo;
    });
  });
};
