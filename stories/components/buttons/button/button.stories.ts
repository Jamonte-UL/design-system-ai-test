import type { Meta, StoryObj } from '@storybook/html';
import { variationRenderer } from '../../../common/utils/variation.renderer';
import { ButtonPropsWithVariations } from './button';
import { buttonRenderer } from './button-factory';
import { ButtonList } from './button-list';

const meta = {
  title: 'Components/Buttons/Button',
  tags: ['autodocs'],
  render: (args) => {
    if (!args.variations) {
      let content = buttonRenderer(args);
      return `<div>${content}</div>`;
    }

    const colors = [
      'primary',
      'secondary',
      'tertiary',
      'alternative',
      'save',
      'delete',
      'widget'
    ];

    const renderButtons = (variations, overrides, chipRenderer) => {
      const chips = colors.map((color) => {
        const baseOverrides = [
          ...overrides,
          { property: 'buttonType', value: color }
        ];
        return [
          variationRenderer(variations, baseOverrides, chipRenderer).join(''),
          variationRenderer(
            variations,
            [...baseOverrides, { property: 'leftIcon', value: true }],
            chipRenderer
          ).join(''),
          variationRenderer(
            variations,
            [...baseOverrides, { property: 'rightIcon', value: true }],
            chipRenderer
          ).join(''),
          variationRenderer(
            variations,
            [
              ...baseOverrides,
              { property: 'isLabelVisible', value: false },
              { property: 'leftIcons', value: 'add' }
            ],
            chipRenderer
          ).join('')
        ];
      });
      return chips;
    };

    const buttons = renderButtons(
      args.variations,
      args.overrides,
      buttonRenderer
    );

    const buttonSections = buttons
      .map(
        (buttonSet, index) => `
      <div style="height: 100%; margin-bottom: 32px; padding-right: 10px; display: inline-flex; flex-direction: column; gap: 16px;">
      <p style="font-weight: bold;">${colors[index]}</p>
      ${buttonSet.join('')}
      </div>
      `
      )
      .join('');
    return buttonSections;
  },
  argTypes: {
    ultheme: {
      name: 'Theme',
      control: {
        type: 'inline-radio',
        labels: {
          '': '',
          uls: 'UL Solutions',
          ultrus: 'Ultrus'
        }
      },
      options: ['uls', 'ultrus']
    },
    buttonType: {
      name: 'Button Type',
      control: {
        type: 'radio',
        labels: {
          primary: 'Primary',
          secondary: 'Secondary',
          tertiary: 'Tertiary',
          alternative: 'Alternative',
          save: 'Save',
          delete: 'Delete',
          widget: 'Widget'
        }
      },
      options: [
        'primary',
        'secondary',
        'tertiary',
        'alternative',
        'save',
        'delete',
        'widget'
      ]
    }
  }
} satisfies Meta<ButtonPropsWithVariations>;

export default meta;
type Story = StoryObj<ButtonPropsWithVariations>;

export const Primary: Story = {
  args: {
    ultheme: 'uls',
    buttonType: 'primary',
    size: 'default',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: false,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false
  }
};

const pseudo = {
  hover: '#two',
  active: '#three',
  focus: '#four'
};

export const PrimaryList: Story = {
  tags: ['!autodocs'],
  args: {
    variations: ButtonList,
    overrides: []
  },
  parameters: {
    pseudo
  }
};

export const PrimaryListSmall: Story = {
  tags: ['!autodocs'],
  args: {
    variations: ButtonList,
    overrides: [
      {
        property: 'size',
        value: 'small'
      }
    ]
  },
  parameters: {
    pseudo
  }
};

export const UltrusList: Story = {
  tags: ['!autodocs'],
  args: {
    variations: ButtonList,
    overrides: [
      {
        property: 'ultheme',
        value: 'ultrus'
      }
    ]
  },
  parameters: {
    pseudo
  }
};

export const UltrusListSmall: Story = {
  tags: ['!autodocs'],
  args: {
    variations: ButtonList,
    overrides: [
      {
        property: 'ultheme',
        value: 'ultrus'
      },
      {
        property: 'size',
        value: 'small'
      }
    ]
  },
  parameters: {
    pseudo
  }
};
