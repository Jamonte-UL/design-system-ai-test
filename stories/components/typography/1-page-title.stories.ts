import { StoryObj } from '@storybook/html';
import { Meta } from '@storybook/html';
import { TitleProps } from './typography';
import { themeControl } from '../../common/utils/controls';
import { storyElement } from '../../common/utils/storybook.utils';

const meta: Meta<TitleProps> = {
  title: 'Components/Typography/PageTitle',
  tags: ['autodocs'],

  render: (args) => {
    document.body.className = args.ultheme;
    storyElement().style.width = '450px';

    const subtitle =
      args.subtitleText.trim() !== ''
        ? `\n<div role='doc-subtitle' aria-level='1'>${args.subtitleText}</div>`
        : '';

    return `<h1>${args.titleText}</h1>${subtitle}`;
  },

  argTypes: {
    ultheme: themeControl,
    titleText: {
      name: 'Page title',
      control: 'text'
    },
    subtitleText: {
      name: 'Page Subtitle',
      control: 'text'
    }
  },

  args: {
    ultheme: 'uls',
    titleText: 'Page Title',
    subtitleText: 'Subtitle'
  }
};

export default meta;
type Story = StoryObj<TitleProps>;

export const Default: Story = {};

export const ULSPageTitle: Story = {
  tags: ['!autodocs'],
  args: {
     ultheme: 'uls',
     titleText: "UL Solutions Page Title"
  },
  parameters: {
     controls: { exclude: ['overrides', 'Theme'] }
  },
};

export const UltrusPageTitle: Story = {
  tags: ['!autodocs'],
  args: {
     ultheme: 'ultrus',
     titleText: "ULTRUS Page Title"
   },
  parameters: {
     controls: { exclude: ['overrides', 'Theme'] }
  }
};
