import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import * as S from '../fixtures/sample';
import { TractTooltip } from '../components/TractTooltip';
import { DetailPanel } from '../components/DetailDrawer';
import { StoreCard, TractCard, type PanelTab } from '../components/SelectionCard';
import { props, coveredBusy, uncovered, highMoe, noRetailers, sel, selStores, selClaims, busyStore, storeClaims, noop } from './componentFixtures';

const meta: Meta = {
  title: 'Components/Tract & store details',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'What appears when you point at or pick a tract or store: the tooltip, the pinned card, and the detail panel, including the cases with no data.' } } },
};
export default meta;
type Story = StoryObj;

export const TooltipCovered: Story = {
  name: 'Tract tooltip · covered',
  render: () => <TractTooltip tract={props(coveredBusy.geoid)} metrics={coveredBusy} coverage={S.coverage} />,
};

export const TooltipUncovered: Story = {
  name: 'Tract tooltip · outside coverage',
  render: () => <TractTooltip tract={props(uncovered.geoid)} metrics={uncovered} coverage={S.coverage} />,
};

export const TooltipUncertain: Story = {
  name: 'Tract tooltip · uncertain income',
  render: () => <TractTooltip tract={props(highMoe.geoid)} metrics={highMoe} coverage={S.coverage} />,
};

export const TooltipLowMatch: Story = {
  name: 'Tract tooltip · low town match rate',
  render: () => <TractTooltip tract={props(coveredBusy.geoid)} metrics={{ ...coveredBusy, lowMatch: true, townMatchRate: 0.64 }} coverage={S.coverage} />,
};

export const TooltipNoRetailers: Story = {
  name: 'Tract tooltip · no retailers',
  render: () => <TractTooltip tract={props(noRetailers.geoid)} metrics={noRetailers} coverage={S.coverage} />,
};

export const StoreCardStory: Story = {
  name: 'Pinned card · store',
  render: () => <StoreCard store={busyStore} claims={storeClaims} games={S.games} anchor={S.coverage.dateTo} onOpen={noop} onZoom={noop} onClose={noop} />,
};

export const TractCardStory: Story = {
  name: 'Pinned card · tract',
  render: () => (
    <TractCard tract={props(sel.geoid)} metrics={sel} coverage={S.coverage} stores={selStores} claims={selClaims}
      games={S.games} anchor={S.coverage.dateTo} onOpen={noop} onZoom={noop} onClose={noop} />
  ),
};

export const DrillDown: StoryObj<{ tab: PanelTab }> = {
  name: 'Detail panel · tract',
  args: { tab: 'claims' },
  argTypes: { tab: { control: 'inline-radio', options: ['claims', 'stores', 'games'] } },
  render: ({ tab }) => {
    const [t, setT] = useState<PanelTab>(tab);
    return (
      <div className="h-[760px]">
        <DetailPanel context={{ kind: 'tract', tract: props(sel.geoid), metrics: sel, stores: selStores }} tab={t} onTab={setT} onClose={noop}
          claims={selClaims} games={S.games} retailers={S.retailers} coverage={S.coverage} anchor={S.coverage.dateTo} />
      </div>
    );
  },
};

export const DrillDownStore: Story = {
  name: 'Detail panel · store',
  render: () => {
    const [t, setT] = useState<PanelTab>('claims');
    return (
      <div className="h-[760px]">
        <DetailPanel context={{ kind: 'store', store: busyStore, tract: props(sel.geoid) }} tab={t} onTab={setT} onClose={noop}
          claims={storeClaims} games={S.games} retailers={S.retailers} coverage={S.coverage} anchor={S.coverage.dateTo}
          placeSlot={<p className="text-sm text-tertiary">Place details are covered by the Place details stories.</p>} />
      </div>
    );
  },
};

export const DrillDownUncovered: Story = {
  name: 'Detail panel · outside coverage',
  render: () => (
    <div className="h-[400px]">
      <DetailPanel context={{ kind: 'tract', tract: props(uncovered.geoid), metrics: uncovered, stores: [] }} tab="claims" onTab={noop} onClose={noop}
        claims={[]} games={S.games} retailers={S.retailers} coverage={S.coverage} anchor={S.coverage.dateTo} />
    </div>
  ),
};
