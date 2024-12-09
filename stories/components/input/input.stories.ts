import { Meta, StoryObj } from '@storybook/html';
import { InputProps } from './input';

const meta = {
  title: 'Components/Input',
  tags: ['autodocs'],
  render: (args) => {
    return `<form action="">
  <div class="${args.ultheme} ul-input -${args.inputSize}" style="width: 343px" >
    <label class="ul-input__label" for="first-name">${args.labelText}</label>
    <input class="ul-input__input" type="text" name="group" id="first-name" placeholder="${args.placeholderText}">
  </div>
</form>`;
  },
  argTypes: {
    ultheme: {
      name: 'Theme',
      control: { type: 'select' },
      options: ['uls', 'ultrus']
    },
    labelText: {
      name: 'Label',
      control: 'text'
    },
    placeholderText: {
      name: 'Placeholder',
      control: 'text'
    },
    inputSize: {
      name: 'Size',
      control: { type: 'select' },
      options: ['small', 'large']
    }
  }
} satisfies Meta<InputProps>;

export default meta;
type Story = StoryObj<InputProps>;

export const Default: Story = {
  args: {
    ultheme: 'uls',
    labelText: 'Label',
    placeholderText: 'Long placeholder',
    inputSize: 'large'
  }
};

export const largeInputWithLabel: Story = {
  args: {
    ultheme: 'uls',
    labelText: 'Single line input - With label',
    placeholderText: '',
    inputSize: 'large'
  }
};

export const largeInputWithFocusState: Story = {
  args: {
    ultheme: 'uls',
    labelText: 'Single line input - Focus state',
    placeholderText: '',
    inputSize: 'large'
  },
  play: () => {
    const input = document.getElementById('first-name') as HTMLInputElement;
    input.focus();
  }
};

export const largeInputWithPlaceholder: Story = {
  args: {
    ultheme: 'uls',
    labelText: 'Single line input - With placeholder text',
    placeholderText: 'Placeholder text',
    inputSize: 'large'
  }
};

export const smallInputWithLabel: Story = {
  args: {
    ultheme: 'uls',
    labelText: 'Single line input - With label',
    placeholderText: '',
    inputSize: 'small'
  }
};

export const smallInputWithFocusState: Story = {
  args: {
    ultheme: 'uls',
    labelText: 'Single line input - Focus state',
    placeholderText: '',
    inputSize: 'small'
  },
  play: () => {
    const input = document.getElementById('first-name') as HTMLInputElement;
    input.focus();
  }
};

export const smallInputWithPlaceholder: Story = {
  args: {
    ultheme: 'uls',
    labelText: 'Single line input - With placeholder text',
    placeholderText: 'Placeholder text',
    inputSize: 'small'
  }
};
