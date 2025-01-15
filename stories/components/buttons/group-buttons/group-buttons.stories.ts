import type { Meta, StoryObj } from '@storybook/html';
import { PropsWithVariations } from '../../../common/types/props-with-variations';
import { variationRenderer } from '../../../common/utils/variation.renderer';
import { GroupButtonProps } from './group-buttons';
import { GroupButtonListRenderer } from './group-buttons-factory';
import { GroupButtpnsList } from './group-buttons-list';

const meta = {
  title: 'Components/Buttons/GroupButtons',
  tags: [],
  render: (args) => {
    if (!args.variations) {
      let content = GroupButtonListRenderer(args);
      return `<div>${content}</div>`;
    }

    const colors = ['primary', 'secondary', 'alternative'];
    const renderButtons = (variations, overrides, chipRenderer) => {
      const chips = colors.map((color) => {
        const baseOverrides = [
          ...overrides,
          { property: 'buttonType', value: color }
        ];
        return [
          variationRenderer(variations, baseOverrides, chipRenderer).join('')
        ];
      });
      return chips;
    };

    const buttons = renderButtons(
      args.variations,
      args.overrides,
      GroupButtonListRenderer
    );
    const buttonSections = buttons
      .map(
        (buttonSet: string[], index: number) => `
      <div style="height: 100%; margin-bottom: 32px; padding-right: 10px; display: inline-flex; flex-direction: column; gap: 16px;">
      <p style="font-weight: bold;">${colors[index]}</p>
      ${buttonSet.join('')}
      </div>
      `
      )
      .join('');
    return `<div style="display: flex; flex-direction: column; gap: 16px;">${buttonSections}</div>`;
  }
} satisfies Meta<PropsWithVariations<GroupButtonProps>>;

export default meta;
type Story = StoryObj<PropsWithVariations<GroupButtonProps>>;

export const Primary: Story = {
  args: GroupButtpnsList[0]
};

export const PrimaryList: Story = {
  args: {
    variations: GroupButtpnsList,
    overrides: []
  }
};

export const PrimaryListSmall: Story = {
  args: {
    variations: GroupButtpnsList,
    overrides: [{ property: 'size', value: 'small' }]
  }
};

export const UltrusList: Story = {
  args: {
    variations: GroupButtpnsList,
    overrides: [{ property: 'ultheme', value: 'ultrus' }]
  }
};

export const UltrusListSmall: Story = {
  args: {
    variations: GroupButtpnsList,
    overrides: [
      { property: 'ultheme', value: 'ultrus' },
      { property: 'size', value: 'small' }
    ]
  }
};
