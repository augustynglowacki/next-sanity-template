import iconComponent from '../../shared-elements/icon-component';
import { InfoOutlineIcon } from '@sanity/icons';

export const aboutFields = [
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
    name: 'keyTopics',
    title: 'Key Topics',
    type: 'array',
    of: [
      {
        type: 'object',
        preview: {
          select: {
            text: 'description[0].children[0].text',
            icon: 'icon.icon',
          },
          prepare({ text, icon }: { text: string; icon: string }) {
            return {
              title: text || 'Untitled topic',
              subtitle: icon ? icon.replace(/Icon$/, '') : 'No icon',
            };
          },
        },
        fields: [
          {
            name: 'description',
            title: 'Description',
            type: 'descriptionComponent',
          },
          {
            ...iconComponent,
            name: 'icon',
          },
        ],
      },
    ],
  },
  {
    name: 'targetAudience',
    title: 'Target Audience',
    type: 'array',
    of: [
      {
        type: 'object',
        preview: {
          select: {
            text: 'description[0].children[0].text',
            icon: 'icon.icon',
          },
          prepare({ text, icon }: { text: string; icon: string }) {
            return {
              title: text || 'Untitled audience segment',
              subtitle: icon ? icon.replace(/Icon$/, '') : 'No icon',
            };
          },
        },
        fields: [
          {
            name: 'description',
            title: 'Description',
            type: 'descriptionComponent',
          },
          {
            ...iconComponent,
            name: 'icon',
          },
        ],
      },
    ],
  },
  {
    name: 'sectionId',
    type: 'sectionId',
  },
];

export default {
  name: 'about',
  title: 'About',
  type: 'document',
  icon: InfoOutlineIcon,
  preview: {
    select: {
      title: 'title',
    },
    prepare({ title }: { title: any[] }) {
      const titleText = title?.[0]?.children?.[0]?.text || 'Untitled About Section';
      return {
        title: titleText,
        media: InfoOutlineIcon,
      };
    },
  },
  fields: aboutFields,
};
