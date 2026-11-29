// Reads content.json and fills every [data-section]. Empty items or sections are removed, never shown as placeholders.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const arr = a => (Array.isArray(a) ? a.filter(x => x && (typeof x !== "string" || x.trim())) : []);
  const ok = u => /^(https:|mailto:|#)/.test(u || "");
  // Shared with motion.js so counters end on exactly the text that is in the page.
  window.fmt = (n, d = 0, p = "", s = "") => p + n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }) + s;

  const head = (ui, key, title) => {
    const e = ui.eyebrow[key], t = title || ui.title[key];
    return (e ? `<p class="micro">${esc(e)}</p>` : "") + (t ? `<h2 data-anim="title">${esc(t)}</h2>` : "");
  };
  const paras = (a, cls = "") => arr(a).map((t, i) => `<p${i === 0 && cls ? ` class="${cls}"` : ""}>${esc(t)}</p>`).join("");
  const link = l => (l && l.label && ok(l.href) ? `<a href="${esc(l.href)}"${l.href[0] === "#" ? "" : ' rel="noopener"'}>${esc(l.label)}</a>` : "");
  const chips = a => arr(a).map(t => `<li>${esc(t)}</li>`).join("");
  const sub = (label, html) => (html ? `<div data-anim="reveal">${label ? `<h3>${esc(label)}</h3>` : ""}${html}</div>` : "");

  function project(p, ui) {
    const built = arr(p.built), dec = arr(p.decisions), next = arr(p.next), stats = arr(p.stats);
    const left = sub(ui.problemLabel, p.problem ? `<p>${esc(p.problem)}</p>` : "")
      + sub(ui.builtLabel, built.map(t => `<p>${esc(t)}</p>`).join(""));
    const right = sub(ui.decisionsLabel, dec.length ? `<dl>${dec.map(d => `<div><dt>${esc(d.title)}</dt><dd>${esc(d.body)}</dd></div>`).join("")}</dl>` : "")
      + sub("", p.learned ? `<p class="lead"><span class="micro">${esc(ui.learnedLabel || "")}</span><br>${esc(p.learned)}</p>` : "")
      + sub(ui.nextLabel, next.length ? `<ul class="tools">${chips(next)}</ul>` : "");
    const nums = stats.length ? `<div class="stats">${stats.map(s => `<div class="stat" data-anim="reveal"><b data-count data-v="${s.value}" data-d="${s.decimals || 0}" data-p="${esc(s.prefix || "")}" data-s="${esc(s.suffix || "")}">${window.fmt(+s.value, s.decimals || 0, s.prefix || "", s.suffix || "")}</b><span class="micro">${esc(s.label)}</span></div>`).join("")}</div>
      ${ui.sampleNote ? `<p class="micro note" data-anim="reveal">${esc(ui.sampleNote)}</p>` : ""}` : "";
    return `${head(ui, "project", p.title)}
      ${p.summary ? `<p class="lead proj-lead" data-anim="reveal">${esc(p.summary)}</p>` : ""}
      ${arr(p.stack).length ? `<ul class="tools" data-anim="reveal">${chips(p.stack)}</ul>` : ""}
      ${left || right ? `<div class="proj-cols"><div>${left}</div><div>${right}</div></div>` : ""}
      ${nums}
      ${arr(p.links).map(link).filter(Boolean).map(l => `<p class="proj-link" data-anim="reveal">${l.replace("<a ", '<a class="more" ')}</p>`).join("")}`;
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
    // spans are joined with a real space so the name reads "Nickie Tran" in text, search and screen readers
    s.hero = h.name ? `<div class="main"><h1 data-anim="name" aria-label="${esc(h.name)}">${names.map(n => `<span>${esc(n)}</span>`).join(" ")}</h1>
      <div class="row hero-in"><div><p class="role">${esc(arr(h.roles).join(" · "))}</p>${h.tagline ? `<p class="tag">${esc(h.tagline)}</p>` : ""}${h.status ? `<p class="micro status">${esc(h.status)}</p>` : ""}</div>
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
    // The browser's own hash jump ran before this content existed; redo it now (motion.js redoes it again for ScrollSmoother).
    const t = location.hash && document.getElementById(location.hash.slice(1));
    if (t) t.scrollIntoView();
  }

  fetch("content.json")
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(c => { build(c); if (window.initMotion) window.initMotion(); })
    .catch(e => console.error("content.json failed to load:", e));
})();
