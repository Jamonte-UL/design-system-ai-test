import { StoryObj } from '@storybook/html';
import { TabsProps } from './tabs';

const meta = {
  title: 'Components/Tabs',
  tags: ['autodocs'],
  render: (args) => {
    let sizeClass = args.size === 'Large' ? 'ul-tabs -large' : 'ul-tabs -medium';

    let active1 = args.selected === 'One' ?'ul-tabs__item-active' : '';
    let active2 = args.selected === 'Two' ?'ul-tabs__item-active' : '';
    let active3 = args.selected === 'Three' ?'ul-tabs__item-active' : '';
    let active4 = args.selected === 'Four' ?'ul-tabs__item-active' : '';

    active1 += (active1.length) ? (args.size === 'Large' ? ' ul-tabs__item-active--large' : ' ul-tabs__item-active--medium') : '';
    active2 += (active2.length) ? (args.size === 'Large' ? ' ul-tabs__item-active--large' : ' ul-tabs__item-active--medium') : '';
    active3 += (active3.length) ? (args.size === 'Large' ? ' ul-tabs__item-active--large' : ' ul-tabs__item-active--medium') : '';
    active4 += (active4.length) ? (args.size === 'Large' ? ' ul-tabs__item-active--large' : ' ul-tabs__item-active--medium') : '';
    
    let tabsSizeClass = args.size === 'Large' ? 'ul-tabs__item--large' : 'ul-tabs__item--medium'

    let dividers = args.isDividersVisible ? '-dividers' : '';

    return `<div class="${args.ultheme} ul-tabs ${sizeClass}">
            <div class="${dividers} ul-tabs__group">
                <div class="ul-tabs__item ${tabsSizeClass} ${active1}">Tab item 1</div>
                <div class="ul-tabs__item ${tabsSizeClass} ${active2}">Tab item 2</div>
                <div class="ul-tabs__item ${tabsSizeClass} ${active3}">Tab item 3</div>
                <div class="ul-tabs__item ${tabsSizeClass} ${active4}">Tab item 4</div>
            </div>
            <div class="ul-tabs__content">
                This is the content of tab ${args.selected}
            </div>
        </div>`;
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
          One: 'Tab 1',
          Two: 'Tab 2',
          Three: 'Tab 3',
          Four: 'Tab 4'
        }
      },
      options: ['One', 'Two', 'Three', 'Four']
    },
    size: {
      name: 'Size',
      control: {
        type: 'inline-radio',
        labels: {
          Large: 'Large',
          Small: 'Medium'
        }
      },
      options: ['Large', 'Medium']
    },
    isDividersVisible: {
      name: 'Dividers',
      control: 'boolean'
    }
  }
};
export default meta;
type Story = StoryObj<TabsProps>;

export const Medium: Story = {
  args: {
    ultheme: 'uls',
    selected: 'One',
    size: 'Medium',
    isDividersVisible: true
  }
};

export const Large: Story = {
  args: {
    ultheme: 'uls',
    selected: 'One',
    size: 'Large',
    isDividersVisible: true
  }
};

export const Ultrus_Medium: Story = {
  args: {
    ultheme: 'ultrus',
    selected: 'One',
    size: 'Medium',
    isDividersVisible: true
  }
};

export const Ultrus_Large: Story = {
  args: {
    ultheme: 'ultrus',
    selected: 'One',
    size: 'Large',
    isDividersVisible: true
  }
};
