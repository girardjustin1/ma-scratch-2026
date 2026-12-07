import type { Meta, StoryObj } from '@storybook/react-vite';
import * as S from '../fixtures/sample';
import { MlGatePanel, StatCard } from '../components/Analysis';
import { ListingSchedule } from '../components/ListingSchedule';

const meta: Meta = {
  title: 'Components/Analysis',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Results only above their sample gate. Below it, the card says what is missing instead of showing a number.' } } },
};
export default meta;
type Story = StoryObj;

export const StatResultCard: Story = { name: 'Stat card · result', render: () => <div className="max-w-[560px]"><StatCard stat={S.statResults[0]} /></div> };

export const StatGated: Story = { name: 'Stat card · insufficient sample', render: () => <div className="max-w-[560px]"><StatCard stat={S.statResults[2]} /></div> };

export const Schedule: Story = { name: 'Listing schedule (no test)', render: () => <div className="max-w-[600px]"><ListingSchedule claims={S.claims} source="sample data" /></div> };

export const ModelGate: Story = { name: 'Model · below gate', render: () => <MlGatePanel gate={S.mlGate} /> };
