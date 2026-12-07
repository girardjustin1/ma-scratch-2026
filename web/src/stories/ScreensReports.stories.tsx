import type { Meta, StoryObj } from '@storybook/react-vite';
import { ReportsPage } from '../pages/ReportsPage';
import { loadSampleIssue, sampleReportIndex } from '../fixtures/sampleReports';
import { Frame } from './screenFrames';

const meta: Meta = { title: 'Screens/Reports', parameters: { layout: 'fullscreen' } };
export default meta;

export const Reports: StoryObj = {
  name: 'Archive with an issue open',
  render: () => <Frame><ReportsPage index={sampleReportIndex} seen={new Set()} loadIssue={loadSampleIssue} /></Frame>,
};

export const ReportsEmpty: StoryObj = {
  name: 'No archive yet',
  render: () => <Frame><ReportsPage index={null} seen={new Set()} loadIssue={loadSampleIssue} /></Frame>,
};
