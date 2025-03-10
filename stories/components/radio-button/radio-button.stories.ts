import { Meta, StoryObj } from '@storybook/html';
import { RadioButtonProps } from './radio-button';

const meta = {
  title: 'Components/Buttons/RadioButton',
  tags: ['autodocs'],
  render: (args) => {
    return `<form action="">
  <div class="${args.ultheme}" style="display: flex; flex-direction: column; gap: 8px;">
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
    label: {
      name: 'Label',
      control: 'text'
    },
    isDisabled: {
      name: 'Disabled',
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
    isDisabled: false,
    isSelected: false
  }
};

export const Hover: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    label: 'Label',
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
    isDisabled: true,
    isSelected: false
  }
};

export const DisabledSelected: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    label: 'Label',
    isDisabled: true,
    isSelected: true
  }
};
