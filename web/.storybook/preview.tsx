import type { Preview } from '@storybook/react-vite';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '../src/theme/app.css';
import { ModeProvider } from '../src/theme/mode';
import { msTheme } from './brand';

const preview: Preview = {
  globalTypes: {
    mode: {
      description: 'Color mode',
      toolbar: { title: 'Mode', icon: 'mirror', items: ['light', 'dark'], dynamicTitle: true },
    },
  },
  initialGlobals: { mode: 'light' },
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    docs: { theme: msTheme },
    options: {
      // The hub first (the argument), then the library (the evidence). Keep in step with
      // collapsedRoots in manager.ts.
      storySort: {
        order: [
          'Start here', ['Overview', 'Live demo', 'In 60 seconds', 'How to read this', 'The app, tab by tab'],
          'Case study', ['The problem', 'Honesty rules', 'Design decisions', 'The forecast we did not ship', 'Process'],
          'Architecture', ['System overview', 'Privacy & the public demo', 'Quality & release'],
          'Foundations', ['Overview', 'Tokens', ['Docs', 'Colors', 'Map colors', 'Typography', 'Controls', 'Wording']],
          'Components', ['Overview', 'Filters', 'Map panel', 'Tract & store details', 'Games & EV', 'Analysis', 'Data honesty', 'Place details'],
          'Screens', ['Map', 'Games & EV', 'Analysis & data', 'Reports', 'Settings', 'Report designs'],
          'Prototype',
        ],
      },
    },
  },
  decorators: [
    (Story, ctx) => (
      <ModeProvider mode={ctx.globals.mode === 'dark' ? 'dark' : 'light'}>
        <Story />
      </ModeProvider>
    ),
  ],
};

export default preview;
