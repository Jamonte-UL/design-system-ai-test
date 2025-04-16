import { Meta, StoryObj } from '@storybook/html';
import IconsLists from '../../icon/icon.list';

const meta = {
  title: 'Components/Buttons/Icon Button',
  tags: ['autodocs'],
  render: (args) => {
    let size = args.size === 'small' ? '-small' : '';
    let iconSize = args.size === 'small' ? '-small' : '-medium';
    let icon = !!args.searchIcon ? args.searchIcon : args.icon;

    return `<div class="${args.theme}" style="display: flex; gap: 8px;">
          <button id="normal" class="ul-icon-button ${size}">
            <i class="ul-icon ${iconSize}">${icon}</i>
          </button>
          <button id="hover" class="ul-icon-button ${size}">
            <i class="ul-icon ${iconSize}">${icon}</i>
          </button>          
          <button id="active" class="ul-icon-button ${size}">
            <i class="ul-icon ${iconSize}">${icon}</i>
          </button>
          <button id="focus" class="ul-icon-button ${size}">
            <i class="ul-icon ${iconSize}">${icon}</i>
          </button>
        </div>`;
  },
  argTypes: {
    theme: {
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
    icon: {
      name: 'Icon',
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
      if: { arg: 'icon', eq: 'other' }
    },
    size: {
      name: 'Size',
      control: { type: 'select' },
      options: ['small', 'default'],
      table: {
        type: { summary: 'select' },
        defaultValue: { summary: 'small' }
      }
    }
  }
} satisfies Meta<any>;

export default meta;
type Story = StoryObj<any>;

const pseudo = {
  hover: '#hover',
  active: '#active',
  focus: '#focus'
};

export const UL: Story = {
  args: {
    theme: 'uls',
    size: 'default',
    icon: 'account_circle',
    searchIcon: undefined
  },
  parameters: {
    pseudo
  }
};

export const Ultrus: Story = {
  args: {
    theme: 'ultrus',
    size: 'default',
    icon: 'account_circle',
    searchIcon: undefined
  },
  parameters: {
    pseudo
  }
};
