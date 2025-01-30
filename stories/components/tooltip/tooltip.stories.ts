import { StoryObj } from '@storybook/html';
import { TooltipProps } from './tooltip';

const meta = {
  title: 'Components/Tooltip',
  tags: [],
  render: (args) => {
    return `
    <div style="font-family: 'Open Sans', sans-serif; display: flex; flex-flow: column; align-items: center;">
      <h3>Top, Bottom, Left & Right</h2>
      <div style="margin-top: 32px; align-items: center; display: flex; flex-flow: column;">
          <p id="tooltip" ul-tooltip="${args.tooltipText}" flow="top">I’m text with a top tooltip.</p>

          <p><button class="ul-button -primary" ul-tooltip="${args.tooltipText}" flow="bottom">I’m a button with a bottom tooltip</button></p>

          <p><a href="#" ul-tooltip="${args.tooltipText}" flow="left">I’m a link with a left tooltip.</a></p>

          <p><button class="ul-button -primary" ul-tooltip="${args.tooltipText}" flow="right">I’m a button with a right tooltip</button></p>
      </div>
      <h4>Bottom-Left, Top-Left, Bottom-Right & Top-Right</h2>
      <div style="margin-top: 32px; align-items: center; display: flex; flex-flow: column;">
        <p><a href="#" id="tooltip"ul-tooltip="${args.tooltipText}" flow="bottom-left">Link</a></p>

        <p><a href="#" ul-tooltip="${args.tooltipText}" flow="top-left">Link</a></p>

        <p><button class="ul-button -primary" ul-tooltip="${args.tooltipText}" flow="bottom-right">Hover Me</button></p>

        <p><button class="ul-button -primary" ul-tooltip="${args.tooltipText}" flow="top-right">Click Me</button></p>
      </div>
    </div>
    `;
  },
  argTypes: {
    tooltipText: {
      name: 'Tooltip Text',
      control: { type: 'text' }
    }
  }
};
export default meta;
type Story = StoryObj<TooltipProps>;

const pseudo = {
  hover: '#tooltip'
};

export const Default: Story = {
  args: {
    tooltipText: 'Prompt text'
  },
  parameters: {
    pseudo
  }
};
