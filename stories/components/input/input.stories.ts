import { Meta, StoryObj } from '@storybook/html';
import { EInputState, InputProps } from './input';

const meta = {
  title: 'Components/Input',
  tags: ['autodocs'],
  render: (args) => {
    let helperTextIcon = `${args.inputState !== EInputState.Pristine ? (args.inputState === EInputState.Success ? `<i class="ul-icon -small ul-input__state-icon">check</i>` : `<span class="ul-input__state-icon">X</span>`) : ''}`;
    let helperTextClass = `${args.inputState !== EInputState.Pristine ? (args.inputState === EInputState.Success ? 'ul-input__helper-text--success' : 'ul-input__helper-text--error') : ''}`;
    let helperText = `${args.showHelperText || args.inputState !== EInputState.Pristine ? `<span class="ul-input__helper-text ${helperTextClass}">${helperTextIcon} Helper text goes here when needed</span>` : ''}`;
    let inputStateClass = `ul-input__input--${args.inputState}`;

    return `<form action="" style="height: 400px">
  <div class="${args.ultheme} ul-input -${args.inputSize}" style="width: 343px" >
    <label class="ul-input__label" for="first-name">${args.labelText}</label>
    <input class="ul-input__input ${inputStateClass}" type="text" name="group" id="first-name" placeholder="${args.placeholderText}">
    ${ args.showSpinner ? `<div class="${args.ultheme} ul-spinner ${args.inputSize === 'large' ? '-medium' : '-small'} ul-input__spinner"></div>` : '' }
    ${helperText}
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
    },
    showHelperText: {
      name: 'Show helper text',
      control: 'boolean'
    },
    inputState: {
      name: 'Input State',
      control: { type: 'select' },
      options: [EInputState.Pristine, EInputState.Error, EInputState.Success]
    },
    showSpinner: {
      name: 'Show spinner',
      control: 'boolean',
      default: false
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
    inputSize: 'large',
    showHelperText: false,
    inputState: EInputState.Pristine,
    showSpinner: false
  }
};

export const largeInputWithLabel: Story = {
  args: {
    ultheme: 'uls',
    labelText: 'Single line input - With label',
    placeholderText: '',
    inputSize: 'large',
    showHelperText: false,
    inputState: EInputState.Pristine,
    showSpinner: false
  }
};

export const largeInputWithFocusState: Story = {
  args: {
    ultheme: 'uls',
    labelText: 'Single line input - Focus state',
    placeholderText: '',
    inputSize: 'large',
    showHelperText: false,
    inputState: EInputState.Pristine,
    showSpinner: false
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
    inputSize: 'large',
    showHelperText: false,
    inputState: EInputState.Pristine,
    showSpinner: false
  }
};

export const largeInputWithHelperText: Story = {
  args: {
    ultheme: 'uls',
    labelText: 'Single line input - With placeholder text',
    placeholderText: 'Placeholder text',
    inputSize: 'large',
    showHelperText: true,
    inputState: EInputState.Pristine,
    showSpinner: false
  }
};

export const largeInputSuccess: Story = {
  args: {
    ultheme: 'uls',
    labelText: 'Single line input - With placeholder text',
    placeholderText: 'Placeholder text',
    inputSize: 'large',
    showHelperText: true,
    inputState: EInputState.Success,
    showSpinner: false
  }
};

export const largeInputError: Story = {
  args: {
    ultheme: 'uls',
    labelText: 'Single line input - With placeholder text',
    placeholderText: 'Placeholder text',
    inputSize: 'large',
    showHelperText: true,
    inputState: EInputState.Error,
    showSpinner: false
  }
};

export const largeInputWithSpinner: Story = {
  args: {
    ultheme: 'uls',
    labelText: 'Single line input - With placeholder text',
    placeholderText: 'Placeholder text',
    inputSize: 'large',
    showHelperText: false,
    inputState: EInputState.Pristine,
    showSpinner: true
  }
};

export const smallInputWithLabel: Story = {
  args: {
    ultheme: 'uls',
    labelText: 'Single line input - With label',
    placeholderText: '',
    inputSize: 'small',
    showHelperText: false,
    inputState: EInputState.Pristine,
    showSpinner: false
  }
};

export const smallInputWithFocusState: Story = {
  args: {
    ultheme: 'uls',
    labelText: 'Single line input - Focus state',
    placeholderText: '',
    inputSize: 'small',
    showHelperText: false,
    inputState: EInputState.Pristine,
    showSpinner: false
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
    inputSize: 'small',
    showHelperText: false,
    inputState: EInputState.Pristine,
    showSpinner: false
  }
};

export const smallInputWithHelperText: Story = {
  args: {
    ultheme: 'uls',
    labelText: 'Single line input - With placeholder text',
    placeholderText: 'Placeholder text',
    inputSize: 'small',
    showHelperText: true,
    inputState: EInputState.Pristine,
    showSpinner: false
  }
};

export const smallInputSuccess: Story = {
  args: {
    ultheme: 'uls',
    labelText: 'Single line input - With placeholder text',
    placeholderText: 'Placeholder text',
    inputSize: 'small',
    showHelperText: true,
    inputState: EInputState.Success,
    showSpinner: false
  }
};

export const smallInputError: Story = {
  args: {
    ultheme: 'uls',
    labelText: 'Single line input - With placeholder text',
    placeholderText: 'Placeholder text',
    inputSize: 'small',
    showHelperText: true,
    inputState: EInputState.Error,
    showSpinner: false
  }
};

export const smallInputWithSpinner: Story = {
  args: {
    ultheme: 'uls',
    labelText: 'Single line input - With placeholder text',
    placeholderText: 'Placeholder text',
    inputSize: 'small',
    showHelperText: false,
    inputState: EInputState.Pristine,
    showSpinner: true
  }
};
