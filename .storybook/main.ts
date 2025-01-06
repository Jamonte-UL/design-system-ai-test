import type { StorybookConfig } from '@storybook/html-vite';

const config: StorybookConfig = {
  stories: [
    '../stories/**/*.mdx',
    '../stories/**/*.stories.@(js|jsx|mjs|ts|tsx|mdx)'
  ],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-docs',
    '@storybook/addon-essentials',
    '@chromatic-com/storybook',
    '@storybook/addon-interactions',
    'storybook-addon-pseudo-states'
  ],
  core: {
    builder: '@storybook/builder-vite',
  },
  framework: {
    name: '@storybook/html-vite',
    options: {}
  },
  staticDirs: [{ from: '../dist/assets/images/', to: '/assets' }],
  viteFinal: (config) => {
    config.assetsInclude = config.assetsInclude || [];
    if (typeof config.assetsInclude === 'string' || config.assetsInclude instanceof RegExp) {
      config.assetsInclude = [config.assetsInclude];
    }
    config.assetsInclude.push("**/*.md");
    return config;
  }
};
export default config;