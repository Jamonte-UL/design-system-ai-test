import { Meta, StoryObj } from '@storybook/html';
import { RadioButtonProps } from './radio-button';

const meta = {
  title: 'Components/Buttons/RadioButton',
  tags: ['autodocs'],
  render: (args) => {
    const helperField = args.showHelperField
      ? '<div class="ul-helper-field ul-helper-field--radio">Helper text goes here when needed</div>'
      : '';
    return `<form action="" class="${args.ultheme}">
  <div class="ul-radio-btn-group ${args.isDisabled ? '-disabled' : ''}">
    <span>
      <div class="ul-radio-btn-group__title">${args.groupLabel}</div>
      ${helperField}
    </span>
    <!-- label instead of wrapping div -->
    <label class="ul-radio-btn">
      <input type="radio" name="group" value="${args.label.toLocaleLowerCase()}"  ${args.isSelected ? 'checked' : ''}  ${args.isDisabled ? 'disabled' : ''}>
      ${args.label} 
    </label>
    <!-- sibling elements with wrapping div -->
    <div class="ul-radio-btn">
      <input type="radio" name="group" id="${args.label.toLocaleLowerCase() + '2'}" value="${args.label.toLocaleLowerCase()}"  ${args.isSelected ? 'checked' : ''}  ${args.isDisabled ? 'disabled' : ''}>
      <label for="${args.label.toLocaleLowerCase() + '2'}">${args.label} 2</label>
    </div>
  </div>
</form>`;
  },
  argTypes: {
    ultheme: {
      name: 'Theme',
      control: { type: 'select' },
      options: ['uls', 'ultrus']
    },
    groupLabel: {
      name: 'Group Label',
      control: 'text'
    },
    label: {
      name: 'Label',
      control: 'text'
    },
    isDisabled: {
      name: 'Disabled',
      control: 'boolean'
    },
    showHelperField: {
      name: 'Show Helper Field',
      control: 'boolean'
    },
    isSelected: {
      name: 'Selected',
      control: 'boolean'
    }
  }
} satisfies Meta<RadioButtonProps>;

export default meta;
type Story = StoryObj<RadioButtonProps>;

export const Default: Story = {
  args: {
    ultheme: 'uls',
    label: 'Label',
    groupLabel: 'Select One:',
    isDisabled: false,
    isSelected: false,
    showHelperField: true
  }
};

export const Hover: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    label: 'Label',
    groupLabel: 'Select One:',
    isDisabled: false,
    isSelected: false
  },
  parameters: {
    pseudo: {
      hover: true
    }
  }
};

export const Focus: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    label: 'Label',
    groupLabel: 'Select One:',
    isDisabled: false,
    isSelected: false
  },
  parameters: {
    pseudo: {
      focus: true
    }
  }
};

export const Disabled: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    label: 'Label',
    groupLabel: 'Select One:',
    isDisabled: true,
    isSelected: false
  }
};

export const DisabledSelected: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    label: 'Label',
    groupLabel: 'Select One:',
    isDisabled: true,
    isSelected: true
  }
};
