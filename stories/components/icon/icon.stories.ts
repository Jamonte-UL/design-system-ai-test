import { Meta, StoryObj } from '@storybook/html';
import { createIcon, IconProps } from './icon';
import { IconsLists } from './icon.list';
import { themeControl } from '../../common/utils/controls';

const meta = {
  title: 'Components/Icon',
  tags: ['autodocs'],
  render: (args) => {
    document.body.className = args.theme;
    return createIcon(args);
  },
  argTypes: {
    theme: themeControl,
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
      options: [
        '',
        'default',
        'success',
        'danger',
        'warning',
        'info',
        'inactive'
      ]
    }
  },

  args: {
    theme: 'uls',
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
    size: 'medium'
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

export const colours: Story = {
  tags: ['!autodocs'],
  args: {
    size: 'large'
  },
  render: (args) => {
    return `
      <style>
        ul { display: flex; gap: 16px; list-style: none; }
        li { text-align: center; }
      </style>
      <ul class='${args.theme}'>
        <li>
          <p>Inherits from container</p>
          <div style='background-color: #2222cc; color: #fff; display: inline-block; padding: 8px 8px 2px 8px;'>
            <i class="ul-icon -medium">cancel</i>
          </div>
          <div style='background-color: #ddd; color: #44c; display: inline-block; padding: 8px 8px 2px 8px;'>
          <i class="ul-icon -medium">cancel</i>
          </div>
          </li>
          <li>
            <p>default</p>
            <i class="ul-icon -medium -default">home</i>
          </li>
          <li>
            <p>success</p> 
            <i class="ul-icon -medium -success">check_circle</i>
          </li>
          <li>
            <p>danger</p> 
            <i class="ul-icon -medium -danger">error</i>
          </li>
          <li>
            <p>warning</p> 
            <i class="ul-icon -medium -warning">warning</i>
          </li>
          <li>
            <p>info</p> 
            <i class="ul-icon -medium -info">info</i>
          </li>
          <li>
            <p>inactive</p> 
            <i class="ul-icon -medium -inactive">cancel</i>
          </li>
      `;
  },
  parameters: {
    controls: { exclude: ['Icon Size', 'Common Icon', 'Icon Colour'] }
  }
};
