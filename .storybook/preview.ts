import type { Preview } from '@storybook/nextjs-vite';
import "@/app/styles/fonts.scss";
import '@/app/styles/global-variables.scss';
import '@/app/styles/styles.scss';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    },
    tags: ['autodocs']
  },
};

export default preview;