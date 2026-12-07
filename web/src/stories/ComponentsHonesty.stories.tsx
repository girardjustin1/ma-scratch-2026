import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import * as S from '../fixtures/sample';
import { CaveatNote, CoverageChip, IncomeValue } from '../components/Basics';
import { SourcesPanel } from '../components/SourcesPanel';
import { CAVEATS } from '../lib/copy';

const meta: Meta = {
  title: 'Components/Data honesty',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'The pieces that keep the data honest: caveats, income with its margin of error, and where each dataset comes from.' } } },
};
export default meta;
type Story = StoryObj;

export const Caveats: Story = {
  render: () => (
    <div className="flex max-w-[560px] flex-col gap-3">
      <CoverageChip coverage={S.coverage} />
      {Object.values(CAVEATS).map((c) => <CaveatNote key={c}>{c}</CaveatNote>)}
    </div>
  ),
};

export const IncomeWithMarginOfError: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <IncomeValue value={84200} moe={9100} flag="ok" />
      <IncomeValue value={61000} moe={23800} flag="high_moe" />
      <IncomeValue value={null} moe={null} flag="suppressed" />
    </div>
  ),
};

export const Sources: Story = {
  name: 'Data sources & refresh',
  render: () => {
    const [on, setOn] = useState(false);
    return <SourcesPanel sources={S.sources} online={on} onToggleOnline={setOn} />;
  },
};
