# MA Scratch Claims

**Where prizes were claimed. Nothing more.**

A map-first explorer of the Massachusetts Lottery's published scratch-ticket claims, set against
Census tract income. It shows *where* and *when* prizes over $600 were listed, and it never
predicts or ranks a winning store.

**[Open the live app](https://girardjustin1.github.io/ma-scratch-2026/)** · **[Read the case study](https://girardjustin1.github.io/ma-scratch-2026/storybook/?path=/docs/start-here-overview--docs)**

<a href="https://girardjustin1.github.io/ma-scratch-2026/"><img src="web/src/docs/hub/desktop/map-side-by-side.webp" alt="The map in side-by-side mode on a MacBook Pro: tract income on the left, listed claims on the right, on sample data" width="100%"></a>

The live app runs in your browser on made-up sample data. Nothing to install, no sign-in.

## In 60 seconds

| | |
|---|---|
| **The problem** | The Lottery lists every claimed prize over $600, one day at a time. You can't see a pattern in a list. |
| **The answer** | A map of listed claims by store, over neighborhood income, with seven written rules about what the data can and cannot say. |
| **The test** | A backtest found nothing predicts next week better than past volume. So the app describes and never predicts. |
| **The build** | 13 pull requests in three weeks, built with Claude Code as the engineering partner. It runs on its owner's computer, offline. |

## What you can do in it

<table>
<tr>
<td width="50%"><img src="web/src/docs/hub/desktop/map.webp" alt="The Map tab on a MacBook Pro, on sample data"><br><b>Map.</b> Filter by distance, dates or game. Color the tracts by income or by claims, and press Play to run the weeks forward.</td>
<td width="50%"><img src="web/src/docs/hub/desktop/games.webp" alt="The Open games tab on a MacBook Pro, on sample data"><br><b>Open games.</b> Every game still on sale and how many of its top prizes are left.</td>
</tr>
<tr>
<td><img src="web/src/docs/hub/desktop/statistics.webp" alt="The Statistics tab on a MacBook Pro, on sample data"><br><b>Statistics.</b> How claims line up with income, shown only when there is enough data to say anything.</td>
<td><img src="web/src/docs/hub/desktop/reports.webp" alt="The Reports tab on a MacBook Pro, on sample data"><br><b>Reports.</b> Weekly and monthly write-ups, made by a job on the owner's computer and read inside the app.</td>
</tr>
</table>

Eight tabs in all: Map, Open games, Statewide EV, Statistics, Model, Data, Reports and Settings.
[See every tab](https://girardjustin1.github.io/ma-scratch-2026/storybook/?path=/docs/start-here-the-app-tab-by-tab--docs).

## Design choices worth a look

- **Color only on the map.** The interface is black, white and gray. A color always means data,
  never decoration, and a status is told by an icon and a word, never by color alone.
- **Honest by design.** Seven rules came before the first screen. Missing data is hatched,
  never shown as zero. Neighborhood income is never passed off as the buyer's income. Charts stay
  hidden until there is enough data to say something.
- **The feature we chose not to ship.** A forecast of the next winning stores was built,
  tested and dropped, because it did no better than last week's totals.
- **Private data, public code.** The real dashboard never leaves its owner's computer. The public
  demo is the same code on sample data, and a check blocks any build that could leak real data.

## Explore the case study

The [Storybook site](https://girardjustin1.github.io/ma-scratch-2026/storybook/?path=/docs/start-here-overview--docs) is the design library and the story of how
the app was made, written for people who don't read code.

| Start here | Case study | How it works |
|---|---|---|
| [Overview](https://girardjustin1.github.io/ma-scratch-2026/storybook/?path=/docs/start-here-overview--docs) | [The problem](https://girardjustin1.github.io/ma-scratch-2026/storybook/?path=/docs/case-study-the-problem--docs) | [System overview](https://girardjustin1.github.io/ma-scratch-2026/storybook/?path=/docs/architecture-system-overview--docs) |
| [In 60 seconds](https://girardjustin1.github.io/ma-scratch-2026/storybook/?path=/docs/start-here-in-60-seconds--docs) | [Honesty rules](https://girardjustin1.github.io/ma-scratch-2026/storybook/?path=/docs/case-study-honesty-rules--docs) | [Privacy & the public demo](https://girardjustin1.github.io/ma-scratch-2026/storybook/?path=/docs/architecture-privacy-the-public-demo--docs) |
| [The app, tab by tab](https://girardjustin1.github.io/ma-scratch-2026/storybook/?path=/docs/start-here-the-app-tab-by-tab--docs) | [Design decisions](https://girardjustin1.github.io/ma-scratch-2026/storybook/?path=/docs/case-study-design-decisions--docs) | [Quality & release](https://girardjustin1.github.io/ma-scratch-2026/storybook/?path=/docs/architecture-quality-release--docs) |
| [Live demo](https://girardjustin1.github.io/ma-scratch-2026/storybook/?path=/docs/start-here-live-demo--docs) | [The forecast we did not ship](https://girardjustin1.github.io/ma-scratch-2026/storybook/?path=/docs/case-study-the-forecast-we-did-not-ship--docs) | [Foundations](https://girardjustin1.github.io/ma-scratch-2026/storybook/?path=/docs/foundations-overview--docs) · [Components](https://girardjustin1.github.io/ma-scratch-2026/storybook/?path=/docs/components-overview--docs) |

## Behind the scenes on GitHub

Every change went through a pull request with a written description, so the build is easy to
follow from start to finish. These are the ones worth opening first:

| Pull request | Why it is interesting |
|---|---|
| [#1 Design prototype, Storybook, and data-source research](https://github.com/girardjustin1/ma-scratch-2026/pull/1) | Day one: research and a clickable prototype came before any real data was wired in. |
| [#2 Untitled UI redesign: monochrome interface](https://github.com/girardjustin1/ma-scratch-2026/pull/2) | The decision to keep the interface gray, so the map's color always means data. |
| [#6 Game pace, and the H3 hex study](https://github.com/girardjustin1/ma-scratch-2026/pull/6) | The forecast that was built, tested and kept out of the app. |
| [#9 Public demo on GitHub Pages](https://github.com/girardjustin1/ma-scratch-2026/pull/9) | How the same code runs publicly on sample data, with a guard against leaks. |
| [#12 Map page: filter row with chips, one docked map panel](https://github.com/girardjustin1/ma-scratch-2026/pull/12) | A focused UX pass on the main screen. |
| [#14 Storybook hub](https://github.com/girardjustin1/ma-scratch-2026/pull/14) | Turning a component library into a case study for non-engineers. |

[All merged pull requests](https://github.com/girardjustin1/ma-scratch-2026/pulls?q=is%3Apr+is%3Amerged) · [Commit history](https://github.com/girardjustin1/ma-scratch-2026/commits/main)

**Files worth opening, no coding needed:**

- [The product plan and its honesty rules](docs/PRD.md#data-honesty-rules-product-requirements):
  what the data can and cannot say, written before the first screen.
- [The forecast study](docs/hex-study.md): the question, how it was tested, and why it did not ship.
  The short version is on [The forecast we did not ship](https://girardjustin1.github.io/ma-scratch-2026/storybook/?path=/docs/case-study-the-forecast-we-did-not-ship--docs).
- [The data audit](docs/milestone-0-audit.md) and [source research](docs/research/): how each
  public source was checked before it was trusted.
- [Every color the app uses](web/src/theme/tokens.ts) and [every label it shows](web/src/lib/copy.ts),
  each kept in one file. See them drawn in [Foundations](https://girardjustin1.github.io/ma-scratch-2026/storybook/?path=/docs/foundations-overview--docs).
- [The privacy guard](web/scripts/check-pages.mjs) that blocks a public build holding real data,
  and [the deploy workflow](.github/workflows/pages.yml) that runs it on every merge.
- [Working agreements for the AI partner](CLAUDE.md): the rules Claude Code follows in this repo.

**Built with:** React, TypeScript, MapLibre, Untitled UI and Tailwind, Storybook, and a Python
and DuckDB data job.

**About the data:** every claim, store, game and report in the demo and on the Storybook site is
made up. The Lottery's terms allow personal download only, so real Lottery data stays on its
owner's computer and is never committed. Tract shapes and income are real Census data.

---

# For developers

## Run it

```bash
cd web
npm install
npm run dev         # prototype on http://127.0.0.1:5180
npm run storybook   # design system on http://127.0.0.1:6020
```

Optional: put a Mapbox public token in `web/.env.local` as `VITE_MAPBOX_TOKEN=...` to enable
the Streets and Satellite basemaps (picked on the map; they load Mapbox tiles, so the app goes
online). Without it the map runs on bundled outlines, fully offline.

Your places: the **Settings** tab looks up an address (with `GOOGLE_MAPS_API_KEY` in
`web/.env.local`), saves it on this computer, and makes the map, the radius and new reports
center on it.

Data files live in `data/` and are never committed. See `docs/research/` for sources.

## Public demo

https://girardjustin1.github.io/ma-scratch-2026/ is the app on made-up sample data, with
Storybook at `/storybook/`. It redeploys on every merge to `main`
(`.github/workflows/pages.yml`). It never holds Lottery data: claims, games, stores and
reports there are synthetic, the network toggle is off, and there is no Google place panel or
Mapbox basemap. The real dashboard runs only locally.

```bash
cd web
npm run build:pages   # demo build in web/dist-pages, then scripts/check-pages.mjs
```

## Daily data job

`scripts/update_data.py` refreshes the local data. It is safe to run more than once a day.

1. **Winners list:** fetches every listed day that is missing, through yesterday (New York
   time). One request per day. A day the Lottery has not posted yet is asked for again on the
   next run.
2. **Game catalog and prize tables:** fetched at most once a day.
3. **Retailers:** a new statewide sweep runs only when the last one is more than 30 days old,
   because it takes about 175 requests. New or changed addresses are not geocoded
   automatically, so they stay off the map until you run the job by hand with
   `--geocode-new`.
4. **Rebuild:** when any input changed, it rebuilds `data/processed/`,
   `web/public/local/view.json` and `pace.json`.
5. **Reports:** runs `npm --prefix web run reports:publish`.

It only contacts `www.masslottery.com`, waits at least 1.3 s between requests and retries
with backoff. It never overwrites a raw file, and a lock file stops two runs from
overlapping. Everything it writes is gitignored.

- **Schedule:** daily at 07:15 local time, plus Mondays at 11:00, run by launchd
  (`com.girardjustin.ma-scratch.update`). The Monday 11:00 run is a second look: it picks
  up a Sunday list the Lottery posted late and publishes that week's report if 07:15 could
  not. On a normal Monday it finds nothing new. Install or reinstall with
  `sh scripts/install_update_job.sh`. The template is in `scripts/launchd/`.
- **Logs:** `data/logs/update.out.log` and `update.err.log`. launchd creates these files
  itself, so never delete, rotate or recreate them from a shell. If you do, the job fails
  with EX_CONFIG.
- **Run by hand:**
  `uv run --with duckdb --with pandas --with pyarrow --with numpy --with shapely python3 scripts/update_data.py`
  (add `--rebuild` to force a rebuild, or `--no-publish` to skip reports). To run the
  scheduled job right away: `launchctl kickstart -k gui/$(id -u)/com.girardjustin.ma-scratch.update`.
- **Uninstall:** `launchctl bootout gui/$(id -u)/com.girardjustin.ma-scratch.update`, then
  `rm ~/Library/LaunchAgents/com.girardjustin.ma-scratch.update.plist`.
