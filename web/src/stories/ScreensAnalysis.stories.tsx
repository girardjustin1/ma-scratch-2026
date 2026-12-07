import type { Meta, StoryObj } from '@storybook/react-vite';
import * as S from '../fixtures/sample';
import { DataPage, ModelPage, StatsPage } from '../pages/OtherPages';
import { Frame } from './screenFrames';

const meta: Meta = { title: 'Screens/Analysis & data', parameters: { layout: 'fullscreen' } };
export default meta;

export const Statistics: StoryObj = { render: () => <Frame><StatsPage stats={S.statResults} schedule={{ claims: S.claims, source: 'sample data' }} /></Frame> };
export const Model: StoryObj = { render: () => <Frame><ModelPage gate={S.mlGate} /></Frame> };
export const Data: StoryObj = {
  render: () => <Frame><DataPage sources={S.sources} online={false} onToggleOnline={() => {}} coverage={S.coverage} /></Frame>,
};
