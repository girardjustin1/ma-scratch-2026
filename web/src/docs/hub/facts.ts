/**
 * Every number and date the hub pages show, in one place. A number that is not here does not
 * go on a page.
 *
 * The repository and this Storybook are public, and the Lottery's terms allow personal,
 * non-commercial download only. So nothing here comes from the Lottery data: no claim, store
 * or date counts, not even totals. The numbers are about the build (read from git and
 * GitHub), and the product's own rules and limits (read from the code and docs/PRD.md).
 * Owner decision 2026-12-07: sample data and repository counts only.
 */

/** Read from git and GitHub (girardjustin1/ma-scratch-2026, main) on Dec 7, 2026. */
export const REPO = {
  readOn: 'Dec 7, 2026',
  /** `git log --reverse origin/main`: the first commit. */
  started: 'Nov 9, 2026',
  /** `gh pr list --state merged`: PRs #1–#13. */
  prs: 13,
  firstPr: 'Nov 10, 2026',
  lastPr: 'Nov 30, 2026',
  /** `git rev-list --count origin/main`, merges included. */
  commits: 58,
  /** web/src/components/*.tsx: the app's own components. */
  appComponents: 21,
  /** web/src/uui: Untitled UI files copied in (MIT), kept close to upstream. */
  uuiFiles: 64,
  /** Storybook stories before the hub pages were added. */
  stories: 69,
} as const;

/** The product, read from the code (web/src/app/App.tsx, reports, scripts). */
export const PRODUCT = {
  /** Map, Open games, Statewide EV, Statistics, Model, Data, Reports, Settings. */
  tabs: 8,
  tabNames: ['Map', 'Open games', 'Statewide EV', 'Statistics', 'Model', 'Data', 'Reports', 'Settings'],
  /** Weekly insights, Monthly report, Featured tickets, +EV watch, Nearby alert. */
  reportTypes: 5,
  /** Listed claims are prizes over this amount (the public list's floor). */
  claimFloor: '$600',
  /** Radius limits, domain/filterState.ts. */
  radiusMin: '0.5 mi',
  radiusMax: '25 mi',
  /** Choropleth classes per metric, theme/tokens.ts. */
  mapClasses: 5,
  /** Basemaps, map/mapStyle.ts. */
  basemaps: 3,
  /** The daily data job, scripts/launchd/. */
  jobDaily: '07:15',
  jobMonday: '11:00',
  /** scripts/lottery_http.py GAP_S. */
  requestGap: '1.3 s',
  /** How long a normal morning run takes: 229–256 s in the job's log, Dec 3–7, 2026. */
  jobRuntime: 'about 4 minutes',
  /** Retailer sweep only when the last one is older than this. */
  sweepEvery: '30 days',
} as const;

/** Sample gates, docs/PRD.md: nothing is shown below them. */
export const GATES = {
  /** Statistics: covered tracts per test. */
  statsTracts: 30,
  /** Exploratory model. */
  mlWeeks: 26,
  mlTracts: 200,
  mlClaims: '2,000',
} as const;

/** Data honesty rules in docs/PRD.md ("Data honesty rules"). */
export const HONESTY_RULES = 7;

/** The public demo on GitHub Pages: the whole app on sample data. */
export const DEMO_URL = 'https://girardjustin1.github.io/ma-scratch-2026/';

/** Stories per library group, from this Storybook's index on Dec 7, 2026. */
export const LIBRARY = {
  filters: 3,
  mapPanel: 4,
  details: 10,
  games: 6,
  analysis: 4,
  honesty: 3,
  placeDetails: 8,
  screens: 16,
  reportDesigns: 9,
} as const;
