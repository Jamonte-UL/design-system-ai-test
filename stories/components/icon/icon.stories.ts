import { Meta, StoryObj } from '@storybook/html';
import { createIcon, IconProps } from './icon';
import { IconsLists } from './icon.list';

const meta = {
  title: 'Components/Icon',
  tags: ['autodocs'],
  render: (args) => {
    // You can either use a function to create DOM elements or use a plain html string!
    // return `<div>${label}</div>`;
    return createIcon(args);
  },
  argTypes: {
    commonIcon: {
      name: 'Common Icon',
      control: {
        type: 'radio',
        labels: {
          account_circle: 'Account',
          check_circle: 'Success',
          report: 'Error',
          warning: 'Warning',
          info: 'Info',
          other: 'Other...'
        }
      },
      options: [
        'account_circle',
        'check_circle',
        'report',
        'warning',
        'info',
        'other'
      ]
    },
    searchIcon: {
      name: 'Select Icon',
      control: {
        type: 'select'
      },
      options: IconsLists.materialSymbols,
      if: { arg: 'commonIcon', eq: 'other' }
    },
    size: {
      name: 'Icon Size',
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
      table: {
        type: { summary: 'select' },
        defaultValue: { summary: 'small' }
      }
    },
    colour: {
      name: 'Icon Colour',
      control: {
        type: 'radio',
        labels: {
          '': 'Default',
          'success': 'Success',
          'danger': 'Danger',
          'warning': 'Warning',
          'info': 'Info',
          'inactive': 'Inactive'
        }
      },
      options: ['', 'success', 'danger', 'warning', 'info', 'inactive']
    }
  }
} satisfies Meta<IconProps>;

export default meta;
type Story = StoryObj<IconProps>;

export const small: Story = {
  args: {
    size: 'small',
    commonIcon: 'account_circle'
  }
};

export const medium: Story = {
  args: {
    size: 'medium',
    commonIcon: 'account_circle'
  }
};

export const large: Story = {
  args: {
    size: 'large',
    commonIcon: 'account_circle'
  }
};
