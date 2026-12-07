import { addons } from 'storybook/manager-api';
import './manager-tools';
import { BRAND_TITLE, msTheme } from './brand';

// A first-time visitor sees the argument first: Start here, Case study, Architecture and
// Foundations open. The library sections are all kept, and start closed.
// Keep in step with storySort in preview.tsx.
addons.setConfig({
  theme: msTheme,
  sidebar: { collapsedRoots: ['components', 'screens'] },
});

// Links shared before the library was regrouped (Dec 2026) still land on the right story.
const MOVED: [RegExp, string][] = [
  [/^emails--/, 'screens-report-designs--'],
  [/^components--(caveats|income-with-margin-of-error|sources)$/, 'components-data-honesty--$1'],
  [/^components--(filters|filters-changed|game-picker)$/, 'components-filters--$1'],
  [/^components--(map-panel|legend|metric-select|metric-select-hexagons)$/, 'components-map-panel--$1'],
  [/^components--(tooltip-.+|store-card-story|tract-card-story|drill-down.*)$/, 'components-tract-store-details--$1'],
  [/^components--(top-100-.+|prizes-left-with-pace|timeline|expected-value)$/, 'components-games-ev--$1'],
  [/^components--(stat-.+|schedule|model-gate)$/, 'components-analysis--$1'],
  [/^pages--(map-.+|location-.+)$/, 'screens-map--$1'],
  [/^pages--(games|ev)$/, 'screens-games-ev--$1'],
  [/^pages--(statistics|model|data)$/, 'screens-analysis-data--$1'],
  [/^pages--(reports.*)$/, 'screens-reports--$1'],
  [/^pages--(settings.*)$/, 'screens-settings--$1'],
  [/^pages--full-prototype$/, 'prototype-full-app--full-prototype'],
];
const url = new URL(window.location.href);
const m = url.searchParams.get('path')?.match(/^\/(docs|story)\/(.+)$/);
if (m) {
  const rule = MOVED.find(([from]) => from.test(m[2]));
  if (rule) {
    url.searchParams.set('path', `/${m[1]}/${m[2].replace(rule[0], rule[1])}`);
    window.location.replace(url.toString());
  }
}

// Storybook titles the tab "<page> ⋅ Storybook". Put the product's name there instead.
const applyTitle = () => {
  if (document.title.includes(BRAND_TITLE)) return;
  const page = document.title.replace(/\s*⋅?\s*Storybook\s*$/, '');
  document.title = page ? `${page} ⋅ ${BRAND_TITLE}` : BRAND_TITLE;
};
applyTitle();
const titleEl = document.querySelector('title');
if (titleEl) new MutationObserver(applyTitle).observe(titleEl, { childList: true });
