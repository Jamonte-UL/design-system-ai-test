import { Meta, StoryObj } from '@storybook/html';
import { RadioButtonProps } from './radio-button';

const groupLabel = 'Radio button group label';
const optionLabel = 'Option';
const helperText = 'Helper text goes here when needed';

const meta = {
  title: 'Components/Radio Button',
  tags: ['autodocs'],
  render: (args) => {
    const helperField = args.showHelperField
      ? `\n    <div class="ul-helper-field">${helperText}</div>`
      : '';

    const groupDisabled = args.isGroupDisabled ? ' disabled' : '';
    const checked = (index) =>
      args.isSelected === index.toString() ? ' checked' : '';
    const disabled = (index) =>
      args.isDisabled.includes('Option ' + index.toString()) ? ' disabled' : '';
    
    return `<form action="" class="${args.ultheme}">
  <fieldset class="ul-radio-btn-group"${args.isGroupDisabled ? ' disabled' : ''}>
    <legend>${groupLabel}</legend>${helperField}

    <!-- label instead of wrapping div -->
    <label class="ul-radio-btn">
      <input type="radio" name="group" value="option1"${checked(1)}${disabled(1)}>
      ${optionLabel} 1
    </label>

    <label class="ul-radio-btn">
      <input type="radio" name="group" value="option2"${checked(2)}${disabled(2)}>
      ${optionLabel} 2
    </label>

    <!-- sibling elements with wrapping div -->
    <div class="ul-radio-btn">
      <input type="radio" name="group" id="option3" value="option3"${checked(3)}${disabled(3)}>
      <label for="option3">${optionLabel} 3</label>
    </div>
  </fieldset>
</form>`;
  },
  argTypes: {
    ultheme: {
      name: 'Theme',
      control: {
        type: 'inline-radio',
        labels: {
          '': '',
          uls: 'UL Solutions',
          ultrus: 'Ultrus'
        }
      },
      options: ['uls', 'ultrus']
    },
    showHelperField: {
      name: 'Show helper field',
      control: 'boolean'
    },
    isGroupDisabled: {
      name: 'Group disabled',
      control: 'boolean'
    },
    isSelected: {
      name: 'Selected',
      control: {
        type: 'radio',
        labels: {
          '1': optionLabel + ' 1',
          '2': optionLabel + ' 2',
          '3': optionLabel + ' 3'
        }
      },
      options: ['1', '2', '3']
    },
    isDisabled: {
      name: 'Disabled',
      control: {
        type: 'check',
        labels: {
          '1': 'Option 1',
          '2': 'Option 2',
          '3': 'Option 3'
        }
      },
      options: ['Option 1', 'Option 2', 'Option 3']
    }
  },
  args: {
    ultheme: 'uls',
    showHelperField: true,
    isGroupDisabled: false,
    isSelected: '',
    isDisabled: []
  }
} satisfies Meta<RadioButtonProps>;

export default meta;
type Story = StoryObj<RadioButtonProps>;

export const Default: Story = {};

export const Hover: Story = {
  tags: ['!autodocs'],
  parameters: {
    pseudo: { hover: true },
    controls: { exclude: ['Group disabled', 'Disabled'] }
  }
};

export const Focus: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    isGroupDisabled: false,
  },
  parameters: {
    pseudo: { focus: true },
    controls: { exclude: ['Group disabled', 'Disabled'] }
  }
};

export const GroupDisabled: Story = {
  tags: ['!autodocs'],
  args: {
    isGroupDisabled: true,
    isSelected: '1',
    isDisabled: []
  },
  parameters: {
    controls: { exclude: ['Group disabled', 'Disabled'] }
  }
};

export const OptionDisabled: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    isGroupDisabled: false,
    isSelected: '1',
    isDisabled: ['Option 3']
  },
  parameters: {
    controls: { exclude: ['Group disabled', 'Disabled'] }
  }
};
