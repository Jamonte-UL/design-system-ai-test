import { StoryObj } from '@storybook/html';

const meta = {
  title: 'Components/Modal',
  tags: ['autodocs'],
  render: (args) => {
    return `
    <div class="${args.ultheme}" style="height: 900px">
      <div class="ul-modal ul-modal--open">
        <div class="ul-modal__backdrop"></div>
        <div class="ul-modal__body">
          <div class="ul-modal__header">
          <h1 class="ul-modal__title">${args.titleText}</h1>
          <i class="ul-icon ul-modal__close-icon">close</i>
          </div>
          <div class="ul-modal__content">
              ${args.content}
          </div>
          <div class="ul-modal__footer">
            ${args.showThirdButton ? '<button type="button" class="ul-button -small -tertiary ul-modal__tertiary-button">Cancel</button>' : ''}
            <span class="ul-modal__button-group">
              ${args.showThirdButton ? '<button class="ul-button -small -secondary">Secondary Action</button>' : '<button class="ul-button -small -tertiary">Cancel</button>'}
              <button class="ul-button -small -primary">Primary Action</button>
            </span>
          </div>
        </div>
      </div>
    </div>`;
  },
  argTypes: {
    ultheme: {
      name: 'Theme',
      control: { type: 'radio' },
      options: ['uls', 'ultrus']
    },
    titleText: {
      name: 'Title',
      control: { type: 'text' }
    },
    content: {
      name: 'Content',
      control: { type: 'text' },
      description: 'Modal content, you can add plain text or HTML here'
    },
    showThirdButton: {
      name: 'Show Third Button',
      control: { type: 'boolean' },
      description:
        'Controls whether the third button on left hand side is shown or not'
    }
  }
};
export default meta;
type Story = StoryObj<any>; // add modal props here

export const Modal: Story = {
  args: {
    ultheme: 'uls',
    titleText: 'Modal dialog',
    content: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.`,
    showThirdButton: true
  }
};
