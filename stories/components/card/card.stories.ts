import { Meta, StoryObj } from '@storybook/html';
import { CardProps } from './card';

const meta = {
  title: 'Components/Card',
  tags: ['autodocs'],
  render: (args) => {
    return `
        <div class="${args.ultheme}" style="width:150px; height:150px">
          <div class="ul-card">
            ${args.text}
          </div>
        </div>`;
  },
  argTypes: {
    ultheme: {
      name: 'Theme',
      control: { type: 'select' },
      options: ['uls', 'ultrus']
    }
  }
} satisfies Meta<CardProps>;

export default meta;
type Story = StoryObj<CardProps>;

export const card: Story = {
  tags: ['autodocs'],
  args: {
    ultheme: 'uls',
    text: ''
  }
};

export const ultrusCard: Story = {
  tags: ['!autodocs'],
    args: {
      ultheme: 'ultrus',
      text: ''
    }
  };
