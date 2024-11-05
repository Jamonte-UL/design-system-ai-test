import { INITIAL_VIEWPORTS } from '@storybook/addon-viewport';
import type { Meta, StoryObj } from '@storybook/html';

function getToolIcon(args, iconName, tooltip) {
  if (args.icons && args.icons.includes(tooltip)) {
    return `<button type="button" class="btn-tertiary btn-medium" id="${iconName}">
              <ul-icon class="medium">${iconName}</ul-icon> 
            </button>`;
  }
  return '';
}

function handleResize() {
  const header = document.getElementById('topbar');
  const button = document.getElementById('shopping_cart');  
  const button2 = document.getElementById('notifications');
  const button3 = document.getElementById('menu');
  if (!header) return;

  if (window.innerWidth < 768) {
    header.querySelector('.ul-avt-medium')?.classList.replace('ul-avt-medium', 'ul-avt-small');
    button?.remove();
    button2?.remove();
    const rightSection = header.querySelector('.ul-application-header__right');
    if (rightSection) {
      if (!rightSection.contains(button3)) {
      rightSection.insertAdjacentHTML('afterbegin', getToolIcon({ icons: ['Menu'] }, 'menu', 'Menu'));
      }
    }
  } else {
    header.querySelector('.ul-avt-small')?.classList.replace('ul-avt-small', 'ul-avt-medium');
    button3?.remove();
    const rightSection = header.querySelector('.ul-application-header__right');
    if (rightSection) {
      if (!rightSection.contains(button)) {
        rightSection.insertAdjacentHTML('afterbegin', getToolIcon({ icons: ['Notifications'] }, 'notifications', 'Notifications'));
      }
      if (!rightSection.contains(button2)) {
        rightSection.insertAdjacentHTML('afterbegin', getToolIcon({ icons: ['Shopping Cart'] }, 'shopping_cart', 'Shopping Cart'));
      }
    }
  }
}

const startContainer = (args) =>
  args.centered ? `<div class="ul-grid__container">` : '';
const endContainer = (args) => (args.centered ? `</div>` : '');

const meta = {
  title: 'Components/Header',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen'
  },
  render: (args) => {
    return `<div class="${args.theme}">
    <header class="ul-application-header" id='topbar' role='navigation' aria-label='Global navigation'>
      ${startContainer(args)}     
        <div class="ul-application-header__left">
          <div class='ul-application-header__logo'></div>
          <span class="ul-application-header__separator"></span>
          <button type="button"  class="btn-tertiary btn-medium">
            <ul-icon class="medium">apps</ul-icon> 
          </button>
          <h1 class="ul-application-header__appname"><a href="#">OneUL - Design System</a></h1>
        </div>
        <div class="ul-application-header__center"></div>
        <div class="ul-application-header__right">
          ${getToolIcon(args, 'shopping_cart', 'Shopping Cart')}
          ${getToolIcon(args, 'notifications', 'Notifications')}
          <ul-avatar class="ul-avt-medium">UL</ul-avatar>
        </div>
      ${endContainer(args)}
    </header>
    <div style="padding-top:50px"></div>
  </div>`;
  },
  argTypes: {
    theme: {
      control: {
        type: 'inline-radio',
        labels: { '': '', uls: 'UL Solutions', ultrus: 'Ultrus' }
      },
      options: ['uls', 'ultrus']
    },
    icons: [],
    centered: { control: { type: 'boolean', labels: { '': '' } } }
  },
  args: {
    theme: 'uls',
    centered: false
  }
} satisfies Meta<{
  theme: string;
  centered: boolean;
  icons: string[];
}>;

export default meta;
type Story = StoryObj<{
  theme: string;
  centered: boolean;
  icons: string[];
}>;

export const UlHeader: Story = {
  parameters: {
    viewport: {
      viewports: INITIAL_VIEWPORTS,
      defaultViewport: 'desktop'
    }
  },
  args: {
    theme: 'uls',
    icons: ['Shopping Cart', 'Notifications']
  }
};

export const UlMobileHeader: Story = {
  parameters: {
    viewport: {
      viewports: INITIAL_VIEWPORTS,
      defaultViewport: 'iphone13'
    }
  },
  args: {
    theme: 'uls',
    icons: ['Shopping Cart', 'Notifications']
  }
};


export const UltrusHeader: Story = {
  parameters: {
    viewport: {
      viewports: INITIAL_VIEWPORTS,
      defaultViewport: 'desktop'
    }
  },
  args: {
    theme: 'ultrus',
    icons: ['Shopping Cart', 'Notifications']
  }
};

export const UltrusMobileHeader: Story = {
  parameters: {
    viewport: {
      viewports: INITIAL_VIEWPORTS,
      defaultViewport: 'iphone13'
    }
  },
  args: {
    theme: 'ultrus',
    icons: ['Shopping Cart', 'Notifications']
  }
};


window.addEventListener('resize', handleResize);
window.addEventListener('DOMContentLoaded', handleResize);
