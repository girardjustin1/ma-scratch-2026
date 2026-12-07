// Captures app pages from the running Storybook at MacBook Pro 14" size, for the hub's
// laptop mockups.
//
//   node scripts/capture-hub-desktop.mjs [base] [outDir] [name ...]   (names: capture only those)
//
// base: the public demo by default (https://girardjustin1.github.io/ma-scratch-2026/), the app
// on synthetic sample data (never Lottery data), or a local demo build (npm run build:pages,
// then npx vite preview --outDir dist-pages). Never point it at the local app: that one shows
// real data and the owner's places. It is captured at 1512 × 993 pt, @2x = 3024 × 1986 px, the MacBook Pro 14" screen.
// The mockups are rendered with ls.graphics (MacBook Pro PROLED, Scene 16) from these
// captures; the finished pictures live in src/docs/hub/desktop/ (see the README there).
//
// To add a page: add a [story id, file name] pair to SCREENS, run this with Storybook up,
// then render the mockup again.
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';

const [base = 'https://girardjustin1.github.io/ma-scratch-2026/', out = 'src/docs/hub/desktop-screens', ...only] = process.argv.slice(2);

// [file name, tab to open, control to press on that tab]. Every picture is the whole app (tab
// bar and the demo banner included), opened on one tab.
export const SCREENS = [
  ['map', 'Map'],
  ['map-hexagons', 'Map', 'Hexagons'],
  ['map-side-by-side', 'Map', 'Side by side'],
  ['games', 'Open games'],
  ['ev', 'Statewide EV'],
  ['statistics', 'Statistics'],
  ['model', 'Model'],
  ['data', 'Data'],
  ['reports', 'Reports'],
  ['settings', 'Settings'],
];

const W = 1512;
const H = 993;

mkdirSync(out, { recursive: true });
// System Chrome: no browser download needed.
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });

for (const [name, tab, press] of SCREENS) {
  if (only.length && !only.includes(name)) continue;
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.getByText('Descriptive explorer').first().waitFor({ timeout: 30_000 });
  // A tab's name can carry a count after it ("Reports 3").
  const named = { name: new RegExp(`^${tab}\\b`) };
  await page.getByRole('tab', named).or(page.getByRole('link', named)).or(page.getByRole('button', named)).first().click();
  if (press) await page.getByRole('button', { name: press, exact: true }).or(page.getByRole('radio', { name: press, exact: true })).first().click();
  // Let the map, fonts and charts settle.
  await page.waitForTimeout(3500);
  await page.mouse.move(W - 4, H - 4);
  await page.screenshot({ path: `${out}/${name}.png` });
  console.log(`${name}.png`);
}
await browser.close();
