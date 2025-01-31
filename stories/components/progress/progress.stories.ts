import { StoryObj } from '@storybook/html';
import { ProgressProps } from './progress';

const meta = {
  title: 'Components/Progress',
  tags: ['autodocs'],
  render: (args) => {
    return `<div class="${args.ultheme} ul-progress">
        ${args.label.length ? `<label for="loadingProgress" class="ul-progress__text"><span>${args.label}</span> <span>${args.value}% Complete</span></label>` : ''}
        <progress id="loadingProgress" ${args.value ? `value="${args.value}"` : ''} ${args.max ? `max="${args.max}"` : ''}></progress>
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
    value: {
      name: 'Value',
      control: 'number'
    },
    max: {
      name: 'Max',
      control: 'number'
    },
  }
};

export default meta;
type Story = StoryObj<ProgressProps>;

export const determinateQuarterFull: Story = {
  args: {
    ultheme: 'uls',
    max: 100,
    value: 25,
    label: 'Submitting your product'
  }
};

export const determinateHalfFull: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    max: 100,
    value: 50,
    label: 'Submitting your product'
  }
};

export const determinateThreeQuartersFull: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    max: 100,
    value: 75,
    label: 'Submitting your product'
  }
};

export const determinateFull: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    max: 100,
    value: 100,
    label: 'Submitting your product'
  }
};

export const indeterminateProgress: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    label: ''
  }
};
