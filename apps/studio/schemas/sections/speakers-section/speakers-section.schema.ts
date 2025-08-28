import { UsersIcon } from '@sanity/icons';

export const speakersFields = [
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
    name: 'speakers',
    title: 'Speakers',
    type: 'array',
    of: [
      {
        type: 'reference',
        to: [{ type: 'speaker' }],
      },
    ],
  },
  {
    name: 'sectionId',
    type: 'sectionId',
  },
];

export default {
  name: 'speakers',
  title: 'Speakers Section',
  type: 'document',
  icon: UsersIcon,
  preview: {
    select: {
      title: 'title',
    },
    prepare({ title }: { title: any[] }) {
      const titleText = title?.[0]?.children?.[0]?.text || 'Untitled Speakers Section';
      return {
        title: titleText,
        media: UsersIcon,
      };
    },
  },
  fields: speakersFields,
};
