// Reads content.json and fills every [data-section]. Empty items or sections are removed, never shown as placeholders.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const arr = a => (Array.isArray(a) ? a.filter(x => x && (typeof x !== "string" || x.trim())) : []);
  const ok = u => /^(https:|mailto:|#)/.test(u || "");
  const dot = a => arr(a).map(esc).join(" · ");
  const tags = a => (arr(a).length ? `<span class="tags">${dot(a)}</span>` : "");
  const paras = a => arr(a).map(t => `<p>${esc(t)}</p>`).join("");
  const yr = s => (String(s || "").match(/\d{4}/) || [""])[0];

  // "Be Group · 2024–2026": organisation name (before the first comma or bracket) and the years
  function meta(e) {
    const org = String(e.org || "").split(/[,(]/)[0].trim();
    const a = yr(e.start), b = yr(e.end) || String(e.end || "").trim();
    return [org, a && (b ? a + "–" + b : a)].filter(Boolean).join(" · ");
  }
  const ln = (href, label, cls = "") => (ok(href) && label ? `<a class="ln mono ${cls}" href="${esc(href)}"${href[0] === "#" ? "" : ' rel="noopener"'}>${esc(label)}</a>` : "");
  const sh = (ui, k) => (ui.sections[k] ? `<h2 class="sh"><i class="sq" aria-hidden="true"></i>${esc(ui.sections[k])}</h2>` : "");

  // one list row; with bullets it becomes a toggle (<details>), so the page stays short and works without JS
  function expRow(e) {
    const top = `<span class="rt"><span class="t serif">${esc(e.title)}</span><span class="m">${esc(meta(e))}</span></span>${e.summary ? `<span class="d">${esc(e.summary)}</span>` : ""}${tags(e.tags)}`;
    const pts = arr(e.points);
    return pts.length
      ? `<details class="row" data-anim="reveal"><summary>${top}</summary><ul class="pts">${pts.map(t => `<li>${esc(t)}</li>`).join("")}</ul></details>`
      : `<div class="row" data-anim="reveal"><div class="rt-wrap">${top}</div></div>`;
  }

  function projectRow(p, ui) {
    const link = arr(p.links).find(l => ok(l.href));
    const title = link ? `<a class="t serif ext" href="${esc(link.href)}" rel="noopener">${esc(p.title)}</a>` : `<span class="t serif">${esc(p.title)}</span>`;
    const dec = arr(p.decisions), next = arr(p.next), built = arr(p.built);
    const lab = t => (t ? `<h3 class="lab">${esc(t)}</h3>` : "");
    const body = (p.problem ? lab(ui.problemLabel) + `<p>${esc(p.problem)}</p>` : "")
      + (built.length ? lab(ui.builtLabel) + paras(built) : "")
      + (dec.length ? lab(ui.decisionsLabel) + `<dl>${dec.map(d => `<div><dt>${esc(d.title)}</dt><dd>${esc(d.body)}</dd></div>`).join("")}</dl>` : "")
      + (p.learned ? lab(ui.learnedLabel) + `<p>${esc(p.learned)}</p>` : "")
      + (next.length ? lab(ui.nextLabel) + `<p class="tags">${dot(next)}</p>` : "");
    return `<div class="row" data-anim="reveal"><div class="rt">${title}${p.meta ? `<span class="m">${esc(p.meta)}</span>` : ""}</div>
      ${p.summary ? `<p class="d">${esc(p.summary)}</p>` : ""}${arr(p.stack).length ? `<p class="tags">${dot(p.stack)}</p>` : ""}
      ${body ? `<details class="more"><summary>${esc(ui.moreLabel || "")}</summary><div class="more-body">${body}</div></details>` : ""}</div>`;
  }

  function build(c) {
    const ui = c.ui || {};
    ui.sections = ui.sections || {};
    const h = c.hero || {}, ct = c.contact || {};
    const exp = arr(c.experience).filter(e => e.title);
    const proj = arr(c.projects).filter(p => p.title), ind = arr(c.independent).filter(x => x.title && x.summary);
    const lens = arr(c.productLens).filter(r => r.skill && r.evidence);
    const sk = arr(c.skills).filter(g => g.group && arr(g.items).length);
    const edu = arr(c.education).filter(e => e.degree || e.school);
    const s = {};

    s.statement = arr(h.statement).length ? `<div data-anim="statement">${arr(h.statement).map(t => `<p class="serif">${esc(t)}</p>`).join("")}</div>` : "";
    s.about = arr(c.about && c.about.paragraphs).length ? `${sh(ui, "about")}<div class="prose" data-anim="reveal">${paras(c.about.paragraphs)}</div>` : "";
    s.experience = exp.length ? `${sh(ui, "experience")}${exp.map(expRow).join("")}` : "";
    s.work = proj.length || ind.length ? `${sh(ui, "work")}${proj.map(p => projectRow(p, ui)).join("")}${ind.map(x => `<div class="row" data-anim="reveal"><div class="rt"><span class="t serif">${esc(x.title)}</span>${x.meta ? `<span class="m">${esc(x.meta)}</span>` : ""}</div><p class="d">${esc(x.summary)}</p>${arr(x.tags).length ? `<p class="tags">${dot(x.tags)}</p>` : ""}</div>`).join("")}` : "";
    s.lens = lens.length ? `${sh(ui, "lens")}<table class="lens" data-anim="reveal"><thead><tr><th scope="col">${esc(ui.lensSkill || "")}</th><th scope="col">${esc(ui.lensEvidence || "")}</th></tr></thead><tbody>${lens.map(r => `<tr><th scope="row" class="serif">${esc(r.skill)}</th><td>${esc(r.evidence)}</td></tr>`).join("")}</tbody></table>` : "";
    s.skills = sk.length ? `${sh(ui, "skills")}<dl class="sk" data-anim="reveal">${sk.map(g => `<div><dt class="lab">${esc(g.group)}</dt><dd class="mono">${dot(g.items)}</dd></div>`).join("")}</dl>` : "";
    s.education = edu.length ? `${sh(ui, "education")}${edu.map(e => `<div class="row" data-anim="reveal"><div class="rt"><span class="t serif">${esc(e.degree)}</span><span class="m">${esc(e.year || "")}</span></div>${e.school ? `<p class="d">${esc(e.school)}</p>` : ""}</div>`).join("")}` : "";
    s.goals = arr(c.goals && c.goals.paragraphs).length ? `${sh(ui, "goals")}<div class="prose" data-anim="reveal">${paras(c.goals.paragraphs)}</div>` : "";
    const links = [ln(ct.email && "mailto:" + ct.email, ui.emailLabel), ln(ct.linkedin, ui.linkedinLabel), ln(ct.github, ui.githubLabel)].filter(Boolean);
    s.reach = links.length ? `${sh(ui, "reach")}<p class="reach" data-anim="reveal">${links.join("")}</p>${ct.email ? `<p class="mono small">${esc(ct.email)}</p>` : ""}` : "";
    s.footer = h.name ? `<p class="mono small">&copy; ${new Date().getFullYear()} ${esc(h.name)}</p>` : "";

    // sidebar: who, where, outline of the sections that exist, now note, contact links
    const secKeys = ["about", "experience", "work", "lens", "skills", "education", "goals", "reach"].filter(k => s[k] && ui.sections[k]);
    const where = arr(h.where).filter(w => w.place);
    s.side = h.name ? `<div class="who"><img class="av" src="${esc(h.avatar || "assets/img/avatar-notion.png")}" alt="" width="56" height="56"><div><h1 class="name serif">${esc(h.name)}</h1>${arr(h.roles)[0] ? `<p class="role lab">${esc(arr(h.roles)[0])}</p>` : ""}</div></div>
      ${where.length ? `<div class="blk"><p class="lab">${esc(ui.where || "")}</p><ul class="where">${where.map((w, i) => `<li${i ? "" : ' class="here"'}>${esc(w.place)}${w.note ? ` <span>· ${esc(w.note)}</span>` : ""}</li>`).join("")}</ul></div>` : ""}
      ${secKeys.length ? `<nav class="outline blk" aria-label="${esc(ui.outline || "")}"><p class="lab">${esc(ui.outline || "")}</p><ul>${secKeys.map(k => `<li><a href="#${k}" data-sec="${k}">${esc(ui.sections[k])}</a></li>`).join("")}</ul></nav>` : ""}
      ${h.now ? `<hr class="rule"><p class="now mono"><b>${esc(ui.now || "")}</b> ${esc(h.now)}</p>` : ""}
      ${links.length ? `<p class="sidelinks">${links.join("")}</p>` : ""}` : "";

    document.querySelectorAll("[data-section]").forEach(el => {
      const html = s[el.dataset.section];
      if (!html) return el.remove();
      el.innerHTML = html;
    });
    $(".skip").textContent = ui.skip || "";
    if (c.meta) {
      document.title = c.meta.title || document.title;
      const d = $('meta[name="description"]');
      if (d && c.meta.description) d.content = c.meta.description;
    }
    // The browser's own hash jump ran before this content existed; redo it now (motion.js redoes it once fonts have loaded).
    const t = location.hash && document.getElementById(location.hash.slice(1));
    if (t) t.scrollIntoView();
  }

  fetch("content.json")
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(c => { build(c); if (window.initMotion) window.initMotion(); })
    .catch(e => console.error("content.json failed to load:", e));
})();
