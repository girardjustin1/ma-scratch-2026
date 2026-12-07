import { create } from 'storybook/theming';

/**
 * The Storybook's own look: the app's mark and name, in the app's black, white and greys.
 * System fonts only, so the published Storybook loads nothing from another host.
 */
const INK = '#0b0b0b';
const FONT = '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

/** The app header's mark (a black tile with a white ring), the name, and what this site is. */
const logo = `<svg xmlns="http://www.w3.org/2000/svg" width="250" height="44" viewBox="0 0 250 44">
  <rect x="0" y="5" width="34" height="34" rx="9" fill="${INK}"/>
  <circle cx="17" cy="22" r="6" fill="none" stroke="#fff" stroke-width="3"/>
  <text x="46" y="20" font-family='${FONT}' font-size="17" font-weight="650" fill="${INK}" letter-spacing="-0.2">MA Scratch Claims</text>
  <text x="46" y="37" font-family='${FONT}' font-size="11" font-weight="500" fill="#6f6e69" letter-spacing="0.6">CASE STUDY · DESIGN LIBRARY</text>
</svg>`;

export const BRAND_TITLE = 'MA Scratch Claims';
export const brandImage = `data:image/svg+xml;utf8,${encodeURIComponent(logo)}`;

export const msTheme = create({
  base: 'light',
  brandTitle: BRAND_TITLE,
  brandImage,
  brandUrl: './?path=/docs/start-here-overview--docs',
  brandTarget: '_self',

  colorPrimary: INK,
  colorSecondary: INK,

  appBg: '#f4f4f1',
  appContentBg: '#ffffff',
  appPreviewBg: '#ffffff',
  appBorderColor: 'rgba(11,11,11,0.10)',
  appBorderRadius: 10,

  fontBase: FONT,
  fontCode: MONO,

  textColor: INK,
  textInverseColor: '#ffffff',
  textMutedColor: '#6f6e69',

  barTextColor: '#52514e',
  barHoverColor: INK,
  barSelectedColor: INK,
  barBg: '#ffffff',

  buttonBg: '#ffffff',
  buttonBorder: 'rgba(11,11,11,0.14)',
  booleanBg: '#ecebe6',
  booleanSelectedBg: '#ffffff',

  inputBg: '#ffffff',
  inputBorder: 'rgba(11,11,11,0.14)',
  inputTextColor: INK,
  inputBorderRadius: 8,
});
