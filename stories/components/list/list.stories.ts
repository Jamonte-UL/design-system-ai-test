import { Meta, StoryObj } from '@storybook/html';
import { ListProps } from './list';
import { themeControl } from '../../common/utils/controls';
import {
  dedent,
  indent,
  conditional,
  clearConditionals,
  storyElement
} from '../../common/utils/storybook.utils';

const items: any =
  // prettier-ignore
  [
    { leftIcon: 'settings', label: 'Settings', badge: 2 },  
    { leftIcon: 'save', label: 'Backup all data ready for export via CSV file (backup-01-01-2025.csv)', badge: 1 },
    { leftIcon: 'person', label: 'Sub list1, depth 1', badge: 1 },
    { leftIcon: 'shopping_cart', label: 'Purchases', badge: 3 },
    { leftIcon: 'bookmark', label: 'Bookmarks', badge: null },
    { leftIcon: 'person', label: 'Sub list2, depth 2', badge: 2 },
    { leftIcon: 'person', label: 'Personal details', badge: null },
    { leftIcon: 'account_circle', label: 'Account', badge: 1 },
    { leftIcon: 'person', label: 'Sub list3, depth 3', badge: 3 },
    { leftIcon: 'apps', label: 'Applications', badge: 1 },
    { leftIcon: 'description', label: 'Document', badge: 1 },
    { leftIcon: 'person', label: 'Sub list4, depth 4', badge: 4 },
    { leftIcon: 'folder', label: 'Folder', badge: 1 },
    { leftIcon: 'question_answer', label: 'Q&A', badge: 1 },
    { leftIcon: 'person', label: 'Sub list5, depth 5', badge: 5 },
    { leftIcon: 'favorite', label: 'Favourites', badge: null },
    { leftIcon: 'home', label: 'Home', badge: 1 },
    { leftIcon: 'notifications', label: 'Notifications', badge: 1 },
    { leftIcon: 'search', label: 'Search', badge: null },
  ];

for (let i = 0; i < items.length; i++) {
  items[i].index = i;
}
const itemLabels = items.map((item) => {
  const result = item.label.split(' ', 2).join(' ');
  if (result !== item.label) return result + ' ...';
  return result;
});
const itemOptions = Object.keys(itemLabels);

let itemIterator: any;

function createListHeader(args) {
  const item = {
    label: 'List of Miscellaneous items which is very long and will wrap',
    badge: 1
  };

  return clearConditionals(`
    <div class="ul-list-header">
      <div class='left'>
        <span class='${args.overflow}'>${item.label}</span>
      </div>
      ${conditional(item.badge && args.includeHeaderBadge, `<div class='right'>`)}
        ${conditional(item.badge && args.includeHeaderBadge, `<span class="ul-badge" role="status" aria-live="off">${item.badge}</span>`)}
      ${conditional(item.badge && args.includeHeaderBadge, `</div>`)}
    </div>`);
}

function createListItems(args, itemCount) {
  let output = '';

  while (itemCount > 0) {
    const item = itemIterator.next().value as any;
    let tabIndex = '';

    let flags =
      args.selected && args.selected.includes(item.index.toString())
        ? ' -selected'
        : '';

    if (args.disabled && args.disabled.includes(item.index.toString())) {
      flags += ' -disabled';
    } else {
      if (args.selectable !== false) {
        tabIndex = ` tabindex='0'`;
      }
    }

    output += clearConditionals(`
      <li class="ul-list-item${flags}"${tabIndex}>
        <div class='left'>
          <i class="ul-icon -small ">${item.leftIcon}</i>
          <span class='${args.overflow}'>${item.label}</span>
        </div>
        ${conditional(item.badge, `<div class='right'>`)}
          ${conditional(item.badge, `<span class="ul-badge" role="status" aria-live="off">${item.badge}</span>`)}
        ${conditional(item.badge, `</div>`)}
      </li>`);

    itemCount--;
  }

  return output;
}

