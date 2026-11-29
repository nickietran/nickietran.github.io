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
  const ink = () => getComputedStyle(document.documentElement).getPropertyValue("--ink").trim();
  const once = t => ({ trigger: t, start: "top 85%", once: true });

  g.registerPlugin(...["ScrollTrigger", "ScrollSmoother", "ScrollToPlugin", "Observer", "SplitText", "ScrambleTextPlugin", "TextPlugin", "DrawSVGPlugin",
    "MotionPathPlugin", "MorphSVGPlugin", "Flip", "Draggable", "InertiaPlugin", "Physics2DPlugin", "PhysicsPropsPlugin", "CustomEase", "CustomWiggle", "EasePack"]
    .filter(have).map(n => window[n]));

  // One brand ease for everything: slow, no bounce.
  const calm = have("CustomEase") ? CustomEase.create("calm", "0.22,1,0.36,1") : "power3.out";
  g.defaults({ ease: calm, duration: 1.6 });
  // CustomBounce is not loaded on purpose: bounce is off-brand for a calm page. Wiggle is a barely-there settle.
  const soft = have("CustomWiggle") ? CustomWiggle.create("soft", { wiggles: 3, type: "easeOut" }) : calm;

  /* ---------- always on (interaction, not decoration) ---------- */

  function navLinks() {
    if (!have("ScrollToPlugin")) return;
    $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
      const t = a.hash && $(a.hash);
      if (!t) return;
      e.preventDefault();
      g.to(window, { duration: reduced() ? 0 : 1.6, scrollTo: { y: t, offsetY: a.hash === "#top" ? 0 : 56 } });
    }));
  }

  // View toggle: Flip slides the pill, tool chips fade in.
  function views() {
    if (!have("Flip")) return;
    window.setView = i => {
      const pill = $("[data-anim=pill]"), btns = $$("[data-view]");
      if (!pill || !btns[i] || btns[i].contains(pill)) return;
      const state = Flip.getState(pill);
      btns[i].prepend(pill);
      btns.forEach(b => b.setAttribute("aria-pressed", b === btns[i]));
      $$("[data-tools]").forEach(u => (u.hidden = +u.dataset.tools !== i));
      Flip.from(state, { duration: reduced() ? 0 : 1 });
      if (!reduced()) g.from(`[data-tools="${i}"] li`, { opacity: 0, y: 8, stagger: .06, duration: .9 });
    };
  }

  // Before/after slider: Draggable + Inertia, also arrow keys on the handle.
  function slider() {
    const box = $("[data-anim=cmp]"), h = $("[data-anim=handle]");
    if (!box || !h || !have("Draggable")) return;
    let w = 0, pct = 50, d;
    const show = () => {
      box.style.setProperty("--x", pct + "%");
      h.setAttribute("aria-valuenow", Math.round(pct));
    };
    const place = () => { w = box.clientWidth; g.set(h, { x: w * pct / 100 }); d && d.applyBounds({ minX: 0, maxX: w }); show(); };
    box.classList.add("on");
    h.hidden = false;
    w = box.clientWidth;
    g.set(h, { x: w / 2 });
    let goal = 50; // where a key tween is heading, so fast repeated presses add up
    const move = x => { pct = g.utils.clamp(0, 100, x / w * 100); show(); };
    const drag = x => { move(x); goal = pct; };
    d = Draggable.create(h, {
      type: "x", bounds: { minX: 0, maxX: w }, inertia: have("InertiaPlugin") && !reduced(), throwResistance: 3000,
      onDrag() { drag(this.x); }, onThrowUpdate() { drag(this.x); }
    })[0];
    h.addEventListener("keydown", e => {
      const k = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[e.key];
      const to = e.key === "Home" ? 0 : e.key === "End" ? 100 : k != null ? g.utils.clamp(0, 100, goal + k) : null;
      if (to == null) return;
      e.preventDefault();
      goal = to;
      g.to(h, { x: w * to / 100, duration: reduced() ? 0 : .6, overwrite: true, onUpdate: () => move(g.getProperty(h, "x")), onComplete: () => d.update() });
    });
    addEventListener("resize", place);
    ScrollTrigger.addEventListener("refresh", place);
  }

  /* ---------- motion effects ---------- */

  function hero() {
    const name = $("[data-anim=name]");
    if (name && have("SplitText")) {
      const s = SplitText.create("[data-anim=name] span", { type: "chars" });
      g.from(s.chars, { opacity: 0, y: 40, duration: 2, stagger: .07 });
    }
    g.from(".hero-in > *, #nav", { opacity: 0, y: 14, duration: 1.4, stagger: .15, delay: 1 });
    const role = $("[data-anim=role]");
    if (role && have("ScrambleTextPlugin")) {
      const roles = JSON.parse(role.dataset.roles || "[]");
      let i = 0;
      if (roles.length < 2) return;
      const id = setInterval(() => g.to(role, { duration: 1.8, ease: "none", scrambleText: { text: roles[++i % roles.length], chars: "lowerCase", speed: .35 } }), 4500);
      return () => clearInterval(id);
    }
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

  // Nav: solid after the hero, hides on scroll down, returns on scroll up (Observer).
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

  // Results: counters (core tween + snap), typed line (TextPlugin), flagged cards drop (Physics2D + PhysicsProps).
  function results() {
    const counts = $$("[data-count]"), line = $("[data-anim=line]"), cards = $$("[data-anim=card]");
    const full = line ? line.textContent : "";
    const G = 250, T = 1.2, D = .5 * G * T * T;       // fall distance so a card lands exactly where it sits
    const fmt = window.fmt;
    counts.forEach(el => (el.textContent = fmt(0, +el.dataset.d, el.dataset.p, el.dataset.s)));
    if (line) line.textContent = "";
    g.set(cards, { y: -D, opacity: 0 });
    const count = () => counts.forEach(el => {
      const v = +el.dataset.v, d = +el.dataset.d, o = { n: 0 };
      g.to(o, { n: v, duration: 2.4, snap: { n: 1 / 10 ** d }, onUpdate: () => (el.textContent = fmt(o.n, d, el.dataset.p, el.dataset.s)) });
    });
    const type = () => line && have("TextPlugin") ? g.to(line, { text: full, duration: 2.2, ease: "none" }) : line && (line.textContent = full);
    const drop = () => cards.forEach((c, i) => {
      g.to(c, { opacity: 1, duration: .4, delay: i * .2 });
      if (!have("Physics2DPlugin")) return g.to(c, { y: 0, duration: 1.6, delay: i * .2 });
      g.to(c, {
        physics2D: { velocity: 0, angle: 90, gravity: G }, duration: T, delay: i * .2, ease: "none",
        ...(have("PhysicsPropsPlugin") && { physicsProps: { rotation: { velocity: i % 2 ? 4 : -4, friction: .3 } } }),
        onComplete: () => { g.set(c, { y: 0 }); g.to(c, { rotation: 0, duration: 1.4, ease: soft }); }
      });
    });
    return { count, type, drop, all() { count(); type(); drop(); } };
  }

  function story(pin) {
    const st = $("[data-anim=story]");
    if (!st) return;
    const steps = $$("[data-anim=step]"), flow = $("[data-layer=flow]"), res = $("[data-layer=results]");
    const r = results(), N = steps.length;
    if (!pin || N !== 6 || !flow || !res) {
      // stacked steps with light reveals
      steps.forEach(el => g.from(el, { y: 24, opacity: 0, scrollTrigger: once(el) }));
      const line = $("[data-anim=line]");
      if (line) ScrollTrigger.create({ trigger: line, start: "top 85%", once: true, onEnter: r.type });
      if (res) ScrollTrigger.create({ trigger: res, start: "top 80%", once: true, onEnter: () => { r.count(); r.drop(); } });
      return;
    }
    st.classList.add("pinned");
    const path = $("#flowpath"), tok = $("#token"), nodes = $$("[data-anim=node]"), ic = $("#ic"), prog = $("[data-anim=storyprog]");
    const tl = g.timeline({ defaults: { ease: calm } });
    steps.forEach((el, i) => {
      if (!i) return;
      tl.to(steps[i - 1], { autoAlpha: 0, y: -24, duration: .35 }, i - .05)
        .fromTo(el, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: .5 }, i + .15);
    });
    tl.fromTo(prog, { scaleX: 0 }, { scaleX: 1, duration: N, ease: "none" }, 0);
    // Flow: line draws, token rides it and rests at each node (SlowMo from EasePack).
    if (path && have("DrawSVGPlugin") && have("MotionPathPlugin") && tok) {
      const mp = (s, e) => ({ path, align: path, alignOrigin: [.5, .5], start: s, end: e });
      const slow = have("EasePack") ? "slow(0.5,0.5,false)" : "none";
      g.set(tok, { motionPath: mp(0, .001), opacity: 1 });
      [[0, .33], [.33, .66], [.66, 1]].forEach(([a, b], k) => {
        const t = 1 + k * .9;
        tl.fromTo(path, { drawSVG: `0% ${a * 100}%` }, { drawSVG: `0% ${b * 100}%`, duration: .8, ease: slow }, t)
          .to(tok, { motionPath: mp(a, b), duration: .8, ease: slow }, t)
          .to(nodes[k], { fill: ink(), duration: .4 }, t)
          .to(nodes[k + 1], { fill: ink(), duration: .4 }, t + .8);
      });
    }
    // Step icon: spreadsheet -> code -> check.
    if (ic && have("MorphSVGPlugin")) tl.to(ic, { morphSVG: "#ic-code", duration: .6 }, 2).to(ic, { morphSVG: "#ic-check", duration: .6 }, 3);
    tl.to(flow, { autoAlpha: 0, duration: .35 }, 4).fromTo(res, { autoAlpha: 0 }, { autoAlpha: 1, duration: .5 }, 4.15);
    let cur = 0, played = false;
    ScrollTrigger.create({
      animation: tl, trigger: st, start: "top top", end: () => "+=" + innerHeight * N * .7,
      pin: $(".story-in"), scrub: 1, invalidateOnRefresh: true,
      onUpdate: self => {
        const i = Math.min(N - 1, Math.floor(self.progress * N));
        if (i === cur) return;
        cur = i;
        window.setView && window.setView(i >= 2 && i < 4 ? 1 : 0);
        if (i >= 4 && !played) { played = true; r.all(); }
      }
    });
    return () => st.classList.remove("pinned");
  }

  /* ---------- wire up ---------- */
  navLinks();
  views();
  slider();

  document.fonts.ready.then(() => {
    g.matchMedia().add({
      motion: "(prefers-reduced-motion: no-preference)",
      smooth: "(min-width: 768px) and (hover: hover) and (prefers-reduced-motion: no-preference)",
      pin: "(min-width: 768px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)"
    }, ctx => {
      const { motion, smooth, pin } = ctx.conditions;
      if (!motion) return; // reduced motion: no smoother, no pin, no physics; everything stays at its final state
      if (smooth && have("ScrollSmoother")) ScrollSmoother.create({ wrapper: "#smooth-wrapper", content: "#smooth-content", smooth: 1.2 });
      const undo = [hero(), story(pin)].filter(Boolean);
      reveals();
      nav();
      return () => undo.forEach(f => f());
    });
  });
};
