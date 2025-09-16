import { StoryObj, Meta } from '@storybook/html';
import { SidebarNavProps } from './sidebar-nav';
import { themeControl } from '../../common/utils/controls';
import {
  indent,
  dedent,
  storyElement
} from '../../common/utils/storybook.utils';

function selected(args, link) {
  if (args.selected === link) return ' -selected';
  return '';
}

function disabled(args, link, disabledMarker) {
  if (!args.disabled) return '';
  if (args.disabled.includes(link)) return ' ' + disabledMarker;
  return '';
}

function renderLinkItemContent(args, linktext, icon, tabindex = 0) {
  const tabindexAttr = tabindex === 0 ? '' : ` tabindex='${tabindex}'`;

  if (!args.disabled.includes(linktext)) {
    return dedent(`
      <a class='left' href='#${linktext}'${tabindexAttr}>
        <i class="ul-icon -small ">${icon}</i>
        <span class='clip'>${linktext}</span>
      </a>`);
  } else {
    return dedent(`
      <div class='left'>
        <i class="ul-icon -small ">${icon}</i>
        <span class='clip'>${linktext}</span>
      </div>`);
  }
}

function renderLinkItem(args, linktext, icon) {
  return dedent(`
    <li class="ul-list-item${selected(args, linktext)}${disabled(args, linktext, '-disabled')}">
      ${indent(renderLinkItemContent(args, linktext, icon), 8)}
    </li>`);
}

const meta: Meta<SidebarNavProps> = {
  title: 'Components/Sidebar Navigation',
  tags: ['autodocs'],

  render: (args) => {
    document.body.className = args.ultheme;
    const height = '450px';

    const storyElem = storyElement() as HTMLElement;
    storyElem.style.height = height;

    return dedent(`
      <!-- remove this div -->
      <div style='display: flex; height: ${height}; align-items: stretch;'>

      <nav class='ul-sidebar-nav' style='width: 240px;'>
        <ul class='ul-list'>
          ${indent(renderLinkItem(args, 'Backup', 'save'), 10)}
          <li class='ul-list-item${selected(args, 'Sub list, depth 1')}${disabled(args, 'Sub list, depth 1', '-disabled')}'>
            <details open>
              <summary>
                ${indent(renderLinkItemContent(args, 'Sub list, depth 1', 'person', 1), 16)}
              </summary>
              <ul class='ul-list'>
                ${indent(renderLinkItem(args, 'Purchases', 'shopping_cart'), 16)}
                ${indent(renderLinkItem(args, 'Bookmarks', 'bookmark'), 16)}
                <li class='ul-list-item${selected(args, 'Sub list, depth 2')}${disabled(args, 'Sub list, depth 2', '-disabled')}'>
                  <details open>
                    <summary>
                      ${indent(renderLinkItemContent(args, 'Sub list, depth 2', 'person', 1), 22)}
                    </summary>
                    <ul class='ul-list'>
                      ${indent(renderLinkItem(args, 'Personal details', 'person'), 22)}
                      ${indent(renderLinkItem(args, 'Account', 'account_circle'), 22)}
                    </ul>
                  </details>
                </li>
              </ul>
            </details>
          </li>
          ${indent(renderLinkItem(args, 'Document', 'description'), 10)}
        </ul>
        <ul class='ul-list'>
          ${indent(renderLinkItem(args, 'Settings', 'settings'), 10)}
          ${indent(renderLinkItem(args, 'Applications', 'apps'), 10)}
        </ul>
      </nav>

      <!-- remove this </div> -->
      </div>
    `);
  },

  argTypes: {
    ultheme: themeControl,
    selected: {
      name: 'Selected',
      control: {
        type: 'inline-radio'
      },
      options: [
        'Backup',
        'Sub list, depth 1',
        'Purchases',
        'Bookmarks',
        'Sub list, depth 2',
        'Personal details',
        'Account',
        'Document',
        'Settings',
        'Applications'
      ]
    },
    disabled: {
      name: 'Selected',
      control: {
        type: 'inline-check'
      },
      options: [
        'Backup',
        'Sub list, depth 1',
        'Purchases',
        'Bookmarks',
        'Sub list, depth 2',
        'Personal details',
        'Account',
        'Document',
        'Settings',
        'Applications'
      ]
    }
  },

  args: {
    ultheme: 'uls',
    selected: 'Backup',
    disabled: ['Purchases']
  },

  parameters: {
    layout: 'fullscreen'
  }
};

export default meta;
type Story = StoryObj<SidebarNavProps>;

export const Default: Story = {};
