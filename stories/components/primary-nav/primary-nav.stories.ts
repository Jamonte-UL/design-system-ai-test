import { StoryObj } from '@storybook/html';
import { NavProps } from './primary-nav';

const meta = {
  title: 'Components/PrimaryNavigation',
  tags: ['autodocs'],
  render: (args) => {
    let sizeClass = args.size === 'Large' ? '-large' : '-medium';

    let active1 = args.selected === 'One' ? 'ul-nav__item-active' : '';
    let active2 = args.selected === 'Two' ? 'ul-nav__item-active' : '';
    let active3 = args.selected === 'Three' ? 'ul-nav__item-active' : '';
    let active4 = args.selected === 'Four' ? 'ul-nav__item-active' : '';

    return `<nav class="${args.ultheme} ul-nav ${sizeClass}">
              <div role="tablist" class="ul-nav__group">
                  <div role="tab" class="ul-nav__item ${active1}">Item 1</div>
                  <div role="tab" class="ul-nav__item ${active2}">Item 2</div>
                  <div role="tab" class="ul-nav__item ${active3}">Item 3</div>
                  <div role="tab" class="ul-nav__item ${active4}">Item 4</div>
              </div>
              <section class="ul-nav__content">
                  This is the content of nav ${args.selected}
              </section>
          </nav>`;
  },
  argTypes: {
    ultheme: {
      name: 'Theme',
      control: { type: 'select' },
      options: ['uls', 'ultrus']
    },
    selected: {
      name: 'Selected',
      control: {
        type: 'inline-radio',
        labels: {
          One: 'nav 1',
          Two: 'nav 2',
          Three: 'nav 3',
          Four: 'nav 4'
        }
      },
      options: ['One', 'Two', 'Three', 'Four']
    }
  }
};
export default meta;
type Story = StoryObj<NavProps>;

export const PrimaryNavigation: Story = {
  args: {
    ultheme: 'uls',
    selected: 'One'
  }
};

export const PrimaryNavigationUltrus: Story = {
  args: {
    ultheme: 'ultrus',
    selected: 'One'
  }
};
