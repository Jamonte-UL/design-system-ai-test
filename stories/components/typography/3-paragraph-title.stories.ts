import { StoryObj } from '@storybook/html';
import { Meta } from '@storybook/html';
import { TitleProps } from './typography';
import { themeControl } from '../../common/utils/controls';
import { dedent, storyElement } from '../../common/utils/storybook.utils';

const meta: Meta<TitleProps> = {
  title: 'Components/Typography/ParagraphTitle',
  tags: ['autodocs'],

  render: (args) => {
    document.body.className = args.ultheme;
    storyElement().style.width = '450px';

    const overline =
      args.overlineText.trim() !== ''
        ? `<div class='overline'>${args.overlineText}</div>\n`
        : '';

    const subtitle =
      args.subtitleText.trim() !== ''
        ? `\n<div role='doc-subtitle' aria-level='3'>${args.subtitleText}</div>`
        : '';

    return `${overline}<h3>${args.titleText}</h3>${subtitle}`;
  },

  argTypes: {
    ultheme: themeControl,
    overlineText: {
      name: 'Paragraph overline',
      control: 'text'
    },
    titleText: {
      name: 'Paragraph title',
      control: 'text'
    },
    subtitleText: {
      name: 'Paragraph Subtitle',
      control: 'text'
    }
  },

  args: {
    ultheme: 'uls',
    overlineText: 'Overline',
    titleText: 'Paragraph Title',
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
     titleText: 'UL Solutions Paragraph Title'
  },
  parameters: {
     controls: { exclude: ['overrides', 'Theme'] }
  },
};

export const UltrusPageTitle: Story = {
  tags: ['!autodocs'],
  args: {
     ultheme: 'ultrus',
     titleText: 'ULTRUS Paragraph Title'
  },
  parameters: {
     controls: { exclude: ['overrides', 'Theme'] }
  }
};
