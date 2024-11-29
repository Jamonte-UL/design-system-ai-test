import type { Meta, StoryObj } from '@storybook/html';
import { IconsLists } from '../icon/icon.list';
import { ButtonProps } from './button';

const meta = {
  title: 'Components/Buttons/Button',
  tags: ['autodocs'],
  render: (args) => {
    const iconSize = args.isLabelVisible !== true && args.size === 'default' ? 'ul-icon -medium' : 'ul-icon -small';

    if (
      args.isLabelVisible === false &&
      args.leftIcon === false &&
      args.rightIcon === false
    ) {
      args.leftIcon = true;
      args.leftIcons = 'arrow_back';
    }

    return `<div class="${args.ultheme}">
      <button type="button" ${args.isDisabled ? 'disabled' : ''} class="ul-button -${args.buttonType}${args.size === 'small' ? ' -small' : ''}${args.isRounded ? ' -round' : ''}">
        ${args.leftIcon ? `<i class="ul-button__icon-left ` + `${iconSize}` + `">${args.leftIcons ? args.leftIcons : ''}</i>` : ``}
        ${args.isLabelVisible ? args.leftIcon || args.rightIcon ? `<span>${args.label}</span>` : `${args.label}` : ''}
        ${args.rightIcon ? `<i class="ul-button__icon-right ` + `${iconSize}` + `">${args.rightIcons ? args.rightIcons : ''}</i>` : ``}
      </button>
    </div>`;
  },
  argTypes: {
    ultheme: {
      name: 'Theme',
      control: { type: 'select' },
      options: ['uls', 'ultrus']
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
      ]
    },
    isLabelVisible: { name: 'Toggle label', control: 'boolean' },
    label: {
      name: 'Label',
      control: 'text',
      if: { arg: 'isLabelVisible', eq: true }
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
    },
    isDisabled: { name: 'Disable button', control: 'boolean' }
  }
} satisfies Meta<ButtonProps>;

export default meta;
type Story = StoryObj<ButtonProps>;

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

export const PrimaryHover: Story = {
  name: 'Primary :hover',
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
  },
  parameters: {
    pseudo: {
      hover: true
    }
  }
};

export const PrimaryFocus: Story = {
  name: 'Primary :focus',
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
  },
  parameters: {
    pseudo: {
      focus: true
    }
  }
};

export const PrimaryActive: Story = {
  name: 'Primary :active',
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
  },
  parameters: {
    pseudo: {
      active: true
    }
  }
};

export const PrimaryWithLeftIcon: Story = {
  args: {
    ultheme: 'uls',
    buttonType: 'primary',
    size: 'default',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: true,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false
  }
};

export const PrimaryWithRightIcon: Story = {
  args: {
    ultheme: 'uls',
    buttonType: 'primary',
    size: 'default',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: false,
    leftIcons: 'arrow_back',
    rightIcon: true,
    rightIcons: 'arrow_forward',
    isDisabled: false
  }
};

export const PrimaryDisabled: Story = {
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
    isDisabled: true
  }
};

export const PrimaryWithNoLabel: Story = {
  args: {
    ultheme: 'uls',
    buttonType: 'primary',
    size: 'default',
    isLabelVisible: false,
    label: 'Button',
    leftIcon: true,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false
  }
};

export const PrimaryWithNoLabelDisabled: Story = {
  args: {
    ultheme: 'uls',
    buttonType: 'primary',
    size: 'default',
    isLabelVisible: false,
    label: 'Button',
    leftIcon: true,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: true
  }
};

export const PrimarySmall: Story = {
  args: {
    ultheme: 'uls',
    buttonType: 'primary',
    size: 'small',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: false,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false
  }
};

export const PrimarySmallHover: Story = {
  name: 'Primary Small :hover',
  args: {
    ultheme: 'uls',
    buttonType: 'primary',
    size: 'small',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: false,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false
  },
  parameters: {
    pseudo: {
      hover: true
    }
  }
};

export const PrimarySmallFocus: Story = {
  name: 'Primary Small :focus',
  args: {
    ultheme: 'uls',
    buttonType: 'primary',
    size: 'small',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: false,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false
  },
  parameters: {
    pseudo: {
      focus: true
    }
  }
};

export const PrimarySmallActive: Story = {
  name: 'Primary Small :active',
  args: {
    ultheme: 'uls',
    buttonType: 'primary',
    size: 'small',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: false,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false
  },
  parameters: {
    pseudo: {
      active: true
    }
  }
};

export const PrimarySmallWithLeftIcon: Story = {
  args: {
    ultheme: 'uls',
    buttonType: 'primary',
    size: 'small',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: true,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false
  }
};

export const PrimarySmallWithRightIcon: Story = {
  args: {
    ultheme: 'uls',
    buttonType: 'primary',
    size: 'small',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: false,
    leftIcons: 'arrow_back',
    rightIcon: true,
    rightIcons: 'arrow_forward',
    isDisabled: false
  }
};

export const PrimarySmallDisabled: Story = {
  args: {
    ultheme: 'uls',
    buttonType: 'primary',
    size: 'small',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: false,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: true
  }
};

