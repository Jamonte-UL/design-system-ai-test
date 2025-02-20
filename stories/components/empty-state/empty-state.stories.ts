import { Meta, StoryObj } from '@storybook/html';

const meta = {
  title: 'Components/EmptyState',
  tags: ['autodocs'],
  render: (args) => {
    return `<div class="${args.ultheme} ul-empty-state">
    <img src="/assets/cactus.svg"></img>
    <span class="ul-empty-state__heading">${args.heading}</span>
    <span class="ul-empty-state__description">${args.text}</span>
    <button class="ul-button -tertiary -small">Button</button>
    </div>`;
  },
  argTypes: {
    ultheme: {
      name: 'Theme',
      control: { type: 'radio' },
      options: ['uls', 'ultrus']
    },
    heading: {
      name: 'Heading',
      type: 'string'
    },
    text: {
      name: 'Text',
      type: 'string'
    }
  }
} satisfies Meta<any>;

export default meta;
type Story = StoryObj<any>;

export const EmptyState: Story = {
  args: {
    ultheme: 'uls',
    heading: 'Headline here',
    text: 'explicatory message and advice for removing this empty state'
  }
};

export const UltrusEmptyState: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'ultrus',
    heading: 'Headline here',
    text: 'explicatory message and advice for removing this empty state'
  }
};
