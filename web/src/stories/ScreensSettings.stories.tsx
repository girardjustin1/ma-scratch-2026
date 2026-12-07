import type { Meta, StoryObj } from '@storybook/react-vite';
import * as S from '../fixtures/sample';
import { sampleExploreData } from '../app/App';
import { SettingsPage } from '../pages/SettingsPage';
import { sampleSettings } from '../fixtures/sampleSettings';
import { Frame, SettingsStory } from './screenFrames';

const meta: Meta = { title: 'Screens/Settings', parameters: { layout: 'fullscreen' } };
export default meta;

export const Settings: StoryObj = { name: 'Saved places', render: () => <SettingsStory initial={sampleSettings} online={false} /> };

export const SettingsEmpty: StoryObj = {
  name: 'No places yet',
  render: () => <SettingsStory initial={{ places: [], activeId: null, radiusMiles: 5 }} online />,
};

export const SettingsDemo: StoryObj = {
  name: 'Public demo (lookup off)',
  render: () => <Frame><SettingsPage data={sampleExploreData} defaultCenter={S.coverage.center} settings={null} online={false} demo /></Frame>,
};
