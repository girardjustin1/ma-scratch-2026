import type { Meta, StoryObj } from '@storybook/react-vite';
import { App } from '../app/App';

const meta: Meta = {
  title: 'Prototype/Full app',
  parameters: { layout: 'fullscreen', docs: { description: { component: 'The whole app on sample data, every tab clickable. The same code as the public demo.' } } },
};
export default meta;

export const FullPrototype: StoryObj = {
  name: 'Full app',
  render: () => <App />,
};
