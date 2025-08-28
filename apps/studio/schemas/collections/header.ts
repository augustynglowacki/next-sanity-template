import urlField from '../shared-elements/url-field';
import { MenuIcon } from '@sanity/icons';

export default {
  name: 'header',
  title: 'Header',
  type: 'document',
  icon: MenuIcon,
  preview: {
    select: {
      title: 'logo.asset.altText',
      links: 'links',
      cta: 'ctaButton.label',
    },
    prepare({ title, links, cta }: { title: string; links: any[]; cta: string }) {
      return {
        title: title || 'Header',
        subtitle: [links?.length ? `${links.length} links` : null, cta ? `CTA: ${cta}` : null]
          .filter(Boolean)
          .join(' | '),
        media: MenuIcon,
      };
    },
  },
  fields: [
    {
      name: 'banner',
      title: 'Site Banner',
      type: 'object',
      description: 'Optional announcement banner that appears at the top of the site',
      fields: [
        {
          name: 'content',
          title: 'Banner Text',
          type: 'string',
        },
        {
          name: 'button',
          title: 'Banner Button',
          type: 'linkComponent',
        },
        {
          name: 'showBanner',
          title: 'Show Banner',
          type: 'boolean',
          initialValue: false,
        },
      ],
    },
    {
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'links',
      title: 'Navigation Links',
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
      name: 'ctaButton',
      title: 'CTA Button',
      type: 'linkComponent',
      description: 'Main call-to-action button in the header (e.g., "Register Now")',
    },
  ],
};
