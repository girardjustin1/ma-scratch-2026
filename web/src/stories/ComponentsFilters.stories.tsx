import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import * as S from '../fixtures/sample';
import { gameRefsWithPace } from '../fixtures/samplePace';
import { FilterBar } from '../components/Controls';
import { GamePicker } from '../components/GamePicker';
import type { Filters } from '../domain/types';
import { sampleGameCounts } from './componentFixtures';

const meta: Meta = {
  title: 'Components/Filters',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'The header row of the map: what data is shown. Each filter shows its value; anything off its default also appears as a removable chip.' } } },
};
export default meta;
type Story = StoryObj;

export const Filters_: Story = {
  name: 'Filter bar',
  render: () => {
    const [f, setF] = useState<Filters>(S.defaultFilters);
    return (
      <FilterBar filters={f} defaults={S.defaultFilters} games={S.gameRefs} minDate={S.coverage.dateFrom} maxDate={S.coverage.dateTo}
        claimCounts={sampleGameCounts} onChange={setF}
        summary={<p className="text-sm text-secondary"><span className="font-semibold text-primary">127</span> listed claims</p>} />
    );
  },
};

/** Several filters off their defaults: those buttons get a dark outline, and each value is a chip that can be removed. */
export const FiltersChanged: Story = {
  name: 'Filter bar · filters changed (chips)',
  render: () => {
    const [f, setF] = useState<Filters>({
      ...S.defaultFilters, radiusMiles: 2, prizeBand: '1k-9k', storeClaims: [5, 100], prices: [10, 20], gameIds: S.gameRefs.slice(0, 6).map((g) => g.id),
    });
    return (
      <FilterBar filters={f} defaults={S.defaultFilters} games={S.gameRefs} minDate={S.coverage.dateFrom} maxDate={S.coverage.dateTo}
        claimCounts={sampleGameCounts} onChange={setF} />
    );
  },
};

/** The game picker on its own. Click the field to open it. */
export const GamePicker_: StoryObj<{ prices: number[] }> = {
  name: 'Game picker',
  args: { prices: [] as number[] },
  argTypes: { prices: { control: 'check', options: [1, 2, 5, 10, 20, 30, 50] } },
  render: (args) => {
    const [ids, setIds] = useState<string[]>([]);
    return <GamePicker games={gameRefsWithPace} value={ids} onChange={setIds} prices={args.prices} claimCounts={sampleGameCounts} />;
  },
};
