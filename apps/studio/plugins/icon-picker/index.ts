import { definePlugin } from 'sanity';
import { RedesignedIconPicker } from './components/icon-picker';

export const redesignedIconPicker = definePlugin({
  name: 'redesigned-icon-picker',
  schema: {
    types: [
      {
        title: 'Redesigned Icon',
        name: 'redesignedIconPicker',
        type: 'object',
        fields: [
          {
            title: 'Name',
            name: 'name',
            type: 'string',
          },
          {
            title: 'SVG String',
            name: 'svgString',
            type: 'string',
          },
        ],
        components: {
          input: RedesignedIconPicker,
        },
      },
    ],
  },
});
