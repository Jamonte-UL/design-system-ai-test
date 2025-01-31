import { Meta, StoryObj } from '@storybook/html';
import { AvatarProps } from './avatar';

const meta = {
  title: 'Components/Avatar',
  tags: ['autodocs'],
  render: (args) => {
    return `
      <div class="${args.ultheme}">
        <div class="ul-avatar -${args.size} ${args.team}">
          ${args.label}
        </div>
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
        '-initials',
        '-initials-1',
        '-initials-2',
        '-initials-3',
        '-initials-4',
        '-initials-5',
        '-initials-6',
        '-initials-7',
        '-initials-8'
      ]
    }
  }
} satisfies Meta<AvatarProps>;

export default meta;
type Story = StoryObj<AvatarProps>;

export const tiny: Story = {
  args: {
    ultheme: 'uls',
    size: 'tiny',
    label: 'UL',
    team: ''
  }
};

export const small: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    size: 'small',
    label: 'UL',
    team: ''
  }
};

export const medium: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    size: 'medium',
    label: 'UL',
    team: ''
  }
};

export const large: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    size: 'large',
    label: 'UL',
    team: ''
  }
};
