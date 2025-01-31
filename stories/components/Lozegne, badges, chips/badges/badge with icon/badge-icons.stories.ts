import { Meta, StoryObj } from '@storybook/html';
import { variationRenderer } from '../badge/badge.util';
import { badgesIconsRenderer } from './badge-icon.factory';
import { badgesIconsList } from './badge-icons.list';
const meta = {
  title: 'Components/Lozenge, Badges, Chips/Badge with Icon',
  tags: ['autodocs'],
  render: (args) => {
    if (!args.default) {
      let content = badgesIconsRenderer(args);
      return `<div>${content}</div>`;
    }

    let htmlContents = variationRenderer(
      args.default,
      badgesIconsRenderer
    ).join('');
    let htmlContentSmall = variationRenderer(
      args.small,
      badgesIconsRenderer
    ).join('');

    return `<div style="height: 100%; margin-bottom: 32px; display: flex; flex-flow: column; gap: 16px; width: 100%;">
                <div style="display: flex; gap: 16px;">${htmlContents}</div>
               <div style="display: flex; gap: 16px;">${htmlContentSmall}</div>
             </div>`;
  }
} satisfies Meta<any>;
export default meta;
type Story = StoryObj<any>;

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
      variations: badgesIconsList,
      overrides: []
    },
    small: {
      variations: badgesIconsList,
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
      variations: badgesIconsList,
      overrides: [
        {
          property: 'ultheme',
          value: 'ultrus'
        }
      ]
    },
    small: {
      variations: badgesIconsList,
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
