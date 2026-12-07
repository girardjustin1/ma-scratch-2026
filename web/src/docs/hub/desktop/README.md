# Laptop pictures

MacBook Pro renders of the app, used on the Start here, Case study and Architecture pages.
See them in place on [The app, tab by tab](https://girardjustin1.github.io/ma-scratch-2026/storybook/?path=/docs/start-here-the-app-tab-by-tab--docs), or open
the [live demo](https://girardjustin1.github.io/ma-scratch-2026/) they were captured from.

| | | |
|---|---|---|
| ![Map](map.webp) | ![Map, side by side](map-side-by-side.webp) | ![Open games](games.webp) |
| ![Statistics](statistics.webp) | ![Reports](reports.webp) | ![Settings](settings.webp) |

Every picture is the public demo, so every claim, store, game and report in it is made-up
sample data. Never capture the local app: it shows real Lottery data and the owner's places.

How they are made:

1. `node scripts/capture-hub-desktop.mjs` opens the public demo
   (https://girardjustin1.github.io/ma-scratch-2026/) on each tab in `SCREENS` and captures it
   at 1512 × 993 pt, @2x = 3024 × 1986 px, the MacBook Pro 14" screen, into
   `src/docs/hub/desktop-screens/` (git-ignored). It uses the installed Chrome.
2. Each capture is rendered with ls.graphics on **MacBook Pro PROLED, Scene 16**
   (mockup id `6afee8b5061df046a1247b38`), no device UI, transparent background, trimmed,
   2400 px long edge.
3. The PNG is converted with `cwebp -q 88 -alpha_q 95 -resize 1400 0`.

Capture after a merge to main has redeployed the demo, so the pictures match the app.
