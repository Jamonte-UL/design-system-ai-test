import { StoryObj } from '@storybook/html';
import { EInputState } from '../../common/enums';
import { TextareaPropsWithVariations } from './textarea';
import { textareaRenderer } from './textarea.factory';
import { textareaStoriesList } from './textarea-stories-list';

const meta = {
  title: 'Components/Forms/Textarea',
  tags: ['autodocs'],
  render: (args) => {
    if (!args.variations) {
      let content = textareaRenderer(args);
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
      htmlContents += textareaRenderer(tempVariation);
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
type Story = StoryObj<TextareaPropsWithVariations>;

export const Default: Story = {
  args: {
    ...textareaStoriesList[0],
    showCharacterCounter: false,
    parentWidth: 360,
    isDisabled: false
  }
};

export const Textarea: Story = {
  tags: ['!autodocs'],
  args: {
    variations: textareaStoriesList,
    overrides: []
  },
  play: () => {
    const input = document.getElementById('ul-text-area') as HTMLInputElement;
    input.focus();
  }
};

export const UltrusTextarea: Story = {
  tags: ['!autodocs'],
  args: {
    variations: textareaStoriesList,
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
