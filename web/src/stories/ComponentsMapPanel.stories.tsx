import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import * as S from '../fixtures/sample';
import { MapLegend } from '../components/MapLegend';
import { MetricSelect } from '../components/Controls';
import { MapPanel } from '../components/MapPanel';
import type { Basemap } from '../map/mapStyle';
import type { MetricKey } from '../domain/types';
import { sampleWinners, LAYER_DEFAULTS, panelLegend } from './componentFixtures';

const meta: Meta = {
  title: 'Components/Map panel',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Left of the map: how the data is drawn. Basemap, tracts or hexagons, side by side, play, and the key for each map.' } } },
};
export default meta;
type Story = StoryObj;

/** The docked panel beside the map. Streets and satellite need a Mapbox token, so they are off here. */
export const MapPanel_: StoryObj<{ online: boolean }> = {
  name: 'Map panel',
  args: { online: false },
  render: ({ online }) => {
    const [s, setS] = useState(LAYER_DEFAULTS);
    const [m, setM] = useState<MetricKey>('income');
    const [m2, setM2] = useState<MetricKey>('claims');
    const [b, setB] = useState<Basemap>('outline');
    const [cmp, setCmp] = useState(false);
    return (
      <div className="flex h-[720px]">
        <MapPanel layers={s} onLayers={(p) => setS({ ...s, ...p })} basemap={b} onBasemap={setB} online={online} onGoOnline={() => {}}
          compare={cmp} onCompare={setCmp} playing={false} onPlay={() => {}} onCollapse={() => {}}
          primary={{ metric: m, onMetric: setM, legend: { ...panelLegend(m), bubbles: { breaks: [2, 5, 9, 14], min: 1, max: 40, stores: 61, hotMin: 30 }, winners: sampleWinners } }}
          secondary={cmp ? { metric: m2, onMetric: setM2, legend: panelLegend(m2) } : undefined} />
      </div>
    );
  },
};

export const Legend: StoryObj<{ metric: MetricKey; lowMatchCount: number }> = {
  args: { metric: 'claims', lowMatchCount: 0 },
  argTypes: { metric: { control: 'inline-radio', options: ['claims', 'income', 'perRetailer'] } },
  render: ({ metric, lowMatchCount }) => (
    <MapLegend lowMatchCount={lowMatchCount} metric={metric} breaks={metric === 'income' ? [62000, 81000, 99000, 124000] : metric === 'claims' ? [1, 2, 4, 7] : [0.5, 1, 2, 3.5]}
      min={metric === 'income' ? 31000 : 0} max={metric === 'income' ? 210000 : 19} tractCount={104} noDataCount={12} coverage={S.coverage}
      winners={sampleWinners} />
  ),
};

export const MetricSelect_: Story = {
  name: 'Metric select',
  render: () => {
    const [m, setM] = useState<MetricKey>('claims');
    return <MetricSelect value={m} onChange={setM} />;
  },
};

export const MetricSelectHexagons: Story = {
  name: 'Metric select · hexagons (claims only)',
  render: () => <MetricSelect value="claims" onChange={() => {}} claimsOnly />,
};
