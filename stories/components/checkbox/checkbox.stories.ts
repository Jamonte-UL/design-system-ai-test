import { Meta, StoryObj } from '@storybook/html';
import { CheckboxProps } from './checkbox';

const meta = {
  title: 'Components/Checkbox',
  tags: ['autodocs'],
  render: (args) => {
    return `<form action="">
    <div class="${args.ultheme} ul-checkbox">
      <input type="checkbox" role="checkbox" name="group" ${args.isDisabled ? 'disabled' : ''} id="${args.label.toLocaleLowerCase()}" ${args.isSelected ? 'checked' : ''}>
      <label for="${args.label.toLocaleLowerCase()}">${args.label}</label>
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
    isDisabled: { name: 'Disabled', control: 'boolean' }
  }
} satisfies Meta<CheckboxProps>;

export default meta;
type Story = StoryObj<CheckboxProps>;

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

export const Indeterminate: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    label: 'Label',
    isDisabled: false,
    isSelected: true
  },
  play: () => {
    const checkbox = document.getElementById('label') as HTMLInputElement;
    checkbox.indeterminate = true;
  }
};
