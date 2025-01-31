import { Meta, StoryObj } from '@storybook/html';
import { BadgeVariations } from './badge';
import { badgeRenderer } from './badge-factory';
import { badgeList } from './badge-list';
import { variationRenderer } from './badge.util';

const meta = {
  title: 'Components/Lozenge, Badges, Chips/Badge',
  tags: ['autodocs'],
  render: (args) => {
    if (!args.default) {
      let content = badgeRenderer(args);
      return `<div>${content}</div>`;
    }

    let htmlContents = variationRenderer(args.default, badgeRenderer).join('');
    let htmlContentSmall = variationRenderer(args.small, badgeRenderer).join(
      ''
    );

    return `<div style="height: 100%; margin-bottom: 32px; display: flex; flex-flow: column; gap: 16px; width: 100%;">
            <div style="display: flex; gap: 16px;">${htmlContents}</div>
           <div style="display: flex; gap: 16px;">${htmlContentSmall}</div>
         </div>`;
  }
} satisfies Meta<BadgeVariations>;

export default meta;
type Story = StoryObj<BadgeVariations>;

export const Default: Story = {
  args: {
    ultheme: 'uls',
    label: '1'
  }
};

export const Primary: Story = {
  tags: ['!autodocs'],
  args: {
    default: {
      variations: badgeList,
      overrides: []
    },
    small: {
      variations: badgeList,
      overrides: [
        {
          property: 'size',
          value: 'small'
        }
      ]
    }
  }
};

export const Ultrus: Story = {
  tags: ['!autodocs'],
  args: {
    default: {
      variations: badgeList,
      overrides: [
        {
          property: 'ultheme',
          value: 'ultrus'
        }
      ]
    },
    small: {
      variations: badgeList,
      overrides: [
        {
          property: 'ultheme',
          value: 'ultrus'
        },
        {
          property: 'size',
          value: 'small'
        }
      ]
    }
  }
};
