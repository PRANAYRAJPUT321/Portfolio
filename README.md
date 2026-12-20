# Portfolio · Pranay Dadghaye

A cinematic scroll-story site: a road from Sausar to Citco that turns into a chart.
Static files only (no framework): `index.html`, `style.css`, `script.js`.

## Things to fill in later

- **LinkedIn, Instagram, GitHub**: edit the `LINKS` object at the top of `script.js`.
  A button only appears when its link is filled in.
- **Photo**: put the image in this folder and set `PHOTO = 'photo.jpg'` (top of `script.js`).
  Until then the About section shows your initials.

## Themes

Five colour themes: Daylight, Night Drive (neon), Synthwave (neon), Terminal (neon) and Sunset.
Visitors pick one from the round button under the nav (or press `T`); the choice is remembered.
Page colours live in `style.css` (`[data-theme=...]` blocks); the canvas colours are in `THEMES` in `script.js`.

## Deploy

Hosted on Vercel, linked to this GitHub repo. Every push to `main` deploys to production;
other branches get preview deployments.
