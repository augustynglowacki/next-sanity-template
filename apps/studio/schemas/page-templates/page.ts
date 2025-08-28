import { Rule } from '@sanity/types';
import { HomeIcon, DocumentIcon } from '@sanity/icons';

export default {
  name: 'page',
  title: 'Page',
  type: 'document',
  icon: DocumentIcon,
  preview: {
    select: {
      title: 'title',
      slug: 'slug',
    },
    prepare({ title, slug }: { title: string; slug: { current: string } }) {
      const isHomepage = slug?.current === '/';
      return {
        title: title || 'Untitled Page',
        subtitle: isHomepage ? 'Homepage' : slug?.current ? `/${slug.current}` : 'No slug',
        media: isHomepage ? HomeIcon : DocumentIcon,
      };
    },
  },
  groups: [
    {
      name: 'content',
      title: 'Content',
      default: true,
    },
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'content',
      validation: (Rule: Rule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'content',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule: Rule) => Rule.required(),
    },
    {
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      group: 'content',
      description:
        'Sections marked with 🔄 are references to reusable content. ⚠️ Changes to these sections will affect all pages that use them.',
      of: [
        { type: 'heroModule', title: 'Hero' },
        { type: 'aboutModule', title: 'About' },
        { type: 'twoColumnContentSectionModule', title: 'Two Column Content' },
        { type: 'speakersModule', title: 'Speakers' },
        // { type: 'agendaModule', title: 'Agenda' },
        { type: 'ctaModule', title: 'CTA' },
        { type: 'logosModule', title: 'Logos' },
      ],
    },
    {
      name: 'seo',
      title: 'SEO Settings',
      type: 'seoFields',
      group: 'seo',
    },
  ],
};
