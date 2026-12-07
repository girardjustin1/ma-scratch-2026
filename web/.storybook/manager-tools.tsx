// The manager bundle uses the classic JSX transform, so React must be in scope.
import React from 'react';
import { addons, types } from 'storybook/manager-api';

/** "Open the live app" in the toolbar on every page: the public demo on GitHub Pages. */
export const DEMO_URL = 'https://girardjustin1.github.io/ma-scratch-2026/';

addons.register('ma-scratch/live-demo', () => {
  addons.add('ma-scratch/live-demo/tool', {
    type: types.TOOL,
    title: 'Open the live app',
    match: () => true,
    render: () => (
      <a href={DEMO_URL} target="_blank" rel="noreferrer"
        style={{ alignSelf: 'center', marginLeft: 8, padding: '5px 12px', borderRadius: 8, background: '#0b0b0b', color: '#fff', fontSize: 12.5, fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap' }}>
        Open the live app ↗
      </a>
    ),
  });
});
