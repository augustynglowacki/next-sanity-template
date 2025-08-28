export default {
  name: 'seoFields',
  title: 'SEO Fields',
  type: 'object',
  fields: [
    {
      name: 'title',
      title: 'Page Title',
      type: 'string',
      description: 'Title for browser tab and search engines',
    },
    {
      name: 'description',
      title: 'Meta Description',
      type: 'text',
      description: 'Description for search engines',
    },
    {
      name: 'ogImage',
      title: 'Open Graph Image',
      type: 'image',
      description: 'Image for social media sharing',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'noindex',
      title: 'Hide from Search',
      type: 'boolean',
      description:
        'Hide this page from search engines and prevent it from appearing in search results',
      initialValue: false,
    },
  ],
};
