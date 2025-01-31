import { Meta, StoryObj } from '@storybook/html';
import IconsLists from '../../icon/icon.list';
import { LozengeVariations } from './lozenge';
import { lozegneRenderer } from './lozenge-factory';
import { lozengeStoriesList } from './lozenge-list';

const meta = {
  title: 'Components/Lozenge, Badges, Chips/Lozenge',
  tags: ['autodocs'],
  render: (args) => {
    if (!args.default) {
      let content = lozegneRenderer(args);
      return `<div>${content}</div>`;
    }

    let htmlContents = '';
    let htmlContentSmall = '';
    args.default.variations.map((variation) => {
      let tempVariation = Object.assign({}, variation);
      args.default.overrides?.forEach((override) => {
        tempVariation[override.property] = override.value;
      });
      htmlContents += lozegneRenderer(tempVariation);
    });
    args.small.variations.map((variation) => {
      let tempVariation = Object.assign({}, variation);
      args.small.overrides?.forEach((override) => {
        tempVariation[override.property] = override.value;
      });
      htmlContentSmall += lozegneRenderer(tempVariation);
    });

    return `<div style="height: 100%; margin-bottom: 32px; display: flex; flex-flow: column; gap: 10px; width: 100%;">
          <div style="display: flex; gap: 10px;">${htmlContents}</div>
         <div style="display: flex; gap: 10px;">${htmlContentSmall}</div>
       </div>`;
  },
  argTypes: {
    ultheme: {
      name: 'Theme',
      control: { type: 'select' },
      options: ['uls', 'ultrus']
    },
    color: {
      name: 'Color',
      control: { type: 'select' },
      options: [
        'secondary',
        'warning',
        'danger',
        'success',
        'info',
        'black',
        'white',
        'warning--light',
        'danger--light',
        'success--light',
        'info--light'
      ]
    },
    size: {
      name: 'Size',
      control: { type: 'select' },
      options: ['small', 'default']
    },
    leftIcon: { name: 'Toggle Left icon', control: 'boolean' },
    leftIcons: {
      name: 'Select Icon',
      control: {
        type: 'select'
      },
      options: IconsLists.materialSymbols,
      if: { arg: 'leftIcon', eq: true }
    },
    rightIcon: { name: 'Toggle right icon', control: 'boolean' },
    rightIcons: {
      name: 'Select Icon',
      control: {
        type: 'select'
      },
      options: IconsLists.materialSymbols,
      if: { arg: 'rightIcon', eq: true }
    }
  }
} satisfies Meta<LozengeVariations>;

export default meta;
type Story = StoryObj<LozengeVariations>;

export const Primary: Story = {
  args: {
    ultheme: 'uls',
    text: 'Lozenge',
    color: 'secondary',
    leftIcon: false,
    leftIcons: 'settings',
    rightIcon: false,
    rightIcons: 'close',
    size: 'default'
  }
};

export const primaryDefaultLozenge: Story = {
  tags: ['!autodocs'],
  args: {
    default: {
      variations: lozengeStoriesList,
      overrides: []
    },
    small: {
      variations: lozengeStoriesList,
      overrides: [
        {
          property: 'size',
          value: 'small'
        }
      ]
    }
  }
};

export const primaryDefaultIconLeftLozenge: Story = {
  tags: ['!autodocs'],
  args: {
    default: {
      variations: lozengeStoriesList,
      overrides: [
        {
          property: 'leftIcon',
          value: true
        }
      ]
    },
    small: {
      variations: lozengeStoriesList,
      overrides: [
        {
          property: 'size',
          value: 'small'
        },
        {
          property: 'leftIcon',
          value: true
        }
      ]
    }
  }
};

export const primaryDefaultIconRightLozenge: Story = {
  tags: ['!autodocs'],
  args: {
    default: {
      variations: lozengeStoriesList,
      overrides: [
        {
          property: 'rightIcon',
          value: true
        }
      ]
    },
    small: {
      variations: lozengeStoriesList,
      overrides: [
        {
          property: 'size',
          value: 'small'
        },
        {
          property: 'rightIcon',
          value: true
        }
      ]
    }
  }
};

export const UltrusLozenge: Story = {
  tags: ['!autodocs'],
  args: {
    default: {
      variations: lozengeStoriesList,
      overrides: [
        {
          property: 'ultheme',
          value: 'ultrus'
        }
      ]
    },
    small: {
      variations: lozengeStoriesList,
      overrides: [
        {
          property: 'size',
          value: 'small'
        },
        {
          property: 'ultheme',
          value: 'ultrus'
        }
      ]
    }
  }
};

export const UltrusIconLeftLozenge: Story = {
  tags: ['!autodocs'],
  args: {
    default: {
      variations: lozengeStoriesList,
      overrides: [
        {
          property: 'ultheme',
          value: 'ultrus'
        },
        {
          property: 'leftIcon',
          value: true
        }
      ]
    },
    small: {
      variations: lozengeStoriesList,
      overrides: [
        {
          property: 'size',
          value: 'small'
        },
        {
          property: 'ultheme',
          value: 'ultrus'
        },
        {
          property: 'leftIcon',
          value: true
        }
      ]
    }
  }
};

export const UltrusIconRightLozenge: Story = {
  tags: ['!autodocs'],
  args: {
    default: {
      variations: lozengeStoriesList,
      overrides: [
        {
          property: 'ultheme',
          value: 'ultrus'
        },
        {
          property: 'rightIcon',
          value: true
        }
      ]
    },
    small: {
      variations: lozengeStoriesList,
      overrides: [
        {
          property: 'size',
          value: 'small'
        },
        {
          property: 'ultheme',
          value: 'ultrus'
        },
        {
          property: 'rightIcon',
          value: true
        }
      ]
    }
  }
};