export const PrimarySmallWithNoLabel: Story = {
  args: {
    ultheme: 'uls',
    buttonType: 'primary',
    size: 'small',
    isLabelVisible: false,
    label: 'Button',
    leftIcon: true,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false
  }
};

export const PrimarySmallWithNoLabelDisabled: Story = {
  args: {
    ultheme: 'uls',
    buttonType: 'primary',
    size: 'small',
    isLabelVisible: false,
    label: 'Button',
    leftIcon: true,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: true
  }
};

export const UltrusPrimary: Story = {
  args: {
    ultheme: 'ultrus',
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

export const UltrusPrimaryHover: Story = {
  name: 'Ultrus Primary :hover',
  args: {
    ultheme: 'ultrus',
    buttonType: 'primary',
    size: 'default',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: false,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false
  },
  parameters: {
    pseudo: {
      hover: true
    }
  }
};

export const UltrusPrimaryFocus: Story = {
  name: 'Ultrus Primary :focus',
  args: {
    ultheme: 'ultrus',
    buttonType: 'primary',
    size: 'default',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: false,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false
  },
  parameters: {
    pseudo: {
      focus: true
    }
  }
};

export const UltrusPrimaryActive: Story = {
  name: 'Ultrus Primary :active',
  args: {
    ultheme: 'ultrus',
    buttonType: 'primary',
    size: 'default',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: false,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false
  },
  parameters: {
    pseudo: {
      active: true
    }
  }
};

export const UltrusPrimaryWithLeftIcon: Story = {
  args: {
    ultheme: 'ultrus',
    buttonType: 'primary',
    size: 'default',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: true,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false
  }
};

export const UltrusPrimaryWithRightIcon: Story = {
  args: {
    ultheme: 'ultrus',
    buttonType: 'primary',
    size: 'default',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: false,
    leftIcons: 'arrow_back',
    rightIcon: true,
    rightIcons: 'arrow_forward',
    isDisabled: false
  }
};

export const UltrusPrimaryDisabled: Story = {
  args: {
    ultheme: 'ultrus',
    buttonType: 'primary',
    size: 'default',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: false,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: true
  }
};

export const UltrusPrimaryWithNoLabel: Story = {
  args: {
    ultheme: 'ultrus',
    buttonType: 'primary',
    size: 'default',
    isLabelVisible: false,
    label: 'Button',
    leftIcon: true,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false
  }
};

export const UltrusPrimaryWithNoLabelDisabled: Story = {
  args: {
    ultheme: 'ultrus',
    buttonType: 'primary',
    size: 'default',
    isLabelVisible: false,
    label: 'Button',
    leftIcon: true,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: true
  }
};

export const UltrusPrimarySmall: Story = {
  args: {
    ultheme: 'ultrus',
    buttonType: 'primary',
    size: 'small',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: false,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false
  }
};

export const UltrusPrimarySmallHover: Story = {
  name: 'Ultrus Primary Small :hover',
  args: {
    ultheme: 'ultrus',
    buttonType: 'primary',
    size: 'small',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: false,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false
  },
  parameters: {
    pseudo: {
      hover: true
    }
  }
};

export const UltrusPrimarySmallFocus: Story = {
  name: 'Ultrus Primary Small :focus',
  args: {
    ultheme: 'ultrus',
    buttonType: 'primary',
    size: 'small',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: false,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false
  },
  parameters: {
    pseudo: {
      focus: true
    }
  }
};

export const UltrusPrimarySmallActive: Story = {
  name: 'Ultrus Primary Small :active',
  args: {
    ultheme: 'ultrus',
    buttonType: 'primary',
    size: 'small',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: false,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false
  },
  parameters: {
    pseudo: {
      active: true
    }
  }
};

export const UltrusPrimarySmallWithLeftIcon: Story = {
  args: {
    ultheme: 'ultrus',
    buttonType: 'primary',
    size: 'small',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: true,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false
  }
};

export const UltrusPrimarySmallWithRightIcon: Story = {
  args: {
    ultheme: 'ultrus',
    buttonType: 'primary',
    size: 'small',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: false,
    leftIcons: 'arrow_back',
    rightIcon: true,
    rightIcons: 'arrow_forward',
    isDisabled: false
  }
};

export const UltrusPrimarySmallDisabled: Story = {
  args: {
    ultheme: 'ultrus',
    buttonType: 'primary',
    size: 'small',
    isLabelVisible: true,
    label: 'Button',
    leftIcon: false,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: true
  }
};

export const UltrusPrimarySmallWithNoLabel: Story = {
  args: {
    ultheme: 'ultrus',
    buttonType: 'primary',
    size: 'small',
    isLabelVisible: false,
    label: 'Button',
    leftIcon: true,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: false
  }
};

export const UltrusPrimarySmallWithNoLabelDisabled: Story = {
  args: {
    ultheme: 'ultrus',
    buttonType: 'primary',
    size: 'small',
    isLabelVisible: false,
    label: 'Button',
    leftIcon: true,
    leftIcons: 'arrow_back',
    rightIcon: false,
    rightIcons: 'arrow_forward',
    isDisabled: true
  }
};
