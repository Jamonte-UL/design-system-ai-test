import { Meta, StoryObj } from '@storybook/html';
import { variationRenderer } from '../../common/utils/variation.renderer';
import { AvatarProps, AvatarVariationsOverrides } from './avatar';
import { avatarRenderer } from './avatar-factory';
import { avatarList } from './avatar-list';

const meta = {
  title: 'Components/Avatar',
  tags: ['autodocs'],
  render: (args) => {
    if (!args.variations) {
      let content = avatarRenderer(args);
      return `<div>${content}</div>`;
    }

    let htmlContents = variationRenderer(
      args.variations,
      args.overrides,
      avatarRenderer
    ).join('');

    return `<div style="height: 100%; margin-bottom: 32px; display: flex; flex-flow: column; gap: 16px; width: 100%;">
                <div style="display: flex; gap: 16px; align-items: center;">${htmlContents}</div>
             </div>`;
  },
  argTypes: {
    ultheme: {
      name: 'Theme',
      control: { type: 'select' },
      options: ['uls', 'ultrus']
    },
    label: {
      name: 'Label',
      control: 'text'
    },
    size: {
      name: 'Avatar Size',
      control: { type: 'select' },
      options: ['tiny', 'small', 'medium', 'large']
    },
    team: {
      name: 'Team Color',
      control: { type: 'select' },
      options: [
        '',
        '-initials-0',
        '-initials-1',
        '-initials-2',
        '-initials-3',
        '-initials-4',
        '-initials-5',
        '-initials-6',
        '-initials-7',
        '-initials-8',
        '-widget'
      ]
    },
    isAvatarImageVisible: {
      name: 'Avatar Image',
      control: {
        type: 'boolean'
      }
    }
  }
} satisfies Meta<AvatarVariationsOverrides>;

export default meta;
type Story = StoryObj<AvatarVariationsOverrides | AvatarProps>;

export const Default: Story = {
  args: {
    ultheme: 'uls',
    size: 'tiny',
    label: 'UL',
    team: '',
    isAvatarImageVisible: false
  }
};

export const Primary: Story = {
  tags: ['!autodocs'],
  args: {
    variations: avatarList,
    overrides: []
  }
};

export const Ultrus: Story = {
  tags: ['!autodocs'],
  args: {
    variations: avatarList,
    overrides: [{ property: 'ultheme', value: 'ultrus' }]
  }
};

export const Image: Story = {
  tags: ['!autodocs'],
  args: {
    variations: avatarList,
    overrides: [{ property: 'isAvatarImageVisible', value: true }]
  }
};
