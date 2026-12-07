import type { Meta, StoryObj } from '@storybook/react-vite';
import * as S from '../fixtures/sample';
import { sampleExploreData } from '../app/App';
import { ExplorePage } from '../pages/ExplorePage';
import { sampleSettings } from '../fixtures/sampleSettings';
import type { MetricKey } from '../domain/types';
import { Frame, LocationStory } from './screenFrames';

const meta: Meta = {
  title: 'Screens/Map',
  parameters: { layout: 'fullscreen' },
};
export default meta;

export const MapPage: StoryObj<{ metric: MetricKey; online: boolean }> = {
  name: 'Map',
  args: { metric: 'income', online: false },
  argTypes: { metric: { control: 'inline-radio', options: ['claims', 'income', 'perRetailer'] } },
  render: ({ metric, online }) => (
    <Frame><ExplorePage key={metric + online} data={sampleExploreData} initialFilters={S.defaultFilters} initialMetric={metric} online={online} initialBasemap={online ? 'streets' : 'outline'} /></Frame>
  ),
};

export const MapSideBySide: StoryObj = {
  name: 'Side by side',
  render: () => <Frame><ExplorePage data={sampleExploreData} initialFilters={S.defaultFilters} initialCompare /></Frame>,
};

export const MapHexagons: StoryObj = {
  name: 'Hexagons',
  render: () => <Frame><ExplorePage data={sampleExploreData} initialFilters={S.defaultFilters} initialArea="hexes" /></Frame>,
};

export const MapWideRadius: StoryObj = {
  name: '12 mi radius (no data beyond coverage)',
  render: () => <Frame><ExplorePage data={sampleExploreData} initialFilters={{ ...S.defaultFilters, radiusMiles: 12 }} /></Frame>,
};

export const LocationFirstRun: StoryObj = {
  name: 'Location prompt (no place saved)',
  render: () => <LocationStory initial={{ places: [], activeId: null, radiusMiles: 5 }} firstRun />,
};

export const LocationDialogStory: StoryObj = {
  name: 'Location dialog',
  render: () => <LocationStory initial={sampleSettings} firstRun={false} />,
};