function createSubList(args, itemCount, depth) {
  if (args.depth <= depth) return '<<<--->>>\n';
  const item = itemIterator.next().value as any;

  let tabIndex = args.selectable === 'branch' ? ' tabindex="0"' : '';

  let flags =
    args.selected && args.selected.includes(item.index.toString())
      ? ' -selected'
      : '';

  return dedent(`
    <li class='ul-list-item${flags}' ${tabIndex}>
      <details open>
        <summary tabindex='0'>
          <div class='left'>
            <i class="ul-icon -small ">person</i>
            <span class='${args.overflow}'>${item.label}</span>
          </div>
          <div class='right'>
            <span class="ul-badge" role="status" aria-live="off">${item.badge}</span>
          </div>
        </summary>
        <ul class='ul-list'>
          ${indent(createListItems(args, itemCount), 10)}
          ${indent(createSubList(args, itemCount, depth + 1), 10)}
        </ul>
      </details>
    </li>`);
}

function template(args) {
  document.body.className = args.ultheme;
  storyElement().style.width = '350px';
  itemIterator = items[Symbol.iterator]();

  const style = args.style ? ` ${args.style}` : '';

  return clearConditionals(`
    ${conditional(args.showHeader, indent(createListHeader(args), 4))}
    <ul class='ul-list${style}'>
      ${indent(createListItems(args, 2), 6)}
      ${indent(createSubList(args, 2, 0), 6)}
      ${indent(createListItems(args, 2), 6)}
    </ul>`);
}

function renderAllListStyles(args) {
  const plain = template({ ...args, style: '' });
  const divided = template({ ...args, style: 'divided' });
  const celled = template({ ...args, style: 'celled' });
  storyElement().style.width = 'auto';

  return `<div style='display: flex; gap: 1rem;'>
      <div style='width: 350px'>${plain}</div>
      <div style='width: 350px'>${divided}</div>
      <div style='width: 350px'>${celled}</div>
    </div>`;
}

/**
 * This is an example. List Items can contain arbitrary content, they're not limited to what is demonstrated here.
 */
const meta = {
  title: 'Components/List',
  tags: ['!autodocs'],
  argTypes: {
    ultheme: themeControl,
    showHeader: {
      name: 'Show list header',
      control: { type: 'boolean' }
    },
    includeHeaderBadge: {
      name: 'Include header badge',
      control: { type: 'boolean' },
      if: { arg: 'showHeader' }
    },
    style: {
      name: 'Style',
      control: {
        type: 'inline-radio',
        labels: { '': 'Default', divided: 'Divided', celled: 'Celled' }
      },
      options: ['', 'divided', 'celled']
    },
    depth: {
      name: 'Tree Depth',
      control: {
        type: 'inline-radio'
      },
      options: [0, 1, 2, 3, 4, 5]
    },
    overflow: {
      name: 'Text overflow (in items)',
      control: {
        type: 'inline-radio',
        labels: { wrap: 'Wrapped', clip: 'Clipped' }
      },
      options: ['wrap', 'clip']
    },
    selectable: {
      name: 'Selection mode',
      control: {
        type: 'inline-radio',
        labels: {
          false: 'No selection',
          true: 'Leaves only',
          branch: 'Any item'
        }
      },
      options: [false, true, 'branch']
    },
    selected: {
      name: 'Selected',
      control: {
        type: 'inline-check',
        labels: itemLabels
      },
      options: itemOptions,
      table: { category: 'State' }
    },
    disabled: {
      name: 'Disabled',
      control: {
        type: 'inline-check',
        labels: itemLabels
      },
      options: itemOptions,
      table: { category: 'State' }
    }
  },
  args: {
    ultheme: 'uls',
    showHeader: true,
    includeHeaderBadge: true,
    style: 'celled',
    depth: 2,
    overflow: 'clip',
    selectable: true,
    selected: [],
    disabled: []
  }
} satisfies Meta<ListProps>;

export default meta;
type Story = StoryObj<ListProps>;

export const Default: Story = {
  render: template,
  args: {},
  tags: ['autodocs', '!dev']
};

export const ULSList: Story = {
  render: renderAllListStyles,
  tags: ['!autodocs'],
  args: {
    ultheme: 'uls',
    selected: ['2'],
    disabled: ['4', '6']
  },
  parameters: {
    controls: { exclude: ['Theme', 'Selected', 'Disabled', 'Style'] }
  }
};

export const UltrusList: Story = {
  render: renderAllListStyles,
  args: {
    ultheme: 'ultrus',
    selected: ['2'],
    disabled: ['4', '6']
  },
  parameters: {
    controls: { exclude: ['Theme', 'Selected', 'Disabled', 'Style'] }
  }
};
