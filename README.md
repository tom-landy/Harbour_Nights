# Harbour Lights: build a change app

Static site holding the full student brief. No build step: open `index.html` in a browser, or serve the repo with GitHub Pages.

## Files

- `index.html`: page shell
- `assets/data.js`: every word and figure in the brief. Edit content here only.
- `assets/app.js`: renders pages, copy-for-ChatGPT, Markdown and JSON downloads
- `assets/style.css`: styles, including print

## Releasing test events

In `assets/data.js`, find the event in `EVENTS` and change `released: false` to `released: true`. Commit and push. Students see it on the Test events page, on their problem page, and in their downloads.

Unreleased events show as "Week N · Problem N: Not released yet". The text is still in `data.js`, so a student who opens the source can read it. If that matters, keep the event text out of this file until release day.

## Publishing on GitHub Pages

Settings → Pages → Deploy from a branch → choose the branch and `/ (root)`.
