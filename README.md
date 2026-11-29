# nickietran.github.io

Nickie Tran's portfolio. All the words live in one file: `content.json`.

## Edit the content

On github.com: open `content.json`, click the pencil, change the text, then commit. The site updates in about a minute.

Locally: edit `content.json` in any editor.

- Leave a value empty (`""` or `[]`) and that item or section disappears from the page. No placeholders ever show.
- To add a project, copy the object inside `projects` (or `independent` for a small one) and fill it in.
- To add a job, copy an entry in `experience` (title, org, start, end, a one-line summary, tags, and the bullets that open when you click the row).
- The two big sentences at the top are `hero.statement`; the "Now" note is `hero.now`.
- To change the small picture, put the new file in `assets/img/` and change `hero.avatar` to its path.

## Preview

```
python -m http.server 8000
```

Open http://localhost:8000 (a plain double-click on `index.html` will not load `content.json`).

## Check before you commit

```
python tools/check_content.py
```

It prints `OK` or lists what to fix (missing fields, or a link that is not https, mailto or #).

## Where things are

- `index.html`: page shell and the pinned GSAP version.
- `assets/css/style.css`: colors and sizes are at the top.
- `assets/js/render.js`: turns `content.json` into the page.
- `assets/js/motion.js`: all animation.
- `SPEC.md`: what the site must do.
