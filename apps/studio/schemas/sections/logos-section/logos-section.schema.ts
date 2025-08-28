import { Rule } from '@sanity/types';
import { ImageIcon } from '@sanity/icons';
import urlField from '../../shared-elements/url-field';

export const logosFields = [
  {
    title: 'Temporarily Hide Section',
    name: 'hideSection',
    type: 'boolean',
    initialValue: false,
  },
  {
    title: 'Display Variant',
    name: 'displayVariant',
    type: 'string',
    description: 'Choose how logos are arranged on the page - single or double column',
    options: {
      list: [
        { title: 'Single Column', value: 'single-column' },
        { title: 'Double Column', value: 'double-column' },
      ],
    },
    initialValue: 'single-column',
  },
  {
    title: 'Subline',
    name: 'subline',
    type: 'string',
    description: 'Optional text that appears above the logos (e.g., "Trusted by")',
  },
  {
    title: 'Show Colorful Logos',
    name: 'showColorfulLogos',
    type: 'boolean',
    description: 'If enabled, logos will be shown in color instead of black and white',
    initialValue: false,
  },
  {
    title: 'Logos',
    name: 'logos',
    type: 'array',
    of: [
      {
        type: 'object',
        fields: [
          {
            title: 'Company Name',
            name: 'name',
            type: 'string',
          },
          {
            title: 'Logo',
            name: 'logo',
            type: 'image',
          },
          {
            name: 'height',
            title: 'Height',
            type: 'number',
            description: 'Height in pixels for visual alignment',
            initialValue: 32,
            validation: (Rule: Rule) => Rule.required().min(24).max(48),
          },
          {
            ...urlField,
            title: 'URL',
            description: 'Optional link for the logo',
          },
        ],
      },
    ],
    validation: (Rule: Rule) => {
      return Rule.custom((logos: any[], context: any) => {
        const { parent } = context;
        if (parent?.displayVariant === 'single-column' && logos?.length > 6) {
          return 'Single column variant can have maximum 6 logos';
        }
        if (logos?.length > 12) {
          return 'Maximum 12 logos allowed';
        }
        return true;
      });
    },
  },
  {
    name: 'sectionId',
    type: 'sectionId',
  },
];

export default {
  name: 'logos',
  title: 'Logos Section',
  type: 'document',
  icon: ImageIcon,
  preview: {
    select: {
      subline: 'subline',
      hideSection: 'hideSection',
      logos: 'logos',
    },
    prepare({
      subline,
      hideSection,
      logos,
    }: {
      subline?: string;
      hideSection?: boolean;
      logos?: any[];
    }) {
      const hiddenText = hideSection ? ' (Hidden)' : '';
      const logosCount = logos?.length || 0;
      return {
        title: `${subline || 'No subline'}${hiddenText}`,
        subtitle: `${logosCount} logo${logosCount === 1 ? '' : 's'}`,
        media: ImageIcon,
      };
    },
  },
  fields: logosFields,
};
