/**
 * Sample-data setup shared by the Components stories: a busy covered tract, an uncovered one,
 * the store and claims inside them, and legend inputs. Synthetic data only (fixtures/sample).
 */
import * as S from '../fixtures/sample';
import { computeTractMetrics, filterClaims } from '../domain/metrics';
import { groupWinners } from '../domain/winners';
import { buildGameRows, buildPrizeRows } from '../components/OpenGamesTable';
import type { MetricKey } from '../domain/types';
import type { AreaShape } from '../domain/hexes';

export const metrics = computeTractMetrics({
  tracts: S.tracts, income: S.tractIncome, retailers: S.retailers,
  claims: filterClaims(S.claims, S.games, S.defaultFilters, S.coverage), coverage: S.coverage, filters: S.defaultFilters,
});

export const props = (geoid: string) => S.tracts.features.find((f) => f.properties.geoid === geoid)!.properties;

export const coveredBusy = [...metrics].filter((m) => m.covered && m.retailers > 0).sort((a, b) => (b.claims ?? 0) - (a.claims ?? 0))[0];

export const uncovered = metrics.find((m) => !m.covered)!;

export const highMoe = metrics.find((m) => m.covered && m.incomeFlag === 'high_moe') ?? coveredBusy;

export const noRetailers = metrics.find((m) => m.covered && m.retailers === 0)!;

/** Synthetic claims grouped for the legend's "Winners by ticket" section. Row clicks are inert here. */
export const sampleWinners = {
  rows: {
    price: groupWinners(S.claims, S.gameRefs, 'price'),
    prize: groupWinners(S.claims, S.gameRefs, 'prize'),
    game: groupWinners(S.claims, S.gameRefs, 'game'),
  },
  active: { price: ['10'], prize: [], game: [] },
  onPick: () => {},
};

export const sampleGameCounts = new Map<string, number>();

for (const c of S.claims) sampleGameCounts.set(c.gameId, (sampleGameCounts.get(c.gameId) ?? 0) + 1);

export const LAYER_DEFAULTS = { areaShape: 'tracts' as AreaShape, tractOpacity: 0.78, bubbleOpacity: 0.9, showBubbles: true };

export const panelLegend = (metric: MetricKey) => ({
  metric, breaks: metric === 'income' ? [62000, 81000, 99000, 124000] : metric === 'claims' ? [1, 2, 4, 7] : [0.5, 1, 2, 3.5],
  min: metric === 'income' ? 31000 : 0, max: metric === 'income' ? 210000 : 19, tractCount: 104, noDataCount: 12, coverage: S.coverage,
});

export const sel = coveredBusy;

export const selStores = S.retailers.filter((r) => r.tractGeoid === sel.geoid);

export const selRet = new Set(selStores.map((r) => r.id));

export const selClaims = S.claims.filter((c) => selRet.has(c.retailerId));

export const busyStore = [...selStores].sort((a, b) => selClaims.filter((c) => c.retailerId === b.id).length - selClaims.filter((c) => c.retailerId === a.id).length)[0];

export const storeClaims = S.claims.filter((c) => c.retailerId === busyStore?.id);

export const noop = () => {};

export const gameRows = buildGameRows(S.games, S.prizeTiers, S.claims);

export const prizeRows = buildPrizeRows(S.games, S.prizeTiers, S.claims);
