// MukalGo — RULE: When adding a new font or changing design tokens in globals.css,
// update this file to reflect the changes (see .cursor/rules/project.mdc — Rule 4).
import type { Preview } from '@storybook/nextjs-vite';
import '../src/styles/globals.css';

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: 'light',
      values: [
        { name: 'dark', value: '#2d3730' },
        { name: 'surface', value: '#ffffff' },
        { name: 'light', value: '#faf9f6' },
      ],
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'todo',
    },
  },
};

export default preview;