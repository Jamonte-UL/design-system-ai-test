import React from 'react';
import type { Preview } from '@storybook/html';
import { Title, Subtitle, Description, Primary, Controls, Stories } from '@storybook/blocks';
import { version } from '../package.json';

import '../dist/index.css';
import './preview.css';
import '../scss/assets/images/cactus.svg';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },
    docs: {
      page: () => (
         <>
         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Title />
            {version}
         </div>
         <Subtitle />
         <Description />
         <Primary />
         <Controls />
         </>
      )
    }
  },
 
};

export default preview;
