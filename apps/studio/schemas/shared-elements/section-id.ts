import { Rule } from '@sanity/types';

export default {
  name: 'sectionId',
  title: 'Section ID',
  type: 'string',
  description:
    'ID used for anchor linking (e.g., "schedule-meeting" will create #schedule-meeting)',
  validation: (Rule: Rule) =>
    Rule.custom((sectionId: string | undefined) => {
      if (!sectionId) return true;

      // Enforce kebab-case: lowercase letters, numbers, and hyphens only
      const kebabCaseRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
      if (!kebabCaseRegex.test(sectionId)) {
        return 'Section ID must be in kebab-case format (e.g., "my-section-id")';
      }
      return true;
    }),
};
