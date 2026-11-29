// Reads content.json and fills every [data-section]. Empty items or sections are removed, never shown as placeholders.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const arr = a => (Array.isArray(a) ? a.filter(x => x && (typeof x !== "string" || x.trim())) : []);
  const ok = u => /^(https:|mailto:|#)/.test(u || "");
  const pad = n => String(n).padStart(2, "0");
  // Shared with motion.js so counters end on exactly the text that is in the page.
  window.fmt = (n, d = 0, p = "", s = "") => p + n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }) + s;

  const head = (ui, key, title) => {
    const e = ui.eyebrow[key], t = title || ui.title[key];
    return (e ? `<p class="micro">${esc(e)}</p>` : "") + (t ? `<h2 data-anim="title">${esc(t)}</h2>` : "");
  };
  const paras = (a, cls = "") => arr(a).map((t, i) => `<p${i === 0 && cls ? ` class="${cls}"` : ""}>${esc(t)}</p>`).join("");
  const link = l => (l && l.label && ok(l.href) ? `<a href="${esc(l.href)}"${l.href[0] === "#" ? "" : ' rel="noopener"'}>${esc(l.label)}</a>` : "");
  const chips = a => arr(a).map(t => `<li>${esc(t)}</li>`).join("");

  const ICON = {
    sheet: "M6 8h36v32H6z M6 19h36 M6 29h36 M18 8v32 M30 8v32",
    code: "M19 15L9 24l10 9 M29 15l10 9-10 9 M26 11l-4 26",
    check: "M9 25l10 10 20-22"
  };
  const FLOW = [[60, 110, 60, 146], [220, 50, 220, 26], [380, 170, 380, 206], [540, 110, 540, 146]];

  function stat(s) {
    const a = `data-count data-v="${s.value}" data-d="${s.decimals || 0}" data-p="${esc(s.prefix || "")}" data-s="${esc(s.suffix || "")}"`;
    return { a, text: window.fmt(+s.value, s.decimals || 0, s.prefix || "", s.suffix || "") };
  }

  function flowSvg(ui) {
    const labels = arr(ui.flow);
    const nodes = FLOW.slice(0, labels.length).map((p, i) =>
      `<circle class="node" data-anim="node" cx="${p[0]}" cy="${p[1]}" r="11"/><text x="${p[2]}" y="${p[3]}" text-anchor="middle">${esc(labels[i])}</text>`).join("");
    return `<svg class="flow" viewBox="0 0 600 230" role="img" aria-label="${esc(labels.join(" to "))}">
      <path id="flowpath" data-anim="path" d="M60 110 C130 110 150 50 220 50 S310 170 380 170 S470 110 540 110"/>
      ${nodes}<g id="token" data-anim="token"><circle r="9"/></g></svg>`;
  }

  function project(p, ui) {
    const steps = arr(ui.steps);
    const built = arr(p.built), dec = arr(p.decisions), next = arr(p.next);
    const stats = arr(p.stats), tray = stats.find(s => s.tray), grid = stats.filter(s => !s.tray);
    const body = [
      p.problem ? `<p>${esc(p.problem)}</p>` : "",
      built[0] ? `<p>${esc(built[0])}</p>` : "",
      built[1] ? `<p>${esc(built[1])}</p>` : "",
      dec.length ? `<dl>${dec.map(d => `<div><dt>${esc(d.title)}</dt><dd>${esc(d.body)}</dd></div>`).join("")}</dl>` : "",
      `${ui.outputLine ? `<p class="type" data-anim="line">${esc(ui.outputLine)}</p>` : ""}${ui.sampleNote ? `<p class="micro">${esc(ui.sampleNote)}</p>` : ""}`,
      `${p.learned ? `<p class="lead"><span class="micro">${esc(ui.learnedLabel || "")}</span><br>${esc(p.learned)}</p>` : ""}${next.length ? `<ul class="list">${chips(next)}</ul>` : ""}`
    ];
    const items = steps.map((t, i) => body[i] ? `<li class="step" data-anim="step"><span class="micro">${pad(i + 1)} / ${pad(steps.length)}</span><h3>${esc(t)}</h3>${body[i]}</li>` : "").join("");
    const views = arr(p.views);
    const flow = `<div class="layer" data-layer="flow">
      <div class="flow-top">
        <svg class="icon" viewBox="0 0 48 48" aria-hidden="true"><path id="ic" data-anim="icon" d="${ICON.sheet}"/><defs><path id="ic-code" d="${ICON.code}"/><path id="ic-check" d="${ICON.check}"/></defs></svg>
        ${views.length ? `<div class="views" role="group">${views.map((v, i) => `<button type="button" data-view="${i}" aria-pressed="${i === 0}">${i === 0 ? '<span class="pill" data-anim="pill"></span>' : ""}<span>${esc(v.label)}</span></button>`).join("")}</div>` : ""}
      </div>
      ${views.map((v, i) => `<ul class="tools" data-tools="${i}"${i ? " hidden" : ""}>${chips(v.tools)}</ul>`).join("")}
      ${flowSvg(ui)}</div>`;
    const results = `<div class="layer" data-layer="results">
      <div class="stats">${grid.map(s => { const x = stat(s); return `<div class="stat"><b ${x.a}>${x.text}</b><span class="micro">${esc(s.label)}</span></div>`; }).join("")}</div>
      ${tray ? `<div class="tray" data-anim="tray"><p class="micro"><span ${stat(tray).a}>${stat(tray).text}</span> ${esc(tray.label)}</p><div class="cards" aria-hidden="true">${"<i data-anim=\"card\"></i>".repeat(Math.max(0, Math.round(tray.value)))}</div></div>` : ""}</div>`;
    const c = p.compare || {}, b = c.before || {}, a = c.after || {};
    const col = (o, cls) => `<div class="pane ${cls}"><p class="micro">${esc(o.label || "")}</p><ul>${chips(o.items)}</ul></div>`;
    const cmp = arr(b.items).length && arr(a.items).length ? `<div class="cmpwrap" data-anim="reveal"><h3>${esc(ui.compareTitle || "")}</h3>
      <div class="cmp" data-anim="cmp">${col(b, "before")}${col(a, "after")}
      <div class="handle" data-anim="handle" role="slider" tabindex="0" aria-label="${esc(ui.compareHint || "")}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" hidden></div></div>
      <p class="micro">${esc(ui.compareHint || "")}</p></div>` : "";
    return `<div class="proj-head"><div>${head(ui, "project", p.title)}
      ${p.summary ? `<p class="lead" data-anim="reveal">${esc(p.summary)}</p>` : ""}
      ${arr(p.stack).length ? `<ul class="tools" data-anim="reveal">${chips(p.stack)}</ul>` : ""}
      ${arr(p.links).map(link).filter(Boolean).map(l => `<p data-anim="reveal">${l.replace("<a ", '<a class="more" ')}</p>`).join("")}</div></div>
      <div class="story" data-anim="story"><div class="story-in"><i class="prog" data-anim="storyprog"></i>
        <ol class="steps">${items}</ol><div class="stage">${flow}${results}</div></div></div>${cmp}`;
  }

  function build(c) {
    const ui = c.ui || {};
    ui.eyebrow = ui.eyebrow || {};
    ui.title = ui.title || {};
    const proj = arr(c.projects)[0];
    const h = c.hero || {}, ct = c.contact || {};
    const exp = arr(c.experience).filter(e => e.title), edu = arr(c.education).filter(e => e.degree || e.school);
    const sk = arr(c.skills).filter(g => g.group && arr(g.items).length);
    const lens = arr(c.productLens).filter(r => r.skill && r.evidence);
    const dates = e => [e.start, e.end].filter(Boolean).join(" – ");
    const s = {};

    const names = (h.name || "").split(/\s+/);
    s.hero = h.name ? `<div class="main"><h1 data-anim="name" aria-label="${esc(h.name)}">${names.map((n, i) => `<span>${esc(n)}</span>`).join("")}</h1>
      <div class="row hero-in"><div><p class="role" data-anim="role" data-roles="${esc(JSON.stringify(arr(h.roles)))}" aria-label="${esc(arr(h.roles).join(", "))}">${esc(arr(h.roles)[0] || "")}</p>${h.tagline ? `<p class="tag">${esc(h.tagline)}</p>` : ""}${h.status ? `<p class="micro status">${esc(h.status)}</p>` : ""}</div>
      <div class="side"><img class="avatar" src="assets/img/avatar.jpg" alt="Portrait of ${esc(h.name)}" width="200" height="200" fetchpriority="high">
      <div class="links">${arr(h.cta).map(link).join("")}</div></div></div></div>` : "";
    s.about = arr(c.about && c.about.paragraphs).length ? `<div class="cols"><div>${head(ui, "about")}</div><div class="copy" data-anim="reveal">${paras(c.about.paragraphs, "lead")}</div></div>` : "";
    s.project = proj ? project(proj, ui) : "";
    s.lens = lens.length ? `${head(ui, "lens")}<div class="lens"><div class="lens-h micro" aria-hidden="true"><span>${esc(ui.lensSkill || "")}</span><span>${esc(ui.lensEvidence || "")}</span></div>${lens.map(r => `<div class="lens-r" data-anim="reveal"><h3>${esc(r.skill)}</h3><p>${esc(r.evidence)}</p></div>`).join("")}</div>` : "";
    s.skills = sk.length ? `${head(ui, "skills")}<div class="groups">${sk.map(g => `<div data-anim="reveal"><h3 class="micro">${esc(g.group)}</h3><ul class="chips">${chips(g.items)}</ul></div>`).join("")}</div>` : "";
    s.experience = exp.length ? `${head(ui, "experience")}<div class="exp">${exp.map(e => `<div class="exp-r" data-anim="reveal"><div><h3>${esc(e.title)}</h3>${e.org ? `<p class="org">${esc(e.org)}</p>` : ""}${dates(e) ? `<p class="micro">${esc(dates(e))}</p>` : ""}</div>${arr(e.points).length ? `<ul class="pts">${chips(e.points)}</ul>` : "<div></div>"}</div>`).join("")}</div>` : "";
    const ind = arr(c.independent).filter(x => x.title && x.summary);
    s.independent = ind.length ? `${head(ui, "independent")}<div class="indep-g">${ind.map(x => `<article class="card" data-anim="reveal">${x.meta ? `<p class="micro">${esc(x.meta)}</p>` : ""}<h3>${esc(x.title)}</h3><p>${esc(x.summary)}</p></article>`).join("")}</div>` : "";
    s.education = edu.length ? `${head(ui, "education")}<div class="edu-g">${edu.map(e => `<div class="item" data-anim="reveal"><h3>${esc(e.degree)}</h3><p>${esc([e.school, e.year].filter(Boolean).join(", "))}</p></div>`).join("")}</div>` : "";
    s.goals = arr(c.goals && c.goals.paragraphs).length ? `<div class="cols"><div>${head(ui, "goals")}</div><div class="copy" data-anim="reveal">${paras(c.goals.paragraphs, "lead")}</div></div>` : "";
    const links = [[ct.email && "mailto:" + ct.email, ui.emailLabel], [ct.linkedin, ui.linkedinLabel], [ct.github, ui.githubLabel]].filter(l => l[0] && l[1]);
    s.contact = links.length ? `${head(ui, "contact")}<div class="links" data-anim="reveal">${links.map(l => link({ href: l[0], label: l[1] })).join("")}</div>${ct.email ? `<p class="mail" data-anim="reveal">${esc(ct.email)}</p>` : ""}${ct.location ? `<p class="micro" data-anim="reveal">${esc(ct.location)}</p>` : ""}` : "";
    s.footer = h.name ? `<p class="micro">&copy; ${new Date().getFullYear()} ${esc(h.name)}</p>` : "";

    document.querySelectorAll("[data-section]").forEach(el => {
      const k = el.dataset.section, html = s[k];
      if (!html) return el.remove();
      el.innerHTML = k === "hero" || k === "footer" ? html : `<div class="wrap">${html}</div>`;
    });
    const navItems = arr(ui.nav).filter(n => $("#" + n.id));
    $("#nav").innerHTML = `<a class="micro brand" href="#top">${esc(h.name || "")}</a><span class="micro links-nav">${navItems.map(n => `<a href="#${esc(n.id)}"${/^(project|contact)$/.test(n.id) ? ' class="k"' : ""}>${esc(n.label)}</a>`).join("")}</span>`;
    $(".skip").textContent = ui.skip || "";
    if (c.meta) {
      document.title = c.meta.title || document.title;
      const d = $('meta[name="description"]');
      if (d && c.meta.description) d.content = c.meta.description;
    }
    document.querySelectorAll("[data-view]").forEach(b => b.addEventListener("click", () => window.setView(+b.dataset.view)));
  }

  // Instant view switch; motion.js replaces this with a Flip version.
  window.setView = i => {
    document.querySelectorAll("[data-view]").forEach(b => {
      const on = +b.dataset.view === i;
      b.setAttribute("aria-pressed", on);
      if (on) { const p = $(".pill"); if (p) b.prepend(p); }
    });
    document.querySelectorAll("[data-tools]").forEach(u => (u.hidden = +u.dataset.tools !== i));
  };

  fetch("content.json")
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(c => { build(c); if (window.initMotion) window.initMotion(); })
    .catch(e => console.error("content.json failed to load:", e));
})();
