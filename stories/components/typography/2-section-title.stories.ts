import { StoryObj } from '@storybook/html';
import { Meta } from '@storybook/html';
import { TitleProps } from './typography';
import { themeControl } from '../../common/utils/controls';
import { dedent, storyElement } from '../../common/utils/storybook.utils';

const meta: Meta<TitleProps> = {
  title: 'Components/Typography/SectionTitle',
  tags: ['autodocs'],

  render: (args) => {
    document.body.className = args.ultheme;
    storyElement().style.width = '450px';

    const subtitle =
      args.subtitleText.trim() !== ''
        ? `\n<div role='doc-subtitle' aria-level='2'>${args.subtitleText}</div>`
        : '';

    return `<h2>${args.titleText}</h2>${subtitle}`;
  },

  argTypes: {
    ultheme: themeControl,
    titleText: {
      name: 'Section title',
      control: 'text'
    },
    subtitleText: {
      name: 'Section Subtitle',
      control: 'text'
    }
  },

  args: {
    ultheme: 'uls',
    titleText: 'Section Title',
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
     titleText: 'UL Solutions Section Title'
  },
  parameters: {
     controls: { exclude: ['overrides', 'Theme'] }
  },
};

export const UltrusPageTitle: Story = {
  tags: ['!autodocs'],
  args: {
     ultheme: 'ultrus',
     titleText: 'ULTRUS Section Title'
  },
  parameters: {
     controls: { exclude: ['overrides', 'Theme'] }
  }
};
