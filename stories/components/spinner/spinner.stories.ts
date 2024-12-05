import { StoryObj } from '@storybook/html';
import { SpinnerProps } from './spinner';

const meta = {
  title: 'Components/Spinner',
  tags: ['autodocs'],
  render: (args) => {
    return `<div style="display: flex; flex-direction: column; align-items: center">
        <progress class="${args.ultheme} ul-spinner -${args.spinnerSize}"></progress>
        <div class="${args.ultheme} ul-spinner -${args.spinnerSize}"></div>
      </div>`;
  },
  argTypes: {
    ultheme: {
      name: 'Theme',
      control: { type: 'select' },
      options: ['uls', 'ultrus']
    },
    spinnerSize: {
      name: 'Size',
      control: { type: 'select' },
      options: ['small', 'medium', 'large', 'xtra-large']
    }
  }
};

export default meta;
type Story = StoryObj<SpinnerProps>;

export const extraLarge: Story = {
  args: {
    ultheme: 'uls',
    spinnerSize: 'xtra-large'
  }
};

export const large: Story = {
  args: {
    ultheme: 'uls',
    spinnerSize: 'large'
  }
};

export const medium: Story = {
  args: {
    ultheme: 'uls',
    spinnerSize: 'medium'
  }
};

export const small: Story = {
  args: {
    ultheme: 'uls',
    spinnerSize: 'small'
  }
};
