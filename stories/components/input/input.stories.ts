import { Meta, StoryObj } from '@storybook/html';
import { EInputState } from '../../common/enums';
import IconsLists from '../icon/icon.list';
import { InputPropsWithVariations } from './input';
import { inputRenderer } from './input-factory';
import { inputStoriesList } from './input-list';

const meta = {
  title: 'Components/Forms/Input',
  tags: ['autodocs'],
  render: (args) => {
    // render single component with arg properties for storybook preview
    if (!args.variations) {
      let content = inputRenderer(args);
      return `<form action="">${content}</form>`;
    }

    let htmlContents = '';
    args.variations?.map((variation) => {
      let tempVariation = Object.assign({}, variation);
      args.overrides?.forEach((override) => {
        tempVariation[override.property] = override.value;
      });
      htmlContents += inputRenderer(tempVariation);
    });

    return `<form action="" style="height: 100%; margin-bottom: 32px;">
      ${htmlContents}
    </form>`;
  },
  argTypes: {
    ultheme: {
      name: 'Theme',
      control: { type: 'radio' },
      options: ['uls', 'ultrus']
    },
    labelText: {
      name: 'Label',
      control: 'text'
    },
    placeholderText: {
      name: 'Placeholder',
      control: 'text'
    },
    inputSize: {
      name: 'Size',
      control: { type: 'select' },
      options: ['small', 'large']
    },
    showHelperText: {
      name: 'Show helper text',
      control: 'boolean'
    },
    inputState: {
      name: 'Input State',
      control: { type: 'select' },
      options: [EInputState.Pristine, EInputState.Error, EInputState.Success]
    },
    showSpinner: {
      name: 'Show spinner',
      control: 'boolean',
      default: false
    },
    showButton: {
      name: 'Show button',
      control: 'boolean',
      default: false
    },
    buttonType: {
      name: 'Button Type',
      control: { type: 'select' },
      options: [
        'primary',
        'secondary',
        'tertiary',
        'save',
        'delete',
        'alternative'
      ],
      if: { arg: 'showButton' }
    },
    isButtonLabelVisible: {
      name: 'Toggle label',
      control: 'boolean',
      if: { arg: 'showButton' }
    },
    buttonLabel: {
      name: 'Button Label',
      control: 'text',
      if: { arg: 'isButtonLabelVisible', eq: true }
    },
    leftIcon: {
      name: 'Toggle left icon',
      control: 'boolean',
      if: { arg: 'showButton', eq: true }
    },
    leftIcons: {
      name: 'Select Icon',
      control: {
        type: 'select'
      },
      options: IconsLists.materialSymbols,
      if: { arg: 'leftIcon', eq: true }
    },
    rightIcon: {
      name: 'Toggle right icon',
      control: 'boolean',
      if: { arg: 'showButton', eq: true }
    },
    rightIcons: {
      name: 'Select Icon',
      control: {
        type: 'select'
      },
      options: IconsLists.materialSymbols,
      if: { arg: 'rightIcon', eq: true }
    },
    isDisabled: {
      name: 'Disabled',
      control: 'boolean'
    },
    isResetButton: {
      name: 'Reset button',
      control: 'boolean'
    },
    parentWidth: {
      name: 'Parent Width',
      control: 'number'
    }
  }
} satisfies Meta<InputPropsWithVariations>;

export default meta;
type Story = StoryObj<InputPropsWithVariations>;

export const Default: Story = {
  args: {
    ultheme: 'uls',
    labelText: 'Label',
    placeholderText: 'Long placeholder',
    inputSize: 'large',
    showHelperText: false,
    inputState: EInputState.Pristine,
    showSpinner: false,
    showButton: false,
    buttonType: 'primary',
    isButtonLabelVisible: true,
    buttonLabel: 'Button',
    leftIcon: false,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false,
    parentWidth: 343,
    isResetButton: false
  }
};

export const largeInputs: Story = {
  tags: ['!autodocs'],
  args: {
    variations: inputStoriesList,
    overrides: []
  },
  play: () => {
    const input = document.getElementById('first-name') as HTMLInputElement;
    input.focus();
  }
};

export const smallInputs: Story = {
  tags: ['!autodocs'],
  args: {
    variations: inputStoriesList,
    overrides: [
      {
        property: 'inputSize',
        value: 'small'
      }
    ]
  },
  play: () => {
    const input = document.getElementById('first-name') as HTMLInputElement;
    input.focus();
  }
};

export const ultrusInputs: Story = {
  tags: ['!autodocs'],
  args: {
    variations: inputStoriesList,
    overrides: [
      {
        property: 'ultheme',
        value: 'ultrus'
      }
    ]
  },
  play: () => {
    const input = document.getElementById('first-name') as HTMLInputElement;
    input.focus();
  }
};

export const ultrusSmallInputs: Story = {
  tags: ['!autodocs'],
  args: {
    variations: inputStoriesList,
    overrides: [
      {
        property: 'ultheme',
        value: 'ultrus'
      },
      {
        property: 'inputSize',
        value: 'small'
      }
    ]
  },
  play: () => {
    const input = document.getElementById('first-name') as HTMLInputElement;
    input.focus();
  }
};
