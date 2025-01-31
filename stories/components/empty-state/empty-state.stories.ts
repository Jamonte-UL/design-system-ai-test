import { Meta, StoryObj } from '@storybook/html';

const meta = {
  title: 'Components/EmptyState',
  tags: ['autodocs'],
  render: (args) => {
    return `<div class="${args.theme} ul-empty-state">
    <img src="/assets/cactus.svg"></img>
    <span class="ul-empty-state__heading">${args.heading}</span>
    <span class="ul-empty-state__description">${args.text}</span>
    <button class="ul-button -tertiary -small">Button</button>
    </div>`;
  },
  argTypes: {
    ultheme: {
      name: 'Theme',
      control: { type: 'select' },
      options: ['uls', 'ultrus']
    }
  }
} satisfies Meta<any>;

export default meta;
type Story = StoryObj<any>;

export const EmptyState: Story = {
  args: {
    theme: 'uls',
    heading: 'Headline here',
    text: 'explicatory message and advice for removing this empty state'
  }
};

export const UltrusEmptyState: Story = {
  tags: ['!autodocs'],
  args: {
    theme: 'ultrus',
    heading: 'Headline here',
    text: 'explicatory message and advice for removing this empty state'
  }
};
