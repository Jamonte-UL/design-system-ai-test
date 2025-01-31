import { StoryObj } from '@storybook/html';
import { TabsProps } from './tabs';

const meta = {
  title: 'Components/Tabs',
  tags: ['autodocs'],
  render: (args) => {
    let active1 = args.selected === 'One' ?'-active' : '';
    let active2 = args.selected === 'Two' ?'-active' : '';
    let active3 = args.selected === 'Three' ?'-active' : '';
    let active4 = args.selected === 'Four' ?'-active' : '';
    
    let tabsSizeClass = args.size === 'Large' ? '-large' : '-medium'

    return `<div class="${args.ultheme} ul-tabs">
            <div class="ul-tabs__group">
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
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    selected: 'One',
    size: 'Large',
    isDividersVisible: true
  }
};

export const Ultrus_Medium: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'ultrus',
    selected: 'One',
    size: 'Medium',
    isDividersVisible: true
  }
};

export const Ultrus_Large: Story = {
  tags: ['!autodocs'],
  args: {
    ultheme: 'ultrus',
    selected: 'One',
    size: 'Large',
    isDividersVisible: true
  }
};
