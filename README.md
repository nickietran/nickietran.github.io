# nickietran.github.io

Nickie Tran's portfolio. One static page, no build step. The only JavaScript is one inline line that closes the menu after a link is picked (the menu itself is a native popover).

## Edit the content

All the words are in `index.html`. On github.com: open it, click the pencil, change the text between the tags, then commit. The site updates in about a minute.

- A job is one `<details class="row">` in the Background section: the line you see first is in `<summary>`, the bullets that open on click are the `<li>` in `<ul class="pts">`. Copy one and change it.
- A project is one `<div class="row">` in the Selected Work section; Timecard Automation's "How it was built" is a `<details class="more">` inside it.
- A degree is one `<li>` in the Education section.
- Colors, fonts and sizes are at the top of the `<style>` block in `index.html`.

## Preview

Double-click `index.html`, or run `python -m http.server 8000` and open http://localhost:8000.

## Where things are

- `index.html`: the whole page, styles inline so it loads in one request.
- `assets/fonts/bebas-neue.woff2`: display font, self-hosted (uppercase subset, 7 KB).
- `assets/fonts/newsreader.woff2`: body font, self-hosted (Google Fonts latin subset, variable weight and optical size, 58 KB).
- `assets/img/avatar-notion.png`: avatar and favicon.
- `assets/css/style.css`: used only by `cmu-mssm/`.
- `SPEC.md`: what the site must do.
