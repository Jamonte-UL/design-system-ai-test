import { Meta, StoryObj } from '@storybook/html';
import { ListItemProps } from './list-item';
import { themeControl } from '../../common/utils/controls';
import {
  conditional,
  clearConditionals,
  storyElement
} from '../../common/utils/storybook.utils';

/**
 * <details>
 * <summary>This is an example list item.</summary>
 * <ul>
 * <li>List can contain arbitrary elements or components.</li>
 * <li>They are arranged into two groups, left and right.</li>
 * <li>The ListItem will fill the width of its containing element (typically a List).</li>
 * </ul>
 * </details>
 */
const meta = {
  title: 'Components/ListItem',
  tags: ['!autodocs'],
  render: (args) => {
    document.body.className = args.theme;
    storyElement().style.width = '450px';

    let selected = args.selected ? ' -selected' : '';
    let disabled = args.disabled ? ' -disabled' : '';
    let tabIndex = !args.disabled ? ` tabindex='0'` : '';
    let hasLeft = args.leftIcon || args.leftAvatar || args.leftText;
    let hasRight = args.rightBadge || args.rightIcon;

    return clearConditionals(`
      <li class="ul-list-item${selected}${disabled}"${tabIndex}>
        ${conditional(hasLeft, `<div class='left'>`)}
          ${conditional(args.leftIcon, `<i class="ul-icon -small ">${args.leftIcon}</i>`)}
          ${conditional(args.leftAvatar, `<div class="ul-avatar -tiny ">${args.leftAvatar}</div>`)}
          ${conditional(args.leftText, `<span class='${args.textOverflow}'>${args.leftText}</span>`)}
        ${conditional(hasLeft, `</div>`)}
        ${conditional(hasRight, `<div class='right'>`)}
          ${conditional(args.rightBadge, `<span class="ul-badge" role="status" aria-live="off">${args.rightBadge}</span>`)}
          ${conditional(args.rightIcon, `<i class="ul-icon -small">${args.rightIcon}</i>`)}
        ${conditional(hasRight, `</div>`)}
      </li>`);
  },
  argTypes: {
    theme: themeControl,
    selected: {
      name: 'Selected',
      control: { type: 'boolean' },
      table: { category: 'State' }
    },
    disabled: {
      name: 'Disabled',
      control: { type: 'boolean' },
      table: { category: 'State' }
    },
    leftIcon: {
      name: 'Icon',
      table: { category: 'Left Slot' }
    },
    leftAvatar: {
      name: 'Avatar Initials',
      table: { category: 'Left Slot' }
    },
    leftText: {
      name: 'Text',
      table: { category: 'Left Slot' }
    },
    textOverflow: {
      name: 'Text overflow',
      control: { type: 'radio', labels: { clip: 'Clipped', wrap: 'Wrapped' } },
      options: ['wrap', 'clip'],
      table: { category: 'Left Slot' }
    },
    rightBadge: {
      name: 'Badge',
      table: { category: 'Right Slot' }
    },
    rightIcon: {
      name: 'Icon',
      table: { category: 'Right Slot' }
    }
  },
  args: {
    theme: 'uls',
    selected: false,
    disabled: false,
    leftIcon: 'settings',
    leftAvatar: 'PB',
    leftText:
      'Item 1 with a very long description, which wrap and hopefully get clipped',
    textOverflow: 'wrap',
    rightBadge: '12',
    rightIcon: 'add'
  }
} satisfies Meta<ListItemProps>;

export default meta;
type Story = StoryObj<ListItemProps>;

export const Default: Story = {
  tags: ['autodocs', '!dev']
};

export const ULSListItem: Story = {
  tags: ['!autodocs'],
  args: {
    theme: 'uls',
    leftText:
      'Item 1 with a very long description, which wrap and hopefully get clipped'
  }
};

export const ULSListItemClipped: Story = {
  tags: ['!autodocs'],
  args: {
    theme: 'uls',
    leftText:
      'Item 1 with a very long description, which wrap and hopefully get clipped',
    textOverflow: 'clip'
  }
};

export const ULSListItemSelected: Story = {
  tags: ['!autodocs'],
  args: {
    theme: 'uls',
    leftText:
      'Item 1 with a very long description, which wrap and hopefully get clipped',
    selected: true
  }
};

export const ULSListItemDisabled: Story = {
  tags: ['!autodocs'],
  args: {
    theme: 'uls',
    leftText:
      'Item 1 with a very long description, which wrap and hopefully get clipped',
    disabled: true
  }
};

export const UltrusListItem: Story = {
  args: {
    theme: 'ultrus',
    leftText:
      'Item 1 with a very long description, which wrap and hopefully get clipped'
  }
};

export const UltrusListItemClipped: Story = {
  args: {
    theme: 'ultrus',
    leftText:
      'Item 1 with a very long description, which wrap and hopefully get clipped',
    textOverflow: 'clip'
  }
};

export const UltrusListItemSelected: Story = {
  tags: ['!autodocs'],
  args: {
    theme: 'ultrus',
    leftText:
      'Item 1 with a very long description, which wrap and hopefully get clipped',
    selected: true
  }
};

export const UltrusListItemDisabled: Story = {
  tags: ['!autodocs'],
  args: {
    theme: 'ultrus',
    leftText:
      'Item 1 with a very long description, which wrap and hopefully get clipped',
    disabled: true
  }
};

