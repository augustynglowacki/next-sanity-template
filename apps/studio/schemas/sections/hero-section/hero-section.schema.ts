import { SparklesIcon } from '@sanity/icons';

export const heroFields = [
  {
    name: 'title',
    title: 'Title',
    type: 'headlineWithHighlightComponent',
  },
  {
    name: 'subtitle',
    title: 'Subtitle',
    type: 'string',
    description: 'A short tagline that appears above the main title in a highlighted pill',
  },
  {
    name: 'description',
    title: 'Description',
    type: 'descriptionComponent',
  },
  {
    name: 'ctaButton',
    title: 'CTA Button',
    type: 'linkComponent',
  },
  {
    name: 'secondaryButton',
    title: 'Secondary Button',
    type: 'linkComponent',
    description: 'Optional secondary call-to-action button (e.g., "View Schedule")',
  },
  {
    name: 'sectionId',
    type: 'sectionId',
  },
];

export default {
  name: 'hero',
  title: 'Hero Section',
  type: 'document',
  icon: SparklesIcon,
  preview: {
    select: {
      title: 'title',
    },
    prepare({ title }: { title: any[] }) {
      const titleText = title?.[0]?.children?.[0]?.text || 'Untitled Hero Section';
      return {
        title: titleText,
        media: SparklesIcon,
      };
    },
  },
  fields: heroFields,
};
