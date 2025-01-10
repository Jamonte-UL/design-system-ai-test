import { StoryObj } from '@storybook/html';
import { MultiLineInputPropsWithVariations } from './multi-line-input';
import { EInputState } from '../../common/enums';
import { multiLineInputStoriesList } from './multi-line-list';
import { multiLineInputRenderer } from './multi-line-input.factory';

const meta = {
  title: 'Components/Forms/Multi Line Input',
  tags: [],
  render: (args) => {
    if (!args.variations) {
      let content = multiLineInputRenderer(args);
      return `<form action="">
        ${content}
      </form>`;
    }

    let htmlContents = '';
    args.variations?.map((variation) => {
      let tempVariation = Object.assign({}, variation);
      args.overrides?.forEach((override) => {
        tempVariation[override.property] = override.value;
      });
      htmlContents += multiLineInputRenderer(tempVariation);
    });

    return `<form action="" style="display: flex; flex-flow: wrap; gap: 32px; margin-left: 24px;">
      ${htmlContents}
    </form>`;
  },
  argTypes: {
    ultheme: {
      name: 'Theme',
      control: { type: 'select' },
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
    showHelperText: {
      name: 'Show helper text',
      control: 'boolean'
    },
    isDisabled: {
      name: 'Disabled',
      control: 'boolean'
    },
    parentWidth: {
      name: 'Parent Width',
      control: 'number'
    },
    inputState: {
      name: 'Input State',
      control: { type: 'select' },
      options: [EInputState.Pristine, EInputState.Error, EInputState.Success]
    }
  }
};

export default meta;
type Story = StoryObj<MultiLineInputPropsWithVariations>;

export const MultiLineInput: Story = {
  args: {
    variations: multiLineInputStoriesList,
    overrides: []
  },
  play: () => {
    const input = document.getElementById('ul-text-area') as HTMLInputElement;
    input.focus();
  }
};

export const UltrusMultiLineInput: Story = {
  args: {
    variations: multiLineInputStoriesList,
    overrides: [
      {
        property: 'ultheme',
        value: 'ultrus'
      }
    ]
  },
  play: () => {
    const input = document.getElementById('ul-text-area') as HTMLInputElement;
    input.focus();
  }
};
