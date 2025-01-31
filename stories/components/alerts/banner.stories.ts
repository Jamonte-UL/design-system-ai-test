import { Meta, StoryObj } from '@storybook/html';
import { AlertProps } from './alert';

const meta = {
  title: 'Components/Alerts/Banner',
  tags: ['autodocs'],
  render: (args) => {
    return `<div class="${args.ultheme} ul-banner -${args.style}">
          <i class="ul-icon -medium">${args.icon}</i> 
          <div class="ul-banner__text">UL LLC is a global safety certification company.</div>
          <div class="ul-banner__action-group">
            ${args.showAction ? '<div class="ul-banner__action">Action</div>' : ''}
            ${args.showCloseIcon ? '<i class="ul-icon -small">close</i>' : ''}
          </div>
      </div>`;
  },
  argTypes: {
    ultheme: {
      name: 'Theme',
      control: { type: 'select' },
      options: ['uls', 'ultrus']
    },
    style: {
      name: 'Alert Style',
      control: { type: 'select' },
      options: ['info', 'warning', 'critical', 'success', 'default']
    },
    icon: {
      name: 'Icon',
      control: { type: 'select' },
      options: ['info', 'warning', 'error', 'check_circle']
    },
    showAction: { name: 'Toggle action', control: 'boolean' },
    showCloseIcon: { name: 'Toggle close icon', control: 'boolean' }
  }
} satisfies Meta<AlertProps>;

export default meta;
type Story = StoryObj<AlertProps>;

export const Default: Story = {
  args: {
    ultheme: 'uls',
    style: 'default',
    icon: 'error',
    showAction: true,
    showCloseIcon: true
  }
};

export const DefaultAlternative: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    style: 'default-alternative',
    icon: 'error',
    showAction: true,
    showCloseIcon: true
  }
};

export const Info: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    style: 'info',
    icon: 'info',
    showAction: true,
    showCloseIcon: true
  }
};

export const Warning: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    style: 'warning',
    icon: 'warning',
    showAction: true,
    showCloseIcon: true
  }
};

export const Critical: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    style: 'critical',
    icon: 'error',
    showAction: true,
    showCloseIcon: true
  }
};

export const Success: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    style: 'success',
    icon: 'check_circle',
    showAction: true,
    showCloseIcon: true
  }
};
