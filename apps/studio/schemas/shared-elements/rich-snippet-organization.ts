export default {
  name: 'richSnippetOrganization',
  title: 'Organization Data (Rich Snippet)',
  type: 'object',
  description:
    'Organization details for use in structured data (JSON-LD rich snippets) for SEO and search engines.',
  fields: [
    {
      name: 'name',
      title: 'Organization Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'url',
      title: 'Organization Website',
      type: 'url',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'email',
      title: 'Contact Email',
      type: 'string',
      validation: (Rule: any) => Rule.email(),
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'url',
    },
  },
};
