import urlField from '../shared-elements/url-field';
import { SquareIcon } from '@sanity/icons';

export default {
  name: 'footer',
  title: 'Footer',
  type: 'document',
  icon: SquareIcon,
  preview: {
    select: {
      title: 'copyright',
      links: 'links',
    },
    prepare({ title, links }: { title: string; links: any[] }) {
      return {
        title: title || 'Footer',
        subtitle: [links?.length ? `${links.length} links` : null].filter(Boolean).join(' | '),
        media: SquareIcon,
      };
    },
  },
  fields: [
    {
      name: 'copyright',
      title: 'Copyright Text',
      type: 'string',
      description: 'The copyright text to display in the footer (e.g., "© 2025 Company Name")',
    },
    {
      name: 'logo',
      title: 'Logo',
      type: 'image',
    },
    {
      name: 'links',
      title: 'Footer Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'label',
              title: 'Label',
              type: 'string',
            },
            {
              ...urlField,
              name: 'href',
            },
            {
              name: 'isExternal',
              title: 'External Link',
              type: 'boolean',
              description: 'Check if this link opens in a new tab',
            },
          ],
        },
      ],
    },
    {
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'array',
      description: 'Links to your social media profiles and contact email',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'platform',
              title: 'Platform',
              type: 'string',
              options: {
                list: [
                  { title: 'Email', value: 'email' },
                  { title: 'Facebook', value: 'facebook' },
                  { title: 'LinkedIn', value: 'linkedin' },
                ],
              },
            },
            {
              ...urlField,
              name: 'url',
            },
          ],
        },
      ],
    },
  ],
};
