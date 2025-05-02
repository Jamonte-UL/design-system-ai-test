import { StoryObj, Meta } from '@storybook/html';
import { TypographyProps } from './typography';
import { themeControl } from '../../common/utils/controls';
import { dedent, storyElement } from '../../common/utils/storybook.utils';

function titleContent(args, type, hasOverline, level) {
  const wrapping = args.demoWrapping
    ? ' - demonstrate wrapping, words golf and yowl to show ascenders and decenders'
    : '';

  let content = '';
  if (hasOverline && args.includeOverline) {
    content += `<div class="overline">${type} Overline${wrapping}</div>\n      `;
  }

  content += `<h${level}>${type} Title${wrapping}</h${level}>\n`;
  if (args.includeSubtitles) {
    content += `      <div role='doc-subtitle' aria-level='${level}'>${type} Subtitle${wrapping}</div>`;
  }
  return content;
}

const meta: Meta<TypographyProps> = {
  title: 'Components/Typography',
  tags: ['autodocs'],

  render: (args) => {
    document.body.className = args.ultheme;
    storyElement().style.width = '450px';

    return dedent(`
      ${titleContent(args, 'Page', false, 1)}
      <p>
        Here's some text to demonstrate paragraphs, which will have some short
        <a href='#'>links</a> in them. Note the spacing between paragraphs.
      </p>
      <p>
        Also note the line height of the paragraphs, and switch on "Demo Title
        Wrapping" to add text to the titles to see how they wrap.
      </p>
  
      ${titleContent(args, 'Section', false, 2)}
      <p>
        Here's some text to demonstrate paragraphs, which will have some short
        <a href='#'>links</a> in them. Note the spacing between paragraphs.
      </p>
  
      ${titleContent(args, 'Paragraph', true, 3)}
      <p>
        Here's some text to demonstrate paragraphs, which will have some short
        <a href='#'>links</a> in them. Note the spacing between paragraphs.
      </p>
  
      <p>Body text and <a href="#">link</a>.</p>
      <p class="small">Small body text and <a href="#">link</a>.</p>
    `);
  },

  argTypes: {
    ultheme: themeControl,
    includeSubtitles: {
      name: 'Include subtitles',
      control: { type: 'boolean' }
    },
    includeOverline: {
      name: 'Include overline',
      control: { type: 'boolean' }
    },
    demoWrapping: {
      name: 'Demo title wrapping',
      description:
        "Wrapping titles are discouraged, but if they're unavoidable this is what they should look like",
      control: { type: 'boolean' }
    }
  },

  args: {
    ultheme: 'uls',
    includeSubtitles: true,
    includeOverline: true,
    demoWrapping: false
  }
};

export default meta;
type Story = StoryObj<TypographyProps>;

export const Default: Story = {};
