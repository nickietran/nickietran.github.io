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
- Independent projects (US, 2026; no links, no business names): a paid operations system for a Vietnamese bánh mì chain (inventory, inter-store transfers).
- Nail salon internal app: removed from the main site 2026-12-17 (owner's request). Do not add it back.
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
- Hero visual: Notion-style line-drawing avatar (`assets/img/avatar-notion.png`), also the favicon.

### Pending from the owner

| Item | Needed for |
|---|---|
| Nothing open | Title, company and location were answered in v1.6 |

Until filled, the section renders without the missing item; placeholders never show on the live site.

### `content.json` shape

```json
{
  "meta":     { "title": "", "description": "", "url": "https://nickietran.github.io" },
  "hero":     { "name": "", "roles": ["Product Owner"], "avatar": "", "statement": [""], "now": "", "where": [{ "place": "", "note": "" }] },
  "about":    { "paragraphs": [""] },
  "projects": [{ "id": "", "title": "", "meta": "", "summary": "", "problem": "", "built": [""], "decisions": [{ "title": "", "body": "" }],
                 "learned": "", "next": [""], "stack": [""], "links": [{ "label": "", "href": "" }] }],
  "productLens": [{ "skill": "", "evidence": "" }],
  "skills":   [{ "group": "", "items": [""] }],
  "experience": [{ "title": "", "org": "", "start": "", "end": "", "summary": "", "tags": [""], "points": [""] }],
  "education":  [{ "degree": "", "school": "", "year": "" }],
  "goals":    { "paragraphs": [""] },
  "contact":  { "email": "", "linkedin": "", "github": "https://github.com/nickietran" }
}
```

v2.0 shape changes: `hero` is `{name, roles, avatar, statement[], now, where[{place, note}]}` (no tagline, status or cta); the project has `meta` and no `stats`; `independent` items and `experience` items take `tags[]` (and experience a one-line `summary`); `ui.sections` holds the section labels. Experience rows show the organisation and years from `org`, `start` and `end`.

Earlier notes still apply: `independent` (`[{title, meta, summary}]`), `contact.location`, and a top-level `ui` with every label the page shows.

Rules: empty string or empty array = section/item hidden. Adding a project = append one object to `projects`; the page picks it up with no code change.

## 3. Sections (order)

Sidebar (desktop sticky, mobile on top): avatar, name, role, Where, outline, Now note, contact links. Then the right column:

1. **Statement** — two large serif sentences from the About facts.
2. **About** — short paragraphs.
3. **Experience** — reverse chronological list rows; bullets in a toggle per role.
4. **Selected work** — Timecard Automation (links to GitHub; what I built and decisions in a toggle), then the two independent projects. No links on the independent ones.
5. **Product lens** — table: skill | evidence.
6. **Skills** — mono tag line per group.
7. **Education** — one row.
8. **Goals** — short paragraph.
9. **Reach** — email, LinkedIn, GitHub.
10. **Footer** — © year Nickie Tran. No "built with" credit.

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

Every plugin is registered once in `motion.js`. Effects bind to `data-anim` attributes or stable classes, never to text or nth-child, so editing content cannot break motion. Every effect checks that its targets exist before running. Native scroll only (ScrollSmoother was dropped in v2.0 because it breaks `position: sticky`).

| Plugin | Where | What it does |
|---|---|---|
| ScrollTrigger | Whole page | Fade-up reveals for rows and section headers; keeps the sidebar outline's current section in sync |
| ScrollTo | Anchor links | Smooth jump to a section (instant in reduced motion) |
| SplitText | Opening statement | Line-mask reveal (`aria` preserved) |
| CustomEase | Global | One brand ease, "calm" = `0.22,1,0.36,1` |
| gsap.matchMedia | Global | Decorative motion only when reduced motion is off; navigation state always works |
| core tween | `<details>` toggles | Smooth height animation on open and close |

History: on 2026-11-28 the owner simplified the Timecard section (pinned story, flow diagram, morph, toggle, slider, physics and typing removed). In v2.0 ScrollSmoother and Observer (hide-on-scroll nav) were removed too. Link underline hover is plain CSS.

Tuning: one calm ease for everything, durations 1.2-1.6 s, no bounce. Default state is plain visible content; start states are set by JS.

Motion rules:
- `prefers-reduced-motion: reduce` → no reveals, no toggle animation, instant anchor jumps; content shows at its final state. The outline highlight still works.
- `<details>` always works natively (mouse, keyboard, no JS); GSAP only animates the height.
- Nothing important is hidden behind an animation: if JS or GSAP fails, all content is visible (start states are set by JS, not CSS).
- Interaction must not be blocked by motion (no scroll-jacking).

## 7. Design

- **v2.0 (2026-11-28): Notion-style doc layout** after the structure of a reference portfolio the owner likes (structure and feel only; none of its content, doodles, avatar or text). The pink and white background is kept.
- Layout: desktop = sticky left sidebar (260 px: small round avatar, name, role, WHERE, an outline of the page with the current section highlighted, a "Now:" note, contact links) and a right column with a 720 px measure. Mobile = the sidebar stacks on top (no outline, no contact links), then the sections.
- Right column: two large serif statement sentences, then sections. Each section header is a small filled square in the accent color, an uppercase mono label and a hairline rule (no display h2 titles). Experience and Selected work are list rows (serif title with an arrow, mono meta on the right, one-line description, mono tag line); Experience bullets and the Timecard decisions sit in `<details>` toggles. Product lens is a plain two-column table.
- Type: display = Outfit 400 (`--display`; owner wanted an Aritzia-like geometric sans); body = Newsreader 17-18 px/1.65 in ink (`--body`, serif contrast per classic sans+serif pairing); labels, meta, tags, outline = Outfit 400/500, small caps-style uppercase with wide tracking (`--label`). Type never exceeds the earlier ceilings.
- Color: pink #F7D9DF / #F0C4CE and white background gradients, ink #2C2428, muted #65505A, accent rose #A02D52 (5.3:1 on the pink, 7:1 on white) for section squares, links and arrows. Links are underlined in the accent with an underline that thickens on hover.
- Avatar: `hero.avatar` in `content.json` (`assets/img/avatar-notion.png`, transparent line drawing, shown 56 px, no round crop). Swap it by changing that one path.
- Tokens: colors, fonts and the brand ease live as CSS custom properties at the top of `style.css`.
- Accessibility: WCAG 2.2 AA contrast, visible focus, semantic landmarks and headings, keyboard-usable toggles and links, `aria-current` on the active outline link.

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
- 2026-11-28 v2.0: Notion-style doc layout (sticky sidebar with outline, statement, mono labels, list rows with toggles, lens table), reference site structure, pink background kept; ScrollSmoother, Observer and stats removed; IBM Plex Mono added; accent rose #A02D52.
- 2026-11-28 v2.1: display font Outfit (Aritzia-like geometric sans, owner choice; Aritzia's own font is proprietary); Notion line-drawing avatar is the avatar and favicon; outline scroll-spy uses a native scroll listener.
- 2026-12-12 v3.0: rebuilt after the bordered layout of unofficial-kaws.webflow.io (layout only, none of its content or art). Owner: minimal and low-key content, loads instantly, no intro or scroll effects, pink gradient kept. One static `index.html` with inline CSS and the text in the HTML; content.json, render.js, motion.js, GSAP and check_content.py removed. Bebas Neue (self-hosted subset) for display, system serif for body. Sections: hero frame, Background (5 roles + degree as bordered cards), Selected Work (3 columns), Education (CMU, Master of Science in Software Management, Mountain View, 2027–2029 expected; UEH 2013–2017; UEH logo recolored to ink; CMU uses its official University Logo in the approved black-on-white combination, unaltered per brand.cmu.edu), Contact me, footer. Background and Education use the same hairline-column layout as Work. Hero: the name and a short description only (no art, no "Product owner" label). The name plays a one-time slot-roll on load after gsap.com/text, in pure CSS (shapes in ink, rose and muted slide down per letter and land on the letter, ~2 s; none with reduced motion). Markup is generated once by a small script and pasted in. Top bar: Notion avatar + name (home) left, sunflower line icon right (slides to Contact). Bottom bar: full-width Background · Work · Contact, same style as the top bar. Product lens, skills and goals dropped. Sections 2–7 above describe v2 and are superseded where they differ.
- 2026-11-28 v2.2: font pairing Outfit (display + labels) + Newsreader (body), replacing Figtree and IBM Plex Mono (owner choice).
