import { Meta, StoryObj } from '@storybook/html';
import { createIcon, IconProps } from './icon';
import { IconsLists } from './icon.list';

const meta = {
  title: 'Components/Icon',
  tags: ['autodocs'],
  render: (args) => {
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
      options: ['extra-small', 'small', 'medium', 'large'],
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
          '': 'Inherit',
          default: 'Default',
          success: 'Success',
          danger: 'Danger',
          warning: 'Warning',
          info: 'Info',
          inactive: 'Inactive'
        }
      },
      options: ['', 'default', 'success', 'danger', 'warning', 'info', 'inactive']
    }
  },

  args: {
     size: 'medium',
     commonIcon: 'account_circle',
     colour: 'default'
  }
} satisfies Meta<IconProps>;

export default meta;
type Story = StoryObj<IconProps>;

export const Default: Story = {};

export const small: Story = {
   tags: ['!autodocs'],
   args: {
    size: 'small'
  },
  parameters: {
     controls: { exclude: ['Icon Size'] }
  }
};

export const medium: Story = {
   args: {
      size: 'medium',
   },
   parameters: {
      controls: { exclude: ['Icon Size'] }
   }
 };

export const large: Story = {
  tags: ['!autodocs'],
  args: {
    size: 'large'
  },
  parameters: {
     controls: { exclude: ['Icon Size'] }
  }
};
