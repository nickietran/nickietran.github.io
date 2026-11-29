# nickietran.github.io — Build Spec

Status: draft v1 (2026-11-28). Owner: Nickie Tran. Any change to this spec is logged in the Changelog at the bottom.

## 1. Goal and audience

A one-page portfolio for **Nickie Tran** that works for two readers:

1. **Product Owner / Product Manager recruiters and hiring managers.**
2. **Graduate admissions committees** (MBA and software-management programs).

Positioning (v1.5, replaces "payroll professional who works like a product owner"): *a product professional with 7+ years in consumer growth, funnel optimization and platform integrations (Be Group, Vietnam's #2 ride-hailing super-app, 2M+ MAU), now in the US and still building tools that fix real operations problems.* Timecard Automation is the hands-on proof, not the whole story: she found a costly, error-prone process, started from how her team works, shipped a first version where the users already were (Excel VBA), rebuilt it with tests (Python), and scoped it on purpose. Every section supports the story with evidence, not adjectives.

Language: English only.

## 2. Content (single source of truth: `content.json`)

All visible text lives in `content.json`. Nothing visible is hard-coded in HTML or JS except the static SEO/meta tags in `<head>` (and they mirror `content.json`).

### Facts we have (use only these; never invent)

- Numbers to copy exactly: 7+ years, 2M+ MAU, 12%, 9.5%, 5+ payment platforms, plus the Timecard numbers below.
- Experience (CV, v1.5), exactly as in `content.json` `experience` (no extra claims):
  - Current role: Accounting Associate, Slingshot Connections (staffing agency), Sep 2026 to Present (confirmed by the owner). Based in San Jose, CA. Looking for Product Owner roles (hero status line and About say so). Three points: weekly timecard verification with California meal-break and overtime rules; VBA tools (AI-assisted coding) replacing manual pivoting and lunch-penalty checks; tracking and clearing open payment items.
  - Be Group, Ho Chi Minh City: Associate Product Manager, Customer App (Jul 2024 to Feb 2026; 12% booking completion, 9.5% multi-service engagement, 5+ payment platforms, "Rental with Driver"); Senior Product Owner, Customer App (Apr 2022 to Jul 2024); Assistant Manager, Marketplace & Payment Growth (Nov 2021 to Apr 2022); Senior Business Analyst, Marketplace & Customer Engagement (Sep 2019 to Nov 2021).
- Independent projects (US, 2026; no links, no business names): a nail salon internal app (she worked there as receptionist; the salon still uses it) and a paid operations system for a Vietnamese bánh mì chain (inventory, inter-store transfers).
- Skills groups: Growth and funnel; Product and delivery; Data and analytics; Platform and integrations; Automation and systems; AI tooling (as listed in `content.json`).
- Personal details beyond email, LinkedIn, GitHub and location stay off the site (owner's choice). Location: San Jose, CA (Contact and hero status).
- Old fact kept: the current role is also where the Timecard Automation project is used.
- Featured project: **Timecard Automation** — https://github.com/nickietran/timecard-automation
  - Automates three manual, error-prone payroll tasks: billing pivot (hours and billing per client and per worker), per-client Excel files, and a California meal-period check that flags shifts for review before payroll runs.
  - Built twice: an Excel VBA macro the whole payroll team uses in live work, and a Python version (pandas, openpyxl, pytest) that is easier to test. 27 unit tests.
  - Sample data (fictional): 18 shifts, 3 clients, total billing $6,495.96, 7 meal-period cases flagged for review.
  - Decisions: VBA first (no new install or workflow for the team); Python second (repeatable tests); flag, do not decide pay (a person reviews every flagged case); simplified rules on purpose (waivers, overtime, rest breaks, multiple shifts per day are out of scope).
  - Learned: testability matters more than the first working version.
  - Next: overtime rules, waiver handling, multiple shifts per day, CI on every push.
- Product-owner mapping (framing only, facts above are the evidence): discovery from the real process → MVP where users already work → iteration → explicit scope and out-of-scope list → acceptance criteria as tests → human-in-the-loop decision.
- Contact: email khaquyen1511@gmail.com, LinkedIn https://www.linkedin.com/in/quyentran1511/, GitHub https://github.com/nickietran.
- Education: Bachelor's Degree in International Business, University of Economics Ho Chi Minh City (UEH), graduated 2017.
- Goals wording (default until the owner says otherwise): "pursuing graduate study in product and software management" — do not name the schools publicly.
- Hero visual: avatar photo (`assets/img/avatar.jpg`).

### Pending from the owner

| Item | Needed for |
|---|---|
| Nothing open | Title, company and location were answered in v1.6 |

Until filled, the section renders without the missing item; placeholders never show on the live site.

### `content.json` shape

```json
{
  "meta":     { "title": "", "description": "", "url": "https://nickietran.github.io" },
  "hero":     { "name": "", "tagline": "", "roles": ["Product Owner"], "cta": [{ "label": "", "href": "" }] },
  "about":    { "paragraphs": [""] },
  "projects": [{ "id": "", "title": "", "summary": "", "problem": "", "built": [""], "decisions": [{ "title": "", "body": "" }],
                 "stats": [{ "value": 0, "prefix": "", "suffix": "", "decimals": 0, "label": "" }],
                 "learned": "", "next": [""], "stack": [""], "links": [{ "label": "", "href": "" }] }],
  "productLens": [{ "skill": "", "evidence": "" }],
  "skills":   [{ "group": "", "items": [""] }],
  "experience": [{ "title": "", "org": "", "start": "", "end": "", "points": [""] }],
  "education":  [{ "degree": "", "school": "", "year": "" }],
  "goals":    { "paragraphs": [""] },
  "contact":  { "email": "", "linkedin": "", "github": "https://github.com/nickietran" }
}
```

v1.5 additions: top-level `independent` (`[{title, meta, summary}]`) and `contact.location`. `hero.status` (the "Open to Product Owner roles" line). Section order: Hero, About, Experience (reverse chronological, current role first), Featured project, Independent projects, Product lens, Skills, Education, Goals, Contact (replaces §3's order).

v1.4 additions: top-level `ui` (every label the page shows: nav, eyebrows, titles, project block labels, hints). Since 2026-11-28 the project has no `views`, `compare` or `tray` keys and `ui` has no step, flow or compare labels; `hero.roles` holds one role.

Rules: empty string or empty array = section/item hidden. Adding a project = append one object to `projects`; the page and its animations pick it up with no code change.

## 3. Sections (order)

1. **Hero** — name, tagline, one static role line (Product Owner), "open to" status, CTAs (View project, LinkedIn).
2. **About** — short paragraphs.
3. **Experience** — reverse chronological, current role first.
4. **Featured project: Timecard Automation** — one stacked block: summary, the problem, what I built (VBA first, Python with tests), decisions, one stats row, sample-data note, GitHub link.
5. **Independent projects** — small cards, no links.
6. **Product lens** — PO skills mapped to evidence from the work above.
7. **Skills** — grouped chips.
8. **Education** — renders only what exists.
9. **Goals** — renders only if filled.
10. **Contact** — email, LinkedIn, GitHub, location.
11. **Footer** — © year Nickie Tran. No "built with AI" credit.

## 4. Tech stack

- Static site: `index.html`, CSS, vanilla JS. No build step, no npm, no framework.
- Hosting: GitHub Pages, branch `main`, root folder.
- GSAP from jsDelivr, **one exact pinned version** (e.g. `gsap@3.x.y`, recorded once in `index.html`). Upgrading = change that version in one place, then rerun the QA checklist.
- Fonts: at most 2 families, `font-display: swap`, preconnect.
- `content.json` is loaded with `fetch`, so local preview needs a server: `python -m http.server 8000`.

## 5. File structure

```
index.html              Shell: <head> meta, empty section containers with data-section ids
content.json            All text (edit this)
assets/css/style.css    Design tokens (CSS custom properties) at the top, then components
assets/js/render.js     Reads content.json, fills sections, hides empty ones
assets/js/motion.js     Every GSAP effect, one function per section, bound by data-anim attributes
assets/img/             Photo, og-image.png (1200x630), favicon
tools/check_content.py  Validates content.json shape and links (run before each commit)
README.md               How to edit content, preview locally, and deploy
SPEC.md                 This file
```

## 6. Motion spec (GSAP, calm, few plugins)

Every plugin is registered once in `motion.js`. Each effect is bound to a `data-anim="..."` attribute, never to text or nth-child, so editing content cannot break motion. Every effect checks that its targets exist before running.

| Plugin | Where | What it does |
|---|---|---|
| ScrollSmoother | Whole page | Smooth scrolling (desktop with hover only; off on touch, mobile and reduced motion). On load with a `#hash` it scrolls to that section after layout |
| ScrollTrigger | All sections | Reveals, stat counters, progress bar, nav state |
| ScrollTo | Nav links | Smooth jump to sections |
| Observer | Nav | Hide nav on scroll down, show on scroll up |
| SplitText | Hero name, section titles | Char and line-mask reveal (`aria` preserved) |
| CustomEase | Global | One brand ease, "calm" = `0.22,1,0.36,1` |
| core tween + snap | Timecard stats | Counters for $6,495.96, 18, 3, 7, 27 |
| gsap.matchMedia | Global | Separate setups for motion, smoother and reduced motion |

Simplified on 2026-11-28 (owner request): the Timecard Automation section is one plain stacked block (summary, what I built, decisions, one stats row, sample-data note, GitHub link) with gentle reveals. The pinned scroll story, flow diagram with token, icon morph, VBA/Python toggle, before/after slider, falling cards and typed line were removed, along with their plugins (ScrambleText, TextPlugin, DrawSVG, MotionPath, MorphSVG, Flip, Draggable, Inertia, Physics2D, PhysicsProps, CustomWiggle, EasePack). The hero role line is a single static line.

Tuning: one calm ease for everything, durations 1.4-2.4 s, no bounce. Nav and progress bar sit outside the smooth wrapper so they stay fixed. Default state is plain visible content; start states are set by JS.

Motion rules:
- `prefers-reduced-motion: reduce` → no smoother and no reveals; content shows at its final state.
- Mobile (< 768px) → no smoother; light reveals only.
- Nothing important is hidden behind an animation: if JS or GSAP fails, all content is visible (start states are set by JS, not CSS).
- Interaction must not be blocked by motion (no scroll-jacking beyond ScrollSmoother).

## 7. Design

- Process: three directions (hero + one project block each) were proposed; the owner picked one, then the full page was built.
- Owner direction: **pastel pink + white**, feel inspired by **Aritzia** (quiet-luxury fashion retail: white space, editorial layout, wide-tracked uppercase micro labels, elegant serif + clean sans, thin rules, calm slow motion). Inspired by only: no Aritzia logo, name, fonts, photos or copied layouts. Text colors must pass WCAG AA on pink and white.
- **Chosen (v1.4): Direction C "Soft Gradient"**: Bodoni Moda (variable, opsz fixed at 24, weight 500, set once in the `--serif-axes` token; owner: original Bodoni too thin, Playfair not elegant enough) + Figtree (body 400, labels 600 at 13px), pink #F7D9DF / #F0C4CE on white, ink #2C2428, muted #65505A. Owner asked for smaller type than the first demo; these sizes are the ceiling and nothing goes bigger: h1 clamp(56px,11vw,160px), h2 clamp(44px,6.5vw,100px), stats clamp(44px,5.2vw,84px). Avatar `assets/img/avatar.jpg` (400 px file) is a circle, shown at most 200 CSS px, with a 10 px translucent white ring.
- Tokens: colors, type scale, spacing and the brand ease live as CSS custom properties at the top of `style.css`; no magic numbers elsewhere.
- Accessibility: WCAG 2.2 AA contrast, visible focus, semantic landmarks and headings, alt text, keyboard-usable links and buttons.

## 8. Quality bar (checked before every publish)

- Playwright screenshots at 390, 768, 1280 px; also with reduced motion on.
- No console errors; no 404s.
- Lighthouse (mobile): Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95, Performance ≥ 85.
- `python tools/check_content.py` passes.
- Every number on the page matches Section 2.
- No local paths, other accounts' names, or private emails in the repo.
- QC review (qc-auditor) passes.

## 9. Deploy and maintenance

- Git identity for this repo (local config): Nickie Tran, `326372467+nickietran@users.noreply.github.com`.
- Push only with the owner's approval, using the `nickietran` GitHub account (`gh auth switch -u nickietran`).
- Editing content: change `content.json` (on github.com or locally), run the check, commit. Pages redeploys in about a minute.
- No custom domain and no analytics for now.

## Changelog

- 2026-11-28 v1: initial spec from owner answers (owner edits content; static HTML + pinned GSAP CDN; all GSAP plugins; English; audience PO recruiters + MBA/MSSM admissions; 3 design directions; contact by email + LinkedIn).
- 2026-11-28 v1.1: added email, LinkedIn, UEH 2013–2017; schools not named publicly (default); monogram until photo; work history waits for her CV.
- 2026-11-28 v1.2: UEH major = International Business (Bachelor's).
- 2026-11-28 v1.3: palette pastel pink + white, Aritzia-inspired feel; motion tuned calm and premium.
- 2026-11-28 v1.4: direction C chosen with reduced type; full site built (content.json, render.js, motion.js, check_content.py, README); `ui`, `views`, `compare`, `stats[].tray` added to the content shape; plugin tuning notes in section 6; `_directions/` removed; photo shown as avatar; no og-image yet.
- 2026-11-28 v1.5: CV arrived; new positioning (product professional, 7+ years, Be Group); experience, independent projects, education, skills and product lens rewritten from the CV; hero roles Product Owner / Growth & funnels / Platform integrations; sections reordered; current-role title and company are placeholders pending the owner.
- 2026-11-28 v1.6: owner answers: Accounting Associate at Slingshot Connections, San Jose CA, looking for Product Owner roles; experience in reverse chronological order; independent projects section rendered; headings never render empty; tool-name mention removed from section 7.
- 2026-11-28 v1.7: display font Bodoni Moda replaced by Playfair Display (owner: hairlines too faint); micro labels 13px/600; paragraphs in ink; headings tracking about -0.015em; size ceilings unchanged.
- 2026-11-28 v1.8: owner simplified the site: hero role is one static "Product Owner" line; Timecard Automation is one stacked block (pinned story, flow SVG, morph, toggle, slider, physics and typing removed, plus their plugin scripts); only gsap, ScrollTrigger, ScrollSmoother, ScrollTo, Observer, SplitText and CustomEase remain; /#hash load lands on the right section; the h1 reads "Nickie Tran" with a space; section 3 and section 6 rewritten.
- 2026-11-28 v1.9: display font Bodoni Moda at opsz 24, weight 500 (owner: original Bodoni too thin, Playfair not elegant enough); h1/h2 tracking -0.02em.
