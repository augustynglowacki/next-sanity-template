import { CogIcon } from '@sanity/icons';

export default {
  name: 'siteSettings',
  title: 'Fallback SEO Settings',
  type: 'document',
  icon: CogIcon,
  description: 'Default SEO settings used as fallback for all pages',
  fields: [
    {
      name: 'seo',
      title: 'Fallback SEO Settings',
      type: 'seoFields',
      description:
        'These SEO settings will be used as a fallback when page-specific SEO is not set',
    },
    {
      name: 'richSnippetOrganization',
      title: 'Organization Data (Rich Snippet)',
      type: 'richSnippetOrganization',
      description:
        'Organization details for use in structured data (JSON-LD rich snippets) for SEO and search engines.',
    },
  ],
  preview: {
    select: {
      title: 'seo.title',
    },
    prepare({ title }: { title: string }) {
      return {
        title: 'Site Settings',
        subtitle: title || 'Untitled',
        media: CogIcon,
      };
    },
  },
};
