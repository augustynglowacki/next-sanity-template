import { RocketIcon } from '@sanity/icons';

export const ctaFields = [
  {
    name: 'title',
    title: 'Title',
    type: 'headlineWithHighlightComponent',
  },
  {
    name: 'description',
    title: 'Description',
    type: 'descriptionComponent',
  },
  {
    name: 'button',
    title: 'Button',
    type: 'linkComponent',
  },
  {
    name: 'note',
    title: 'Note',
    type: 'string',
  },
  {
    name: 'sectionId',
    type: 'sectionId',
  },
];

export default {
  name: 'cta',
  title: 'CTA Section',
  type: 'document',
  icon: RocketIcon,
  preview: {
    select: {
      title: 'title',
    },
    prepare({ title }: { title: any[] }) {
      const titleText = title?.[0]?.children?.[0]?.text || 'Untitled CTA Section';
      return {
        title: titleText,
        media: RocketIcon,
      };
    },
  },
  fields: ctaFields,
};
