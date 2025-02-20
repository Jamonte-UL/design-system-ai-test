import type { Preview } from '@storybook/html';
import '../dist/index.css';
import '../scss/assets/images/cactus.svg';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    }
  }
};

export default preview;
