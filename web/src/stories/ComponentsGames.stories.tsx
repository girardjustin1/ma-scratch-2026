import type { Meta, StoryObj } from '@storybook/react-vite';
import * as S from '../fixtures/sample';
import { samplePace, samplePaceData } from '../fixtures/samplePace';
import { PrizeTierTable } from '../components/PrizeTierTable';
import { OpenGamesTable, type GamesView } from '../components/OpenGamesTable';
import { WinnerTimeline } from '../components/WinnerTimeline';
import { EvPanel } from '../components/EvPanel';
import { addDays } from '../lib/format';
import { gameRows, prizeRows } from './componentFixtures';

const meta: Meta = {
  title: 'Components/Games & EV',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Statewide game data: open games, prizes left with pace, the winner timeline and the statewide EV panel. Never shown on the map.' } } },
};
export default meta;
type Story = StoryObj;

const top100 = (view: GamesView): Story => ({
  render: () => <OpenGamesTable key={view} rows={gameRows} prizeRows={prizeRows} asOf={S.AS_OF} initialView={view} />,
});

const topGame = S.games[3];

export const Top100OpenGames: Story = { name: 'Top 100 · open games', ...top100('open') };

export const Top100Prizes: Story = { name: 'Top 100 · largest prizes', ...top100('prizes') };

export const Top100WithClaimsOnly: Story = { name: 'Top 100 · with claims-only', ...top100('withClaimsOnly') };

/** Prizes-left panel with the pace block (synthetic curves). */
export const PrizesLeftWithPace: Story = {
  name: 'Prizes left · with pace',
  render: () => {
    const g = S.games.find((x) => x.status === 'open')!;
    return <PrizeTierTable game={g} tiers={S.prizeTiers} asOf={S.AS_OF} pace={samplePace.get(g.id)} paceData={samplePaceData} />;
  },
};

export const Timeline: Story = {
  name: 'Winner timeline',
  render: () => (
    <WinnerTimeline claims={S.claims.filter((c) => c.gameId === topGame.id || c.gameId === S.games[4].id)}
      from={addDays(S.AS_OF, -182)} to={S.AS_OF} covered={S.timelineCoverage} width={900} />
  ),
};

export const ExpectedValue: Story = {
  name: 'Statewide EV panel',
  render: () => <EvPanel games={S.games} tiers={S.prizeTiers} legacy={S.legacyEv} asOf={S.AS_OF} />,
};
