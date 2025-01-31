import { Meta, StoryObj } from '@storybook/html';
import { variationRenderer } from './chip.util';
import { ChipProps, ChipVariationsOverrides } from './chips';
import { chipRenderer } from './chips-factory';
import { chipList } from './chips-list';

const meta = {
  title: 'Components/Lozenge, Badges, Chips/Chips',
  tags: ['autodocs'],
  render: (args) => {
    if (!args.variations) {
      let content = chipRenderer(args);
      return `<div>${content}</div>`;
    }

    const renderChips = (variations, overrides, chipRenderer) => {
      const colors = ['', 'secondary', 'success', 'warning', 'critical'];
      const chips = colors.map((color) => {
        const baseOverrides = [
          ...overrides,
          { property: 'color', value: color }
        ];
        return [
          variationRenderer(variations, baseOverrides, chipRenderer).join(''),
          variationRenderer(
            variations,
            [
              ...baseOverrides,
              { property: 'hasIcon', value: false },
              { property: 'hasAvatar', value: true }
            ],
            chipRenderer
          ).join(''),
          variationRenderer(
            variations,
            [
              ...baseOverrides,
              { property: 'hasIcon', value: false },
              { property: 'dismisable', value: true },
              { property: 'hasAvatar', value: true }
            ],
            chipRenderer
          ).join(''),
          variationRenderer(
            variations,
            [...baseOverrides, { property: 'dismisable', value: true }],
            chipRenderer
          ).join('')
        ];
      });
      return chips;
    };

    const chips = renderChips(args.variations, args.overrides, chipRenderer);

    const chipSections = chips
      .map(
        (chipSet) => `
      <div style="height: 100%; margin-bottom: 32px; display: flex; flex-flow: row; gap: 16px; width: 100%;">
        ${chipSet.map((chip) => `<div style="display: flex; flex-flow: column; gap: 16px;">${chip}</div>`).join('')}
      </div>
    `
      )
      .join('');

    return chipSections;
  }
} satisfies Meta<ChipVariationsOverrides>;

export default meta;
type Story = StoryObj<ChipVariationsOverrides | ChipProps>;

export const Default: Story = {
  args: {
    ultheme: 'uls',
    text: 'Keyword',
    color: 'white',
    size: 'default',
    hasIcon: true,
    dismisable: false,
    hasAvatar: false,
    avatarLabel: 'UL',
    state: 'default',
    iconLeft: 'person',
    iconRight: 'close',
    id: 'one'
  }
};

const pseudo = {
  hover: '#two',
  active: '#three',
  focus: '#four'
};

export const Primary: Story = {
  tags: ['!autodocs'],
  args: {
    variations: chipList,
    overrides: []
  },
  parameters: {
    pseudo
  }
};

export const PrimarySmall: Story = {
  tags: ['!autodocs'],
  args: {
    variations: chipList,
    overrides: [{ property: 'size', value: 'small' }]
  },
  parameters: {
    pseudo
  }
};

export const Ultrus: Story = {
  tags: ['!autodocs'],
  args: {
    variations: chipList,
    overrides: [{ property: 'ultheme', value: 'ultrus' }]
  },
  parameters: {
    pseudo
  }
};

export const UltrusSmall: Story = {
  tags: ['!autodocs'],
  args: {
    variations: chipList,
    overrides: [
      { property: 'ultheme', value: 'ultrus' },
      { property: 'size', value: 'small' }
    ]
  },
  parameters: {
    pseudo
  }
};
