import { StoryObj } from '@storybook/html';

const meta = {
  title: 'Components/Modal',
  tags: ['autodocs'],
  render: (args) => {
    // Create wrapper to hold both button and dialog
    const wrapper = document.createElement('div');

    // Add HTML content
    wrapper.innerHTML =
      args.dialogType === 'dialog'
        ? `
      <div class="${args.ultheme}" style="display: flex;">
        <button class="ul-button -primary show-modal"  style="margin: auto;" data-toggle="dialog-modal" data-related="#dialogModal">Open Modal</button>
        <dialog class="ul-modal" id="dialogModal">
          <div class="ul-modal__body" style="width: ${args.modalWidth}">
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
        </dialog>

        <br />
        <br />
      </div>`
        : `
        <div class="${args.ultheme}" style="height: 350px">
          <div class="ul-modal ul-modal--open">
            <div class="ul-modal__backdrop"></div>
            <div class="ul-modal__body" style="width: ${args.modalWidth}">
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
        </div>`;

    // Add event listeners after DOM is ready
    setTimeout(() => {
      const modal = wrapper.querySelector('dialog');
      const showButton = wrapper.querySelector('.show-modal');
      const cancelButton = wrapper.querySelector('.ul-modal__tertiary-button');
      const closeButton = wrapper.querySelector('.ul-modal__close-icon');
      const primaryButton = wrapper.querySelector('.ul-button.-small.-primary');
      const seconaryButton = wrapper.querySelector(
        '.ul-button.-small.-secondary'
      );

      showButton?.addEventListener('click', () => {
        modal?.showModal();
      });

      closeButton?.addEventListener('click', () => {
        modal?.close();
      });

      cancelButton?.addEventListener('click', () => {
        modal?.close();
      });

      primaryButton?.addEventListener('click', () => {
        alert('Primary action button clicked');
        modal?.close();
      });

      seconaryButton?.addEventListener('click', () => {
        alert('Secondary action button clicked');
        modal?.close();
      });
    }, 0);

    return wrapper;
  },
  argTypes: {
    ultheme: {
      name: 'Theme',
      control: {
        type: 'inline-radio',
        labels: { '': '', uls: 'UL Solutions', ultrus: 'Ultrus' }
      },
      options: ['uls', 'ultrus']
    },
    titleText: {
      name: 'Title',
      control: { type: 'text' }
    },
    dialogType: {
      name: 'Dialog Type',
      control: {
        type: 'inline-radio',
        labels: { '': '', dialog: '<dialog>', div: '<div>' }
      },
      options: ['dialog', 'div'],
      description: `Dialog type to be used, either with dialog element or divs. Dialog version is interactive here whereas div is not.`
    },
    content: {
      name: 'Content',
      control: { type: 'text' },
      description: 'Modal content, you can add plain text or HTML here'
    },
    modalWidth: {
      name: 'Modal Body Width',
      control: { type: 'text' },
      description: `Optional modal body width, default is 'fit-content'`
    },
    showThirdButton: {
      name: 'Show Third Button',
      control: { type: 'boolean' },
      description:
        'Controls whether the third button on left hand side is shown or not'
    }
  },
  args: {
    ultheme: 'uls',
    modalWidth: '700px',
    dialogType: 'dialog',
    titleText: 'Modal dialog',
    content: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.`,
    showThirdButton: true
  }
};
export default meta;
type Story = StoryObj<any>; // add modal props here

export const ModalInteractive: Story = {
  args: {
    dialogType: 'dialog'
  }
};

export const Modal: Story = {
  args: {
    ultheme: 'uls',
    dialogType: 'div'
  },
  parameters: {
    controls: { exclude: ['Dialog Type'] }
  }
};

export const ModalUltrus: Story = {
  args: {
    ultheme: 'ultrus',
    dialogType: 'div'
  },
  parameters: {
    controls: { exclude: ['Dialog Type'] }
  }
};
