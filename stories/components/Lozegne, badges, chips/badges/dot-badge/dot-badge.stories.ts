import { Meta, StoryObj } from '@storybook/html';
import { variationRenderer } from '../badge/badge.util';
import { dotBadgesRenderer } from './dot-badge-factory';
import { dotBadgesList } from './dot-badge-list';
const meta = {
  title: 'Components/Lozenge, Badges, Chips/Dot Badge',
  tags: ['autodocs'],
  render: (args) => {
    if (!args.default) {
      let content = dotBadgesRenderer(args);
      return `<div>${content}</div>`;
    }

    let htmlContents = variationRenderer(args.default, dotBadgesRenderer).join(
      ''
    );

    return `<div style="height: 100%; margin-bottom: 32px; display: flex;">
                  <div style="display: flex; gap: 32px;">${htmlContents}</div>
               </div>`;
  }
} satisfies Meta<any>;
export default meta;
type Story = StoryObj<any>;

export const Default: Story = {
  args: {
    ultheme: 'uls'
  }
};

export const Primary: Story = {
  tags: ['!autodocs'],
  args: {
    default: {
      variations: dotBadgesList,
      overrides: []
    }
  }
};

export const Ultrus: Story = {
  tags: ['!autodocs'],
  args: {
    default: {
      variations: dotBadgesList,
      overrides: [
        {
          property: 'ultheme',
          value: 'ultrus'
        }
      ]
    }
  }
};
