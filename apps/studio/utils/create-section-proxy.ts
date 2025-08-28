import { defineType, Rule, ValidationContext } from 'sanity';
import { prepareModulePreview } from './prepare-module-preview';

interface Parent {
  isReusedContent?: boolean;
}

interface PreviewValue {
  title?: any[];
  content?: any[];
  isReusedContent: boolean;
  reusedContent?: any;
  contentImage?: any;
  backgroundImage?: any;
  [key: string]: any;
}

interface SectionProxyConfig {
  name: string;
  title: string;
  icon: any;
  fields: any[];
  groups?: { name: string; title: string; default?: boolean }[];
  referenceTo: string;
  customPreview?: {
    select: Record<string, string>;
    prepare: (props: PreviewValue) => { title: string; subtitle?: string; media?: any };
  };
}

export function createSectionProxy({
  name,
  title,
  icon,
  fields,
  groups,
  referenceTo,
  customPreview,
}: SectionProxyConfig) {
  const baseFields = [
    {
      name: 'isReusedContent',
      title: 'Reuse Existing Content',
      type: 'boolean',
      description: `Toggle to reuse content from an existing ${title}`,
      initialValue: false,
      ...(groups ? { group: 'content' } : {}),
    },
    {
      name: 'reusedContent',
      title: 'Select Content to Reuse',
      description:
        '⚠️ Changes to this content entry will affect all pages that use it. Remember to publish the entry after making changes.',
      type: 'reference',
      to: [{ type: referenceTo }],
      hidden: ({ parent }: { parent: Parent }) => !parent?.isReusedContent,
      validation: (rule: Rule) => {
        return rule.custom((value: any, context: ValidationContext) => {
          if ((context.parent as Parent)?.isReusedContent && !value) {
            return 'Please select content to reuse';
          }
          return true;
        });
      },
      ...(groups ? { group: 'content' } : {}),
    },
  ];

  const mappedFields = fields.map((field) => ({
    ...field,
    hidden: ({ parent }: { parent: Parent }) => Boolean(parent?.isReusedContent),
    ...(groups && !field.group ? { group: 'content' } : {}),
  }));

  const defaultPreview = {
    select: {
      content: 'reusedContent.title',
      title: 'title',
      isReusedContent: 'isReusedContent',
      reusedContent: 'reusedContent',
    },
    prepare: (props: PreviewValue) => {
      const { content, title: titleField, isReusedContent, reusedContent } = props;
      const titleText = isReusedContent
        ? content?.[0]?.children?.[0]?.text
        : titleField?.[0]?.children?.[0]?.text;

      return {
        ...prepareModulePreview({
          title: titleText || '',
          moduleTitle: title,
          isReusedContent,
          reusedContent,
        }),
        media: icon,
      };
    },
  };

  return defineType({
    name,
    title,
    type: 'object',
    icon,
    ...(groups ? { groups } : {}),
    preview: customPreview || defaultPreview,
    fields: [...baseFields, ...mappedFields],
  });
}
