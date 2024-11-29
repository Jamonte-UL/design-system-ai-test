import type { Meta, StoryObj } from '@storybook/html';
import { GroupButtonProps } from './group-buttons';

const meta = {
  title: 'Components/Buttons/GroupButtons',
  tags: ['autodocs'],
  render: (args) => {
    return `<div class="${args.ultheme}">
    <div class="ul-group-buttons -${args.buttonType}">
        ${args.label
          .map(
            (label) => `
                <button type="button" class="ul-button -${args.buttonType}${args.size === 'small' ? ' -small' : ''}">
                        ${label}
                </button>
        `
          )
          .join('')}
          </div>
          </br>
          <div class="ul-group-buttons -${args.buttonType}">
        ${args.label2
          .map(
            (label) => `
                <button type="button" class="ul-button -${args.buttonType}${args.size === 'small' ? ' -small' : ''}">
                        ${label}
                </button>
        `
          )
          .join('')}
          </div>
          </br>
               <div class="ul-group-buttons -${args.buttonType}">
        ${args.label3
          .map(
            (label) => `
                <button type="button" class="ul-button -${args.buttonType}${args.size === 'small' ? ' -small' : ''}">
                        ${label}
                </button>
        `
          )
          .join('')}
          </div>
          </br>
               <div class="ul-group-buttons -${args.buttonType}">
        ${args.label4
          .map(
            (label) => `
                <button type="button" class="ul-button -${args.buttonType}${args.size === 'small' ? ' -small' : ''}">
                       ${label}
                </button>
        `
          )
          .join('')}
          </div>`;
  },
  argTypes: {
    ultheme: {
      name: 'Theme',
      control: { type: 'select' },
      options: ['uls', 'ultrus']
    },
    buttonType: {
      name: 'Button Type',
      control: { type: 'select' },
      options: ['primary', 'secondary', 'alternative']
    },
    label: {
      name: 'Label',
      control: 'text',
      table: {
        disable: true
      }
    },
    label2: {
      name: 'Label2',
      control: 'text',
      table: {
        disable: true
      }
    },
    label3: {
      name: 'Label3',
      control: 'text',
      table: {
        disable: true
      }
    },
    label4: {
      name: 'Label4',
      control: 'text',
      table: {
        disable: true
      }
    },
    size: {
      name: 'Size',
      control: { type: 'select' },
      options: ['small', 'default']
    }
  }
} satisfies Meta<GroupButtonProps>;

export default meta;
type Story = StoryObj<GroupButtonProps>;

export const Primary: Story = {
  args: {
    ultheme: 'uls',
    buttonType: 'primary',
    size: 'default',
    label: ['Button', 'Button2'],
    label2: ['Button', 'Button2', 'Button3'],
    label3: ['Button', 'Button2', 'Button3', 'Button4'],
    label4: ['Button', 'Button2', 'Button3', 'Button4', 'Button5']
  }
};

export const Ultrus: Story = {
  args: {
    ultheme: 'ultrus',
    buttonType: 'primary',
    size: 'default',
    label: ['Button', 'Button2'],
    label2: ['Button', 'Button2', 'Button3'],
    label3: ['Button', 'Button2', 'Button3', 'Button4'],
    label4: ['Button', 'Button2', 'Button3', 'Button4', 'Button5']
  }
};
