import { StoryObj } from '@storybook/html';
import { SwitchPropsWithVariations } from './switch';
import { switchRenderer } from './switch-factory';
import { switchStoriesList } from './switch-list';

const meta = {
  title: 'Components/Forms/Switch',
  tags: ['autodocs'],
  render: (args) => {

    if (!args.variations) {
      let content = switchRenderer(args);
      console.log(content);
      return `<form action="">
        ${content}
      </form>`
    }

    let htmlContents = '';
    args.variations?.map((variation) => {
      let tempVariation = Object.assign({}, variation);
      args.overrides?.forEach((override) => {
        tempVariation[override.property] = override.value;
      });
      htmlContents += switchRenderer(tempVariation);
    });

    return `<form action="">
    ${htmlContents}
</form>`;
  },
  argTypes: {
    ultheme: {
      name: 'Theme',
      control: { type: 'select' },
      options: ['uls', 'ultrus']
    },
    switchSize: {
      name: 'Size',
      control: { type: 'select' },
      options: ['small', 'large']
    },
    isDisabled: {
      name: 'Disabled',
      control: 'boolean'
    },
    isSwitchOn: {
      name: 'Switch On',
      control: 'boolean'
    },
    labelText: {
      name: 'Label',
      control: 'text'
    },
  }
};

export default meta;
type Story = StoryObj<SwitchPropsWithVariations>;

export const Default: Story = {
  args: {
    ultheme: 'uls',
    switchSize: 'large',
    labelText: 'Label',
    isDisabled: false,
    isSwitchOn: false,
  }
};

export const switches: Story = {
  tags: ['!autodocs'],
  args: {
    variations: switchStoriesList,
    overrides: [
      {
      property: 'ultheme',
      value: 'ul'
      }
    ]
  },
  play: () => {
    const input = document.getElementById('focused-switch') as HTMLInputElement;
    if (input) {
      input.focus();
    }
  }
};

export const ultrusSwitches: Story = {
  tags: ['!autodocs'],
  args: {
    variations: switchStoriesList,
    overrides: [
      {
        property: 'ultheme',
        value: 'ultrus'
      }
    ]
  },
  play: () => {
    const input = document.getElementById('focused-switch') as HTMLInputElement;
    if (input) {
      input.focus();
    }
  }
};
