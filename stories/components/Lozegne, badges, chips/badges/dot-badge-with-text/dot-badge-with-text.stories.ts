import { Meta, StoryObj } from '@storybook/html';
import { variationRenderer } from '../badge/badge.util';
import { dotBadgeWithTextRenderer } from './dot-badge-with-text-factory';
import { dotBadgeListWithText } from './dot-badge-with-text-list';
const meta = {
  title: 'Components/Lozenge, Badges, Chips/Dot Badge with Text',
  tags: ['autodocs'],
  render: (args) => {
    if (!args.default) {
      let content = dotBadgeWithTextRenderer(args);
      return `<div>${content}</div>`;
    }

    let htmlContents = variationRenderer(
      args.default,
      dotBadgeWithTextRenderer
    ).join('');

    return `<div style="height: 100%; margin-bottom: 32px; display: flex;">
                  <div style="display: flex; gap: 32px;">${htmlContents}</div>
               </div>`;
  }
} satisfies Meta<any>;
export default meta;
type Story = StoryObj<any>;

export const Default: Story = {
  args: {
    ultheme: 'uls',
    text: 'Default'
  }
};

export const Primary: Story = {
  tags: ['!autodocs'],
  args: {
    default: {
      variations: dotBadgeListWithText,
      overrides: []
    }
  }
};

export const Ultrus: Story = {
  tags: ['!autodocs'],
  args: {
    default: {
      variations: dotBadgeListWithText,
      overrides: [
        {
          property: 'ultheme',
          value: 'ultrus'
        }
      ]
    }
  }
};
