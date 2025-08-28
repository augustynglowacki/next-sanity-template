import { ThLargeIcon } from '@sanity/icons';

export const twoColumnContentSectionGroups = [
  {
    name: 'content',
    title: 'Content',
    default: true,
  },
  {
    name: 'styles',
    title: 'Styles',
  },
];

export const twoColumnContentSectionFields = [
  {
    name: 'title',
    title: 'Title',
    type: 'headlineWithHighlightComponent',
    group: 'content',
  },
  {
    name: 'leftContent',
    title: 'Left Content',
    type: 'object',
    group: 'content',
    fields: [
      {
        name: 'description',
        title: 'Description',
        type: 'descriptionComponent',
      },
      {
        name: 'image',
        title: 'Image',
        type: 'image',
        options: { hotspot: true },
        fields: [{ name: 'altText', type: 'string', title: 'Alt Text' }],
      },
    ],
  },
  {
    name: 'rightContent',
    title: 'Right Content',
    type: 'object',
    group: 'content',
    fields: [
      {
        name: 'description',
        title: 'Description',
        type: 'descriptionComponent',
      },
      {
        name: 'image',
        title: 'Image',
        type: 'image',
        options: { hotspot: true },
        fields: [{ name: 'altText', type: 'string', title: 'Alt Text' }],
      },
    ],
  },
  {
    name: 'sectionId',
    type: 'sectionId',
    group: 'content',
  },
  {
    name: 'styles',
    title: 'Section Styles',
    type: 'sectionStyles',
    group: 'styles',
  },
];

export default {
  name: 'twoColumnContentSection',
  title: 'Two Column Content Section',
  type: 'document',
  icon: ThLargeIcon,
  groups: twoColumnContentSectionGroups,
  preview: {
    select: {
      title: 'title',
    },
    prepare({ title }: { title: any[] }) {
      const titleText = title?.[0]?.children?.[0]?.text || 'Untitled Two Column Section';
      return {
        title: titleText,
        media: ThLargeIcon,
      };
    },
  },
  fields: twoColumnContentSectionFields,
};
