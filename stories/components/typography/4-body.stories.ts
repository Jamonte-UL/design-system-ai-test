import { StoryObj } from '@storybook/html';
import { Meta } from '@storybook/html';
import { BodyProps } from './typography';
import { themeControl } from '../../common/utils/controls';
import { dedent, storyElement } from '../../common/utils/storybook.utils';

const meta: Meta<BodyProps> = {
  title: 'Components/Typography/Body',
  tags: ['autodocs'],

  render: (args) => {
    document.body.className = args.ultheme;
    storyElement().style.width = '450px';

    let content;
    content = `  ${args.bodyText}`;
    return dedent(`
      <p style='width: 300px;'>
        ${content}
      </p>
      <p class='small' style='width: 300px;'>
        ${content}
      </p>
    `);
  },

  argTypes: {
    ultheme: themeControl,
    bodyText: {
      name: 'Body text',
      control: 'text'
    }
  },

  args: {
    ultheme: 'uls',
    bodyText:
      "Body text. There is <a href='#'>enough text</a> here to show the spacing between lines."
  }
};

export default meta;
type Story = StoryObj<BodyProps>;

export const Default: Story = {};

export const ULSBodyText: Story = {
  tags: ['!autodocs'],
  args: { ultheme: 'uls' },
  parameters: {
     controls: { exclude: ['overrides', 'Theme'] }
  },
};

export const UltrusBodyText: Story = {
  tags: ['!autodocs'],
  args: { ultheme: 'ultrus' },
  parameters: {
     controls: { exclude: ['overrides', 'Theme'] }
  }
};
