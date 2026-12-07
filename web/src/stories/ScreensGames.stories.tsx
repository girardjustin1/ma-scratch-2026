import type { Meta, StoryObj } from '@storybook/react-vite';
import * as S from '../fixtures/sample';
import { EvPage, GamesPage } from '../pages/OtherPages';
import { samplePace, samplePaceData } from '../fixtures/samplePace';
import { Frame } from './screenFrames';

const meta: Meta = { title: 'Screens/Games & EV', parameters: { layout: 'fullscreen' } };
export default meta;

export const Games: StoryObj = {
  name: 'Open games',
  render: () => <Frame><GamesPage games={S.games} tiers={S.prizeTiers} claims={S.claims} coverage={S.coverage} asOf={S.AS_OF}
    pace={{ games: samplePace, data: samplePaceData }} /></Frame>,
};
export const EV: StoryObj = { name: 'Statewide EV', render: () => <Frame><EvPage games={S.games} tiers={S.prizeTiers} legacy={S.legacyEv} asOf={S.AS_OF} /></Frame> };
