# Harbour Lights: build a change app

Static site holding the full student brief. No build step. Open `public/index.html` in a browser, or deploy with the Render blueprint.

## Files

- `render.yaml`: Render blueprint (static site, publishes `public/`)
- `public/index.html`: page shell
- `public/assets/data.js`: every word and figure in the brief. Edit content here only.
- `public/assets/app.js`: renders the pages
- `public/assets/style.css`: styles, matched to the light slides of the scenario deck, including print
- `public/assets/logo.svg`: hotel logo, also used as the favicon

## Releasing test events

In `public/assets/data.js`, find the event in `EVENTS` and change `released: false` to `released: true`. Commit and push. Render redeploys on push and students see it on the Test events page and their problem page.

Unreleased events show as "Week N · Problem N: Not released yet". The text is still in `data.js`, so a student who opens the source can read it. If that matters, keep the event text out of this file until release day.

## Deploying on Render

1. Push this repo to GitHub.
2. In Render: New, then Blueprint, then connect this repo and choose the branch.
3. Render reads `render.yaml` and creates a static site called `harbour-lights-brief`. Every push to that branch redeploys it.
