# nickietran.github.io

Nickie Tran's portfolio. One static page, no JavaScript, no build step.

## Edit the content

All the words are in `index.html`. On github.com: open it, click the pencil, change the text between the tags, then commit. The site updates in about a minute.

- A job or degree is one `<li class="card">` in the Background section: copy one and change it. Keep the count in the heading, e.g. `(6)`, in step.
- A project is one `<li>` in the Selected Work section.
- Colors, fonts and sizes are at the top of the `<style>` block in `index.html`.

## Preview

Double-click `index.html`, or run `python -m http.server 8000` and open http://localhost:8000.

## Where things are

- `index.html`: the whole page, styles inline so it loads in one request.
- `assets/fonts/bebas-neue.woff2`: display font, self-hosted (uppercase subset, 7 KB).
- `assets/img/avatar-notion.png`: avatar and favicon.
- `assets/css/style.css`: used only by `cmu-mssm/`.
- `SPEC.md`: what the site must do.
